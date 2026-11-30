import analyze from './api/analyze.js';

const maxBodyBytes = 3_600_000;

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/analyze') {
      return env.ASSETS.fetch(request);
    }

    const headers = new Headers();
    let status = 200;
    const response = {
      setHeader(name, value) { headers.set(name, value); },
      status(code) { status = code; return this; },
      json(value) {
        return Response.json(value, { status, headers });
      }
    };

    let body;
    if (request.method === 'POST' && request.body) {
      const reader = request.body.getReader();
      const decoder = new TextDecoder();
      let size = 0;
      body = '';
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          size += value.byteLength;
          if (size > maxBodyBytes) {
            await reader.cancel();
            return Response.json({ error: 'Request is too large.' }, { status: 413 });
          }
          body += decoder.decode(value, { stream: true });
        }
        body += decoder.decode();
      } catch {
        return Response.json({ error: 'Could not read request body.' }, { status: 400 });
      } finally {
        reader.releaseLock();
      }
    }
    return analyze({ method: request.method, body }, response, env);
  }
};
