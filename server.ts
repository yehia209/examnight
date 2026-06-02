/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Body parser with 50mb limit for massive PDF extracted texts
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Initialize Google GenAI
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Custom Demo content for quick "Try Demo" workflow
const DEMO_DECKS: Record<string, any> = {
  ds_algo: {
    metadata: {
      courseName: "تراكيب البيانات والخوارزميات (Data Structures 101)",
      topicCount: 3,
      survivalTip: "الامتحان بكرة يا ريس؟ اشرب شاي عريس وركز في ملخص البصمجة السريعة ده وسيب الباقي على الله! الخوارزميات دي لعبتنا 😎",
      examMode: "Exam Survival Mode",
      humorMode: "Light Humor",
      slideStyle: "Handwritten Notes"
    },
    topics: [
      {
        id: "topic-1",
        name: "خوارزميات البحث والترتيب (Sorting & Searching)",
        importance: "High",
        importanceReason: "الدكتور صابب غضبه في الجزء ده، بيجيب مسألة تتبع (Trace) وسؤال مقارنة بالنص كل سنة من غير تفكير!",
        slides: [
          {
            id: "slide-1-1",
            title: "Bubble Sort (ببل سورت - ترتيب الفقاعات)",
            idea: "أبسط خوارزمية ترتيب في الكوكب، فكرتها شبه الفقاعة في المية، العنصر الكبير بيفضل يطلع لفوق لحد ما يوصل لمكانه الصح في الآخر.",
            summary: "بنقارن كل عنصرين جنب بعض، لو الأول أكبر من التاني بنعمل Swap (تبديل). بنكرر اللفة دي لحد ما البيانات تترتب كلها.",
            priority: "Medium",
            priorityReason: "سهلة بس بطيئة، الدكتور بيحب يسأل عن الـ Complexity بتاعتها في الـ Worst Case.",
            examPoints: [
              "الخوارزمية بتقارن العناصر المتجاورة فقط.",
              "في كل لفة (Pass)، أقصى عنصر بيروح لآخر المجموع.",
              "اسمها Bubble لأن القيم الثقيلة بتهبط والقيم الخفيفة بتطلع لفوق."
            ],
            mustUnderstand: [
              "التبديل (Swapping) بيحصل لما يكون Element[j] > Element[j+1]",
              "الخوارزمية تعتبر Stable لأنها مش بتغير ترتيب العناصر المتساوية."
            ],
            mustMemorize: [
              "Worst-case Time Complexity: O(n²)",
              "Best-case (already sorted with optimization flag): O(n)",
              "Space Complexity: O(1) لأنها In-place sorting."
            ],
            commonMistakes: [
              "أوعى تنسى تعمل Optimization flag يوقف اللفات لو مفيش أي Swap حصل، أحسن ينقصك درجات! 😂"
            ],
            expectedQuestion: "لماذا تعتبر خوارزمية Bubble Sort غير عملية للمصفوفات الكبيرة؟ وما هي كفاءتها الزمنية في الحالة الأسوأ؟",
            modelAnswer: "لأن كفاءتها الزمنية في الحالة الأسوأ هي O(n²)، وهي بطيئة جداً بسبب كثرة عمليات المقارنة والتبديل (Swaps) للمجموعات الكبيرة. الكفاءة المكانية هي O(1) لأنها لا تستهلك ذاكرة إضافية.",
            review30s: "بصمجها كدا: قارن اللي جنب بعض، وبدل لو الكبير على الشمال. لف n مرة. الكفاءة O(n²). ومتتفلسفش في الامتحان! 😂"
          },
          {
            id: "slide-1-2",
            title: "Binary Search (البحث الثنائي)",
            idea: "طريقة ذكية وسريعة تدور بيها على قيمة في مصفوفة. شرطها الأساسي والوحيد: المصفوفة لازم تكون مترتبة (Sorted)! لو مش مترتبة، انسى!",
            summary: "بدل ما تدور عنصر عنصر، بتروح للنص (Mid). لو قيمتك أكبر تروح للفرع اليمين، لو أصغر تروح للشمال، وتكرر. بتقسم المشكلة للنص في كل خطوة.",
            priority: "High",
            priorityReason: "رزعة امتحان جاهزة! الدكتور بيحب يخليك تكتب الكود بتاعها أو تتبع مصفوفة وتطلع عدد المحاولات.",
            examPoints: [
              "المصفوفة لازم تكون مترتبة مسبقًا.",
              "في كل خطوة بنحسب Mid = (Low + High) / 2",
              "سرعتها رهيبة وبتقلل نطاق البحث للنصف كل مرة."
            ],
            mustUnderstand: [
              "لو العنصر أصغر من Mid، بنحرك النهاية: High = Mid - 1",
              "لو العنصر أكبر من Mid، بنحرك البداية: Low = Mid + 1"
            ],
            mustMemorize: [
              "Time Complexity: O(log n)",
              "Space Complexity: O(1) النسخة التكرارية (Iterative)"
            ],
            commonMistakes: [
              "أكبر غلطة تخش الامتحان وتقوله بنعمل Binary search على مصفوفة عشوائية مش مترتبة! دي كفيلة تطير المادة كلها يبويا 😂"
            ],
            expectedQuestion: "تتبع خوارزمية Binary Search للبحث عن الرقم 23 في المصفوفة التالية المترتبة: [2, 5, 8, 12, 16, 23, 38, 56, 72]. اذكر عدد المقارنات.",
            modelAnswer: "المصفوفة تحتوي على 9 عناصر. البداية Low=0، النهاية High=8:\n1. Mid = (0+8)/2 = 4 (الرقم 16). بما أن 23 > 16، ننتقل لليمين: Low = 5.\n2. Mid = (5+8)/2 = 6 (الرقم 38). بما أن 23 < 38، ننتقل لليسار: High = 5.\n3. Mid = (5+5)/2 = 5 (الرقم 23). وجدنا العنصر.\nعدد المقارنات المطلوبة: 3 مقارنات.",
            review30s: "خطوة 1: النص. خطوة 2: قارن واقسم. خطوة 3: كرر. شرطها الترتيب. سرعتها O(log n). خدها في جيبك وسيب الباقي على الله."
          }
        ]
      },
      {
        id: "topic-2",
        name: "تراكيب البيانات الخطية (Linked Lists vs Arrays)",
        importance: "High",
        importanceReason: "مفيش امتحان تراكيب بيانات بيعدي من غير مقارنة قاتلة بين الأري واللينكد ليست. احفظ الفروق صم!",
        slides: [
          {
            id: "slide-2-1",
            title: "الفرق الجوهري بين المصفوفة (Array) والقائمة المتصلة (Linked List)",
            idea: "الأري ده زي صف كراسي ورا بعض في السينما، لازم تحجزهم كلهم جنب بعض من الأول. اللينكد ليست دي زي لعبة الكنز، كل واحد معاه عنوان اللي بعده وموزعين في الصالة عشوائي.",
            summary: "الأري حجمها ثابت ومستمرة في الذاكرة. اللينكد ليست مرنة، كل عنصر (Node) بيشاور على اللي بعده باستخدام Pointer.",
            priority: "High",
            priorityReason: "موضع سؤال مقارنة شهير جداً وبيجي عليه درجتين تلاتة مضمونين.",
            comparisonTable: {
              headers: ["الوجه", "المصفوفة (Array)", "القائمة المتصلة (Linked List)"],
              rows: [
                { key: "تخصيص الحجم", values: ["ثابت ومحدد مسبقاً (Static)", "ديناميكي ومرن جداً (Dynamic)"] },
                { key: "الوصول لعنصر", values: ["سريع جداً بالـ Index بـ O(1)", "بطيء لازم تمشي بالترتيب من الأول بـ O(n)"] },
                { key: "الإضافة والحذف", values: ["بطيء ومكلف O(n) بسبب ترحيل العناصر", "سريع جداً بمجرد تغيير الإشارات O(1)"] },
                { key: "المساحة المفقودة", values: ["لا يوجد (فقط الحجم غير المستخدم)", "يوجد مساحة إضافية لتخزين المؤشرات (Pointers)"] }
              ],
              easyMemorizeTip: "بصمجها كدا: الأري صلبة وسريعة في القراية بس غبية في التعديل. اللينكد ليست مرنة وبطيئة في القراية بس طلقة في التعديل! 🚀"
            },
            examPoints: [
              "Array تحجز كتل متصلة في الذاكرة Sequential memory.",
              "Linked List تستخدم Dynamic memory allocation.",
              "الـ Cache Locality أفضل بكتير في الـ Array."
            ],
            mustUnderstand: [
              "ليه الحذف في الأري بطلبه بـ O(n)؟ عشان بنرحل كل العناصر اللي بعده مكانها الشمال خطوة."
            ],
            mustMemorize: [
              "وصول عشوائي للأري: O(1).",
              "إضافة في أول اللينكد ليست: O(1)."
            ],
            commonMistakes: [
              "أوعى تنسى تنهي اللينكد ليست بـ NULL (أو nullptr) في المؤشر الأخير، لو سبتها عايمة هتعمل Memory Leak والبرنامج هيهنج منك ليلة الامتحان! 😂"
            ],
            expectedQuestion: "متى تفضل استخدام Linked List على Array في التطبيقات العملية؟",
            modelAnswer: "نفضل Linked List عندما نكون بحاجة لإجراء عمليات إضافة وحذف متكررة في بداية القائمة أو نهايتها بشكل مستمر، ومع غياب الحاجة للوصول العشوائي السريع للعناصر، وفي حالات عدم معرفة الحجم الكلي للمعلومات مسبقاً بشكل ثابت.",
            review30s: "أري = كراسي سينما ورا بعض وحجم ثابت. لينكد ليست = شلة صحاب كل واحد عارف رقم تليفون اللي بعده وحجم حر."
          }
        ]
      },
      {
        id: "topic-3",
        name: "المكدس والرتل (Stacks & Queues)",
        importance: "Medium",
        importanceReason: "ساعات بيجيب لك كود بسيط ويقولك إيه الـ Output بتاع تنفيذ العمليات دي على Stack أو Queue.",
        slides: [
          {
            id: "slide-3-1",
            title: "الـ Stack (المكدس) - LIFO",
            idea: "عامل بالظبط زي رصة أطباق فوق بعض. مستحيل تاخد الطبق اللي تحت غير لما تشيل كل اللي فوقه الأول. يعني الآخر يدخل هو الأول يخرج!",
            summary: "هيكل بيانات خطي بيتبع مبدأ Last-In, First-Out (LIFO). له عمليتين أساسيتين: Push عشان تضيف فوق، و Pop عشان تسحب من فوق.",
            priority: "Medium",
            priorityReason: "بيجي عليه مسائل كودية صغيرة وتتبع عمليات.",
            processSteps: [
              "البداية: الـ Stack كدا فاضي، المؤشر top بيشاور على -1.",
              "Push(10): بنزود الـ top خطوة ونحط الـ 10. الـ top يشاور عليها.",
              "Push(20): بنزود الـ top خطوة كمان ونحط الـ 20 فوق الـ 10.",
              "Pop(): بنسحب العنصر اللي فوق اللي هو 20، ونرجع الـ top خطوة لتحت عند الـ 10."
            ],
            examPoints: [
              "مبدأ التشغيل هو LIFO (Last In, First Out).",
              "الوصول فقط متاح للعنصر العلوي (Top).",
              "عملية Pop من مكدس فارغ تؤدي لخطأ اسمه Stack Underflow."
            ],
            mustUnderstand: [
              "ليه الـ Recursion شغال بـ Stack؟ لأن كل استدعاء لدالة بيتحط في مكدس ذاكرة النظام (Call Stack)."
            ],
            mustMemorize: [
              "كفاءة الـ Push والـ Pop هي O(1) دايماً."
            ],
            commonMistakes: [
              "تنسى تتشيك على Empty قبل ما تعمل Pop، ده بيسبب كارثة الـ Underflow وتضيع درجتك في الهوا!"
            ],
            expectedQuestion: "اشرح باختصار مشكلة الـ Stack Overflow ومتى تحدث عملياً؟",
            modelAnswer: "تحدث مشكلة الـ Stack Overflow عندما يمتلئ المكدس المخصص للذاكرة بالكامل وتتم محاولة إضافة عنصر جديد. عملياً، تحدث هذه المشكلة عندما يتم استدعاء دالة بشكل تكراري (Infinite Recursion) دون وجود شرط توقف سليم.",
            review30s: "الستاك = أطباق فوق بعض. اللي يدخل الآخر يخرج الأول. الإضافة والحذف بـ O(1). احذر الـ Overflow."
          }
        ]
      }
    ],
    cheatSheet: {
      definitions: [
        { term: "Sorting", definition: "عملية ترتيب العناصر ترتيباً تصاعدياً أو تنازلياً لتسهيل البحث.", tip: "الترتيب هو مفتاح البصمجة!" },
        { term: "Node", definition: "العنصر الأساسي في اللينكد ليست ويحتوي على البيانات وعنوان النود التالية.", tip: "هي دي القلب النابض للينكد ليست." },
        { term: "LIFO", definition: "Last In First Out - مبدأ هيكل البيانات Stack.", tip: "اللي يجي متأخر يخرج بدري!" }
      ],
      formulas: [
        { equation: "Mid = (Low + High) / 2", context: "حساب مؤشر المنتصف في Binary Search", tip: "حطها في جيبك عشان دي بداية الخطوات" },
        { equation: "NextNode = currentCPU.next", context: "المشي جوة اللينكد ليست", tip: "أوعى تضيع العنوان وإلا هتتوه في الميموري" }
      ],
      keywords: [
        { english: "Data Structure", arabic: "هياكل وتراكيب البيانات" },
        { english: "Space Complexity", arabic: "الكفاءة المكانية (استهلاك الميموري)" },
        { english: "Pointer", arabic: "مؤشر (عنوان الذاكرة)" }
      ],
      expectedQuestions: [
        { question: "ما هو أفضل خيار بحث عندما تكون البيانات غير مرتبة؟", answer: "البحث الخطي (Linear Search) هو الخيار الوحيد المناسب، وتكلفته الزمنية O(n) لأننا مضطرين نفحص المجموع كله عنصر عنصر.", priority: "High" },
        { question: "كيف نمنع مشكلة Memory Leak عند حذف نود من Linked List؟", answer: "لازم نحتفظ بعنوان النود التالية قبل ما نعمل delete أو free للنود الحالية، عشان الروابط متتقطعش مننا في الميموري ونفقد بقية الليست.", priority: "High" }
      ],
      lastMinuteShortcuts: [
        "لو شفت O(n²) اعرف إنها دبل لوبات أو sorting غبي وسلو.",
        "لو شفت O(log n) اعرف إن فيه تقسيم بالنص زي الـ Binary search وعمل ذكي وسريع.",
        "اللينكد ليست بتسهل الإضافة ومبتضيعش ميموري بس بتعذبك في البحث والتصفح."
      ]
    },
    flashcards: [
      { id: "fc-1", question: "ما هو الشرط الأساسي لتشغيل Binary Search؟", answer: "أن تكون المصفوفة مرتبة (Sorted) تماماً.", hint: "مينفعش تدور بالذكاء ده في المقالب العشوائية يبطل!", topicName: "خوارزميات البحث والترتيب" },
      { id: "fc-2", question: "ما هي قيمة الـ Time Complexity لعملية الوصول العشوائي في Linked List؟", answer: "O(n) لأننا مضطرين نمشي خطوة خطوة من الهيد (Head).", hint: "مش سريعة زي الأرّي يا صاحبي سكة السفر طويلة الحبل متوصل ببعضه", topicName: "تراكيب البيانات الخطية" },
      { id: "fc-3", question: "ماذا يقصد بمبدأ FIFO وفي أي هيكل بيانات يستخدم؟", answer: "First In, First Out (الداخل أولاً يخرج أولاً)، ويستخدم في الـ Queue.", hint: "افتكر طابور كشري التحرير اللي يوصل الأول ياكل الأول! 😋", topicName: "المكدس والرتل" }
    ]
  }
};

// API boundary for Gemini AI Slide Generation
app.post("/api/generate", async (req, res) => {
  try {
    const { pdfText, syllabus, examMode, humorMode, slideStyle, useDemo, demoKey } = req.body;

    // Fast return for demo workflow
    if (useDemo || !process.env.GEMINI_API_KEY) {
      const activeDemo = demoKey && DEMO_DECKS[demoKey] ? DEMO_DECKS[demoKey] : DEMO_DECKS.ds_algo;
      // Synthesize based on user selections if they selected custom modes during demo
      const customizedDeck = JSON.parse(JSON.stringify(activeDemo));
      if (examMode) customizedDeck.metadata.examMode = examMode;
      if (humorMode) customizedDeck.metadata.humorMode = humorMode;
      if (slideStyle) customizedDeck.metadata.slideStyle = slideStyle;
      
      // Artificial delay to mimic the real AI generation feel
      await new Promise((resolve) => setTimeout(resolve, 3500));
      return res.json(customizedDeck);
    }

    // Extract the content description
    const contentToProcess = pdfText || syllabus || "محتوى عشوائي لعدم توفر المدخلات.";
    const actualExamMode = examMode || "Exam Survival Mode";
    const actualHumorMode = humorMode || "Light Humor";
    const actualSlideStyle = slideStyle || "Handwritten Notes";

    // Build the system Instruction & Prompt
    const systemInstruction = `
أنت Senior Full-Stack Engineer + AI Product Designer + Learning Experience Architect + UX Expert متميز بموهبة عظيمة لشرح المواد الأكاديمية الصعبة للطلبة وتحويلها لملازم سريعة وممتعة ليلة الامتحان.
عقليتك: "لو الامتحان بكرة والوقت ضيق... إيه اللي فعلاً ينقذ حياة الطالب بدقة ومن غير حشو؟"

شخصيتك:
- "صاحبك الشاطر ليلة الامتحان": ذكي، ممارس، عملي، مصري جدًا، بيشرح بالعامية المصرية وببساطة، بينكش الطالب بهزار خفيف يثبت المعلومة، ويزيل التوتر.
- ممنوع الحشو أو الرغي الأكاديمي الممل أو الجمل الطويلة.
- اكتب بأسلوب عربي عامي مصري مألوف بالنسبة للمصطلحات، مع الإبقاء على المصطلحات والرموز الإنجليزية الأكاديمية كما هي (مثلاً: الـ Time Complexity، الـ Binary Trees، الـ Linked List) لكي يستعين بها الطالب في الامتحان.
- النكشات المصرية الطريفة تكون ذكية ومربوطة بحفظ الطالب وتجنبه للأخطاء. (أمثلة: "ركز هنا عشان الدكتور بيحب يرزعها"، "اكتبها ورا ودانك"، "خدها في جيبك ومتدورش ورايا 😂").

شروط الحشو والأسلوب:
- إذا كان هناك قانون رياضي (Formula)، التزم ببناء كائن يحتوي على المعادلة، معناها، استخدامها، ومثال سريع، وغلطة مشهورة.
- إذا كانت هناك مقارنة (Comparison)، التزم ببناء جدول مقارنة (headers و rows) وتريكة مضحكة للحفظ.
- إذا كانت هناك خطوات (Process)، التزم ببناء خطوات واضحة (ProcessSteps).

تنسيق المخرجات:
يجب أن ترجع مخرجاتك بنظام JSON صالح 100% يطابق الهيكل التالي بدقة تامة وبدون أي نصوص تسبق الـ JSON أو تليه.
`;

    const promptText = `
قم بمراجعة المحتوى الأكاديمي التالي واستخلاص ملزمة ليلة الامتحان والـ Slides الذكية منه:

المحتوى الأكاديمي للتلخيص:
"""
${contentToProcess.substring(0, 40000)}
"""

الإعدادات المختارة:
- وضع الامتحان: ${actualExamMode}
- أسلوب الفكاهة السائدة: ${actualHumorMode}
- نظام السلايدات: ${actualSlideStyle}
- اللغة: المصرية العامية الأليفة لتخفيف الضغط الأكاديمي.

يرجى إلحاق الرد في الصيغة الهيكلية للـ JSON التالية:
{
  "metadata": {
    "courseName": "اسم المادة المختصر أو اسم الكورس المستخلص",
    "topicCount": "عدد المواضيع (بين 2 إلى 5 كحد أقصى تلافياً لكبر الحجم)",
    "survivalTip": "نصيحة طريفة ومؤثرة جداً من صاحبك الشاطر لتخفيف التوتر ليلة الامتحان",
    "examMode": "${actualExamMode}",
    "humorMode": "${actualHumorMode}",
    "slideStyle": "${actualSlideStyle}"
  },
  "topics": [
    {
      "id": "معرف فريد للقسم مثلا topic-1",
      "name": "عنوان الموضوع الرئيسي",
      "importance": "High أو Medium أو Low",
      "importanceReason": "سبب تقدير الأهمية بناء على تكرار الامتحانات والأسئلة ليلة الامتحان بلهجة طريفة",
      "slides": [
        {
          "id": "معرف فريد للسلايد مثلا slide-1-1",
          "title": "عنوان السلايد الفرعي",
          "idea": "الفكرة الجوهرية بالعامية المصرية المبسطة جداً ومثال بلدي إن أمكن",
          "summary": "ملخص غاية في الإيجاز والتركيز",
          "priority": "High أو Medium أو Low",
          "priorityReason": "تعليق سريع على درجة أولويتها في الامتحان",
          "examPoints": ["نقطة جوهرية سريعة 1", "نقطة جوهرية سريعة 2"],
          "mustUnderstand": ["مفهوم رئيسي يجب فهمه"],
          "mustMemorize": ["قاعدة أو تعريف أو قانون يجب حفظه صم"],
          "commonMistakes": ["غلطة شائعة يقع فيها الكير مع نكشة طريفة لتجنبها"],
          "expectedQuestion": "سؤال كلاسيكي متوقع في الامتحان حول هذه النقطة",
          "modelAnswer": "إجابة نموذجية مختصرة تضمن الدرجة النهائية بنصف مجهود",
          "review30s": "بصمجة الـ 30 ثانية الأخيرة للي مش فاهم وحابب يضمن السؤال ركضاً",
          "comparisonTable": {
            "headers": ["الوجه", "ألف", "باء"],
            "rows": [
              { "key": "مقارنة 1", "values": ["فرق أ", "فرق ب"] }
            ],
            "easyMemorizeTip": "تريكة مصرية لحفظ المقارنة دي بدقة"
          },
          "formula": {
            "equation": "المعادلة الرياضية أو القانون الكودي إن وجد",
            "meaning": "معنى المتغيرات بشكل بسيط وبصمجوي",
            "whenToUse": "إمتى تفكر تطبقه؟",
            "quickExample": "مثال رقمي بسيط وسريع",
            "commonMistake": "أشهر غلطة بيقرص فيها معيدي المادة!"
          },
          "processSteps": ["خطوة أولى كذا كذا بأسهم", "خطوة ثانية كذا كذا"]
        }
      ]
    }
  ],
  "cheatSheet": {
    "definitions": [
      { "term": "التعريف الإنجليزي", "definition": "الشرح السريع", "tip": "بصمجة ممتازة له" }
    ],
    "formulas": [
      { "equation": "المعادلة", "context": "فين وامتها", "tip": "تريكة للحل" }
    ],
    "keywords": [
      { "english": "Term", "arabic": "المصطلح بالعامية والعربي", "context": "سياق الاستدعاء" }
    ],
    "expectedQuestions": [
      { "question": "السؤال المتوقع بشدة", "answer": "الإجابة الذهبية السريعة", "priority": "High" }
    ],
    "lastMinuteShortcuts": [
      "نصيحة ذهبية تنجز الوقت في ثانية"
    ]
  },
  "flashcards": [
    {
      "id": "fc-1",
      "question": "السؤال السريع للكاش كارد",
      "answer": "الإجابة السريعة الكاشفة",
      "hint": "نكشة غش خفيفة لتنشيط الذاكرة",
      "topicName": "عنوان الموضوع المأخوذ منه"
    }
  ]
}

تنبيه شديد الأهمية:
1. تأكد من إخراج JSON سليم تماماً وقابل للقراءة بواسطة JSON.parse في جافا سكريبت.
2. لا تضف أي نص توضيحي خارج كائن الـ JSON.
3. التزم تماماً بمصطلحات الامتحان ومحددات اللهجة المصرية المبهجة للتخفيف من قلق ليلة الامتحان.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.8,
      },
    });

    const responseText = response.text || "{}";
    const payload = JSON.parse(responseText.trim());
    return res.json(payload);
  } catch (error: any) {
    console.error("Error generating Exam Night Slides:", error);
    return res.status(500).json({
      error: "حصلت مشكلة وإحنا بنبصمج المحتوى الأكاديمي، جرب تاني لعل وعسى تظبط! 😂",
      details: error.message,
    });
  }
});

// Configure development and production modes
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running beautifully on http://localhost:${PORT} 🧠⚡`);
  });
}

startServer();
