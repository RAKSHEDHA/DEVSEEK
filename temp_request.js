const fetch = globalThis.fetch || require('node-fetch');

(async () => {
  try {
    const query = 'How to use the React useEffect cleanup function?';
    
    // 1. Fetch sources from Exa with developer filters
    console.log('Fetching sources for:', query);
    const sourcesRes = await fetch('http://127.0.0.1:3000/api/getSources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: query }),
    });

    console.log('Sources status:', sourcesRes.status);
    const sources = await sourcesRes.json();
    console.log('Retrieved sources:', sources.map(s => s.url));

    // 2. Fetch technical answer from Gemini based on retrieved sources
    console.log('\nFetching technical answer...');
    const answerRes = await fetch('http://127.0.0.1:3000/api/getAnswer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        question: query, 
        sources: sources 
      }),
    });

    console.log('Answer status:', answerRes.status);
    const text = await answerRes.text();
    console.log('Answer content:\n', text);
  } catch (error) {
    console.error('ERROR', error);
  }
})();
