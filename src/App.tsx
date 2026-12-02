import { useEffect, useState, type ReactNode } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { SenciumMark } from './components/SenciumMark';
import { ARTICLES, slugifyHeading } from './articles';

const ECOSYSTEM_BAR = [
  { label: '主站', url: 'https://sencium.org/' },
  { label: '生', url: 'https://sheng.sencium.org/', key: 'sheng' },
  { label: '老', url: 'https://lao.sencium.org/', key: 'lao' },
  { label: '病', url: 'https://bing.sencium.org/', key: 'bing' },
  { label: '死', url: 'https://si.sencium.org/', key: 'si' },
  { label: '学堂', url: 'https://senecon.sencium.org/', key: 'senecon' },
  { label: '方法', url: 'https://methods.sencium.org/', key: 'methods' },
];

const CROSS_LINKS = [
  {
    "label": "申椿 · 死亡",
    "desc": "有限、告别与大化书单",
    "url": "https://si.sencium.org/"
  },
  {
    "label": "申椿 · 病痛",
    "desc": "慢病管理与长期照护经济学",
    "url": "https://bing.sencium.org/"
  },
  {
    "label": "申椿主站 · 阅读札记",
    "desc": "跨学科书评与阅读法",
    "url": "https://sencium.org/notes"
  }
];

function headingText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(headingText).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    return headingText((node as { props?: { children?: ReactNode } }).props?.children);
  }
  return '';
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function Header() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md border-b bg-[#FAF9F5]/92 border-black/10">
      <div className="max-w-[1200px] mx-auto px-6 h-[64px] flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <SenciumMark className="h-6 w-6" />
          <span className="font-editorial text-[18px] font-bold">申椿 · 衰老</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1.5 text-[12px]" aria-label="申椿网页群切换">
          {ECOSYSTEM_BAR.map((item) => {
            const active = item.key === 'lao';
            return (
              <a
                key={item.label}
                href={item.url}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  active
                    ? 'bg-[#141413] text-[#FAF9F5] font-semibold'
                    : 'text-[#575652] hover:text-[#141413] hover:bg-black/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a
          href="https://sencium.org/"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-opacity hover:opacity-80 bg-black/5 text-[#141413]"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> 返回主站
        </a>
      </div>
    </header>
  );
}

function HomeView() {
  return (
    <>
      <section className="max-w-[1200px] mx-auto px-6 pt-14 pb-14 border-b border-black/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase" style={{ color: '#6D4D2B' }}>
              AGING & LONGEVITY · 长寿与新知
            </div>
            <h1 className="font-editorial text-[36px] sm:text-[50px] font-bold leading-[1.18] tracking-[-0.02em]">
              时间、长寿与接纳新事物
            </h1>
            <p className="text-[16px] leading-[1.82]" style={{ color: '#5E574D' }}>
              既观测跨越百年的老龄社会与照护制度，也思考人如何对抗观念衰老、保持对新世界的兴致。
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-black/10">
              <img src="/images/hero.jpg" alt="衰老" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="font-editorial text-[26px] font-bold">收录文稿（{ARTICLES.length} 篇）</h2>
          <span className="font-mono-tab text-[12px] opacity-60">每篇文章均有独立页面链接与目录</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ARTICLES.map((art) => (
            <Link
              key={art.slug}
              to={`/article/${art.slug}`}
              className="block text-left rounded-2xl p-6 sm:p-7 transition-all border border-black/8 hover:border-black/25"
              style={{ backgroundColor: '#EFEAE0' }}
            >
              <div className="flex items-center justify-between text-[12px] mb-3">
                <span className="font-mono-tab" style={{ color: '#6D4D2B' }}>衰老</span>
                <span className="font-mono-tab opacity-60">{art.date}</span>
              </div>
              <h3 className="font-editorial text-[20px] font-bold leading-snug mb-2.5">{art.title}</h3>
              <p className="text-[13.5px] leading-[1.75]" style={{ color: '#5E574D' }}>
                {art.summary}
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium" style={{ color: '#6D4D2B' }}>
                <BookOpen className="w-3.5 h-3.5" /> 阅读全文 <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function ArticleView() {
  const { slug } = useParams();
  const article = ARTICLES.find((a) => a.slug === slug);
  const [activeId, setActiveId] = useState('');

  if (!article) {
    return (
      <div className="max-w-[820px] mx-auto px-6 py-24 space-y-4">
        <h1 className="font-editorial text-[28px] font-bold">未找到对应文章</h1>
        <Link to="/" className="inline-flex items-center gap-1.5 text-[14px] underline">
          <ArrowLeft className="w-4 h-4" /> 返回列表
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12 sm:py-16">
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[13px] opacity-70 hover:opacity-100 transition-opacity"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> 返回衰老目录
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Sticky Left TOC */}
        {article.toc.length > 0 && (
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-3">
            <div className="font-mono-tab text-[11px] uppercase tracking-[0.16em] opacity-55 mb-3">
              目录 · CONTENTS
            </div>
            <ul className="space-y-2 border-l border-black/10 pl-3.5 text-[13px]">
              {article.toc.map((item) => (
                <li key={item.id} className={item.level === 3 ? 'pl-3' : ''}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={`block leading-snug transition-colors ${
                      activeId === item.id ? 'font-semibold opacity-100' : 'opacity-65 hover:opacity-100'
                    }`}
                    style={activeId === item.id ? { color: '#6D4D2B' } : undefined}
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* Main Article Column */}
        <article className={article.toc.length > 0 ? 'lg:col-span-9 max-w-[780px]' : 'lg:col-span-10 max-w-[780px]'}>
          <header className="pb-8 mb-8 border-b border-black/10 space-y-4">
            <div className="font-mono-tab text-[12px] tracking-[0.14em]" style={{ color: '#6D4D2B' }}>
              申椿 · 衰老 · {article.date}
            </div>
            <h1 className="font-editorial text-[30px] sm:text-[40px] font-bold leading-[1.24] tracking-[-0.015em]">
              {article.title}
            </h1>
            <p className="text-[15.5px] leading-[1.8]" style={{ color: '#5E574D' }}>
              {article.summary}
            </p>
          </header>

          <div className="prose-sencium">
            <Markdown
              remarkPlugins={[remarkGfm, remarkMath]}
              rehypePlugins={[rehypeKatex]}
              components={{
                h2: ({ children }) => <h2 id={slugifyHeading(headingText(children))}>{children}</h2>,
                h3: ({ children }) => <h3 id={slugifyHeading(headingText(children))}>{children}</h3>,
              }}
            >
              {article.body}
            </Markdown>
          </div>

          {/* Cross-Subdomain Further Reading */}
          <section className="mt-16 pt-10 border-t border-black/10 space-y-5">
            <div className="font-mono-tab text-[12px] uppercase tracking-[0.16em] opacity-60">
              延伸阅读 · 申椿网页群
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CROSS_LINKS.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  className="rounded-xl p-4 border transition-colors border-black/10 hover:border-black/25"
                  style={{ backgroundColor: '#EFEAE0' }}
                >
                  <div className="font-editorial text-[15px] font-bold flex items-center justify-between gap-2">
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" style={{ color: '#6D4D2B' }} />
                  </div>
                  <p className="text-[12.5px] mt-1 leading-relaxed" style={{ color: '#5E574D' }}>
                    {link.desc}
                  </p>
                </a>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#F8F5EE', color: '#1C1915' }}>
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route path="/article/:slug" element={<ArticleView />} />
            <Route path="*" element={<HomeView />} />
          </Routes>
        </main>
        <footer className="border-t border-black/10 py-8">
          <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row justify-between gap-3 text-[13px] opacity-70">
            <span>申椿 · 衰老 · lao.sencium.org</span>
            <a href="https://sencium.org/" className="hover:underline">申椿主站 (sencium.org)</a>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
