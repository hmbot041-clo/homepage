export const siteConfig = {
  name: "꿈꾸는 학원",
  title: "꿈꾸는 학원 | 중·고 수학·과학 상담",
  description:
    "꿈꾸는 학원은 중1~고3 수학·과학을 지도합니다. 10년 교육 경력 기반으로 학생 상황에 맞춘 학습 방향을 상담에서 안내드립니다.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  address: "서울특별시 강서구 방화대로34길 73",
  careerYears: 10,
  subjects: ["수학", "과학"],
  grades: ["중1", "중2", "중3", "고1", "고2", "고3"],
  phone: {
    landline: "02-2666-1278",
    mobile: "010-5718-6112",
  },
  social: {
    blog: "https://blog.naver.com/0mathssam",
    instagram: "https://www.instagram.com/0mathssam/",
    kakao: "https://pf.kakao.com/_AQpib",
  },
  map: {
    query: "서울특별시 강서구 방화대로34길 73",
    naver:
      "https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EA%B0%95%EC%84%9C%EA%B5%AC%20%EB%B0%A9%ED%99%94%EB%8C%80%EB%A1%9C34%EA%B8%B8%2073",
    kakao:
      "https://map.kakao.com/link/search/%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EA%B0%95%EC%84%9C%EA%B5%AC%20%EB%B0%A9%ED%99%94%EB%8C%80%EB%A1%9C34%EA%B8%B8%2073",
  },
  navItems: [
    { href: "#program", label: "프로그램" },
    { href: "#process", label: "관리방식" },
    { href: "#reviews", label: "후기" },
    { href: "#faq", label: "FAQ" },
    { href: "#location", label: "오시는 길" },
    { href: "#contact", label: "상담문의" },
  ],
  keywords: [
    "꿈꾸는 학원",
    "강서구 학원",
    "방화동 수학",
    "방화동 과학",
    "중등 수학",
    "고등 수학",
    "중등 과학",
    "고등 과학",
  ],
} as const;

export const faqItems = [
  {
    question: "어떤 과목/학년을 지도하나요?",
    answer: "중1~고3 수학·과학을 지도합니다.",
  },
  {
    question: "상담은 어떻게 진행되나요?",
    answer:
      "학년, 목표, 현재 고민, 가능한 시간대를 확인한 뒤 상담에서 안내드립니다.",
  },
  {
    question: "내신 대비도 가능한가요?",
    answer: "학생 목표에 따라 학습 방향을 상담에서 함께 정합니다.",
  },
  {
    question: "수업 형태(개별/소수/정규)는 어떻게 되나요?",
    answer:
      "운영 방식은 학생 상황에 따라 안내드리며, 상담 시 자세히 설명드립니다.",
  },
  {
    question: "수강료는 어떻게 되나요?",
    answer: "학년, 목표, 상황에 따라 달라 상담 시 안내드립니다.",
  },
  {
    question: "시간표는 어떻게 되나요?",
    answer: "가능 시간대를 알려주시면 맞춰 안내드립니다.",
  },
  {
    question: "방문 상담은 예약이 필요한가요?",
    answer: "원활한 상담을 위해 사전 연락을 권장합니다.",
  },
  {
    question: "과학은 어떤 범위를 다루나요?",
    answer: "학년과 목표에 맞춰 상담 후 안내드립니다.",
  },
  {
    question: "오시는 길은 어떻게 되나요?",
    answer:
      "서울 강서구 방화대로34길 73 입니다. 지도 버튼을 이용해 길찾기를 안내합니다.",
  },
  {
    question: "상담 문의는 어떻게 하나요?",
    answer: "전화, 카카오톡, 상담폼 중 편한 방법으로 문의하시면 됩니다.",
  },
] as const;
