export interface ArticleMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
}

const rawModules = import.meta.glob('./content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function stripFrontmatter(raw: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? m[2].trim() : raw;
}

const META: Array<{ slug: string; title: string; date: string; excerpt: string }> = [
  {
    "slug": "2026-11-29-health-economics-thirty-years",
    "title": "如此健康三十年：健康经济学的发展",
    "date": "2026-11-29",
    "excerpt": "因为我们不知道死亡何时到达， 所以会把生命当作一座永不干枯的井。 然而，所有事物都只出现一定的次数， 并且很少，真的。 在社会科学的分析传统中，一般经济学长期以竞争市场作为理论基准。当商品品质可识别、价格信号充分反映边际成本、交易双方具备相近的信息集并能够通过反复试错调整决策时，…"
  },
  {
    "slug": "2026-02-08-how-to-read-a-book-list",
    "title": "如何阅读一本书：值得投入时间精读的经典书单",
    "date": "2026-02-08",
    "excerpt": "正如《如何阅读一本书》的作者莫提默·J.艾德勒（Mortimer J. Adler）所说，这份书单上的作品都值得你投入时间认真阅读。这些书或许不全是传统意义上的“伟大”，但每一本都远高于普通水准，能促使读者在理解与欣赏的过程中实现心智的成长。它们尤其适合用于提升阅读技巧，其中更包…"
  },
  {
    "slug": "2025-02-05-beyond-the-ivory-tower",
    "title": "不做书斋里的酸秀才",
    "date": "2025-02-05",
    "excerpt": "▼◆■ 以下内容生成自 Deepseek 我问DeepSeek: 我是一个刚刚入学的博士生，但对未来就业和科研比较迷茫，你可以模仿毛主席的语气和风格，为我指明方向吗？最后可以再附一首以沁园春为词牌的诗词。 DeepSeek生成的三个回答，我觉得都还挺好。 遂修改后分享以共勉，但纯…"
  }
];

export const ARTICLES: ArticleMeta[] = META.map((item) => {
  const key = `./content/${item.slug}.md`;
  return { ...item, body: stripFrontmatter(rawModules[key] || '') };
});
