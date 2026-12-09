import { getCollection } from 'astro:content';
export const preview = process.env.SITE_PREVIEW === 'true';
export const privatePreview = process.env.INCLUDE_DRAFTS === 'true' && !!process.env.EDITORIAL_CONTENT_DIR && !process.env.CI;
if ((process.env.INCLUDE_DRAFTS === 'true' || process.env.EDITORIAL_CONTENT_DIR) && process.env.CI) throw new Error('Private editorial content must never be loaded in CI/public builds.');
export const topics = [
  {slug:'our-products',name:'Our products',description:'What we are building, why it exists, and what we learn along the way.'},
  {slug:'professional-practice',name:'Professional practice',description:'Software, AI, information, requirements, and the work of making things useful.'},
  {slug:'studio-notes',name:'Studio notes',description:'Notes on independent work, a family business, and finding our way.'},
  {slug:'learning',name:'Learning',description:'Language learning, useful vocabulary, and practice that fits everyday life.'},
] as const;
export const authors = [
  {slug:'nikolai-khrustalev',name:'Nikolai Khrustalev',role:'Product builder · solutions engineering',bio:'I build digital products and work with AI, data, and enterprise solutions. Here I write about the products we make and the decisions behind them.',link:'https://www.linkedin.com/in/khrustalev/'},
  {slug:'olesia-khrustaleva',name:'Olesia Khrustaleva',role:'Business analysis · requirements and quality',bio:'My work connects business needs, requirements, testing, and the people building software. This is a place for that experience and our shared projects.',link:null},
];
export const products = [
  {slug:'2000nl',name:'2000nl',kind:'Vocabulary practice',status:'Multiple languages · Open to everyone',description:'Prepared dictionary content, flexible exercises, and spaced repetition. A focused way to practise vocabulary without making every card yourself.',detail:'Start with 100 words and add your own as you build a personal dictionary across languages.',url:'https://app.2000nl.app/',cta:'Open 2000nl'},
  {slug:'audiofilms',name:'AudioFilms',kind:'Practice with video',status:'In development',description:'Work with phrases in video, repeat them, and look up unfamiliar words without losing your place.',detail:'A connected video-practice project. Public access and the exact available features will be announced separately.',url:null,cta:null},
  {slug:'pontix',name:'Pontix',kind:'Translation in context',status:'In development',description:'An early browser-extension concept for understanding words as you read, with vocabulary-practice connections in development.',detail:'An early reading and translation experiment. The interface and connection to 2000nl are still in development.',url:null,cta:null},
];
export async function visibleArticles() {
  const entries = await getCollection('articles');
  const slugs = new Set<string>();
  const groupLanguages = new Set<string>();
  for (const entry of entries) {
    if(slugs.has(entry.data.slug)) throw new Error(`Duplicate article slug: ${entry.data.slug}`);
    slugs.add(entry.data.slug);
    if (entry.data.translationGroup) {
      const key=`${entry.data.translationGroup}:${entry.data.lang}`;
      if(groupLanguages.has(key)) throw new Error(`Duplicate article language in translation group: ${key}`);
      groupLanguages.add(key);
    }
  }
  return entries.filter(a => privatePreview || !a.data.draft).sort((a,b)=>b.data.date.getTime()-a.data.date.getTime());
}
export const dateLabel = (date:Date, lang='en') => new Intl.DateTimeFormat(lang,{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(date);

type ArticleEntry = Awaited<ReturnType<typeof visibleArticles>>[number];

export function articleTopics(entry: ArticleEntry) {
  return [...new Set([entry.data.category, ...(entry.data.categories ?? [])])];
}

export function journalTopics(entries: ArticleEntry[], entry: ArticleEntry) {
  const group = entry.data.translationGroup;
  if (!group) return articleTopics(entry);
  return [...new Set(entries.filter(candidate => candidate.data.translationGroup === group).flatMap(articleTopics))];
}

export function articleAlternates(entries: Awaited<ReturnType<typeof visibleArticles>>, entry: Awaited<ReturnType<typeof visibleArticles>>[number]) {
  const group=entry.data.translationGroup;
  if(!group) return [];
  const variants=entries.filter(candidate=>candidate.data.translationGroup===group).sort((a,b)=>a.data.lang.localeCompare(b.data.lang));
  return variants.length>1 ? variants.map(candidate=>[candidate.data.lang, `/blog/${candidate.data.slug}/`] as [typeof candidate.data.lang,string]) : [];
}
export function journalArticles(entries: Awaited<ReturnType<typeof visibleArticles>>) {
  const groups=new Set<string>();
  const preferred=[...entries].sort((a,b)=>Number(b.data.lang==='en')-Number(a.data.lang==='en'));
  const selected=preferred.filter(entry=>{const group=entry.data.translationGroup;if(!group)return true;if(groups.has(group))return false;groups.add(group);return true;});
  return selected.sort((a,b)=>b.data.date.getTime()-a.data.date.getTime());
}
