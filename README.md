<a href="">
  <img alt="Dev Seek" src="./public/og-image.jpeg">
  <h1 align="center">DevSeek</h1>
</a>

<p align="center">
  An open source AI search engine. Powered by Google Gemini.
</p>

> If you want to learn how to build this, check out [**the tutorial**]()!

# DevSeek

**Engineering Intelligence Engine**

DevSeek is a specialized, multi-agent search and synthesis engine engineered exclusively for software development and technical research. By implementing a custom Retrieval-Augmented Generation (RAG) architecture, DevSeek bypasses low-signal search engine optimization (SEO) content and directly queries authoritative developer domains, streaming highly technical, context-aware responses within a localized environment.

---

### System Architecture and Technical Stack

**Frontend & Client Infrastructure**

* **Framework:** Next.js (App Router)
* **UI/Styling:** Tailwind CSS (Custom dark-mode UI library)
* **Client Telemetry:** Plausible Analytics (Privacy-compliant usage tracking)

**Inference & Retrieval Pipeline**

* **LLM Orchestration:** Google Gemini 1.5 Flash (Optimized for high-throughput streaming and complex context synthesis)
* **Semantic Search:** Exa AI (Neural search optimized for repositories, documentation, and technical forums)
* **Observability & Auditing:** Helicone (LLM request telemetry, latency monitoring, and cost attribution)

---

### Core Execution Pipeline

DevSeek operates on a parallelized Multi-Agent RAG architecture designed for sub-second time-to-first-token (TTFT):

1. **Query Resolution:** The system ingests and sanitizes complex engineering queries from the client interface.
2. **Semantic Retrieval:** A request is dispatched to the Exa AI neural search API, applying strict domain filtering (e.g., `github.com`, `developer.mozilla.org`, `dev.to`) to extract the top six high-signal documents.
3. **Synthesis Stream:** The retrieved context and sanitized prompt are injected into Google Gemini 1.5 Flash. The model processes the context and streams a formatted, markdown-compliant technical resolution directly to the client.
4. **Asynchronous Sub-routines:** Concurrently, a secondary background agent evaluates the ingested context to generate three advanced technical follow-up vectors, facilitating deeper exploration without blocking the primary synthesis stream.

---

### Local Environment Setup

To initialize the development environment, valid API credentials for the designated LLM and search providers are required.

**Prerequisites**

* Node.js (v18.x or higher recommended)
* API Credentials for [Google AI Studio](https://aistudio.google.com/) (Gemini)
* API Credentials for [Exa AI](https://exa.ai/)
* (Optional) API Credentials for [Helicone](https://www.helicone.ai/)

**Installation Procedures**

1. Clone the repository to your local machine.
2. Navigate to the project root and duplicate the environment template:
```bash
cp .env.example .env.local

```


3. Inject your API keys into `.env.local`:
```env
GEMINI_API_KEY="your_google_ai_key"
EXA_API_KEY="your_exa_api_key"
HELICONE_API_KEY="your_helicone_key" # Optional

```


4. Install dependencies:
```bash
npm install

```


5. Initialize the local development server:
```bash
npm run dev

```


6. Access the application at `http://localhost:3000`.

---

### Engineering Roadmap

**Phase 1: Performance & Infrastructure**

* **Token Optimization Engine:** Implement an intelligent truncation algorithm to dynamically prune document context, optimizing latency and preventing context-window overflow.
* **Custom Embeddings & Re-ranking:** Integrate a cross-encoder model to re-rank Exa search results based on exact semantic relevance prior to LLM injection.
* **Global Rate Limiting:** Deploy Upstash Redis for edge-based rate limiting to prevent API exhaustion and abuse.

**Phase 2: Feature Development**

* **Stateful Sessions:** Integrate Clerk for enterprise-grade authentication and PostgreSQL/Prisma to persist chat history and user session data.
* **Code Sandbox Integration:** Architect a bridge allowing generated code blocks to be instantiated directly in cloud environments (e.g., CodeSandbox, StackBlitz).
* **Client UX Refinement:** Implement an intersection observer for smooth, automatic bottom-scrolling during the active stream state on mobile viewports.

---

### Architectural References

The design and system architecture of DevSeek draw heavily on the principles established by leading technical search and IDE tools, notably:

* Phind
* Cursor IDE
* Perplexity AI