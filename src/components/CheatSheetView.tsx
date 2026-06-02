/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CheatSheet, ImportanceLevel } from '../types';
import { BookMarked, HelpCircle, FileText, Bookmark, Info, Star, ChevronDown, CheckCircle, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

interface CheatSheetViewProps {
  cheatSheet: CheatSheet;
}

export default function CheatSheetView({ cheatSheet }: CheatSheetViewProps) {
  const [activeSection, setActiveSection] = useState<'all' | 'definitions' | 'formulas' | 'questions' | 'shortcuts'>('all');
  const [markedChecklists, setMarkedChecklists] = useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setMarkedChecklists(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Visual Header containing Last 60 Mins warning! */}
      <div className="bg-black text-white p-6 rounded-xl border-4 border-black shadow-hard-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
          <Smartphone className="w-64 h-64 rotate-12" />
        </div>
        
        <div className="relative space-y-2 max-w-2xl">
          <span className="px-3 py-1 bg-[#FFD100] text-black text-[10px] font-black rounded-sm uppercase tracking-wider font-display inline-flex items-center gap-1">
            <Smartphone className="w-3 h-3 text-black" />
            وضع الـ 60 دقيقة قبل اللجنة (على السريع!)
          </span>
          <h3 className="text-2xl sm:text-3xl font-black font-display text-[#FFD100]">
            ملخص الفجرية ومنقذ الدرجات النهائي 🚀
          </h3>
          <p className="text-gray-300 text-xs font-bold leading-relaxed">
            البورد ده بيلخصلك الزبدة الصافية! لو واقف قدام باب اللجنة والوقت بيجري بيك، بص ع التعريفات دي واحفظ القوانين دي عشان تدخل والذاكرة المؤقتة بتاعتك مشحونة وعال العال.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-white border-2 border-black rounded-lg shadow-hard-sm">
        <button
          onClick={() => setActiveSection('all')}
          className={`flex-1 min-w-[70px] py-2 text-xs font-black rounded-sm transition ${activeSection === 'all' ? 'bg-[#FFD100] text-black border border-black font-black' : 'text-slate-800 hover:bg-[#FFD100]/20'}`}
        >
          كل الملزمة
        </button>
        <button
          onClick={() => setActiveSection('definitions')}
          className={`flex-1 min-w-[120px] py-2 text-xs font-black rounded-sm transition ${activeSection === 'definitions' ? 'bg-[#FFD100] text-black border border-black font-black' : 'text-slate-800 hover:bg-[#FFD100]/20'}`}
        >
          🎓 التعريفات ({cheatSheet.definitions.length})
        </button>
        <button
          onClick={() => setActiveSection('formulas')}
          className={`flex-1 min-w-[100px] py-2 text-xs font-black rounded-sm transition ${activeSection === 'formulas' ? 'bg-[#FFD100] text-black border border-black font-black' : 'text-slate-800 hover:bg-[#FFD100]/20'}`}
        >
          📌 القوانين ({cheatSheet.formulas.length})
        </button>
        <button
          onClick={() => setActiveSection('questions')}
          className={`flex-1 min-w-[140px] py-2 text-xs font-black rounded-sm transition ${activeSection === 'questions' ? 'bg-[#FFD100] text-black border border-black font-black' : 'text-slate-800 hover:bg-[#FFD100]/20'}`}
        >
          ❓ الأسئلة الكبرى ({cheatSheet.expectedQuestions.length})
        </button>
        <button
          onClick={() => setActiveSection('shortcuts')}
          className={`flex-1 min-w-[140px] py-2 text-xs font-black rounded-sm transition ${activeSection === 'shortcuts' ? 'bg-[#FFD100] text-black border border-black font-black' : 'text-slate-800 hover:bg-[#FFD100]/20'}`}
        >
          ⚡ تريكات الحفظ ({cheatSheet.lastMinuteShortcuts.length})
        </button>
      </div>

      {/* Grid containing Cheat Sheet lists */}
      <div className="space-y-6">
        {/* Definitions Section */}
        {(activeSection === 'all' || activeSection === 'definitions') && (
          <div className="bg-white p-6 rounded-xl border-4 border-black shadow-hard-md space-y-4">
            <h4 className="font-black text-gray-950 text-sm font-display flex items-center gap-2 border-b-2 border-black pb-3">
              <span className="w-3 h-3 bg-blue-600 rounded-sm"></span>
              أهم التعريفات المتكررة (Definitions)
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cheatSheet.definitions.map((def, idx) => (
                <div 
                  key={idx}
                  onClick={() => toggleCheck(`def-${idx}`)}
                  className={`p-4 rounded-xl border-2 border-black transition cursor-pointer flex items-start gap-3 shadow-hard-sm ${markedChecklists[`def-${idx}`] ? 'bg-green-100/50 text-gray-500 opacity-60' : 'bg-white hover:bg-gray-50'}`}
                >
                  <input 
                    type="checkbox" 
                    checked={!!markedChecklists[`def-${idx}`]}
                    onChange={() => {}} // toggled on container click
                    className="w-4 h-4 rounded-sm border-2 border-black text-black focus:ring-black mt-0.5" 
                  />
                  <div className="space-y-1">
                    <span className={`font-mono text-xs font-black tracking-tight block ${markedChecklists[`def-${idx}`] ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                      {def.term}
                    </span>
                    <p className={`text-xs font-bold leading-relaxed ${markedChecklists[`def-${idx}`] ? 'line-through text-slate-400' : 'text-gray-700'}`}>{def.definition}</p>
                    {def.tip && !markedChecklists[`def-${idx}`] && (
                      <span className="text-[10px] text-black bg-[#FFD100] px-1.5 py-0.5 rounded-sm inline-block font-sans font-black mt-1 border border-black">
                        💡 {def.tip}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Formulas Section */}
        {(activeSection === 'all' || activeSection === 'formulas') && cheatSheet.formulas.length > 0 && (
          <div className="bg-white p-6 rounded-xl border-4 border-black shadow-hard-md space-y-4">
            <h4 className="font-black text-gray-950 text-sm font-display flex items-center gap-2 border-b-2 border-black pb-3">
              <span className="w-3 h-3 bg-[#FFD100] rounded-sm"></span>
              بنك القوانين والمعادلات السريعة (Formulas)
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cheatSheet.formulas.map((form, idx) => (
                <div 
                  key={idx}
                  onClick={() => toggleCheck(`form-${idx}`)}
                  className={`p-4 rounded-xl border-2 border-black transition cursor-pointer flex items-start gap-3 shadow-hard-sm ${markedChecklists[`form-${idx}`] ? 'bg-green-100/50 text-gray-500 opacity-60' : 'bg-[#FFD100]/10 hover:bg-[#FFD100]/20'}`}
                >
                  <input 
                    type="checkbox" 
                    checked={!!markedChecklists[`form-${idx}`]}
                    onChange={() => {}}
                    className="w-4 h-4 rounded-sm border-2 border-black text-black focus:ring-black mt-1" 
                  />
                  <div className="space-y-2 flex-1">
                    <div className="bg-black p-2 rounded-lg border-2 border-black font-mono text-center text-xs text-[#FFD100] font-black overflow-x-auto shadow-inner">
                      {form.equation}
                    </div>
                    <div className="text-xs">
                      <span className="text-gray-500 block text-[10px] font-bold">سياق استخدام المعادلة</span>
                      <p className="text-gray-800 font-sans font-bold leading-relaxed">{form.context}</p>
                    </div>
                    {form.tip && !markedChecklists[`form-${idx}`] && (
                      <div className="p-2 bg-black text-white rounded text-[10px] leading-relaxed font-sans font-bold border border-black">
                        🔑 <strong>تريكة بصمجة:</strong> {form.tip}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Big Expected Exam Questions */}
        {(activeSection === 'all' || activeSection === 'questions') && (
          <div className="bg-white p-6 rounded-xl border-4 border-black shadow-hard-md space-y-4">
            <h4 className="font-black text-gray-950 text-sm font-display flex items-center gap-2 border-b-2 border-black pb-3">
              <span className="w-3 h-3 bg-cyan-500 rounded-sm"></span>
              الأسئلة المتوقعة بشدة وإجاباتها النموذجية السريعة
            </h4>

            <div className="space-y-4">
              {cheatSheet.expectedQuestions.map((q, idx) => (
                <div 
                  key={idx} 
                  className="p-4 rounded-xl bg-[#FDFCF8] border-2 border-black shadow-hard-sm space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] bg-black text-[#FFD100] font-black px-2 py-0.5 rounded-sm font-display border border-black">
                      Question {idx + 1}
                    </span>
                    <span className="px-2 py-0.5 bg-red-500 text-white text-[9px] font-black rounded-sm border border-black">
                      🔥 أهمية قصوى
                    </span>
                  </div>
                  <h5 className="font-black text-xs text-slate-900 leading-snug font-display">
                    {q.question}
                  </h5>
                  <div className="p-3 bg-white rounded-lg border-2 border-dashed border-black text-xs text-gray-800 leading-relaxed font-sans font-bold">
                    <span className="font-black text-green-700 block mb-1">✔️ الإجابة البصمجاوية السريعة:</span>
                    {q.answer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Shortcuts / Survival Mode Advice */}
        {(activeSection === 'all' || activeSection === 'shortcuts') && (
          <div className="bg-[#FFD100]/20 p-6 rounded-xl border-4 border-black shadow-hard-md space-y-4">
            <h4 className="font-black text-gray-950 text-sm font-display flex items-center gap-2 border-b-2 border-black pb-3">
              <span className="w-3 h-3 bg-black rounded-sm"></span>
              سر نجاح الساعات الأخيرة (ممنوع الفلسفة!)
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed text-black font-bold">
              {cheatSheet.lastMinuteShortcuts.map((short, idx) => (
                <div key={idx} className="flex items-start gap-2 p-3 bg-white rounded-xl border-2 border-black shadow-hard-sm">
                  <span className="w-5 h-5 rounded-full bg-black text-[#FFD100] flex items-center justify-center font-black text-[10px] shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="font-sans font-black text-gray-900">{short}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Floating Action Trigger mock-print */}
      <div className="text-center pt-4">
        <button
          onClick={() => window.print()}
          className="px-6 py-2.5 bg-black hover:bg-[#FFD100] text-[#FFD100] hover:text-black hover:scale-105 active:scale-95 rounded-xl font-black text-xs border-2 border-black transition shadow-hard-sm inline-flex items-center gap-2 cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          اطبع النسخة الورقية السريعة (PDF)
        </button>
      </div>
    </div>
  );
}
