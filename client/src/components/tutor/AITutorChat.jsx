import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  Trash2,
  BookOpen,
  GraduationCap,
  Copy,
  Check,
  AlertCircle,
  Clock,
  Layers,
  ChevronDown,
  RotateCcw,
} from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { sendAIMessage } from '../../services/api';

export const AITutorChat = ({ initialSubject = 'Computer Science & Engineering' }) => {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hello! I am **Study Mate**, your personal AI Study Tutor. 

I'm connected to your local **Ollama Llama 3.1** model. You can ask me to:
- **Explain complex topics** with real-world analogies
- **Derive formulas** step-by-step
- **Compare concepts** (e.g. Process vs Thread, 2-Stroke vs 4-Stroke)
- **Break down exam questions** into 2-mark or 16-mark structures

Choose your subject and difficulty level above to customize how I respond!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [difficulty, setDifficulty] = useState('standard'); // 'simple' | 'standard' | 'in-depth'
  const [subject, setSubject] = useState(initialSubject);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const subjectsList = [
    'Computer Science & Engineering',
    'Electronics & Communication (ECE)',
    'Electrical & Electronics (EEE)',
    'Mechanical Engineering',
    'Civil Engineering',
    'AI & Data Science',
    'Business & Management Studies',
    'Applied Sciences & Mathematics',
  ];

  const suggestedPrompts = [
    { label: 'Explain BFS vs DFS with time complexity', subject: 'Computer Science & Engineering' },
    { label: 'How does Carnot Cycle achieve theoretical max efficiency?', subject: 'Mechanical Engineering' },
    { label: 'Explain Routh-Hurwitz Stability Criterion simply', subject: 'Electrical & Electronics (EEE)' },
    { label: 'Differentiate between 2NF and 3NF with an example', subject: 'Computer Science & Engineering' },
    { label: 'Derive Bernoulli’s Equation for steady flow', subject: 'Civil Engineering' },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (textToSend = null) => {
    const text = textToSend || input;
    if (!text.trim() || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setError(null);
    setIsLoading(true);

    try {
      // Build conversation history payload (only role and content)
      const apiMessages = newMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await sendAIMessage({
        messages: apiMessages,
        difficulty,
        subject,
      });

      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.content,
        meta: response.meta,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError(err.message || 'Failed to communicate with local Ollama service.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (id, content) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClear = () => {
    if (window.confirm('Clear current study conversation?')) {
      setMessages([
        {
          id: 'welcome-reset',
          role: 'assistant',
          content: `Study session reset. Ask any question in **${subject}** at **${difficulty.toUpperCase()}** difficulty!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setError(null);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
      {/* Top Session Toolbar */}
      <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center text-white shadow-sm shadow-violet-900/20">
            <Sparkles className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                AI Study Tutor
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse"></span>
                Ollama Llama 3.1
              </span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Personalized Socratic Dialogue
            </span>
          </div>
        </div>

        {/* Controls: Subject & Difficulty */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Subject Selector */}
          <div className="relative">
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="text-xs font-medium pl-3 pr-8 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-violet-500 cursor-pointer"
            >
              {subjectsList.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Toggle */}
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-0.5">
            {[
              { id: 'simple', label: 'Simple' },
              { id: 'standard', label: 'Standard' },
              { id: 'in-depth', label: 'In-Depth' },
            ].map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setDifficulty(lvl.id)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  difficulty === lvl.id
                    ? 'bg-violet-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          {/* Reset button */}
          <button
            type="button"
            onClick={handleClear}
            title="Clear Chat"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Suggested Prompt Pills (Only when starting or few messages) */}
      {messages.length <= 2 && (
        <div className="px-5 py-3 bg-violet-50/50 dark:bg-slate-900/30 border-b border-slate-100 dark:border-slate-800/80">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Recommended Study Prompts:
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {suggestedPrompts.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setSubject(item.subject);
                  handleSend(item.label);
                }}
                className="text-xs px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 whitespace-nowrap transition-colors cursor-pointer shadow-2xs"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white shadow-xs ${
                  isUser
                    ? 'bg-slate-800 dark:bg-slate-700'
                    : 'bg-gradient-to-tr from-violet-600 to-indigo-600'
                }`}
              >
                {isUser ? (
                  <GraduationCap className="w-4 h-4" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-300" />
                )}
              </div>

              {/* Message Bubble */}
              <div className={`max-w-[85%] sm:max-w-[78%] space-y-1`}>
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed shadow-xs ${
                    isUser
                      ? 'bg-slate-900 text-white rounded-tr-xs'
                      : 'bg-neutral-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-800 rounded-tl-xs'
                  }`}
                >
                  <div className="whitespace-pre-wrap font-sans">{msg.content}</div>

                  {msg.meta && (
                    <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Model: {msg.meta.model}</span>
                      <span>Evaluated tokens: {msg.meta.evalCount || 'N/A'}</span>
                    </div>
                  )}
                </div>

                {/* Footer timestamp and copy */}
                <div
                  className={`flex items-center gap-2 px-1 text-[11px] text-slate-400 ${
                    isUser ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  {!isUser && (
                    <button
                      type="button"
                      onClick={() => handleCopy(msg.id, msg.content)}
                      className="hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer flex items-center gap-1"
                      title="Copy response"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span className="text-emerald-500 text-[10px]">Copied</span>
                        </>
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-violet-600 flex items-center justify-center text-white shrink-0 shadow-xs">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
            </div>
            <div className="p-4 rounded-2xl rounded-tl-xs bg-neutral-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-sm flex items-center gap-3">
              <div className="flex space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-violet-500 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-violet-500 animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 rounded-full bg-violet-500 animate-bounce [animation-delay:0.4s]"></div>
              </div>
              <span className="text-xs font-medium">Study Mate is formulating your explanation...</span>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
            <div className="flex-1">
              <strong>Study Mate Assistant Notice:</strong> {error}
            </div>
            <button
              type="button"
              onClick={() => handleSend()}
              className="px-2.5 py-1 rounded bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-xs font-semibold cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-end gap-2"
        >
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder={`Ask a question in ${subject} (${difficulty} level)...`}
              className="w-full resize-none p-3 rounded-xl bg-neutral-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all font-sans"
            />
          </div>

          <Button
            type="submit"
            disabled={!input.trim() || isLoading}
            isLoading={isLoading}
            variant="primary"
            icon={Send}
            className="h-12 px-5 shrink-0"
          >
            Ask
          </Button>
        </form>

        <div className="flex items-center justify-between mt-2 text-[11px] text-slate-400 px-1">
          <span>Press Enter to send, Shift+Enter for newline</span>
          <span className="flex items-center gap-1 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Private Local Inference
          </span>
        </div>
      </div>
    </div>
  );
};

export default AITutorChat;
