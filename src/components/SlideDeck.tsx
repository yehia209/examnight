/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Topic, Slide } from '../types';
import { ChevronLeft, ChevronRight, Calculator, CheckSquare, Flame, AlertTriangle, BookOpen, MessageSquare, Compass, Info, CheckCircle, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SlideDeckProps {
  topics: Topic[];
  activeTopicId: string;
}

export default function SlideDeck({ topics, activeTopicId }: SlideDeckProps) {
  // Find current topic
  const activeTopic = topics.find(t => t.id === activeTopicId) || topics[0];
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState<Record<string, boolean>>({});

  if (!activeTopic) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border-4 border-black shadow-hard-sm" dir="rtl">
        <p className="text-gray-900 text-sm font-black">مفيش أي مواضيع جاهزة دلوقتي!</p>
      </div>
    );
  }

  const slides = activeTopic.slides || [];
  const activeSlide = slides[activeSlideIndex];

  const handleNext = () => {
    setActiveSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const toggleAnswer = (slideId: string) => {
    setShowAnswer(prev => ({ ...prev, [slideId]: !prev[slideId] }));
  };

  const getPriorityBadge = (prio: 'High' | 'Medium' | 'Low') => {
    switch (prio) {
      case 'High':
        return 'bg-red-500 text-white border-black';
      case 'Medium':
        return 'bg-[#FFD100] text-black border-black';
      case 'Low':
        return 'bg-white text-slate-800 border-black';
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Slide Navigation Top bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-xl border-4 border-black shadow-hard-sm">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-[#FFD100] bg-black px-2 py-0.5 rounded-sm block w-max font-display">الموضوع الحالي</span>
          <h4 className="font-black text-gray-950 text-base font-display mt-1">{activeTopic.name}</h4>
        </div>

        {slides.length > 1 && (
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="p-1.5 bg-white hover:bg-[#FFD100] active:bg-[#FFD100] rounded-lg text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
            <span className="font-mono text-xs font-black text-gray-950 px-2 py-1 bg-gray-100 rounded border-2 border-black">
              السلايد {activeSlideIndex + 1} من {slides.length}
            </span>
            <button
              onClick={handleNext}
              className="p-1.5 bg-white hover:bg-[#FFD100] active:bg-[#FFD100] rounded-lg text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide?.id || activeSlideIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          {activeSlide ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Notebook Sheet (70% weight) */}
              <div className="lg:col-span-2 bg-[#FDFCF8] rounded-2xl border-4 border-black shadow-hard-md p-6 sm:p-8 space-y-6 relative overflow-hidden">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[9px] bg-black text-[#FFD100] border-2 border-black px-2.5 py-0.5 rounded-sm font-black tracking-wider">
                      ACADEMIC SLIDE
                    </span>
                    <span className={`px-2.5 py-1 rounded-sm text-[10px] font-black border-2 uppercase tracking-wide font-display flex items-center gap-1 ${getPriorityBadge(activeSlide.priority)}`}>
                      <Flame className="w-3.5 h-3.5 fill-current" />
                      {activeSlide.priority} Priority
                    </span>
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl font-black text-gray-950 font-display">
                    {activeSlide.title}
                  </h3>
                </div>

                {/* الفكرة الأساسية بالعامية (Egyptian slang) */}
                <div className="p-5 bg-[#FFD100]/15 rounded-xl border-2 border-black shadow-hard-sm space-y-2 relative">
                  <div className="absolute top-2 left-2 text-3xl opacity-10 font-bold select-none rotate-12">بصمج</div>
                  <span className="text-gray-950 font-black text-xs flex items-center gap-1 font-display">
                    💡 الفكرة الأساسية بالبلدي:
                  </span>
                  <p className="text-gray-900 text-xs sm:text-base leading-relaxed font-bold italic pr-2 border-r-4 border-[#FFD100]">
                    &ldquo;{activeSlide.idea}&rdquo;
                  </p>
                </div>

                {/* شرح سريع جداً */}
                <div className="space-y-2">
                  <h5 className="text-sm font-black italic underline decoration-[#FFD100] decoration-4 font-display flex items-center gap-1">
                    <BookOpen className="w-4 h-4 text-slate-900 stroke-[2.5]" />
                    المخلص السريع (ممنوع الرغي الأكاديمي!)
                  </h5>
                  <p className="text-gray-800 text-xs sm:text-sm leading-relaxed pr-2 font-display font-bold">
                    {activeSlide.summary}
                  </p>
                </div>

                {/* Formulas Handling */}
                {activeSlide.formula && (
                  <div className="p-5 bg-black text-white rounded-xl border-2 border-black space-y-3 shadow-hard-sm">
                    <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                      <span className="text-[10px] bg-[#FFD100] text-black font-black px-2.5 py-1 rounded-sm uppercase tracking-wider font-display">
                        📌 Formula Equation
                      </span>
                      <Calculator className="w-4 h-4 text-[#FFD100]" />
                    </div>
                    
                    <div className="text-center py-2 font-mono text-base md:text-xl font-black text-[#FFD100]">
                      {activeSlide.formula.equation}
                    </div>

                    <div className="text-xs space-y-2 pt-2 border-t border-gray-800 font-bold">
                      <p>
                        <strong className="text-[#FFD100]">معناها ببصمجة:</strong> {activeSlide.formula.meaning}
                      </p>
                      <p>
                        <strong className="text-cyan-400 font-sans">إمتى تجري عليها؟</strong> {activeSlide.formula.whenToUse}
                      </p>
                      <p>
                        <strong className="text-emerald-400 font-sans">مثال ع السريع:</strong> {activeSlide.formula.quickExample}
                      </p>
                      <p className="text-rose-400 bg-rose-950/40 p-2 rounded-lg border border-rose-950/30 text-[11px] leading-relaxed font-sans">
                        ⚠️ <strong>غلطة مشهورة:</strong> {activeSlide.formula.commonMistake}
                      </p>
                    </div>
                  </div>
                )}

                {/* Comparison Layout */}
                {activeSlide.comparisonTable && (
                  <div className="p-4 bg-white rounded-xl border-2 border-black shadow-hard-sm space-y-3 overflow-x-auto">
                    <div className="text-xs font-black text-gray-950 tracking-tight font-display border-b-2 border-black pb-1.5 flex items-center gap-1">
                      📊 مقارنة ليلة الامتحان (المهمة صم!)
                    </div>
                    
                    <table className="w-full text-right text-xs border-collapse min-w-[340px]">
                      <thead>
                        <tr className="border-b-2 border-black text-gray-950 font-display">
                          <th className="py-2 px-1 font-black">{activeSlide.comparisonTable.headers[0]}</th>
                          <th className="py-2 px-1 font-black text-blue-700">{activeSlide.comparisonTable.headers[1]}</th>
                          <th className="py-2 px-1 font-black text-indigo-700">{activeSlide.comparisonTable.headers[2]}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 font-sans font-bold text-gray-800">
                        {activeSlide.comparisonTable.rows.map((row, idx) => (
                          <tr key={idx} className="hover:bg-gray-100/50 transition-colors">
                            <td className="py-2 px-1 font-black text-gray-950">{row.key}</td>
                            <td className="py-2 px-1 text-blue-900">{row.values[0]}</td>
                            <td className="py-2 px-1 text-indigo-900">{row.values[1]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <div className="bg-[#FFD100]/20 p-2.5 rounded-lg border-2 border-black text-[11px] text-black leading-relaxed font-bold">
                      💡 <strong>تريكة حفظ المقارنة دي:</strong> {activeSlide.comparisonTable.easyMemorizeTip}
                    </div>
                  </div>
                )}

                {/* Process Steps Pipeline Layout */}
                {activeSlide.processSteps && activeSlide.processSteps.length > 0 && (
                  <div className="space-y-3">
                    <span className="text-xs font-black text-gray-900 font-display block">
                      ⚙️ تسلسل الخطوات بالترتيب (ممنوع تلخبطهم!)
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activeSlide.processSteps.map((step, idx) => (
                        <div key={idx} className="bg-white border-2 border-black p-3.5 rounded-xl text-center space-y-1 relative shadow-hard-sm">
                          <span className="w-6 h-6 text-xs font-black bg-black text-[#FFD100] rounded-full flex items-center justify-center mx-auto border border-black">
                            {idx + 1}
                          </span>
                          <p className="text-xs font-bold text-gray-900 font-sans">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* أهم نقاط الامتحان */}
                {activeSlide.examPoints && activeSlide.examPoints.length > 0 && (
                  <div className="space-y-2 pt-4 border-t-2 border-black">
                    <h5 className="font-black text-gray-900 text-xs sm:text-sm font-display flex items-center gap-1">
                      <CheckSquare className="w-4 h-4 text-black stroke-[2.5]" />
                      أهم نقاط درك الإجابة في ورقة الإجابة:
                    </h5>
                    
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs leading-relaxed text-gray-900 font-bold pr-2">
                      {activeSlide.examPoints.map((pt, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 p-2 bg-white border-2 border-black rounded-lg">
                          <span className="text-green-600 font-black">✔</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Right Column: Mini Notebook panel with Must memorise, Common errors, Expected Q (30% weight) */}
              <div className="space-y-6">
                {/* لازم أفهم ولازم أحفظ */}
                <div className="bg-white p-6 rounded-xl border-4 border-black shadow-hard-sm space-y-4">
                  <div className="flex items-center gap-1 border-b-2 border-black pb-2">
                    <CheckCircle className="w-4 h-4 text-green-600 stroke-[2.5]" />
                    <h5 className="font-black text-xs text-gray-950 font-display uppercase tracking-tight">ما يجب حفظه وفهمه</h5>
                  </div>

                  {activeSlide.mustUnderstand && activeSlide.mustUnderstand.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[10px] text-white bg-black font-black px-1.5 py-0.5 rounded-sm">لازم أفهم</span>
                      <ul className="text-[11px] space-y-1.5 list-disc pr-4 text-gray-800 font-bold leading-relaxed">
                        {activeSlide.mustUnderstand.map((u, i) => <li key={i}>{u}</li>)}
                      </ul>
                    </div>
                  )}

                  {activeSlide.mustMemorize && activeSlide.mustMemorize.length > 0 && (
                    <div className="space-y-1 pt-2">
                      <span className="text-[10px] text-black bg-[#FFD100] font-black px-1.5 py-0.5 rounded-sm">لازم أحفظ صم</span>
                      <ul className="text-[11px] space-y-1.5 list-disc pr-4 text-gray-800 font-bold leading-relaxed">
                        {activeSlide.mustMemorize.map((m, i) => <li key={i}><strong>{m}</strong></li>)}
                      </ul>
                    </div>
                  )}
                </div>

                {/* أخطاء شائعة (Common Mistakes Alert) */}
                {activeSlide.commonMistakes && activeSlide.commonMistakes.length > 0 && (
                  <div className="bg-red-50 border-4 border-red-500 p-5 rounded-xl space-y-2 text-xs shadow-hard-sm">
                    <span className="flex items-center gap-1 text-red-700 font-black font-display">
                      <AlertTriangle className="w-4 h-4 text-red-500 fill-red-100" />
                      أخطاء شائعة (أوعى تترزع هنا 😂!):
                    </span>
                    <ul className="space-y-2 text-red-950 pr-2 font-bold leading-relaxed text-[11px]">
                      {activeSlide.commonMistakes.map((mis, i) => (
                        <li key={i} className="flex items-start gap-1 p-1 bg-white border border-red-300 rounded-lg">
                          <span className="text-red-600">⚠</span>
                          <p>{mis}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* سؤال متوقع + إجابة (Accordion collapse/flip) */}
                {activeSlide.expectedQuestion && (
                  <div className="bg-black text-white p-5 rounded-xl border-2 border-black space-y-3 shadow-hard-sm">
                    <span className="px-2 py-0.5 bg-[#FFD100] text-black text-[9px] font-black rounded-sm uppercase tracking-wider font-display">
                      ❓ سؤال كلاسيكي متكرر
                    </span>
                    <h5 className="font-extrabold text-sm leading-snug font-display">
                      {activeSlide.expectedQuestion}
                    </h5>

                    <button
                      onClick={() => toggleAnswer(activeSlide.id)}
                      className="w-full py-2 bg-[#FFD100] hover:bg-white text-black hover:text-black hover:scale-[1.02] active:scale-95 text-[11px] font-black rounded-lg transition border-2 border-black shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]"
                    >
                      {showAnswer[activeSlide.id] ? 'إخفاء الإجابة النموذجية ✖' : 'إجابة عيون الدكتور النموذجية 👀'}
                    </button>

                    {showAnswer[activeSlide.id] && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-3 bg-gray-900 text-xs text-gray-100 leading-relaxed rounded-lg border border-gray-800 font-sans font-medium"
                      >
                        {activeSlide.modelAnswer}
                      </motion.div>
                    )}
                  </div>
                )}

                {/* ملخص الـ 30 ثانية */}
                {activeSlide.review30s && (
                  <div className="bg-[#FFD100]/25 p-4 rounded-xl border-2 border-black text-xs shadow-hard-sm">
                    <span className="font-black text-gray-950 block mb-1 font-display">⏱️ مراجعة الـ 30 ثانية (بصمجة الطوارئ):</span>
                    <p className="text-gray-900 font-sans font-bold italic pr-2 border-r-4 border-black leading-relaxed">
                      &ldquo;{activeSlide.review30s}&rdquo;
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl border-4 border-black shadow-hard-sm">
              <p className="text-gray-900 font-bold text-sm">مفيش أي سلايدات محملة دلوقتي!</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
