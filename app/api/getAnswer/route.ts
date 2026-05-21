import { streamText } from 'ai';
import { googleProvider } from '@/utils/clients';
import { SearchResults } from "@/utils/sharedTypes";

export const maxDuration = 45;

const GEMINI_KEY = process.env.GEMINI_API_KEY;

export async function POST(request: Request) {
  let parsedQuestion = "Technical Query";
  let parsedSources: SearchResults[] = [];

  try {
    if (!GEMINI_KEY) {
      throw new Error('Missing GEMINI_API_KEY environment variable.');
    }

    const { question, sources } = await request.json();
    parsedQuestion = question || parsedQuestion;
    parsedSources = sources || parsedSources;

    if (!sources || !Array.isArray(sources)) {
      return new Response(JSON.stringify({ error: 'Invalid sources format' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const finalResults: SearchResults[] = sources;

    // 2. The DevSeek Prompt Strategy
    const mainAnswerPrompt = `
    Given a user question and some technical context, please write a clean, concise, and highly accurate answer based explicitly on the context provided. You will be given related documentation or code snippets, each beginning with a reference token like [[citation:x]], where x is an index.

    Your answer must be highly technical, correct, and structured like an answer from a principal software engineer using an unbiased, precise, professional tone. Limit your output to 1024 tokens. If the context does not provide sufficient information to construct the solution, state clearly: "Information is missing on [related topic]".

    Context Sources:
    <contexts>
    ${finalResults.map(
      (result, index) => `[[citation:${index}]] ${result.content.slice(0, 10_000)} \n\n`,
    ).join('')}
    </contexts>

    Strict Directives:
    - Return the response formatted as raw HTML suitable for a standalone <div> block container. 
    - Do NOT wrap your output in <html>, <body>, or <head> tags.
    - Do NOT write Markdown blocks (no \`\`\` wrappers). Use valid, semantic semantic elements like <code>, <pre>, and <p>.
    - Never include a trailing "References" or "Citations" list.
    `;

    // 3. Execute the streaming request targeting Google Gemini 2.5 Flash
    const result = streamText({
      model: googleProvider('gemini-2.5-flash'), 
      system: mainAnswerPrompt,
      messages: [
        {
          role: 'user',
          content: parsedQuestion,
        },
      ],
    });

    // 4. Return the edge-compatible stream with robust fallback error handling using fullStream
    const encoder = new TextEncoder();
    const customStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result.fullStream) {
            if (chunk.type === 'text-delta') {
              controller.enqueue(encoder.encode(chunk.text));
            } else if (chunk.type === 'error') {
              console.error("Stream chunk error encountered:", chunk.error);
              const errorMessage = chunk.error instanceof Error ? chunk.error.message : String(chunk.error);
              const fallbackHTML = generateFallbackAnswer(parsedQuestion, finalResults, errorMessage);
              controller.enqueue(encoder.encode(fallbackHTML));
              break;
            }
          }
          controller.close();
        } catch (error: any) {
          console.error("Stream reader caught loop error, triggering fallback synthesis:", error);
          const fallbackHTML = generateFallbackAnswer(parsedQuestion, finalResults, error.message || "");
          controller.enqueue(encoder.encode(fallbackHTML));
          controller.close();
        }
      }
    });

    return new Response(customStream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked'
      }
    });
  } catch (error: any) {
    console.error('Critical Error in DevSeek Answer Loop:', error);
    const message = error instanceof Error ? error.message : 'An error occurred while generating the technical answer.';
    
    // Fallback: stream the beautifully formatted local synthesis directly to the UI
    const encoder = new TextEncoder();
    const fallbackHTML = generateFallbackAnswer(parsedQuestion, parsedSources, message);
    const fallbackStream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(fallbackHTML));
        controller.close();
      }
    });
    
    return new Response(fallbackStream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked'
      }
    });
  }
}

// Generates a beautiful HTML block representing a local search synthesis & API notice
function generateFallbackAnswer(question: string, sources: SearchResults[], errorMsg: string) {
  const noticeTitle = "Google Gemini API Notice";
  const noticeDesc = `An error occurred while communicating with the Google Gemini API: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-size: 13px; color: #e11d48;">${errorMsg}</code>.`;

  let sourcesHTML = "";
  if (sources && sources.length > 0) {
    sourcesHTML = `
      <h3 style="font-size: 18px; font-weight: 600; color: #0f172a; margin-top: 24px; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px;">
        📚 Synthesized Documentation Summary
      </h3>
      <p style="color: #334155; font-size: 15px; line-height: 1.6; margin-bottom: 16px;">
        DevSeek has compiled technical reference snippets directly from the search results to help address your query:
      </p>
      <ul style="list-style-type: none; padding-left: 0; margin-bottom: 24px;">
    `;

    sources.forEach((source, index) => {
      const cleanContent = source.content
        ? source.content.replace(/<[^>]*>/g, '').substring(0, 300).trim() + "..."
        : "No content snippet available.";

      sourcesHTML += `
        <li style="margin-bottom: 16px; border-left: 3px solid #14b8a6; padding-left: 12px;">
          <strong style="color: #0f172a; font-size: 15px;">
            ${source.title} 
            <a href="${source.url}" target="_blank" style="color: #0d9488; font-size: 12px; font-weight: normal; margin-left: 8px; text-decoration: underline;">
              [citation:${index}]
            </a>
          </strong>
          <p style="color: #475569; font-size: 14px; line-height: 1.5; margin-top: 4px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;">
            "${cleanContent}"
          </p>
        </li>
      `;
    });

    sourcesHTML += `</ul>`;
  } else {
    sourcesHTML = `
      <p style="color: #475569; font-size: 15px; line-height: 1.6; margin-top: 16px;">
        No local search sources were available to synthesize. Please verify your query or search settings.
      </p>
    `;
  }

  return `
    <div style="background: rgba(245, 158, 11, 0.06); border: 1px solid rgba(245, 158, 11, 0.25); padding: 18px; border-radius: 12px; margin-bottom: 20px; font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;">
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 20px;">⚠️</span>
        <strong style="color: #d97706; font-size: 16px; font-weight: 700;">
          ${noticeTitle}
        </strong>
      </div>
      <p style="color: #4b5563; font-size: 14px; line-height: 1.5; margin: 0;">
        ${noticeDesc}
      </p>
      <div style="margin-top: 12px; padding-top: 10px; border-top: 1px dashed rgba(245, 158, 11, 0.2); display: flex; align-items: center; gap: 6px;">
        <span style="display: inline-block; width: 6px; height: 6px; background-color: #10b981; border-radius: 50%;"></span>
        <span style="color: #059669; font-size: 12px; font-weight: 600; text-transform: uppercase; tracking-wider;">
          Local Synthesis Engine Active
        </span>
      </div>
    </div>
    
    <div style="font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; color: #1e293b;">
      <p style="font-size: 16px; font-weight: 500; color: #0f172a; line-height: 1.6; margin-bottom: 16px;">
        <strong>Query:</strong> <span style="font-style: italic; color: #334155;">"${question}"</span>
      </p>
      
      ${sourcesHTML}
      
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; margin-top: 20px; font-size: 13px; color: #64748b; line-height: 1.5;">
        <strong>Troubleshooting Tip:</strong> Once your API key is validated, the live Gemini AI stream will automatically resume.
      </div>
    </div>
  `;
}