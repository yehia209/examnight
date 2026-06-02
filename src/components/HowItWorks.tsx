/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, HelpCircle, Flame, GraduationCap, Play, ShieldAlert, Sparkles, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ACADEMIC_EXAMPLE = `The Queue is a linear data structure that follows the First-In-First-Out (FIFO) principle.
Elements are inserted at the Rear (Enqueue) and deleted from the Front (Dequeue). 
Applications include CPU task scheduling and print spoolers.
Time Complexity of Enqueue and Dequeue operations is O(1). 
Common error: Queue Overflow happens when inserting into a full array queue.`;

const EGYPTIAN_SLIDE = {
  title: "الـ Queue (الرتل / الطابور) - FIFO",
  idea: "عامل بالظبط زي طابور عيش فينو طازة، اللي بيوصل الأول بياخد حاجته ويمشي الأول! مخلص ومنصف من غير لف ودوران 😂",
  summary: "هيكل بيانات خطي بيمشي بمبدأ FIFO. بتضيف من ورا (Enqueue) وبتحذف من قدام (Dequeue).",
  priority: "High",
  priorityReason: "مستحيل الدكتور يسيب طابور العيش من غير ما يجيب عليه تتبع خطوة بخطوة في الاختياري!",
  mustUnderstand: "الوصول للعناصر محكوم بالترتيب، عكس الأري اللي بتتمدد براحتها.",
  mustMemorize: "Enqueue = O(1) | Dequeue = O(1)",
  commonMistake: "أوعى تطلب تعيش دور العبقري وتعمل Dequeue وقاتل الطابور فاضي! دي اسمها Queue Underflow وبتطير درجاتك زي السلام عليكم! 😂"
};

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "1. قراءة الـ PDF الذكية",
      desc: "سيستم الـ AI بيمشط الورق الأكاديمي الصعب ويستخلص العناوين والرموز من غير وجع دماغ.",
      icon: BookOpen,
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "2. فك شفرة المصطلحات",
      desc: "بناخد المصطلحات المجعصة ونترجمها لأمثلة بلدي قريبة لدماغك ونبسطها بالعامية المصرية عشان تثبت.",
      icon: Sparkles,
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "3. توقعات ليلة الامتحان",
      desc: "بناءً على أهمية كل جزء، بنصنف المواضيع لـ (🔥 مهم جداً، ⭐ متوسط، ❌ احتمال ضعيف) بذكاء.",
      icon: Flame,
      color: "from-amber-500 to-red-600"
    },
    {
      title: "4. البصمجة السريعة والملخصات",
      desc: "بنجهزلك كروت فلاش للتسميع السريع، وملزمة الـ 60 دقيقة الأخيرة قبل ما تدخل لجنة الامتحان وتنقذ الموقف.",
      icon: GraduationCap,
      color: "from-emerald-500 to-teal-600"
    }
  ];

  const testimonials = [
    {
      name: "أحمد حسام",
      faculty: "كلية حاسبات ومعلومات - حلوان",
      quote: "كان عندي امتحان هياكل بيانات وصاحي الفجر مش فاهم الـ Trees، الملخص المصري ده لخصلي الحكاية في 10 دقايق ودخلت حليت الكود بالنص! بجد أنقذ حياتي 😂"
    },
    {
      name: "منى عبد الرحمن",
      faculty: "هندسة عين شمس",
      quote: "فكرة ملزمة الـ 60 دقيقة الأخيرة دي جبارة! كنت براجع القوانين على الموبايل قدام اللجنة وكان الكوميديا المصرية مدوبالي التوتر تماماً."
    },
    {
      name: "يوسف النجار",
      faculty: "علوم حاسب - الإسكندرية",
      quote: "الأسلوب الساخر والـ Savage Mode فظيع وموتني من الضحك وخلاني أفتكر الغلطات الشائعة في الأكواد. شكرا لصاحب الشاطر"
    }
  ];

  return (
    <section className="py-12 border-t border-gray-100 bg-gray-50/50" id="how-it-works">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-semibold rounded-full uppercase tracking-wider font-display">
            ازاي الـ Magic ده بيشغل؟
          </span>
          <h2 className="text-3xl font-bold text-gray-900 mt-3 font-display">
            معادلة إنقاذ الموقف ليلة الامتحان
          </h2>
          <p className="text-gray-500 mt-2 max-w-xl mx-auto text-sm">
            رحلة تحويل الورق الأكاديمي الممل لـ ملزمة طلقة سهلة الحفظ في 4 خطوات بس
          </p>
        </div>

        {/* Dynamic Demo Comparison Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 items-center">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4 text-gray-400 text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-slate-400"></span>
              الـ PDF الأكاديمي الأصلي (رغي ممل)
            </div>
            <div className="relative p-5 bg-slate-50 rounded-xl border border-dashed border-gray-200 text-xs text-gray-600 font-mono leading-relaxed h-[240px] overflow-y-auto">
              {ACADEMIC_EXAMPLE}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-3 -right-3 z-10 bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full fire-pulse flex items-center gap-1 font-display">
              <Flame className="w-3 h-3 fill-white" />
              النسخة المنقذة من صاحبك الشاطر!
            </div>
            
            <div className="bg-amber-50/70 p-6 rounded-2xl shadow-sm border border-amber-200 text-right" dir="rtl">
              <div className="flex items-center justify-between mb-4">
                <span className="px-2 py-0.5 bg-rose-100 text-rose-700 text-[10px] font-semibold rounded-full flex items-center gap-1">
                  🔥 {EGYPTIAN_SLIDE.priority} Priority
                </span>
                <h4 className="font-bold text-gray-900 text-sm font-display">{EGYPTIAN_SLIDE.title}</h4>
              </div>

              <div className="space-y-3 text-xs leading-relaxed">
                <div>
                  <span className="font-bold text-amber-800 block">💡 الفكرة الأساسية بلدي:</span>
                  <p className="text-gray-700 bg-white/70 p-2.5 rounded-lg border border-amber-100/50 italic">
                    {EGYPTIAN_SLIDE.idea}
                  </p>
                </div>

                <div>
                  <span className="font-bold text-amber-800 block">⚡ المخلص السريع:</span>
                  <p className="text-gray-700 font-sans">{EGYPTIAN_SLIDE.summary}</p>
                </div>

                <div className="p-2.5 bg-rose-50 rounded-lg border border-rose-100 text-[11px]">
                  <span className="font-bold text-rose-700 block mb-0.5">⚠️ غلطة شائعة أوعى تقع فيها:</span>
                  <p className="text-rose-800">{EGYPTIAN_SLIDE.commonMistake}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div 
                key={idx}
                className="bg-white p-5 rounded-xl border border-gray-100 shadow-xs hover:shadow-md transition-shadow relative cursor-pointer group"
                onClick={() => setActiveStep(idx)}
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${step.color} text-white flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-gray-900 text-sm font-display mb-1.5">{step.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
                <div className="absolute top-4 right-4 text-gray-200 font-display font-black text-2xl group-hover:text-amber-200 transition-colors">
                  0{idx + 1}
                </div>
              </div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="border-t border-gray-100 pt-16">
          <div className="text-center mb-10">
            <h3 className="text-xl font-bold text-gray-900 font-display">
              طلبتنا اللي نجحوا بتقديرات بسبب البصمجة ليلة الامتحان
            </h3>
            <p className="text-gray-500 text-xs mt-1">قصص نجاح واقعية من معارك الفجرية</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" dir="rtl">
            {testimonials.map((test, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-3 relative">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />)}
                </div>
                <p className="text-gray-600 text-xs leading-relaxed italic">
                  &ldquo;{test.quote}&rdquo;
                </p>
                <div className="border-t border-gray-50 pt-3">
                  <h4 className="font-bold text-gray-900 text-xs font-display">{test.name}</h4>
                  <span className="text-[10px] text-gray-400 block">{test.faculty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
