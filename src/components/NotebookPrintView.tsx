/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Topic, Slide, ExamNightDeck } from '../types';
import { FileText, Printer, Check, Copy, HelpCircle, Download, BookOpen, Layers, Settings, Eye } from 'lucide-react';

interface NotebookPrintViewProps {
  deck: ExamNightDeck;
}

export default function NotebookPrintView({ deck }: NotebookPrintViewProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [printLayout, setPrintLayout] = useState<'single' | 'grid'>('single');
  const [includeCheatSheet, setIncludeCheatSheet] = useState<boolean>(true);

  // Filter slides based on topic selection
  const filteredTopics = selectedTopicId === 'all' 
    ? deck.topics 
    : deck.topics.filter(t => t.id === selectedTopicId);

  const handlePrint = () => {
    // Adding a temporary class to the body for printed notebook mode if needed
    window.print();
  };

  const downloadAsMarkdown = () => {
    let markdownContent = `# ${deck.metadata.courseName}\n`;
    markdownContent += `## ملخص ليلة الامتحان - كشكول البصمجة الذكية\n`;
    markdownContent += `👑 فكرة وتطوير: يحيى خلف فخري (Yehia Khalaf Fakhry)\n`;
    markdownContent += `وضع الامتحان: ${deck.metadata.examMode} | جرعة الهزار: ${deck.metadata.humorMode}\n\n`;
    
    deck.topics.forEach((topic, tIdx) => {
      markdownContent += `\n=========================================\n`;
      markdownContent += `📂 الموضوع ${tIdx + 1}: ${topic.name} (أهمية: ${topic.importance})\n`;
      markdownContent += `=========================================\n\n`;
      
      topic.slides.forEach((slide, sIdx) => {
        markdownContent += `### [سلايد ${sIdx + 1}] ${slide.title}\n`;
        markdownContent += `💡 الفكرة بالعامية Egyptian:\n"${slide.idea}"\n\n`;
        markdownContent += `📝 الشرح المبسط:\n${slide.summary}\n\n`;
        
        if (slide.formula) {
          markdownContent += `📊 القانون: ${slide.formula.equation}\n`;
          markdownContent += `🔍 طريقة البصمجة: ${slide.formula.meaning}\n`;
          markdownContent += `✨ مثال سريع: ${slide.formula.quickExample}\n\n`;
        }
        
        if (slide.processSteps && slide.processSteps.length > 0) {
          markdownContent += `⚙️ الخطوات والترتيب:\n`;
          slide.processSteps.forEach((step, stepIdx) => {
            markdownContent += `  ${stepIdx + 1}. ${step}\n`;
          });
          markdownContent += `\n`;
        }
        
        if (slide.expectedQuestion) {
          markdownContent += `❓ سؤال الامتحان المتوقع: ${slide.expectedQuestion}\n`;
          markdownContent += `✔️ الإجابة النموذجية: ${slide.modelAnswer}\n\n`;
        }
        
        if (slide.review30s) {
          markdownContent += `⏱️ مراجعة الـ 30 ثانية الأخيرة: ${slide.review30s}\n\n`;
        }
        markdownContent += `-----------------------------------------\n`;
      });
    });
    
    if (deck.cheatSheet) {
      markdownContent += `\n=========================================\n`;
      markdownContent += `📚 ملخص الـ 60 دقيقة الأخيرة ومنقذ اللحظات الأخيرة\n`;
      markdownContent += `=========================================\n\n`;
      
      markdownContent += `🎓 أهم التعريفات (Definitions):\n`;
      deck.cheatSheet.definitions.forEach(def => {
        markdownContent += `- **${def.term}**: ${def.definition}\n`;
      });
      
      markdownContent += `\n📊 القوانين والمعادلات السريعة:\n`;
      deck.cheatSheet.formulas.forEach(frm => {
        markdownContent += `- **${frm.equation}**: ${frm.context}\n`;
      });
      
      markdownContent += `\n⏱️ إرشادات وتريكات اللحظات الأخيرة في المعركة:\n`;
      deck.cheatSheet.lastMinuteShortcuts.forEach(rec => {
        markdownContent += `- ${rec}\n`;
      });
    }

    markdownContent += `\n\n⚽ صالون كابتن ناصر منسي ⚽\n`;
    markdownContent += `تكتيك الـ 90+ لإنقاذ الساعات الأخيرة:\n`;
    markdownContent += `- ثقة وليدر شيب من كابتن ناصر منسي عم الناس!\n`;
    
    const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `كشكول_البصمجة_${deck.metadata.courseName.replace(/\s+/g, '_')}.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Configuration & Action Card */}
      <div className="bg-white p-6 rounded-xl border-4 border-black shadow-hard-md space-y-4 print:hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-2 border-black pb-4">
          <div className="space-y-1">
            <span className="px-2.5 py-1 bg-[#FFD100] text-black text-[10px] font-black rounded-sm border border-black uppercase tracking-wider font-display inline-block">
              📥 تجميع ملزمة ليلة الامتحان (PDF / Markdown)
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-gray-950 font-display">
              تصدير المنهج كـ كشكول ورقي أو ملف نصوص
            </h3>
            <p className="text-gray-600 text-xs font-bold leading-relaxed">
              هنا بطل الليلة تقدر تحوّل السلايدات لكشكول ورق مسطر دافي وجاهز للطباعة والتحميل أو ملف نصوص Markdown فوري!
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch gap-2 w-full sm:w-auto">
            <button
              onClick={handlePrint}
              className="px-5 py-3.5 bg-black hover:bg-[#FFD100] text-[#FFD100] hover:text-black font-black text-xs rounded-xl border-2 border-black shadow-hard-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4 stroke-[2.5]" />
              تنزيل كـ PDF / طباعة 🚀
            </button>

            <button
              onClick={downloadAsMarkdown}
              className="px-5 py-3.5 bg-white hover:bg-black text-black hover:text-[#FFD100] font-black text-xs rounded-xl border-2 border-black shadow-hard-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4 stroke-[2.5]" />
              تنزيل كملف نصوص Markdown 📝
            </button>
          </div>
        </div>

        {/* Notebook compiling controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-right">
          {/* Topic Filter selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] text-gray-500 font-extrabold block">📌 المواضيع المطلوب تضمينها:</label>
            <select
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="w-full bg-[#FDFCF8] border-2 border-black rounded-lg p-2 text-xs font-black focus:outline-none"
            >
              <option value="all">كل المنهج المُلخص ({deck.topics.length} مواضيع)</option>
              {deck.topics.map(t => (
                <option key={t.id} value={t.id}>موضوع: {t.name}</option>
              ))}
            </select>
          </div>

          {/* Print Layout Format selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] text-gray-500 font-extrabold block">📐 تنسيق السلايد بالمطبوعة:</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPrintLayout('single')}
                className={`py-2 px-3 text-xs font-black border-2 border-black rounded-lg transition ${printLayout === 'single' ? 'bg-[#FFD100] text-black' : 'bg-white hover:bg-[#FFD100]/25'}`}
              >
                📕 سلايد في كل صفحة (أوضح)
              </button>
              <button
                type="button"
                onClick={() => setPrintLayout('grid')}
                className={`py-2 px-3 text-xs font-black border-2 border-black rounded-lg transition ${printLayout === 'grid' ? 'bg-[#FFD100] text-black' : 'bg-white hover:bg-[#FFD100]/25'}`}
              >
                📑 صفحتين بالورقة (توفير ورق)
              </button>
            </div>
          </div>

          {/* Include Cheat sheet checklist */}
          <div className="space-y-1.5 flex flex-col justify-end">
            <label className="flex items-center gap-2 cursor-pointer p-2 bg-[#FDFCF8] border-2 border-black rounded-lg select-none">
              <input
                type="checkbox"
                checked={includeCheatSheet}
                onChange={(e) => setIncludeCheatSheet(e.target.checked)}
                className="w-4 h-4 text-black border-2 border-black focus:ring-0 rounded-sm cursor-pointer"
              />
              <span className="text-xs font-black text-gray-950">
                تضمين ملخص الـ 60 دقيقة الأخيرة في نهاية الكشكول
              </span>
            </label>
          </div>
        </div>

        {/* Warning advisory about iframe print blocking */}
        <div className="p-4 bg-rose-50 border-2 border-rose-500 rounded-xl space-y-2 text-xs" dir="rtl">
          <div className="flex items-center gap-1.5 text-rose-700 font-black">
            <span className="text-base animate-bounce">🚨</span>
            <h5>تنبيه لضمان حفظ الـ PDF بنجاح ومنع حجب المتصفح:</h5>
          </div>
          <p className="text-rose-950 font-bold leading-relaxed pr-1">
            لأنك تتصفح التطبيق من داخل شاشة معمل المعاينة المصغرة (iframe)، يقوم المتصفح تلقائياً بحظر نافذة طباعة الـ PDF حمايةً لك. 
            لكي يعمل زر التنزيل وحفظ الـ PDF بشكل فوري وسليم، يرجى الضغط على أيقونة 
            <strong className="text-rose-950 underline font-black"> (Open in new window / افتح في نافذة جديدة) ↗️ </strong>
            الموجودة في أقصى اليمين بالأعلى بجانب شاشة المعاينة، ومن هناك ستعمل نافذة الطباعة كـ PDF في غضون ثانية واحدة!
          </p>
          <div className="pt-1.5 max-w-max">
            <span className="text-[10px] bg-rose-500 text-white px-2 py-0.5 rounded-sm font-black border border-rose-700">
              💡 حل بديل سريع: يمكنك الضغط على زر "تنزيل كملف نصوص Markdown 📝" باللون الأبيض بالأعلى لتحميل كل الملخص فوراً حتى داخل المعاينة!
            </span>
          </div>
        </div>

        {/* Informative Instructions Alert */}
        <div className="p-4 bg-[#FFD100]/15 rounded-xl border-2 border-black flex items-start gap-2 text-xs">
          <span className="text-lg">💡</span>
          <div className="space-y-1 font-bold">
            <h5 className="font-extrabold text-[#1A1A1A]">خطى الطباعة كـ PDF بعد فتح التطبيق في نافذة مستقلة:</h5>
            <ol className="list-decimal list-inside space-y-1 pr-1 text-gray-800">
              <li>اضغط على زر <strong className="text-black">تنزيل كـ PDF / طباعة</strong> باللون الأسود بالأعلى.</li>
              <li>من نافذة الطباعة المنبثقة، غيّر الوجهة (Destination) إلى <strong className="text-black">حفظ بتنسيق PDF (Save as PDF)</strong>.</li>
              <li>للحصول على أفضل مظهر للكشكول، فعّل خيار <strong className="text-black">رسوم الخلفية (Background graphics)</strong> في إعدادات المتصفح الإضافية، وألغِ ترويسات الصفحات (Headers & footers).</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Visual Binder Wire Divider & Header - Virtual Print Container Area */}
      <div className="bg-white border-4 border-black rounded-2xl shadow-hard-lg overflow-hidden p-4 sm:p-8 print:border-0 print:shadow-none print:p-0">
        
        {/* Course Info Banner Book Title */}
        <div className="bg-black text-[#FFD100] p-6 rounded-xl border-2 border-black flex flex-col md:flex-row md:items-center justify-between gap-4 text-center md:text-right print:rounded-none">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-black font-display text-[#FFD100]">
              {deck.metadata.courseName}
            </h2>
            <p className="text-gray-300 text-xs font-bold leading-relaxed">
              📓 كشكول بصمجة ليلة الامتحان من صاحبك الشاطر 😎 • وضع {deck.metadata.examMode}
            </p>
          </div>
          <div className="text-left font-mono font-black text-sm text-[#FFD100] border-2 border-[#FFD100] px-4 py-1.5 rounded bg-amber-950/20">
            E-NIGHT NOTEBOOK
          </div>
        </div>

        {/* SPIRAL BINDER DECORATIVE RAIL (Visible only on UI screen interface) */}
        <div className="flex justify-between px-8 -my-2 relative z-20 pointer-events-none print:hidden">
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-2.5 h-10 bg-slate-400 rounded-full border-2 border-black" />
              <div className="w-4 h-4 bg-gray-200 border-2 border-black rounded-full -mt-2.5" />
            </div>
          ))}
        </div>

        {/* LIVE PRINT DOCUMENT CONTENT WRAPPER */}
        <div className="space-y-8 pt-4 md:pt-6 print:space-y-12">
          
          {filteredTopics.map((topic, tIdx) => (
            <div key={topic.id} className="space-y-6 print:break-before-page">
              
              {/* Topic Cover Badge Header */}
              <div className="p-3 bg-gray-100 rounded-lg border-2 border-black flex items-center justify-between pr-4">
                <span className="font-extrabold text-sm text-gray-950">
                  📂 الموضوع {tIdx + 1}: {topic.name}
                </span>
                <span className="text-[10px] bg-black text-[#FFD100] font-black px-2 py-0.5 rounded-sm">
                  أهمية: {topic.importance}
                </span>
              </div>

              {/* Topic slides grid/sequential pages */}
              <div className={printLayout === 'grid' ? "grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2" : "space-y-8 print:space-y-12"}>
                {topic.slides.map((slide, sIdx) => (
                  <div 
                    key={slide.id} 
                    className={`bg-[#FDFCF8] rounded-xl border-4 border-black p-6 space-y-4 shadow-hard-sm relative overflow-hidden notebook-paper-print print:break-inside-avoid`}
                    style={{ pageBreakInside: 'avoid' }}
                  >
                    {/* Ring notches decorative sidebar inside print layout */}
                    <div className="absolute right-0 top-0 bottom-0 w-6 bg-slate-100/50 border-l border-gray-300 flex flex-col justify-around py-4 items-center print:hidden">
                      {Array.from({ length: 4 }).map((_, r) => (
                        <div key={r} className="w-3 h-3 bg-white border border-gray-400 rounded-full" />
                      ))}
                    </div>

                    {/* Lined watermark note cover feel */}
                    <div className="pr-2">
                      <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-2">
                        <span className="text-[9px] bg-black text-[#FFD100] font-black px-2 py-0.5 rounded-sm">
                          SLIDE {sIdx + 1}
                        </span>
                        <span className="text-[10px] text-gray-500 font-extrabold">
                          أولوية: {slide.priority} 🔥
                        </span>
                      </div>

                      <h4 className="text-base font-black text-gray-950 font-display">
                        {slide.title}
                      </h4>

                      {/* Slang Core Idea */}
                      <div className="my-2 p-3 bg-[#FFD100]/15 rounded-lg border border-black space-y-1">
                        <span className="text-[10px] text-gray-900 font-black block">💡 الفكرة بالعامية:</span>
                        <p className="text-xs text-gray-950 leading-relaxed font-bold italic">
                          &ldquo;{slide.idea}&rdquo;
                        </p>
                      </div>

                      {/* Brief Description */}
                      <p className="text-xs text-gray-800 leading-relaxed font-medium mt-2">
                        {slide.summary}
                      </p>

                      {/* Formula display block */}
                      {slide.formula && (
                        <div className="p-3 bg-black text-white rounded-lg border border-black space-y-1.5 my-2">
                          <code className="text-xs text-[#FFD100] font-black block text-center font-mono">
                            {slide.formula.equation}
                          </code>
                          <p className="text-[10px] text-gray-300 leading-relaxed font-bold">
                            🔍 <strong>البصمجة:</strong> {slide.formula.meaning} ✨ <strong>مثال:</strong> {slide.formula.quickExample}
                          </p>
                        </div>
                      )}

                      {/* Process step lines if any */}
                      {slide.processSteps && slide.processSteps.length > 0 && (
                        <div className="space-y-1.5 my-2.5">
                          <span className="text-[10px] text-gray-900 font-black block">⚙️ الخطوات والترتيب:</span>
                          <div className="flex flex-wrap gap-1.5">
                            {slide.processSteps.map((step, s) => (
                              <span key={s} className="px-2 py-1 bg-white border border-black text-[10px] rounded-lg font-bold">
                                {s + 1}- {step}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Expected Q / Modell answers */}
                      {slide.expectedQuestion && (
                        <div className="p-3 bg-white border border-gray-300 rounded-lg space-y-1.5 my-2">
                          <span className="text-[9px] bg-[#FFD100] text-black font-black px-1.5 py-0.5 rounded">❓ سؤال الامتحان المتكرر:</span>
                          <p className="text-xs font-black text-gray-900">{slide.expectedQuestion}</p>
                          <p className="text-[11px] text-gray-600 leading-relaxed">
                            <strong>النموذجية:</strong> {slide.modelAnswer}
                          </p>
                        </div>
                      )}

                      {/* 30 seconds final summary preview advice */}
                      {slide.review30s && (
                        <div className="p-2 border-r-4 border-black bg-gray-50 text-[10px] text-gray-950 italic font-bold my-2">
                          ⏱ {slide.review30s}
                        </div>
                      )}
                    </div>

                  </div>
                ))}
              </div>

            </div>
          ))}

          {/* Optional: Add Cheat sheet booklet section in notebook */}
          {includeCheatSheet && deck.cheatSheet && (
            <div className="space-y-6 pt-6 border-t-4 border-black print:break-before-page">
              <div className="p-3.5 bg-black text-[#FFD100] rounded-lg border-2 border-black flex items-center justify-between">
                <span className="font-extrabold text-sm">
                  📚 ملحق ملخص الـ 60 دقيقة الأخيرة ومنقذ اللحظات الحاسمة
                </span>
                <span className="text-[10px] bg-[#FFD100] text-black font-black px-2 py-0.5 rounded-sm">
                  SHORTCUT CHEAT BOARD
                </span>
              </div>

              {/* Lined Cheat Sheet Items */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Print Definitions */}
                <div className="bg-[#FDFCF8] rounded-xl border-4 border-black p-4 space-y-2.5 shadow-hard-sm">
                  <h5 className="font-black text-xs text-gray-950 border-b border-black pb-1.5 flex items-center gap-1">
                    🎓 أهم التعريفات (Definitions)
                  </h5>
                  <ul className="space-y-2 pr-1">
                    {deck.cheatSheet.definitions.map((def, dIdx) => (
                      <li key={dIdx} className="text-xs space-y-0.5 border-b border-gray-200 pb-1.5 last:border-0">
                        <strong className="text-black block font-mono">{def.term}</strong>
                        <p className="text-gray-700 leading-relaxed">{def.definition}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Print Formulas */}
                {deck.cheatSheet.formulas.length > 0 && (
                  <div className="bg-[#FDFCF8] rounded-xl border-4 border-black p-4 space-y-2.5 shadow-hard-sm">
                    <h5 className="font-black text-xs text-gray-950 border-b border-black pb-1.5 flex items-center gap-1">
                      📊 بنك القوانين والمعادلات السريعة
                    </h5>
                    <div className="space-y-3">
                      {deck.cheatSheet.formulas.map((frm, fIdx) => (
                        <div key={fIdx} className="text-xs space-y-1">
                          <code className="text-xs text-black block bg-amber-50 p-1 rounded border border-black/40 text-center font-mono font-bold">
                            {frm.equation}
                          </code>
                          <p className="text-gray-600 font-sans tracking-wide leading-relaxed">
                            💡 {frm.context}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Survival advice for final minutes */}
              {deck.cheatSheet.lastMinuteShortcuts.length > 0 && (
                <div className="bg-[#FFD100]/20 p-5 rounded-xl border-2 border-black space-y-3">
                  <h5 className="font-black text-xs text-gray-950">⏱️ تريكات الحفظ وإرشادات الساعات الستة الأخيرة قبل ورقة الأسئلة:</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold leading-relaxed text-slate-800 pr-1">
                    {deck.cheatSheet.lastMinuteShortcuts.map((adv, aIdx) => (
                      <div key={aIdx} className="flex items-start gap-1 p-2 bg-white rounded border border-gray-300">
                        <span className="text-[#FFD100] font-black">★</span>
                        <span>{adv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
