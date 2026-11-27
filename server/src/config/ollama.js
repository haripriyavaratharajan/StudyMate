export const OLLAMA_CONFIG = {
  baseUrl: process.env.OLLAMA_URL || 'http://localhost:11434',
  model: process.env.OLLAMA_MODEL || 'llama3.1',
  embedModel: process.env.OLLAMA_EMBED_MODEL || 'nomic-embed-text',
  timeoutMs: parseInt(process.env.OLLAMA_TIMEOUT_MS || '60000', 10),
  // System parameters tuned for 8 GB RAM laptop:
  // Low num_ctx (e.g., 2048-4096) keeps memory footprint light
  // Temperature 0.6 balances academic accuracy with natural explanations
  options: {
    num_ctx: 4096,
    temperature: 0.6,
    top_p: 0.9,
  },
};
