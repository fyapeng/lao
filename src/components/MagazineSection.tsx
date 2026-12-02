import { useState } from 'react';
import { Brain, Cpu, History } from 'lucide-react';

const ALZHEIMER_MODULES = [
  {
    stage: '生物学机制 · Pathology',
    title: 'β-淀粉样蛋白斑块与 Tau 蛋白缠结',
    detail:
      '阿尔茨海默病（AD）的典型神经病理特征包括细胞外 β-淀粉样蛋白（Aβ）沉积与细胞内过度磷酸化 Tau 蛋白形成的神经原纤维缠结，伴随突触丢失与海马体萎缩，通常在临床记忆症状出现前 10–15 年已悄然启动。',
  },
  {
    stage: '早期识别 · Early Signals',
    title: '区分“正常健忘”与“情景记忆障碍”',
    detail:
      '正常衰老常表现为“一时想不起名字但稍后能回忆”；而 AD 早期往往表现为对刚刚发生事件或刚说过的话完全遗忘、反复询问同一问题、时间/空间定向力下降以及熟悉任务执行困难。',
  },
  {
    stage: '照护与支持 · Caregiving',
    title: '从“纠正错误”转向“共情与安全感”',
    detail:
      '对认知症长辈而言，直接争辩事实常引发挫败与激越情绪。有效照护强调稳定作息、环境提示（视觉标签、柔和光线）、顺应其当下情绪并保障居家防走失与防跌倒安全。',
  },
];

const ERA_IMPRINTS = [
  {
    era: '1950s–1970s',
    title: '稀缺记忆与集体节律',
    contrast: '粮票、单位大院、手写书信与慢速交通塑造了对“确定性”和“储蓄”的深层偏好。',
  },
  {
    era: '1980s–2000s',
    title: '市场化与信息爆炸',
    contrast: '电话、电视、个人电脑到早期互联网，一代人见证了职业路径从单一走向流动。',
  },
  {
    era: '2010s–2020s+',
    title: '移动互联与人工智能时代',
    contrast: '算法推荐、移动支付与生成式 AI 重塑工作与社交，也拉大了代际之间的数字与认知落差。',
  },
];

const AI_ADAPTATION = [
  {
    num: '01',
    title: '承认“路径依赖”，允许自己重新当新手',
    body: '人真正开始变老，往往不是因为脑力下降，而是因为过去积累的熟练度变成了包袱，不愿面对陌生工具时的笨拙感。',
  },
  {
    num: '02',
    title: '把 AI 当作“外脑与副驾驶”，而非威胁',
    body: '从自己真实的需求出发（整理文献、润色草稿、写一段数据处理脚本或网页），用具体小项目建立与新工具的协作手感。',
  },
  {
    num: '03',
    title: '保持提出好问题的能力',
    body: '在生成式 AI 时代，信息检索与初稿生成的边际成本趋近于零，真正稀缺的是审美判断、问题意识与对真实世界的体察。',
  },
];

export function MagazineSection() {
  const [adIdx, setAdIdx] = useState(0);

  return (
    <div className="space-y-16">
      {/* 1. Alzheimer's Science & Care */}
      <section className="rounded-3xl bg-[#F0EFEA] border border-black/10 p-6 sm:p-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#5E4427]">
              <Brain className="w-4 h-4" />
              <span>ALZHEIMER’S DISEASE · 阿尔茨海默专题</span>
            </div>
            <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold">
              当记忆缓慢退潮：机制、识别与照护
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {ALZHEIMER_MODULES.map((m, i) => (
              <button
                key={m.stage}
                type="button"
                onClick={() => setAdIdx(i)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                  adIdx === i
                    ? 'bg-[#5E4427] text-[#FAF9F5]'
                    : 'bg-white text-[#141413] border border-black/10 hover:border-black/30'
                }`}
              >
                {m.stage.split(' · ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FAF9F5] border border-black/8 p-6 sm:p-8 space-y-3">
          <div className="font-mono-tab text-[12px] text-[#5E4427]">{ALZHEIMER_MODULES[adIdx].stage}</div>
          <h3 className="font-editorial text-[22px] font-bold">{ALZHEIMER_MODULES[adIdx].title}</h3>
          <p className="text-[15px] leading-[1.85] text-[#575652]">{ALZHEIMER_MODULES[adIdx].detail}</p>
        </div>
      </section>

      {/* 2. Era Imprints */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-black/10 pb-3">
          <div className="inline-flex items-center gap-2 font-editorial text-[22px] font-bold">
            <History className="w-5 h-5 text-[#5E4427]" />
            <span>时代洪流的印记与代际落差</span>
          </div>
          <span className="font-mono-tab text-[12px] text-[#7A7872]">Era &amp; Generational Shift</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ERA_IMPRINTS.map((e) => (
            <div key={e.era} className="rounded-2xl bg-[#F0EFEA] border border-black/10 p-6 space-y-2.5">
              <div className="font-mono-tab text-[12px] font-semibold text-[#5E4427]">{e.era}</div>
              <h3 className="font-editorial text-[19px] font-bold">{e.title}</h3>
              <p className="text-[14px] leading-[1.78] text-[#575652]">{e.contrast}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Adapting to New Things & AI */}
      <section className="rounded-3xl bg-[#141413] text-[#FAF9F5] p-6 sm:p-10 space-y-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#E2B887]">
            <Cpu className="w-4 h-4" />
            <span>COGNITIVE RENEWAL · 适应新事物与 AI</span>
          </div>
          <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold">
            在剧变时代保持头脑年轻
          </h2>
          <p className="text-[14.5px] leading-[1.78] text-[#FAF9F5]/75">
            对抗认知衰老，本质上是与AI等新技术建立建设性关系——用开放与好奇心跨越代际技术鸿沟。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {AI_ADAPTATION.map((item) => (
            <div key={item.num} className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 space-y-2.5">
              <div className="font-mono-tab text-[12px] text-[#E2B887]">{item.num}</div>
              <h3 className="font-editorial text-[18px] font-bold leading-snug">{item.title}</h3>
              <p className="text-[13.5px] leading-[1.75] text-[#FAF9F5]/78">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
