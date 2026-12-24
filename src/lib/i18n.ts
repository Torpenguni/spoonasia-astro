// The few words around a Japanese or Korean article. The article itself is written in /admin.
import type { Lang } from './story';

export const UI: Record<Lang, {
  news: string; analysis: string; by: (n: string) => string; updated: string; minutes: (n: number) => string; points: string; faq: string; sources: string; next: string; photo: string;
}> = {
  en: { news: 'News', analysis: 'Analysis', by: (n) => `By ${n}`, updated: 'Updated', minutes: (n) => `${n} min read`, points: 'In short', faq: 'Questions readers ask', sources: 'Sources', next: 'Read next', photo: 'Photo' },
  ja: { news: 'ニュース', analysis: '分析', by: (n) => `文：${n}`, updated: '更新', minutes: (n) => `読了 ${n}分`, points: '要点', faq: 'よくある質問', sources: '出典', next: '関連記事', photo: '写真' },
  ko: { news: '뉴스', analysis: '분석', by: (n) => `글: ${n}`, updated: '업데이트', minutes: (n) => `${n}분 분량`, points: '핵심 요약', faq: '자주 묻는 질문', sources: '출처', next: '관련 기사', photo: '사진' },
};

/** The front page of each language, and where its readers go next. */
export const FRONT: Record<'ja' | 'ko', { title: string; dek: string; description: string; contact: { head: string; body: string; cta: string; href: string }; english: string }> = {
  ja: {
    title: 'タイの外食市場', dek: 'タイへの出店、投資、事業機会を検討する方のための情報です。',
    description: 'タイの外食市場を日本語で解説。出店、投資、現地パートナー探しに役立つニュースと分析を、タイの外食業界の実務者がお届けします。',
    contact: { head: 'タイ進出をお考えの方へ', body: 'SpoonAsiaを運営するPenguin Xが、出店や現地パートナー探しをお手伝いします。', cta: 'Penguin X 日本語サイト', href: 'https://www.penguinx.co/ja/' },
    english: 'English',
  },
  ko: {
    title: '태국 외식 시장', dek: '태국 진출, 투자, 사업 기회를 검토하는 분들을 위한 정보입니다.',
    description: '태국 외식 시장을 한국어로 설명합니다. 매장 진출, 투자, 현지 파트너 찾기에 필요한 뉴스와 분석을 태국 외식업 실무자가 전합니다.',
    contact: { head: '태국 진출을 준비하고 계신가요?', body: 'SpoonAsia를 발행하는 Penguin X가 매장 진출과 현지 파트너 찾기를 돕습니다.', cta: 'Penguin X 한국어 사이트', href: 'https://www.penguinx.co/ko/' },
    english: 'English',
  },
};
const LOCALE = { en: 'en-GB', ja: 'ja-JP', ko: 'ko-KR' };
export const dateIn = (d: Date, lang: Lang) => d.toLocaleDateString(LOCALE[lang], { day: 'numeric', month: lang === 'en' ? 'short' : 'long', year: 'numeric', timeZone: 'UTC' });
