/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Topic, ImportanceLevel } from '../types';
import { Flame, Star, AlertCircle, ChevronDown, CheckCircle, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ExamProbabilitiesProps {
  topics: Topic[];
  onSelectTopic: (topicId: string) => void;
}

export default function ExamProbabilities({ topics, onSelectTopic }: ExamProbabilitiesProps) {
  const [filter, setFilter] = useState<ImportanceLevel | 'All'>('All');

  const filteredTopics = topics.filter(t => filter === 'All' || t.importance === filter);

  // Helper to color codes
  const getImportanceBadge = (importance: ImportanceLevel) => {
    switch (importance) {
      case 'High':
        return {
          bg: 'bg-red-500 border-black text-white',
          icon: <Flame className="w-5 h-5 text-white fill-white rounded-full" />,
          label: '🔥 احتمال امتحان مؤكد (متربص!)',
          progressBg: 'bg-red-500',
          percent: 95
        };
      case 'Medium':
        return {
          bg: 'bg-[#FFD100] border-black text-black',
          icon: <Star className="w-5 h-5 text-black fill-black" />,
          label: '⭐ احتمال متوسط (احرص منه)',
          progressBg: 'bg-amber-500',
          percent: 65
        };
      case 'Low':
        return {
          bg: 'bg-white border-black text-slate-800',
          icon: <AlertCircle className="w-5 h-5 text-slate-800" />,
          label: '❌ احتمال ضعيف (بصمجه ع السريع)',
          progressBg: 'bg-slate-500',
          percent: 25
        };
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Intro Dashboard Banner */}
      <div className="bg-[#FFD100] text-[#1A1A1A] p-6 rounded-xl border-4 border-black shadow-hard-md flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center md:text-right">
          <h3 className="text-xl sm:text-2xl font-black font-display flex items-center gap-2 justify-center md:justify-start">
            <Flame className="w-6 h-6 fill-black text-black" />
            محرك احتمالية الامتحانات (Exam Probability)
          </h3>
          <p className="text-gray-905 text-xs font-bold max-w-xl">
            الـ AI بتاعنا حلل توزيع المنهج وصنفلك العناوين والـ Topics عشان تعرف ترتب وقتك الزنقة ومضيعش ساعة في موضوع ملوش لازمة!
          </p>
        </div>
        <div className="bg-white text-black px-4 py-3 rounded-lg border-2 border-black shadow-hard-sm text-center font-black min-w-[120px]">
          <span className="text-[10px] text-gray-500 block uppercase tracking-wider font-display">إجمالي العناوين</span>
          <span className="text-3xl font-extrabold font-display leading-none mt-1 block">{topics.length}</span>
        </div>
      </div>

      {/* Probability Filter Bar */}
      <div className="flex flex-wrap gap-2 items-center justify-start bg-white p-3 rounded-xl border-2 border-black shadow-hard-sm">
        <span className="text-xs text-gray-900 font-extrabold ml-2">فرز حسب الاحتمال:</span>
        <button
          onClick={() => setFilter('All')}
          className={`px-3 py-1.5 rounded-lg text-xs font-black transition border-2 border-black ${filter === 'All' ? 'bg-black text-white shadow-hard-sm' : 'bg-gray-50 text-gray-800 hover:bg-[#FFD100]/20'}`}
        >
          الكل ({topics.length})
        </button>
        <button
          onClick={() => setFilter('High')}
          className={`px-3 py-1.5 rounded-lg text-xs font-black transition flex items-center gap-1 border-2 border-black ${filter === 'High' ? 'bg-red-500 text-white shadow-hard-sm' : 'bg-red-50 text-red-700 hover:bg-red-100'}`}
        >
          🔥 امتحان مؤكد ({topics.filter(t => t.importance === 'High').length})
        </button>
        <button
          onClick={() => setFilter('Medium')}
          className={`px-3 py-1.5 rounded-lg text-xs font-black transition flex items-center gap-1 border-2 border-black ${filter === 'Medium' ? 'bg-[#FFD100] text-black shadow-hard-sm' : 'bg-amber-50 text-amber-700 hover:bg-amber-100'}`}
        >
          ⭐ متوسط ({topics.filter(t => t.importance === 'Medium').length})
        </button>
        <button
          onClick={() => setFilter('Low')}
          className={`px-3 py-1.5 rounded-lg text-xs font-black transition flex items-center gap-1 border-2 border-black ${filter === 'Low' ? 'bg-slate-600 text-white shadow-hard-sm' : 'bg-slate-50 text-slate-800 hover:bg-slate-100'}`}
        >
          ❌ ضعيف ({topics.filter(t => t.importance === 'Low').length})
        </button>
      </div>

      {/* Grid of Topics with visual gauges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredTopics.map((topic) => {
          const cfg = getImportanceBadge(topic.importance);
          return (
            <div 
              key={topic.id}
              className="bg-[#FDFCF8] p-6 rounded-xl border-4 border-black hover:border-black shadow-hard-md hover:shadow-hard-lg transition duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Topic Priority Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className={`px-2.5 py-1 rounded-sm text-[11px] font-black flex items-center gap-1.5 border-2 ${cfg.bg}`}>
                    {cfg.icon}
                    <span>{cfg.label}</span>
                  </div>
                  
                  {/* Performance percentage */}
                  <div className="text-left">
                    <span className="text-[10px] text-gray-500 block font-black uppercase tracking-tight">نسبة الحضور</span>
                    <span className="font-mono text-sm font-black text-gray-900">{cfg.percent}%</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-gray-200 h-3 rounded-full border border-black overflow-hidden">
                  <div className={`h-full ${cfg.progressBg}`} style={{ width: `${cfg.percent}%` }}></div>
                </div>

                {/* Topic Name */}
                <div>
                  <h4 className="font-black text-gray-950 font-display text-base leading-snug">
                    {topic.name}
                  </h4>
                  <span className="text-[10px] text-gray-500 font-bold mt-1 block">
                    يحتوي على: {topic.slides.length} سلايد شرح وتلخيص مخصص
                  </span>
                </div>

                {/* Slang reasoning description */}
                <div className="p-3 bg-[#FFD100]/10 rounded-xl border-2 border-black text-xs text-gray-900 leading-relaxed font-bold italic relative">
                  <span className="font-black text-gray-950 block not-italic mb-1">🧐 ليه المادة دي في الامتحان؟</span>
                  &ldquo;{topic.importanceReason}&rdquo;
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-6 pt-4 border-t-2 border-black flex items-center justify-between gap-2">
                <div className="text-[10px] text-slate-700 font-extrabold">
                  {topic.importance === 'High' ? '🎯 رتب دي أول حاجة في ليلتك' : '✔️ خيار مرن لتبسيط الوقت'}
                </div>
                <button
                  onClick={() => onSelectTopic(topic.id)}
                  className="px-4 py-2 bg-black hover:bg-[#FFD100] text-[#FFD100] hover:text-black hover:scale-105 active:scale-95 text-xs font-black rounded-lg border-2 border-black transition shadow-hard-sm flex items-center gap-1.5"
                >
                  افتح السلايدات السريعة
                  <ChevronDown className="w-3 h-3 rotate-90" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
