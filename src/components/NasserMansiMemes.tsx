/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Zap, AlertCircle, RefreshCw, Star, HelpCircle, ShieldAlert, Heart } from 'lucide-react';

interface MemeItem {
  id: string;
  title: string;
  oneliner: string;
  quote: string;
  context: string;
  survivalAdvice: string;
  memeStyle: string;
  celebrationEmoji: string;
}

const NASSER_MEMES: MemeItem[] = [
  {
    id: "nasser-1",
    title: "من أول لمسة.. جول! ⚽🔥",
    oneliner: "التكتيك الذهبي للمقالب الصعبة",
    quote: "البلد دي فيها قانون، وفيها ناصر منسي بينزل يرزع الإجابة من أول لمسة!",
    context: "ماتش السوبر الأفريقي انتهى بالتعادل وبضربات ترجيحية بسبب لمسة قاضية، والامتحان برضه هيخلص معاك بلمسة ذكية ليلة الامتحان.",
    survivalAdvice: "لما تفتح الورقة وتلاقي سؤال غبّي والوقت بيجري، ما تترددش! خش بالبصمجة من أول ثانية ومتحاورش مع السؤال، احسب الـ Mid واقسم الأري بالنص وطير!",
    memeStyle: "bg-[#FFD100]/20 border-[#FFD100]",
    celebrationEmoji: "🥳👑"
  },
  {
    id: "nasser-2",
    title: "منقذ الدقيقة 90+ ⏱️⚡",
    oneliner: "لما تفتكر إنك شلت المادة وتلاقي طوق النجاة",
    quote: "المدافعين بيترعشوا.. والدكتور بيبكي.. والامتحان بيتهاوى في الدقيقة الأخيرة!",
    context: "ناصر منسي لا يعرف اليأس، بينزل والجمهور فاقد الأمل، يسجل هدف يقلب الموازين. إنت كمان مذكرتك دي هي جول الـ 90+.",
    survivalAdvice: "لو باقي ساعتين على اللجنة وإنت لسه في الأري، طير فوراً على ملخص الـ 60 دقيقة الأخيرة! دي فيها أهم 3 قوانين هتنزل بيهم الملعب وتجيب جول التعادل والامتياز.",
    memeStyle: "bg-red-50 border-red-500",
    celebrationEmoji: "⚽🥅"
  },
  {
    id: "nasser-3",
    title: "السوبر بيجي بـ ليدر شيب وثقة! 😎🏆",
    oneliner: "قانون الثقة النفسية المطلقة",
    quote: "سألوا ناصر منسي السوبر جه إزاي؟ قالهم: ليدر شيب وثقة وكورة عرضية حطيت راسي طارت في الجول!",
    context: "ثقة البطل هي اللي بتنجح، لو داخل خايف الكود هيضرب منك Syntax Error لمجرد إن ايدك بتترعش.",
    survivalAdvice: "ادخل الامتحان ورافع راسك، ولو جالك كود مش عارفه، اكتب الكود بمنتهى الـ Leadership والثقة ونهيه بـ return true; والدكتور هيبصمها لك صح من كتر الثقة اللي طالعة من الورقة! 😂",
    memeStyle: "bg-purple-50 border-purple-500",
    celebrationEmoji: "👑🦁"
  },
  {
    id: "nasser-4",
    title: "الفكرة لا تموت ولا تنتهي! 🧠💭",
    oneliner: "الأستاذ ناصر منسي هو مبدأ وليس مجرد لاعب",
    quote: "الرغي الكتير بيفسد الهجمة.. لمسة رأس حاسمة تسجل التاريخ!",
    context: "المذاكرة مش بعدد الساعات الطويلة والحشو الممل، المذاكرة هي فكرة وبصمجة سريعة تدخل في الجيب.",
    survivalAdvice: "احفظ الفروق الجوهرية (مثلاً الأري متصلة وحجم ثابت، اللينكد ليست عشوائية ومرنة)، دكاترة الكليات بتدور على كلمات سحرية في الإجابة، حط الكلمات دي (O(1), Pointer, Node) واجري احتفل بسهم الزمالك!",
    memeStyle: "bg-emerald-50 border-emerald-500",
    celebrationEmoji: "🧠🏹"
  },
  {
    id: "nasser-5",
    title: "مؤتمر صحفي بعد التقفيل! 🎤😂",
    oneliner: "لما تخرج من الامتحان كاتب سطرين ومقفل المادة",
    quote: "أنا مكنتش أعرف إيه الـ Binary Search ده أصلاً، بس لقيت كورة عرضية حطيت راسي وطلعت مبسوط!",
    context: "البهجة الأبدية بعد الخروج من اللجنة وأصحابك الدحيحة بيعيطوا عشان فيه نقطة اختلفوا عليها.",
    survivalAdvice: "لما تلاقي الدحيحة بيتناقشوا بعد اللجنة في الـ Cache Locality، متقفش معاهم! حط الهاندفري وشغل أغنية السوبر وروّق، إنت بصمجت وحليت بالبركة وقانون الـ 90+ هينصفك دايماً.",
    memeStyle: "bg-amber-50 border-amber-500",
    celebrationEmoji: "🎧🕺"
  }
];

export default function NasserMansiMemes() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(90); // Game energy starts at 90m
  const [celebrate, setCelebrate] = useState<boolean>(false);

  const activeMeme = NASSER_MEMES[currentIndex];

  const handleNextMeme = () => {
    setCurrentIndex((prev) => (prev + 1) % NASSER_MEMES.length);
    setScore((prev) => Math.min(prev + 1, 99)); // Power goes up
  };

  const handleTriggerMansiSuper = () => {
    setCelebrate(true);
    setScore(99); // absolute match time point!
    // Trigger onomatopoeia animation 
    setTimeout(() => {
      setCelebrate(false);
    }, 2500);
  };

  return (
    <div className="bg-[#FDFCF8] rounded-2xl border-4 border-black p-6 space-y-6 shadow-hard-lg" dir="rtl">
      {/* Decorative Brand Top Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b-4 border-black pb-4">
        <div className="space-y-1 text-right">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-black text-[#FFD100] text-[10px] font-black rounded-sm border border-black uppercase tracking-wider">
            <span>⚽ ركن البصمجة الكروية</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-gray-950 font-display flex items-center gap-2">
            صالون الكابتن ناصر منسي 👑🔥
          </h3>
          <p className="text-gray-600 text-xs font-bold leading-relaxed">
            قسم إنقاذ الدقائق الأخيرة للي طالع عينه وداخل اللجنة على الله حكايته! 😎🏹
          </p>
        </div>

        <div className="shrink-0 flex items-center justify-center sm:justify-start gap-2">
          {/* Minutes Counter Widget */}
          <div className="bg-black text-white px-3 py-2 rounded-xl border-2 border-black flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-xs font-extrabold text-[#FFD100]">دقيقة اللعب:</span>
            <span className="text-sm font-black font-mono animate-pulse text-red-500">+{score}⏱️</span>
          </div>
        </div>
      </div>

      {/* Interactive Main Meme Box */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMeme.id}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.3 }}
            className={`p-6 rounded-xl border-4 border-black shadow-hard-md relative overflow-hidden transition-colors duration-300 ${activeMeme.memeStyle}`}
          >
            {/* Stamp decoration */}
            <div className="absolute left-4 top-4 text-3xl opacity-20 select-none font-black font-mono rotate-12">
              MANSI 90+
            </div>

            {/* Quote badge & title */}
            <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xl">{activeMeme.celebrationEmoji}</span>
                <span className="text-sm font-black text-gray-950 font-display">
                  {activeMeme.title}
                </span>
              </div>
              <span className="px-2 py-0.5 bg-black text-white text-[9px] font-black rounded border border-black font-sans uppercase">
                {activeMeme.oneliner}
              </span>
            </div>

            {/* The Meme Statement */}
            <div className="relative z-10 space-y-4">
              <blockquote className="p-4 bg-white rounded-lg border-2 border-black relative shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="absolute -right-3 -top-3 text-4xl text-gray-200 pointer-events-none select-none">“</span>
                <p className="text-base sm:text-lg font-black text-gray-950 leading-relaxed italic pr-2">
                  &ldquo;{activeMeme.quote}&rdquo;
                </p>
                <span className="absolute -left-1.5 -bottom-3 text-4xl text-gray-200 pointer-events-none select-none">”</span>
              </blockquote>

              {/* Meme Background context */}
              <div className="text-xs text-gray-700 font-bold space-y-1 leading-relaxed bg-white/50 p-3 rounded-lg border border-black/10">
                <span className="text-black font-black text-[11px] block text-right">💡 السياق الأسطوري للميم الكروي:</span>
                <p className="text-right">{activeMeme.context}</p>
              </div>

              {/* Actionable exam advice translation */}
              <div className="p-4 bg-black text-[#FFD100] rounded-lg border-2 border-black space-y-1 shadow-[3px_3px_0px_0px_rgba(255,209,0,1)]-2 lg:shadow-none">
                <span className="text-[10px] uppercase font-black tracking-wider text-white block">🏹 نصيحة منسي البصمجية للجنة الامتحان:</span>
                <p className="text-xs font-bold leading-relaxed pr-1 text-yellow-50 text-right">
                  {activeMeme.survivalAdvice}
                </p>
              </div>
            </div>

            {/* Stadium field outline look */}
            <div className="absolute right-0 bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-black/10 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Big Onomatopoeia Goal Overlay */}
        <AnimatePresence>
          {celebrate && (
            <motion.div
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute inset-0 z-30 bg-[#FFD100] border-4 border-black rounded-xl flex flex-col items-center justify-center p-6 text-center shadow-hard-lg"
            >
              <motion.div
                animate={{ rotate: [0, -5, 5, -5, 5, 0], scale: [1, 1.2, 1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="space-y-2"
              >
                <div className="text-6xl">⚽🥅🏆</div>
                <h4 className="text-3xl sm:text-4xl font-extrabold text-black font-display tracking-tight drop-shadow-md">
                  جوووووووووووووول!
                </h4>
                <p className="text-sm font-black text-slate-900 uppercase tracking-widest font-mono">
                  ناصر منسي من أول لمسة.. عم الناس! 🗣️👑
                </p>
                <p className="text-xs font-bold text-gray-800 bg-white px-3 py-1.5 border-2 border-black rounded-lg mt-3 shadow-hard-sm">
                  مادتك اتلمت في المرمى خلاص.. مبروك التقفيل مقدماً! 🎉🎯
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Control Buttons Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <button
          onClick={handleNextMeme}
          className="px-5 py-3.5 bg-white hover:bg-amber-100 text-black font-black text-xs rounded-xl border-3 border-black shadow-hard-sm hover:translate-y-[-2px] active:translate-y-[1px] transition-all flex items-center justify-center gap-2 select-none"
        >
          <RefreshCw className="w-4 h-4 stroke-[2.5]" />
          قلّب الميم الجاي يا كابتن 🔄
        </button>

        <button
          onClick={handleTriggerMansiSuper}
          className="px-5 py-3.5 bg-black hover:bg-[#FFD100] text-[#FFD100] hover:text-black font-black text-xs rounded-xl border-3 border-black shadow-hard-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 select-none"
        >
          <Trophy className="w-4 h-4 stroke-[2.5]" />
          أطلق رأسية السوبر لإنقاذ ليلتي! 🏆⚽
        </button>
      </div>

      {/* Motivation Sticker */}
      <div className="flex items-center gap-3 bg-[#1A1A1A] text-white p-4 rounded-xl border-2 border-black">
        <div className="w-10 h-10 bg-[#FFD100] text-black border border-black rounded-full flex items-center justify-center font-black text-lg shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
          90
        </div>
        <div className="space-y-0.5 text-right flex-1">
          <span className="text-[10px] text-[#FFD100] font-black block">📢 مبدأ البصمجية الخالد:</span>
          <p className="text-[11px] font-bold text-gray-200">
            مفيش حاجة اسمها مستحيل. لو ناصر منسي جاب جول السوبر في الدقيقة 82 من لمسة تانية ليه، إنت تقدر تجيب امتياز من مذاكرة ساعتين قبل الفجر! ثبت الثقة والـ Leadership ومتقلقش! 😎
          </p>
        </div>
      </div>
    </div>
  );
}
