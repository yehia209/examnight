/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ImportanceLevel = 'High' | 'Medium' | 'Low';

export interface ComparisonRow {
  key: string;
  values: string[];
}

export interface ComparisonTable {
  headers: string[];
  rows: ComparisonRow[];
  easyMemorizeTip: string;
}

export interface Formula {
  equation: string;
  meaning: string;
  whenToUse: string;
  quickExample: string;
  commonMistake: string;
}

export interface Slide {
  id: string;
  title: string;
  idea: string; // الفكرة الأساسية بالعامية
  summary: string; // الشرح السريع
  priority: ImportanceLevel;
  priorityReason: string;
  examPoints: string[]; // أهم نقاط الامتحان
  mustUnderstand: string[]; // لازم أفهم
  mustMemorize: string[]; // لازم أحفظ
  commonMistakes: string[]; // أخطاء شائعة
  expectedQuestion: string; // سؤال متوقع
  modelAnswer: string; // إجابة مختصرة
  review30s: string; // ملخص 30 ثانية
  comparisonTable?: ComparisonTable;
  formula?: Formula;
  processSteps?: string[]; // خطوات مرقمة إن وجدت
}

export interface Topic {
  id: string;
  name: string;
  importance: ImportanceLevel;
  importanceReason: string; // سبب الأهمية باللهجة العامية
  slides: Slide[];
}

export interface CheatSheet {
  definitions: { term: string; definition: string; tip?: string }[];
  formulas: { equation: string; context: string; tip?: string }[];
  keywords: { english: string; arabic: string; context?: string }[];
  expectedQuestions: { question: string; answer: string; priority: ImportanceLevel }[];
  lastMinuteShortcuts: string[];
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  hint?: string; // نكشة خفيفة للمساعدة
  topicName: string;
}

export interface ExamNightDeck {
  metadata: {
    courseName: string;
    topicCount: number;
    survivalTip: string;
    examMode: string;
    humorMode: string;
    slideStyle: string;
  };
  topics: Topic[];
  cheatSheet: CheatSheet;
  flashcards: Flashcard[];
}
