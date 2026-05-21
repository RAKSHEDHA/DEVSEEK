"use client";

import Answer from "@/components/Answer";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InputArea from "@/components/InputArea";
import SimilarTopics from "@/components/SimilarTopics";
import Sources from "@/components/Sources";
import Image from "next/image";
import { useRef, useState } from "react";
import { SearchResults } from "@/utils/sharedTypes";

export default function Home() {
  const [promptValue, setPromptValue] = useState("");
  const [question, setQuestion] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [sources, setSources] = useState<SearchResults[]>([]);
  const [isLoadingSources, setIsLoadingSources] = useState(false);
  const [answer, setAnswer] = useState("");
  const [similarQuestions, setSimilarQuestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const handleDisplayResult = async (newQuestion?: string) => {
    newQuestion = newQuestion || promptValue;
    
    setShowResult(true);
    setLoading(true);
    setQuestion(newQuestion);
    setPromptValue("");
    setErrorMsg(null); 
    setAnswer(""); 

    try {
      await handleSourcesAndAnswer(newQuestion);
    } catch (err: any) {
      console.error("Pipeline Failure:", err);
      setErrorMsg(err.message || "An unexpected error occurred while fetching the answer.");
    } finally {
      setLoading(false);
    }
  };

  async function handleSourcesAndAnswer(question: string) {
    setIsLoadingSources(true);
    let sourcesResponse = await fetch("/api/getSources", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question }),
    });
    
    let sourcesLocal: SearchResults[] = [];
    try {
      if (sourcesResponse.ok) {
        sourcesLocal = await sourcesResponse.json();
        setSources(sourcesLocal);
      } else {
        setSources([]);
        const errData = await sourcesResponse.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to fetch developer sources from Exa.");
      }
    } finally {
      setIsLoadingSources(false);
    }

    handleSimilarQuestions(question, sourcesLocal);

    const response = await fetch("/api/getAnswer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question, sources: sourcesLocal }),
    });

    if (!response.ok) {
      const contentType = response.headers.get('content-type') || '';
      const errData = contentType.includes('application/json')
        ? await response.json().catch(() => ({}))
        : { error: await response.text().catch(() => '') };
      throw new Error(errData.error || `Server Error: ${response.statusText}`);
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('No response body stream available.');
    }

    const decoder = new TextDecoder();
    let done = false;
    let accumulatedText = '';

    while (!done) {
      const { value, done: doneReading } = await reader.read();
      done = doneReading;
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      if (chunk) {
        accumulatedText += chunk;
        setAnswer(accumulatedText);
      }
    }
  }

  async function handleSimilarQuestions(question: string, sources: SearchResults[]) {
    try {
      let res = await fetch("/api/getSimilarQuestions", {
        method: "POST",
        body: JSON.stringify({ question, sources }),
      });
      if (res.ok) {
        let questions = await res.json();
        setSimilarQuestions(questions);
      }
    } catch (e) {
      console.error("Failed to fetch similar questions", e);
    }
  }

  const reset = () => {
    setShowResult(false);
    setPromptValue("");
    setQuestion("");
    setAnswer("");
    setSources([]);
    setSimilarQuestions([]);
    setErrorMsg(null);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-200 font-sans selection:bg-violet-500/30">
      <Header />
      
      <main className="flex-1 w-full px-4 pb-8 flex flex-col">
        {!showResult && (
          <Hero
            promptValue={promptValue}
            setPromptValue={setPromptValue}
            handleDisplayResult={handleDisplayResult}
          />
        )}

        {showResult && (
          <div className="flex w-full grow flex-col justify-between max-w-5xl mx-auto pt-8">
            <div className="w-full space-y-6">
              
              {/* Upgraded Question Header: Matches Answer.tsx and Sources.tsx styling */}
              <div className="flex w-full items-start gap-4 px-6 py-5 rounded-2xl border border-slate-800/60 bg-slate-900/40 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:border-violet-500/20">
                <div className="hidden sm:flex mt-0.5 shrink-0 items-center justify-center h-8 w-8 rounded-full bg-violet-500/10 border border-violet-500/20">
                  <Image
                    unoptimized
                    src={"/img/message-question-circle.svg"}
                    alt="message"
                    width={18}
                    height={18}
                    className="brightness-0 invert opacity-90" 
                  />
                </div>
                
                <div className="flex flex-col gap-1.5 grow">
                  <div className="flex items-center gap-2">
                    <Image
                      unoptimized
                      src={"/img/message-question-circle.svg"}
                      alt="message"
                      width={16}
                      height={16}
                      className="block sm:hidden brightness-0 invert opacity-80" 
                    />
                    <p className="font-bold tracking-widest uppercase text-violet-400 text-xs">
                      Query Parameters
                    </p>
                  </div>
                  <div className="font-mono text-slate-200 text-base md:text-lg leading-relaxed">
                    {question}
                  </div>
                </div>
              </div>
              
              {/* Error Boundary Display */}
              {errorMsg && (
                <div className="w-full p-5 bg-red-900/10 border border-red-500/20 rounded-2xl text-red-400 font-mono text-sm shadow-inner">
                  <span className="font-bold">Pipeline Error:</span> {errorMsg}
                </div>
              )}

              {/* Core Components */}
              {!errorMsg && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <Sources sources={sources} isLoading={isLoadingSources} />
                  <Answer answer={answer} />
                  
                  {!loading && similarQuestions.length > 0 && (
                    <SimilarTopics
                      similarQuestions={similarQuestions}
                      handleDisplayResult={handleDisplayResult}
                      reset={reset}
                    />
                  )}
                </div>
              )}

              <div className="pt-2" ref={chatContainerRef}></div>
            </div>

            {/* Bottom Input Area: Sticky to the bottom of the content area */}
            <div className="w-full mt-10 sticky bottom-4 z-40">
              <InputArea
                promptValue={promptValue}
                setPromptValue={setPromptValue}
                handleDisplayResult={handleDisplayResult}
                disabled={loading}
                reset={reset}
              />
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}