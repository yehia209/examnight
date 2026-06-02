/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  BookOpen, 
  Upload, 
  Sparkles, 
  Flame, 
  CheckCircle, 
  FileText, 
  Smartphone, 
  GraduationCap, 
  RefreshCw, 
  Settings, 
  Share2, 
  Play, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Zap,
  Clock,
  Skull,
  Coffee,
  Bookmark
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ExamNightDeck } from './types';
import SlideDeck from './components/SlideDeck';
import ExamProbabilities from './components/ExamProbabilities';
import CheatSheetView from './components/CheatSheetView';
import FlashcardGame from './components/FlashcardGame';
import NotebookPrintView from './components/NotebookPrintView';
import NasserMansiMemes from './components/NasserMansiMemes';
import HowItWorks from './components/HowItWorks';

// Dynamic script loader for browser PDF.js text extraction
const loadPdfjs = () => {
  return new Promise<void>((resolve, reject) => {
    if ((window as any).pdfjsLib) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js';
    script.onload = () => {
      (window as any).pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';
      resolve();
    };
    script.onerror = () => {
      reject(new Error('Failed to load PDF.js from CDN'));
    };
    document.head.appendChild(script);
  });
};

const extractTextFromPdfFile = async (file: File, onProgress: (msg: string) => void) => {
  onProgress('جاري تحميل كود معالج الـ PDF من السحابة... 🧠');
  await loadPdfjs();
  const pdfjsLib = (window as any).pdfjsLib;
  const arrayBuffer = await file.arrayBuffer();
  
  onProgress('جاري تحليل ملف المنهج وتجميع الصفحات... 📄');
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';
  const totalPages = pdf.numPages;
  
  for (let i = 1; i <= totalPages; i++) {
    onProgress(`جاري فحص وقراءة الصفحة رقم ${i} من أصل ${totalPages}... 🔍`);
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items.map((item: any) => item.str).join(' ');
    fullText += `\n--- PAGE ${i} ---\n` + pageText;
  }
  
  return { text: fullText, pageCount: totalPages };
};

export default function App() {
  // Navigation steps: 'landing' | 'processing' | 'dashboard'
  const [step, setStep] = useState<'landing' | 'processing' | 'dashboard'>('landing');
  
  // App parameters for generation
  const [examMode, setExamMode] = useState<string>('Exam Survival Mode');
  const [humorMode, setHumorMode] = useState<string>('Light Humor');
  const [slideStyle, setSlideStyle] = useState<string>('Handwritten Notes');
  const [languageStyle, setLanguageStyle] = useState<string>('Egyptian Casual');
  
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Manual syllabus input fallback
  const [syllabusText, setSyllabusText] = useState('');
  const [showManualSyllabus, setShowManualSyllabus] = useState(false);

  // Loaded result state
  const [deck, setDeck] = useState<ExamNightDeck | null>(null);
  
  // Dashboard tab: 'slides' | 'probabilities' | 'cheat_sheet' | 'flashcards' | 'notebook_print' | 'nasser_mansi'
  const [activeTab, setActiveTab] = useState<'slides' | 'probabilities' | 'cheat_sheet' | 'flashcards' | 'notebook_print' | 'nasser_mansi'>('slides');
  const [activeTopicId, setActiveTopicId] = useState<string>('');

  // Processing steps visual simulation
  const processingMessages = [
    "بنحاول ننقذك ونلم الليلة قبل الامتحان لعل وعسى 😂",
    "جاري قراءة المنهج.. اهدى خالص المادة في أمان 🧠",
    "بنشوف الدكتور بيحب يرزع إيه في اللجان وبنفلتره",
    "بنفصل المهم عن الرغي ووجع الدماغ الأكاديمي",
    "جاري صياغة السلايدات ونكشات التذكر السريعة ⚡",
    "بنبصمج القوانين والتعريفات لآخر 60 دقيقة الباقيين!"
  ];

  const triggerProcessingSimulation = async (text: string) => {
    setStep('processing');
    let msgIdx = 0;
    setLoadingStep(processingMessages[msgIdx]);
    
    // Switch messages periodically while calling API
    const interval = setInterval(() => {
      msgIdx = (msgIdx + 1) % processingMessages.length;
      setLoadingStep(processingMessages[msgIdx]);
    }, 2800);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pdfText: text,
          examMode,
          humorMode,
          slideStyle,
          languageStyle
        })
      });

      if (!response.ok) {
        throw new Error('تعذر في طلب معالجة ليلة الامتحان');
      }

      const result: ExamNightDeck = await response.json();
      clearInterval(interval);
      setDeck(result);
      if (result.topics && result.topics.length > 0) {
        setActiveTopicId(result.topics[0].id);
      }
      setStep('dashboard');
    } catch (error) {
      clearInterval(interval);
      console.error(error);
      // Fail proof fallback with Try Demo if server API key is absent
      triggerDemo('ds_algo');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setStep('processing');
      const { text } = await extractTextFromPdfFile(file, (msg) => {
        setLoadingStep(msg);
      });
      await triggerProcessingSimulation(text);
    } catch (err: any) {
      alert(`حصل خلل وإحنا بنقرأ الـ PDF: ${err.message || err}. هنشغلك مودة تجريبية عشان تشوف السيستم.`);
      triggerDemo('ds_algo');
    }
  };

  const triggerDemo = async (demoKey: string, targetTab: 'slides' | 'probabilities' | 'cheat_sheet' | 'flashcards' | 'notebook_print' | 'nasser_mansi' = 'slides') => {
    setStep('processing');
    setLoadingStep('جاري تفكيك مادة تراكيب البيانات التجريبية وتسليحك بالبصاميج... 🚀');
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          useDemo: true,
          demoKey,
          examMode,
          humorMode,
          slideStyle
        })
      });
      const result: ExamNightDeck = await response.json();
      setDeck(result);
      if (result.topics && result.topics.length > 0) {
        setActiveTopicId(result.topics[0].id);
      }
      setActiveTab(targetTab);
      // Wait slightly so they experience the gorgeous humor loader
      setTimeout(() => {
        setStep('dashboard');
      }, 1500);
    } catch (e) {
      alert('حصل مشكلة في جلب معلومات الديمو.');
      setStep('landing');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type === 'application/pdf') {
      try {
        setStep('processing');
        const { text } = await extractTextFromPdfFile(file, (msg) => {
          setLoadingStep(msg);
        });
        await triggerProcessingSimulation(text);
      } catch (err: any) {
        alert(`حصل خلل: ${err.message}. جرب الديمو السريع.`);
        triggerDemo('ds_algo');
      }
    } else {
      alert('الرجاء سحب ملف PDF فقط يا بطل!');
    }
  };

  const resetAll = () => {
    setDeck(null);
    setStep('landing');
    setSyllabusText('');
    setShowManualSyllabus(false);
    setActiveTab('slides');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-[#1A1A1A] antialiased selection:bg-[#FFD100]">
      
      {/* Upper Navigation Header */}
      <header className="bg-[#FFD100] border-b-4 border-black py-4 px-6 sticky top-0 z-50 shadow-hard-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer select-none" onClick={resetAll}>
            <div className="w-10 h-10 rounded-lg bg-black border-2 border-white flex items-center justify-center shadow-hard-sm">
              <span className="font-sans text-xl text-[#FFD100] font-black rotate-3">EN</span>
            </div>
            <div>
              <h1 className="font-extrabold font-display text-sm md:text-base leading-none text-black tracking-tight flex items-center gap-1.5">
                Exam Night Slides
                <span className="text-[10px] bg-black text-[#FFD100] px-1.5 py-0.5 rounded-sm font-black border border-black">
                  البصمجة الذكية
                </span>
              </h1>
              <span className="text-[10px] text-gray-900 font-black block mt-0.5" dir="rtl">
                صاحبك الشاطر ليلة الامتحان 😎🇪🇬 • يحيى خلف فخري 👑
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {step === 'dashboard' && (
              <button
                onClick={resetAll}
                className="px-3 py-1.5 bg-black hover:bg-white text-white hover:text-black hover:scale-105 active:scale-95 border-2 border-black font-black text-xs rounded-lg transition"
              >
                ارفع ملزمة تانية 🧑‍💻
              </button>
            )}
            <button 
              onClick={resetAll}
              className="p-2 text-black hover:bg-white border-2 border-black rounded-lg bg-[#FFD100] hover:scale-105 active:scale-95 shadow-hard-xs transition"
            >
              <Share2 className="w-4 h-4 text-black stroke-[2.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Workspace */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: Landing / Hero page */}
          {step === 'landing' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-12 pb-16"
            >
              {/* Hero Banner Grid layout */}
              <div className="max-w-6xl mx-auto px-4 pt-12 text-center space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-black border-2 border-black rounded-sm text-[#FFD100] text-xs font-black font-display shadow-hard-xs" dir="rtl">
                  <Flame className="w-4 h-4 fill-[#FFD100] text-black" />
                  برعاية شاي العريس والقهوة السريعة لإنقاذ الساعات الأخيرة! ☕
                </div>
                
                <h2 className="text-3xl sm:text-5xl font-black text-black font-display tracking-tight leading-tight max-w-3xl mx-auto" dir="rtl">
                  ارفع ورق المنهج الصعب الأكاديمي... <br />
                  <span className="text-black bg-[#FFD100] underline decoration-4 decoration-black px-1.5">
                    وخلال دقيقة هنطلعلك ملزمة ليلة الامتحان 😎
                  </span>
                </h2>

                <p className="text-gray-900 text-xs sm:text-sm font-bold max-w-xl mx-auto leading-relaxed" dir="rtl">
                  الـ AI بتاعنا بيفك شفرة الـ PDF وبيلخصهولك في سلايدات مريحة وممتعة بالعامية المصرية مع توقعات الأسئلة، كروت للتسميع، ومذكرة آخر ساعة قدام لجنة الامتحان!
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#1A1A1A] border-2 border-black rounded-lg text-white text-xs font-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-black transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] select-none" dir="rtl">
                    <span className="text-[#FFD100] flex items-center gap-1.5">
                      <span className="animate-pulse">👑</span> يحيى خلف فخري (Yehia Khalaf Fakhry)
                    </span>
                  </div>
                </div>

                {/* File Upload Zone / Core setup configuration row */}
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
                  
                  {/* Option Controls (1/3 Width) */}
                  <div className="bg-[#FDFCF8] p-5 rounded-xl border-4 border-black shadow-hard-md text-right space-y-4 flex flex-col justify-between" dir="rtl">
                    <div className="space-y-4">
                      <h4 className="font-extrabold text-gray-950 border-b-2 border-black pb-2 text-sm flex items-center gap-1.5 font-display">
                        <Settings className="w-4 h-4 text-black stroke-[2.5]" />
                        إعدادات ملحمة الامتحان 🛠️
                      </h4>

                      {/* Exam Mode select */}
                      <div className="space-y-1">
                        <label className="text-[10px] text-gray-500 font-extrabold block">🚨 وضع ضغط الوقت:</label>
                        <select 
                          value={examMode} 
                          onChange={(e) => setExamMode(e.target.value)}
                          className="w-full bg-white border-2 border-black rounded-lg p-2 text-xs font-sans font-black focus:outline-none"
                        >
                          <option value="Exam Survival Mode">Survival Mode (طوارئ الفجرية - ديفولت)</option>
                          <option value="Fast Review">Fast Review (بصمجة سريعة ع العين)</option>
                          <option value="Deep Review">Deep Review (فهم ولم للمنهج)</option>
                        </select>
                      </div>

                      {/* Humor factor selection */}
                      <div className="space-y-1">
                        <label className="text-[10px] text-gray-500 font-extrabold block font-display">😂 جرعة الهزار والقفشات المصرية:</label>
                        <select 
                          value={humorMode} 
                          onChange={(e) => setHumorMode(e.target.value)}
                          className="w-full bg-white border-2 border-black rounded-lg p-2 text-xs font-sans font-black focus:outline-none"
                        >
                          <option value="Light Humor">Light Humor (نكشات متباعدة ولطيفة - ديفولت)</option>
                          <option value="Savage Mode 😂">Savage Mode (سخرية مصرية قاسية تضحكك! 😂)</option>
                          <option value="No Humor">No Humor (شرح دحيح رسمي ومحترم جداً)</option>
                        </select>
                      </div>

                      {/* Slide visual Style selection */}
                      <div className="space-y-1">
                        <label className="text-[10px] text-gray-500 font-extrabold block">📓 نمط كشكول المذاكرة:</label>
                        <select 
                          value={slideStyle} 
                          onChange={(e) => setSlideStyle(e.target.value)}
                          className="w-full bg-white border-2 border-black rounded-lg p-2 text-xs font-sans font-black focus:outline-none"
                        >
                          <option value="Handwritten Notes">Handwritten Vibes (كشكول ورق مسطر دافي)</option>
                          <option value="Clean Notes">Clean Corporate (ملخص تيك وسلاسل هندسية)</option>
                          <option value="Flashcards">Minimal cards (كروت ممتعة للتسميع المباشر)</option>
                        </select>
                      </div>

                      {/* Casual dialect seleciton */}
                      <div className="space-y-1">
                        <label className="text-[10px] text-gray-500 font-extrabold block">🗣️ اللهجة السائدة للشرح:</label>
                        <select 
                          value={languageStyle} 
                          onChange={(e) => setLanguageStyle(e.target.value)}
                          className="w-full bg-white border-2 border-black rounded-lg p-2 text-xs font-sans font-black focus:outline-none opacity-70 cursor-not-allowed"
                          disabled
                        >
                          <option value="Egyptian Casual">Egyptian Colloquial (العامية المصرية الأليفة)</option>
                        </select>
                      </div>
                    </div>

                    <div className="text-[10px] text-gray-650 pt-3 border-t-2 border-black font-sans font-bold leading-normal">
                      بمجرد الرفع، سيقوم النظام تلقائياً بتطبيق إعدادات الصياغة اللي اخترتها لعرض الملازم بدقة!
                    </div>
                  </div>

                  {/* Core Upload Drag&Drop Area (2/3 Width) */}
                  <div className="md:col-span-2 space-y-4">
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`h-[240px] rounded-xl border-4 border-dashed transition flex flex-col items-center justify-center p-6 text-center cursor-pointer select-none relative overflow-hidden group bg-white ${isDragging ? 'border-[#FFD100] bg-[#FFD100]/10' : 'border-black hover:border-black shadow-hard-md'}`}
                    >
                      {/* background decoration icons */}
                      <div className="absolute right-4 bottom-4 opacity-15 pointer-events-none text-gray-400">
                        <BookOpen className="w-16 h-16 shrink-0" />
                      </div>
                      
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileUpload} 
                        accept="application/pdf" 
                        className="hidden" 
                      />

                      <div className="space-y-4 relative z-10">
                        <div className="w-14 h-14 bg-[#FFD100] border-2 border-black rounded-lg flex items-center justify-center mx-auto transition-transform group-hover:scale-110 shadow-hard-sm">
                          <Upload className="w-6 h-6 text-black stroke-[3]" />
                        </div>
                        
                        <div className="space-y-1.5">
                          <h3 className="font-black text-sm md:text-base text-black font-display" dir="rtl">
                            اسحب ملف الـ PDF الأكاديمي هنا أو انقر للتصفح 📚
                          </h3>
                          <p className="text-gray-600 text-xs font-bold" dir="rtl">
                            الحد الأقصى للملف: 50 ميجابايت. ندعم الملازم الإنجليزية والعربية معاً.
                          </p>
                        </div>

                        <div className="inline-flex px-3 py-1 bg-[#FFD100]/20 text-black font-black border-2 border-black rounded-sm text-[10px] font-sans leading-none shadow-hard-xs">
                          ⚡ معالجة فورية وتلخيص ذكي بـ Gemini
                        </div>
                      </div>
                    </div>

                    {/* Quick Demo Selector / Syllabus manual entry controls */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-[#FFD100]/15 rounded-xl border-3 border-black shadow-hard-sm" dir="rtl">
                      <div className="text-right">
                        <h4 className="font-extrabold text-black text-xs font-display">معندكش ملف PDF للمادة جاهز دلوقتي؟ 🧑‍🎓</h4>
                        <p className="text-gray-900 text-[10px] font-bold mt-0.5">افتح الديمو الجاهز وجرب الميزان والأجواء على مادة تراكيب البيانات والامتحانات</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => triggerDemo('ds_algo')}
                          className="px-5 py-2.5 bg-black hover:bg-white text-[#FFD100] hover:text-black hover:scale-105 active:scale-95 text-xs font-black rounded-lg border-2 border-black shadow-hard-sm transition flex items-center gap-1.5 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          جرّب الديمو السريع (مادة هياكل البيانات)
                        </button>
                      </div>
                    </div>

                    {/* Special Nasser Mansi Entry Banner */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-rose-50 border-3 border-rose-500 rounded-xl shadow-hard-sm" dir="rtl">
                      <div className="text-right">
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-rose-500 text-white text-[9px] font-black rounded-sm border border-rose-600 animate-pulse uppercase tracking-wider mb-1">
                          ⚽ ركن البصمجة الكروية الخالدة!
                        </div>
                        <h4 className="font-extrabold text-rose-950 text-xs font-display flex items-center gap-1">
                          👑 صالون ومعرض الكابتن ناصر منسي (منقذ الدقيقة 90+)
                        </h4>
                        <p className="text-rose-900 text-[10px] font-bold mt-0.5">
                          عايز تضحك وتشوف نصائح البصمجة الكروية ونظرية اللمسة الذهبية وثقة البطل في ليلة الامتحان مباشرة؟
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => triggerDemo('ds_algo', 'nasser_mansi')}
                          className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white hover:scale-105 active:scale-95 text-xs font-black rounded-lg border-2 border-black shadow-hard-sm transition flex items-center gap-1.5 cursor-pointer"
                        >
                          ⚽ ادخل لصالون ناصر منسي مباشرة! 🏆
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Option for pasting manual syllabus text for simple review */}
                <div className="max-w-4xl mx-auto pt-2" dir="rtl">
                  {!showManualSyllabus ? (
                    <button
                      onClick={() => setShowManualSyllabus(true)}
                      className="text-xs text-gray-500 hover:text-black font-bold underline"
                    >
                      عندك نصوص أو منهج منسوح حابب تكتبه بإيدك مباشرة؟ انقر هنا
                    </button>
                  ) : (
                    <div className="bg-white p-5 rounded-xl border-4 border-black text-right space-y-3 shadow-hard-md">
                      <div className="flex items-center justify-between">
                        <h5 className="font-black text-gray-950 text-xs">انسخ نصوص المنهج هنا مباشرة 📝</h5>
                        <button 
                          onClick={() => setShowManualSyllabus(false)} 
                          className="text-xs text-red-600 font-extrabold hover:underline"
                        >
                          إغلاق ✔
                        </button>
                      </div>
                      <textarea
                        value={syllabusText}
                        onChange={(e) => setSyllabusText(e.target.value)}
                        placeholder="الصق هنا محاضرات المادة، الشرح، أو نصوص الـ Syllabus اللي حابب نحولها لملخص ليلة الامتحان السريع..."
                        className="w-full h-24 bg-slate-50 border-2 border-black rounded-lg p-3 text-xs placeholder:text-gray-400 font-black focus:outline-none resize-none"
                      />
                      <div className="flex justify-end">
                        <button
                          onClick={() => {
                            if (syllabusText.trim().length === 0) {
                              alert('اكتب نصوص الامتحان يا بطل أولاً!');
                              return;
                            }
                            triggerProcessingSimulation(syllabusText);
                          }}
                          className="px-4 py-2 bg-black hover:bg-[#FFD100] text-[#FFD100] hover:text-black text-xs font-black border-2 border-black rounded-lg transition cursor-pointer shadow-hard-sm"
                        >
                          ابصم المنهج والعب ليلة الامتحان ⚡
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* How it works landing layout decoration widget */}
              <HowItWorks />
            </motion.div>
          )}

          {/* STEP 2: Processing Room (أوضة البصمجة) */}
          {step === 'processing' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-xl mx-auto py-16 px-4 text-center space-y-8"
              dir="rtl"
            >
              {/* Center visual animated brain element */}
              <div className="relative w-28 h-28 mx-auto">
                <div className="absolute inset-0 bg-[#FFD100] opacity-30 rounded-full blur-xl animate-pulse"></div>
                <div className="w-28 h-28 bg-black border-4 border-[#FFD100] rounded-xl flex items-center justify-center shadow-hard-md relative z-10">
                  <Coffee className="w-10 h-10 text-[#FFD100] animate-bounce" />
                </div>
                {/* floating particles layout markers */}
                <span className="absolute -top-3 -right-3 text-lg">💡</span>
                <span className="absolute -bottom-3 -left-3 text-lg animate-pulse">🔥</span>
                <span className="absolute top-1/2 -left-8 text-sm bg-[#FFD100] text-black font-black border border-black px-2 py-0.5 rounded-sm">بصمج</span>
              </div>

              {/* Loader progress and humor subtitles */}
              <div className="space-y-3">
                <h3 className="text-xl font-black text-black font-display">
                  جارى تفكيك المحتوى وبناء ملزمة الإنقاذ... 👀
                </h3>
                
                {/* Live loading message display with sliding effects */}
                <div className="min-h-[44px] flex items-center justify-center p-3 bg-[#FFD100]/20 rounded-xl border-2 border-black shadow-hard-sm max-w-sm mx-auto">
                  <p className="text-black text-xs font-black leading-relaxed font-sans">
                    {loadingStep}
                  </p>
                </div>
              </div>

              {/* visual helper lines */}
              <div className="w-48 bg-gray-200 h-2 rounded-full border border-black mx-auto overflow-hidden">
                <div className="h-full bg-black animate-infinite-width duration-300 w-full animate-pulse"></div>
              </div>

              <div className="text-[10px] text-gray-500 font-extrabold leading-normal max-w-xs mx-auto">
                الموضوع بياخد من 10 لـ 30 ثانية بس ع السيرفر لفك الرغي الأكاديمي وصقل السلايدات. اتمطع واستنى! 😂
              </div>
            </motion.div>
          )}

          {/* STEP 3: Core Dashboard Workspace */}
          {step === 'dashboard' && deck && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-6xl mx-auto px-4 py-8 space-y-8"
            >
              {/* Course Title Widget Card */}
              <div className="bg-white p-6 rounded-xl border-4 border-black shadow-hard-md flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-right" dir="rtl">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <span className="px-2 py-0.5 bg-black text-[#FFD100] text-[10px] font-black rounded-sm border border-black font-mono">
                      LOADED COURSE
                    </span>
                    <span className="text-[10px] text-gray-600 font-extrabold">
                      {deck.metadata.examMode} • {deck.metadata.humorMode}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-gray-950 font-display">
                    ملزمة ليلة امتحان: {deck.metadata.courseName}
                  </h3>
                  <p className="text-gray-900 font-sans font-bold text-xs">
                    💡 <strong>وصية ليلتك:</strong> &ldquo;{deck.metadata.survivalTip}&rdquo;
                  </p>
                </div>

                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={resetAll}
                    className="px-4 py-2 bg-black hover:bg-[#FFD100] text-[#FFD100] hover:text-black font-black border-2 border-black text-xs rounded-lg shadow-hard-sm transition"
                  >
                    ارفع مادة تانية 📚
                  </button>
                </div>
              </div>

              {/* Split layout: Selector Sidebar vs Active Tab view */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                
                {/* Navigation Topic Select Sidebar - Only shown on Slides Tab */}
                <div className="space-y-4" dir="rtl">
                  
                  {/* Primary Tab Buttons controller */}
                  <div className="bg-[#FDFCF8] p-3 rounded-xl border-4 border-black shadow-hard-sm space-y-1.5 font-display text-right">
                    <span className="text-[10px] text-gray-500 font-black block mb-2 px-1">
                      القائمة الرئيسية 🧭
                    </span>

                    <button
                      onClick={() => setActiveTab('slides')}
                      className={`w-full py-2 px-3 rounded-sm font-black text-xs flex items-center justify-between border-2 border-black transition ${activeTab === 'slides' ? 'bg-[#FFD100] text-black shadow-none' : 'bg-white hover:bg-[#FFD100]/25 text-black shadow-hard-sm'}`}
                    >
                      <span className="flex items-center gap-2">
                        <span>📓</span>
                        سلايدات الشرح الذكية
                      </span>
                      <span className="text-[10px] font-mono font-black">
                        ({deck.topics.reduce((acc, t) => acc + t.slides.length, 0)})
                      </span>
                    </button>

                    <button
                      onClick={() => setActiveTab('probabilities')}
                      className={`w-full py-2 px-3 rounded-sm font-black text-xs flex items-center justify-between border-2 border-black transition ${activeTab === 'probabilities' ? 'bg-[#FFD100] text-black shadow-none' : 'bg-white hover:bg-[#FFD100]/25 text-black shadow-hard-sm'}`}
                    >
                      <span className="flex items-center gap-2">
                        <span>🔥</span>
                        محرك احتمالية الامتحان
                      </span>
                      <span className="px-1.5 py-0.5 bg-rose-500 text-white text-[9px] font-black rounded border border-black leading-none font-sans">
                        Engine
                      </span>
                    </button>

                    <button
                      onClick={() => setActiveTab('cheat_sheet')}
                      className={`w-full py-2 px-3 rounded-sm font-black text-xs flex items-center justify-between border-2 border-black transition ${activeTab === 'cheat_sheet' ? 'bg-[#FFD100] text-black shadow-none' : 'bg-white hover:bg-[#FFD100]/25 text-black shadow-hard-sm'}`}
                    >
                      <span className="flex items-center gap-2">
                        <span>⏱️</span>
                        ملخص الـ 60 دقيقة الباقية
                      </span>
                      <span className="px-1.5 py-0.5 bg-black text-[#FFD100] text-[9px] font-black rounded border border-black leading-none font-mono">
                        طوارئ
                      </span>
                    </button>

                    <button
                      onClick={() => setActiveTab('flashcards')}
                      className={`w-full py-2 px-3 rounded-sm font-black text-xs flex items-center justify-between border-2 border-black transition ${activeTab === 'flashcards' ? 'bg-[#FFD100] text-black shadow-none' : 'bg-white hover:bg-[#FFD100]/25 text-black shadow-hard-sm'}`}
                    >
                      <span className="flex items-center gap-2">
                        <span>📇</span>
                        كروت البصمجة للتسميع
                      </span>
                      <span className="text-[10px] font-mono font-black">
                        ({deck.flashcards.length})
                      </span>
                    </button>

                    <button
                      onClick={() => setActiveTab('notebook_print')}
                      className={`w-full py-2 px-3 rounded-sm font-black text-xs flex items-center justify-between border-2 border-black transition ${activeTab === 'notebook_print' ? 'bg-[#FFD100] text-[#000] shadow-none' : 'bg-white hover:bg-[#FFD100]/25 text-black shadow-hard-sm'}`}
                    >
                      <span className="flex items-center gap-2">
                        <span>📥</span>
                        تحميل وتنزيل الكشكول كـ PDF
                      </span>
                      <span className="px-1.5 py-0.5 bg-[#FFD100] border border-black text-black text-[9px] font-black rounded font-mono leading-none font-display">
                        جديد ✨
                      </span>
                    </button>

                    <button
                      onClick={() => setActiveTab('nasser_mansi')}
                      className={`w-full py-2 px-3 rounded-sm font-black text-xs flex items-center justify-between border-2 border-black transition ${activeTab === 'nasser_mansi' ? 'bg-[#FFD100] text-black shadow-none' : 'bg-white hover:bg-[#FFD100]/25 text-black shadow-hard-sm'}`}
                    >
                      <span className="flex items-center gap-2">
                        <span>⚽</span>
                        صالون كابتن ناصر منسي
                      </span>
                      <span className="px-1.5 py-0.5 bg-rose-500 text-white text-[9px] font-black rounded border border-black leading-none font-sans animate-pulse">
                        90+ 🔥
                      </span>
                    </button>
                  </div>

                  {/* Secondary Selector pane (Only visible if active tab is active slides) */}
                  {activeTab === 'slides' && (
                    <div className="bg-[#FDFCF8] p-4 rounded-xl border-4 border-black shadow-hard-sm space-y-3 text-right">
                      <span className="text-[10px] text-gray-500 font-black block">
                        اختر الـ Topic للمذاكرة:
                      </span>
                      
                      <div className="space-y-1">
                        {deck.topics.map((t) => (
                          <button
                            key={t.id}
                            onClick={() => {
                              setActiveTopicId(t.id);
                              // Reset slide state index back to top on topic toggle
                            }}
                            className={`w-full text-right p-2.5 rounded-sm text-xs leading-snug font-sans border-2 border-black transition flex items-center justify-between gap-1.5 font-black ${t.id === activeTopicId ? 'bg-black text-[#FFD100] shadow-none font-bold' : 'bg-white hover:bg-[#FFD100]/10 text-black shadow-hard-sm'}`}
                          >
                            <span className="truncate">{t.name}</span>
                            <span className="shrink-0 text-[9px]">
                              {t.importance === 'High' ? '🔥' : '⭐'}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-4 bg-[#FFD100] border-4 border-black text-black rounded-xl flex items-center gap-3 text-right shadow-hard-sm">
                    <span className="text-xl">🎓</span>
                    <div className="space-y-0.5">
                      <h5 className="text-[11px] font-black font-display text-black">ملاحظة ليلتك من صاحبك الشاطر:</h5>
                      <p className="text-[10px] text-gray-900 font-bold leading-relaxed">
                        ركز في موضوع الـ High priority وتأكد من حل المسائل الكودية وجرب تتبع خطوات تراكيب البيانات.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Main Screen Workspace View (3/4 weight) */}
                <div className="lg:col-span-3">
                  <AnimatePresence mode="wait">
                    
                    {/* View: Study Slides */}
                    {activeTab === 'slides' && (
                      <motion.div
                        key="slides-view"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <SlideDeck 
                          topics={deck.topics} 
                          activeTopicId={activeTopicId} 
                        />
                      </motion.div>
                    )}

                    {/* View: Exam Probabilities index */}
                    {activeTab === 'probabilities' && (
                      <motion.div
                        key="probabilities-view"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <ExamProbabilities 
                          topics={deck.topics} 
                          onSelectTopic={(id) => {
                            setActiveTopicId(id);
                            setActiveTab('slides');
                          }}
                        />
                      </motion.div>
                    )}

                    {/* View: Cheat Sheet board */}
                    {activeTab === 'cheat_sheet' && (
                      <motion.div
                        key="cheat-sheet-view"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <CheatSheetView cheatSheet={deck.cheatSheet} />
                      </motion.div>
                    )}

                    {/* View: Flashcards flip game */}
                    {activeTab === 'flashcards' && (
                      <motion.div
                        key="flashcards-view"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <FlashcardGame cards={deck.flashcards} />
                      </motion.div>
                    )}

                    {/* View: Compiled Notebook PDF export */}
                    {activeTab === 'notebook_print' && (
                      <motion.div
                        key="notebook-print-view"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <NotebookPrintView deck={deck} />
                      </motion.div>
                    )}

                    {/* View: Nasser Mansi custom meme panel */}
                    {activeTab === 'nasser_mansi' && (
                      <motion.div
                        key="nasser-mansi-memes"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                      >
                        <NasserMansiMemes />
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Page Footer */}
      <footer className="bg-white border-t-4 border-black py-6 px-6 text-center text-xs text-black mt-12">
        <div className="max-w-7xl mx-auto space-y-2">
          <p dir="rtl" className="font-sans font-black text-xs sm:text-sm">
            👑 الفكرة والامتلاك وإشراف البصمجة: <span className="bg-[#FFD100] px-2 py-0.5 border-2 border-black rounded shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-black inline-block">يحيى خلف فخري (Yehia Khalaf Fakhry)</span>
          </p>
          <p dir="rtl" className="text-gray-800 font-bold text-[11px] mt-1.5Packed">
            صنع بحب للطلبة في مصر لتسهيل ملحمة الامتحانات ومواكبة الزنقة بضحكة وهزار تمنع الجلطة 😂🧠
          </p>
          <div className="flex items-center justify-center gap-1.5 font-mono text-[10px] font-black pt-1">
            <span>Exam Night Slides 🇪🇬</span>
            <span>•</span>
            <span>Owner: Yehia Khalaf Fakhry</span>
            <span>•</span>
            <span>Built server-side via Google Gemini 3.5 Flash</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
