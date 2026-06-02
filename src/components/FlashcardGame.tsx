/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Flashcard } from '../types';
import { HelpCircle, RefreshCw, Star, Info, CheckCircle, ChevronLeft, ChevronRight, HelpCircle as HintIcon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FlashcardGameProps {
  cards: Flashcard[];
}

export default function FlashcardGame({ cards }: FlashcardGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [scores, setScores] = useState<{ correct: number; incorrect: number }>({ correct: 0, incorrect: 0 });
  const [completedCards, setCompletedCards] = useState<Record<string, 'correct' | 'incorrect'>>({});

  if (!cards || cards.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border-4 border-black shadow-hard-sm" dir="rtl">
        <p className="text-gray-900 text-sm font-black">مفيش أي كروت بصمجة جاهزة دلوقتي!</p>
      </div>
    );
  }

  const activeCard = cards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const markMemory = (type: 'correct' | 'incorrect') => {
    if (completedCards[activeCard.id]) return; // already cataloged
    
    setCompletedCards(prev => ({ ...prev, [activeCard.id]: type }));
    setScores(prev => ({
      ...prev,
      [type]: prev[type] + 1
    }));
    
    // Auto flip and go next with small delay or just stay flipped
    setTimeout(() => {
      handleNext();
    }, 1200);
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setScores({ correct: 0, incorrect: 0 });
    setCompletedCards({});
  };

  const totalAnswered = scores.correct + scores.incorrect;
  const progressPercent = Math.round((totalAnswered / cards.length) * 100);

  return (
    <div className="max-w-xl mx-auto space-y-6" dir="rtl">
      {/* Upper score and stats indicator */}
      <div className="bg-[#FDFCF8] p-4 rounded-xl border-4 border-black flex items-center justify-between shadow-hard-sm">
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[10px] text-gray-500 block uppercase tracking-wider font-black font-display">مستوى البصمجة</span>
            <span className="font-mono text-xs font-black text-gray-900">
              تم فحص {totalAnswered} من أصل {cards.length}
            </span>
          </div>
          
          <div className="w-24 bg-gray-200 h-3 rounded-full border border-black overflow-hidden">
            <div className="h-full bg-black transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>

        {/* Score tags */}
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 bg-green-500 text-white text-[10px] font-black rounded-sm border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
            حافظها 👍 ({scores.correct})
          </span>
          <span className="px-2.5 py-1 bg-red-500 text-white text-[10px] font-black rounded-sm border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
            ملخبط فيها 💔 ({scores.incorrect})
          </span>
        </div>
      </div>

      {/* Main flippable notebook card element */}
      <div className="relative h-[290px] w-full [perspective:1000px] select-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentIndex}-${isFlipped}`}
            initial={{ rotateY: isFlipped ? -90 : 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: isFlipped ? 90 : -90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsFlipped(!isFlipped)}
            className={`w-full h-full rounded-2xl border-4 border-black p-6 flex flex-col justify-between cursor-pointer shadow-hard-md relative overflow-hidden ${isFlipped ? 'bg-[#1A1A1A] text-white' : 'bg-[#FDFCF8] text-black notebook-paper'}`}
          >
            {/* Top Info Bar */}
            <div className="flex items-center justify-between w-full border-b-2 border-black pb-2 relative z-10" onClick={(e) => e.stopPropagation()}>
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-sm border ${isFlipped ? 'bg-amber-400 text-black border-black' : 'bg-[#FFD100] text-black border-black'}`}>
                📌 {activeCard.topicName}
              </span>
              <span className={`text-[10px] font-mono font-black ${isFlipped ? 'text-gray-300' : 'text-gray-900'}`}>
                كرت {currentIndex + 1} / {cards.length}
              </span>
            </div>

            {/* Inner Content Area */}
            <div className="flex-1 flex flex-col items-center justify-center p-4 relative z-10 text-center">
              {!isFlipped ? (
                // Question front page
                <div className="space-y-3">
                  <h4 className="text-gray-950 font-black text-sm sm:text-base font-display leading-relaxed">
                    {activeCard.question}
                  </h4>
                  <span className="text-[10px] text-black font-display font-black bg-[#FFD100] px-2.5 py-1 rounded-sm border border-black inline-block mt-2">
                    انقر فوق الكرت لعرض الإجابة السليمة 👇
                  </span>
                </div>
              ) : (
                // Answer back page
                <div className="space-y-3">
                  <span className="px-2.5 py-1 bg-green-500 text-white text-[10px] font-black rounded-sm border-2 border-black font-display inline-block">
                    الإجابة الصافية:
                  </span>
                  <p className="text-gray-100 font-sans font-bold text-xs sm:text-sm leading-relaxed max-w-sm">
                    {activeCard.answer}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Actions Area */}
            <div className="flex items-center justify-between pt-2 border-t-2 border-black relative z-10" onClick={(e) => e.stopPropagation()}>
              {!isFlipped ? (
                // Hint display if any
                activeCard.hint ? (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setShowHint(!showHint)}
                      className="px-2 py-1 bg-white hover:bg-[#FFD100] text-black text-[10px] rounded-sm font-black transition flex items-center gap-1 border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                    >
                      <HintIcon className="w-3 h-3 text-black" />
                      {showHint ? 'إخفاء الغشية' : 'نكشة غش للمساعدة 😂'}
                    </button>
                    {showHint && (
                      <span className="text-[10px] text-gray-950 bg-amber-100 border border-amber-300 font-bold italic font-sans max-w-[200px] truncate-2-lines px-2 py-1 rounded">
                        {activeCard.hint}
                      </span>
                    )}
                  </div>
                ) : (
                  <div></div>
                )
              ) : (
                // Rate panel on flipped side
                <div className="flex items-center gap-1.5 w-full justify-between">
                  {completedCards[activeCard.id] ? (
                    <span className="text-[10px] text-green-400 font-black flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" />
                      تم تسجيل التقييم!
                    </span>
                  ) : (
                    <>
                      <button
                        onClick={() => markMemory('incorrect')}
                        className="flex-1 py-1 px-2 bg-red-500 hover:bg-white hover:text-black border-2 border-black rounded-lg text-[10px] font-black transition flex items-center gap-1 justify-center cursor-pointer shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] text-white"
                      >
                        💔 محتاجة مراجعة
                      </button>
                      <button
                        onClick={() => markMemory('correct')}
                        className="flex-1 py-1 px-2 bg-green-500 hover:bg-white hover:text-black border-2 border-black rounded-lg text-[10px] font-black transition flex items-center gap-1 justify-center cursor-pointer shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] text-white"
                      >
                        👍 حافظها صم
                      </button>
                    </>
                  )}
                  <span className="text-[9px] text-[#FFD100] font-black mr-2">
                    (انقر للرجوع للسؤال)
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide / Card carousel arrows */}
      <div className="flex items-center justify-between gap-4 mt-4">
        <button
          onClick={handlePrev}
          className="p-2.5 bg-white rounded-full border-2 border-black hover:bg-[#FFD100] active:scale-90 transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 text-black stroke-[3]" />
        </button>

        <button
          onClick={resetGame}
          className="px-4 py-2 bg-black hover:bg-white text-[#FFD100] hover:text-black hover:scale-105 active:scale-95 text-xs font-black rounded-lg border-2 border-black shadow-hard-sm transition flex items-center gap-1 cursor-pointer"
        >
          <RefreshCw className="w-3 h-3 stroke-[2.5]" />
          ابدأ التسميع السريع من جديد
        </button>

        <button
          onClick={handleNext}
          className="p-2.5 bg-white rounded-full border-2 border-black hover:bg-[#FFD100] active:scale-90 transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 text-black stroke-[3]" />
        </button>
      </div>
    </div>
  );
}
