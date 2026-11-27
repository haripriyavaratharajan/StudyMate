import React, { useState, useEffect } from 'react';
import { Layers, Sparkles, RotateCw, CheckCircle2, AlertCircle, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { getFlashcards, generateFlashcards, reviewFlashcard } from '../../services/api';

export const FlashcardsView = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [generating, setGenerating] = useState(false);

  // New deck parameters
  const [subjectName, setSubjectName] = useState('Design & Analysis of Algorithms');
  const [topic, setTopic] = useState('Dynamic Programming & Recurrences');

  const loadCards = async () => {
    try {
      setLoading(true);
      const res = await getFlashcards();
      if (res.success && res.data) {
        setCards(res.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCards();
  }, []);

  const handleReview = async (confidence) => {
    if (!cards[currentIndex]) return;
    const cardId = cards[currentIndex]._id;

    await reviewFlashcard(cardId, confidence);
    setIsFlipped(false);

    if (currentIndex < cards.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      loadCards();
      setCurrentIndex(0);
    }
  };

  const handleGenerate = async () => {
    try {
      setGenerating(true);
      const res = await generateFlashcards({ subjectName, topic, count: 4 });
      if (res.success) {
        loadCards();
      }
    } catch (e) {
      alert('Error generating cards: ' + e.message);
    } finally {
      setGenerating(false);
    }
  };

  const currentCard = cards[currentIndex];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-6 h-6 text-pink-500" />
            Active Recall & Spaced Repetition Decks
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Strengthen definitions, formulas, and theorems. Cards you find difficult are scheduled for more frequent review.
          </p>
        </div>

        <Button variant="secondary" icon={Sparkles} onClick={handleGenerate} isLoading={generating}>
          Generate New Deck
        </Button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-sm text-slate-500">Loading flashcards...</div>
      ) : cards.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <Layers className="w-12 h-12 text-pink-500 mx-auto" />
          <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
            No Flashcards in Queue
          </h3>
          <Button variant="primary" onClick={handleGenerate} isLoading={generating}>
            Generate Starter Flashcards
          </Button>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>
              Card {currentIndex + 1} of {cards.length}
            </span>
            <span className="font-mono text-violet-600 dark:text-violet-400">
              {currentCard?.subjectName}
            </span>
          </div>

          {/* Interactive Flip Card */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="min-h-[260px] p-8 rounded-3xl bg-white dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 shadow-xl cursor-pointer flex flex-col justify-between hover:border-violet-500 transition-all text-center select-none"
          >
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <span>{isFlipped ? 'ANSWER / THEOREM' : 'QUESTION / PROMPT'}</span>
              <span className="flex items-center gap-1 text-violet-500">
                <RotateCw className="w-3.5 h-3.5" /> Click to flip
              </span>
            </div>

            <div className="py-6 font-heading font-bold text-lg sm:text-xl text-slate-900 dark:text-white leading-relaxed">
              {isFlipped ? currentCard?.back : currentCard?.front}
            </div>

            <div className="text-[11px] text-slate-400 font-mono">
              Topic: {currentCard?.topic}
            </div>
          </div>

          {/* Rating Action Controls */}
          {isFlipped && (
            <div className="space-y-3 pt-2">
              <div className="text-center text-xs font-semibold text-slate-500">
                Rate your recall confidence for spaced scheduling:
              </div>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => handleReview('difficult')}
                  className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 font-bold text-xs hover:bg-red-100 transition-colors cursor-pointer"
                >
                  🔴 Difficult (Repeat Today)
                </button>
                <button
                  type="button"
                  onClick={() => handleReview('need_revision')}
                  className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-300 font-bold text-xs hover:bg-amber-100 transition-colors cursor-pointer"
                >
                  🟡 Need Revision (+1 Day)
                </button>
                <button
                  type="button"
                  onClick={() => handleReview('know_it')}
                  className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-bold text-xs hover:bg-emerald-100 transition-colors cursor-pointer"
                >
                  🟢 Know It (+3 Days)
                </button>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4">
            <Button
              variant="outline"
              size="sm"
              icon={ChevronLeft}
              disabled={currentIndex === 0}
              onClick={() => {
                setIsFlipped(false);
                setCurrentIndex((prev) => Math.max(0, prev - 1));
              }}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentIndex === cards.length - 1}
              onClick={() => {
                setIsFlipped(false);
                setCurrentIndex((prev) => Math.min(cards.length - 1, prev + 1));
              }}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlashcardsView;
