import { OLLAMA_CONFIG } from '../config/ollama.js';

class OllamaService {
  constructor() {
    this.baseUrl = OLLAMA_CONFIG.baseUrl;
    this.defaultModel = OLLAMA_CONFIG.model;
    this.embedModel = OLLAMA_CONFIG.embedModel;
    this.timeoutMs = OLLAMA_CONFIG.timeoutMs;
    this.options = OLLAMA_CONFIG.options;
  }

  async checkHealth() {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);

      const response = await fetch(`${this.baseUrl}/api/tags`, {
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!response.ok) {
        return { available: false, error: `Ollama returned status ${response.status}` };
      }

      const data = await response.json();
      const modelNames = (data.models || []).map((m) => m.name);
      const hasLlama = modelNames.some((n) => n.includes('llama3.1'));
      const hasEmbed = modelNames.some((n) => n.includes('nomic-embed-text'));

      return {
        available: true,
        baseUrl: this.baseUrl,
        activeModel: this.defaultModel,
        models: modelNames,
        hasLlama,
        hasEmbed,
      };
    } catch (error) {
      return {
        available: false,
        baseUrl: this.baseUrl,
        error: error.name === 'AbortError' ? 'Ollama connection timed out (5s)' : error.message,
      };
    }
  }

  buildSystemPrompt({ difficulty = 'standard', subject = 'General Academics', retrievedContext = '' }) {
    const difficultyGuide = {
      simple: `Explain in simple, friendly, intuitive language. Use relatable real-world analogies, straightforward examples, and avoid overly dense jargon. Highlight the core takeaway clearly.`,
      standard: `Provide a balanced undergraduate-level academic explanation. Use correct discipline terminology, clear structured bullet points, practical examples, and conceptual definitions suitable for university study.`,
      'in-depth': `Provide a rigorous, comprehensive academic breakdown. Include theoretical foundations, technical/mathematical formulations where applicable, architectural/structural nuances, exam-relevant depth, and edge cases.`,
    };

    let prompt = `You are Study Mate, an elite, supportive, and knowledgeable AI Personal Study Tutor for college and university students across all academic disciplines.

ACADEMIC CONTEXT:
- Target Subject: ${subject}
- Explanation Difficulty: ${difficulty.toUpperCase()}
- Pedagogical Directives: ${difficultyGuide[difficulty] || difficultyGuide.standard}

CORE OPERATING PRINCIPLES:
1. Always be academically accurate, clear, and encouraging.
2. Structure your answers cleanly using Markdown: bold key terms, bullet points for lists, and math/code blocks where appropriate.
3. Give concrete, memorable examples relevant to the discipline.
4. Provide a quick "Key Takeaway" or "Exam Tip" at the end of comprehensive explanations.`;

    if (retrievedContext && retrievedContext.trim().length > 0) {
      prompt += `\n\nRETRIEVED STUDENT NOTES & SYLLABUS MATERIALS:
${retrievedContext}

MANDATORY CITATION & ACCURACY RULES:
1. Ground your explanation in the retrieved student notes provided above.
2. Explicitly cite the source document and page/slide: e.g. [Source: {fileName}, Page {pageNumber}].
3. Distinguish note-based facts from general knowledge. If the uploaded notes do not cover the question, clearly state: "This topic was not found in your uploaded notes, but here is the general academic explanation: ...".`;
    }

    return prompt;
  }

  async generateChat({ messages, difficulty = 'standard', subject = 'General Academics', retrievedContext = '', model = null }) {
    const targetModel = model || this.defaultModel;
    const systemPrompt = this.buildSystemPrompt({ difficulty, subject, retrievedContext });

    const formattedMessages = [
      { role: 'system', content: systemPrompt },
      ...messages.map((m) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.content,
      })),
    ];

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(`${this.baseUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: targetModel,
          messages: formattedMessages,
          stream: false,
          options: this.options,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Ollama API error (${response.status}): ${errorText}`);
      }

      const data = await response.json();
      return {
        content: data.message?.content || '',
        model: data.model,
        totalDuration: data.total_duration,
        evalCount: data.eval_count,
        promptEvalCount: data.prompt_eval_count,
      };
    } catch (error) {
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error(`Ollama request timed out after ${this.timeoutMs / 1000}s. Your 8 GB RAM laptop might be processing heavily.`);
      }
      throw error;
    }
  }

  async streamChat({ messages, difficulty = 'standard', subject = 'General Academics', retrievedContext = '', model = null, res }) {
    const targetModel = model || this.defaultModel;
    const systemPrompt = this.buildSystemPrompt({ difficulty, subject, retrievedContext });

    const formattedMessages = [
      { role: 'system', content: systemPrompt },
      ...messages.map((m) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.content,
      })),
    ];

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(`${this.baseUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: targetModel,
          messages: formattedMessages,
          stream: true,
          options: this.options,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Ollama stream error (${response.status}): ${errorText}`);
      }

      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const rawChunk = decoder.decode(value, { stream: true });
        const lines = rawChunk.split('\n').filter((l) => l.trim() !== '');

        for (const line of lines) {
          try {
            const parsed = JSON.parse(line);
            const content = parsed.message?.content || '';
            const isDone = parsed.done;
            res.write(`data: ${JSON.stringify({ content, done: isDone })}\n\n`);
          } catch (parseError) {}
        }
      }

      res.write('data: [DONE]\n\n');
      res.end();
    } catch (error) {
      clearTimeout(timeout);
      if (!res.headersSent) {
        res.status(500).json({ error: error.message });
      } else {
        res.write(`data: ${JSON.stringify({ error: error.message, done: true })}\n\n`);
        res.end();
      }
    }
  }
}

export const ollamaService = new OllamaService();
export default ollamaService;
