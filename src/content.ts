import type { LucideIcon } from "lucide-react";
import { Brain, CheckCircle2, Code2, FileCheck2, GraduationCap, Layers3, Route, Users } from "lucide-react";

export type QuickFact = {
  readonly label: string;
  readonly value: string;
};

export type CoreValue = {
  readonly term: string;
  readonly title: string;
  readonly description: string;
};

export type ExpertiseStat = {
  readonly value: string;
  readonly label: string;
};

export type LearningStage = {
  readonly number: string;
  readonly title: string;
  readonly description: string;
};

export type ProofPoint = {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly description: string;
};

export type FaqItem = {
  readonly question: string;
  readonly answer: string;
};

export const quickFacts = [
  { label: "대상", value: "초등 고학년 - 중2" },
  { label: "분야", value: "컴퓨터과학 · 알고리즘 · 정보올림피아드" },
  { label: "주요 언어", value: "C++" },
  { label: "상태", value: "신규 수강생 모집 준비 중" },
] as const satisfies readonly QuickFact[];

export const coreValues = [
  {
    term: "Question",
    title: "질문",
    description: "문제를 바로 풀기보다 조건과 목표를 분리해 읽습니다.",
  },
  {
    term: "Structure",
    title: "구조",
    description: "정보 사이의 관계를 찾고 풀이의 뼈대를 세웁니다.",
  },
  {
    term: "Algorithm",
    title: "설계",
    description: "수학적 사고를 바탕으로 해결 순서를 설계합니다.",
  },
  {
    term: "Implementation",
    title: "구현",
    description: "설계한 전략을 C++ 코드로 정확하게 완성합니다.",
  },
] as const satisfies readonly CoreValue[];

export const expertiseStats = [
  { value: "12+ YEARS", label: "교육 · 연구 경력" },
  { value: "KAIST Ph.D.", label: "전기및전자공학부 박사" },
  { value: "C++", label: "알고리즘 중심 수업" },
  { value: "Verified", label: "확인 가능한 실적만 공개" },
] as const satisfies readonly ExpertiseStat[];

export const learningStages = [
  {
    number: "01",
    title: "문제 이해",
    description: "조건과 목표를 구분하고 핵심 정보를 정리합니다.",
  },
  {
    number: "02",
    title: "해결 전략 설계",
    description: "수학적 사고를 바탕으로 풀이 순서를 만듭니다.",
  },
  {
    number: "03",
    title: "알고리즘 학습",
    description: "탐색, 정렬, 자료구조 등 문제 해결 도구를 익힙니다.",
  },
  {
    number: "04",
    title: "C++ 구현",
    description: "설계한 전략을 정확한 코드로 옮깁니다.",
  },
  {
    number: "05",
    title: "실전 문제 해결",
    description: "정보올림피아드 및 심화 문제를 통해 풀이를 검증합니다.",
  },
] as const satisfies readonly LearningStage[];

export const proofPoints = [
  {
    icon: GraduationCap,
    title: "KAIST 박사",
    description: "전기및전자공학부 박사 학위를 바탕으로 깊이 있는 개념을 정확하게 다룹니다.",
  },
  {
    icon: Brain,
    title: "수학적 사고 기반",
    description: "경우의 수, 논리, 구조화 능력을 문제 해결 과정 안에서 함께 훈련합니다.",
  },
  {
    icon: Code2,
    title: "C++ 중심 구현",
    description: "알고리즘 설계가 코드로 이어지도록 구현 정확도와 디버깅 습관을 확인합니다.",
  },
  {
    icon: FileCheck2,
    title: "증빙 기반 공개",
    description: "KMA, KOI, KMO 등 학생 지도 사례는 실제 확인 가능한 범위에서만 반영합니다.",
  },
] as const satisfies readonly ProofPoint[];

export const instructorHighlights = [
  "KAIST 전기및전자공학부 박사",
  "알고리즘 · 정보과학 지도 경력",
  "대학 강의 경력",
  "12년 이상 연구 및 교육 경험",
  "원장 직접 수업",
] as const;

export const environmentItems = [
  {
    icon: Users,
    title: "소수정예 수업",
    description: "학생별 이해도와 풀이 과정을 가까이 확인합니다.",
  },
  {
    icon: CheckCircle2,
    title: "학생별 코드 검토",
    description: "정답 여부뿐 아니라 구현 방식과 오류 원인을 함께 봅니다.",
  },
  {
    icon: Layers3,
    title: "풀이와 구현의 연결",
    description: "판서로 세운 구조를 컴퓨터 실습에서 바로 검증합니다.",
  },
  {
    icon: Route,
    title: "접근성",
    description: "주소와 지도 링크는 확정 정보 기준으로 반영합니다.",
  },
] as const;

export const faqItems = [
  {
    question: "상담 신청 때 어떤 정보를 받나요?",
    answer: "학부모 이름, 연락처, 학생 학년, 코딩 경험, 관심 과정, 상담 가능 시간, 문의 내용만 확인합니다.",
  },
  {
    question: "수업 대상은 어디까지인가요?",
    answer: "현재 기준으로 초등 고학년부터 중학교 2학년까지를 주요 대상으로 설계하고 있습니다.",
  },
  {
    question: "수업은 어떤 언어를 중심으로 진행하나요?",
    answer: "정보올림피아드와 알고리즘 구현에 적합한 C++를 중심으로 진행합니다.",
  },
  {
    question: "성과나 수상 실적은 어떻게 공개하나요?",
    answer: "학과명, 경력 연수, 수상 명칭, 학생 지도 사례는 실제 증빙과 일치하는 내용만 공개합니다.",
  },
] as const satisfies readonly FaqItem[];

export const contactLinks = {
  phone: "tel:010-0000-0000",
  instagram: "https://www.instagram.com/",
  map: "https://map.naver.com/",
} as const;
