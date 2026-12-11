import { useState } from "react";
import { ArrowRight, BookOpen, ChevronDown, Clapperboard } from "lucide-react";
import { motion } from "motion/react";
import { prompt, shots, totalSeconds } from "./aigcDogScript";
import { CopyPromptButton, ImageGenerationStrategy } from "./AIGCDogPrompts";
import { WorkflowReflection, WorkflowRows, WorkflowSectionLabel } from "./VibeExtra";

type Language = "zh" | "en";
const media = "/aigc-dogs/";
const filmFile = "HBD2fei💓.mp4";
const sectionTitleClass = "font-serif text-3xl font-black font-elegant md:text-4xl";

const copy = {
  zh: {
    sectionTitle: "AIGC 动画短片",
    title: "线条小狗的旅程",
    subtitle: "基于多模型协同的 AIGC 动画生产工作流",
    format: "AIGC 动画短片 · 45 秒",
    view: "查看成片与生产链路",
    coverAlt: "两只黏土风格的小狗在微缩书店里翻书和拍照",
    filmTitle: "最终成片",
    openFilm: "打开原始视频",
    scriptTitle: "结构化剧本与时间轴",
    shotCount: "14 个镜头 · 16:9",
    timeline: "按镜头时长划分的时间轴",
    thumbnails: "分镜缩略图",
    thumbnailSource: "缩略图取自成片，时间节点采用生成 Prompt。",
    shotLabel: "镜头",
    action: "场景与角色动作",
    cues: ["镜头语言", "音乐与音效", "转场"],
    directionTitle: "导演与美术设计",
    direction: [
      ["角色性格", "小白狗活泼搞怪，小黄狗内敛沉稳。用不同的动作和反应表现角色性格。"],
      ["构图与景别", "以对称构图框住舞台，在远景、中景、近景之间切换，交代地点、互动和道具细节。"],
      ["表演与音乐", "设计小狗拍手卡音乐节拍，让表演动作与音效互相配合。"],
      ["场景节奏", "将室内外镜头交替编排，用明暗和空间尺度的变化调节叙事节奏。"],
      ["串场与转场", "用小狗走路串起场景，搭配纸板布景滑动、灯光和道具匹配。"],
      ["首尾呼应", "以拉幕揭开故事，以舞台表演和合幕收束，呼应开场。"],
    ],
    workflowTitle: "多模型生产工作流",
    workflow: [
      ["ChatGPT", "创意构思、剧本设计、视觉效果参考图与 Prompt 编写。"],
      ["Seedream 5.5", "生成角色四视图与场景，多轮抽卡后筛选分镜。"],
      ["HappyWan", "先验证小样，再输入多张参考图和结构化视频 Prompt，生成完整有声动画。"],
    ],
    assetTitle: "角色与美术设定",
    ownership: "角色源自《线条小狗》漫画。角色四视图由 Seedream 5.5 生成，用于保持黏土角色的体形、材质和标志性配饰。",
    assets: ["小黄狗四视图", "小白狗四视图", "帆船场景风格参考 · ChatGPT 生成"],
    pilotTitle: "万圣节小样验证",
    pilotVideo: "6 秒万圣节小样",
    pilot: [
      ["问题发现", "万圣节小样中，小黄狗穿上了非预期的海军服饰。"],
      ["原因分析", "初版 Prompt 没有明确角色四视图与场景参考图在服饰上的优先级。"],
      ["优化策略", "后续 Prompt 以四视图为默认服饰依据，固定标志性配饰，仅在指定场景允许特殊换装。"],
    ],
    finalTitle: "视频生成 Prompt",
    openPrompt: "查看完整 45 秒视频 Prompt",
    promptNote: "保留原始指令与参考图编号，末镜头在作品集内统一命名为「生日谢幕」。",
    promptHeadings: ["角色与美术设定", "分镜与时间轴", "音乐与声音设计", "转场与镜头语言"],
    through: "秒",
    reference: "参考",
    summaryTitle: "AI PM 工作流分析",
    summary: [
      ["结构化需求与事件编排", "将创意需求转化为具有时间约束、角色行为及视听要求的可执行生成指令。"],
      ["模型验证与质量控制", "通过小样测试和结果筛选，验证模型能否满足复杂的内容生成需求。"],
      ["多模型能力编排", "组合不同模型的能力，形成端到端的 AIGC 生产链路。"],
    ],
    reflectionTitle: "PM 反思",
    reflection: "将创意意图转化为模型可理解、执行与验证的结构化需求，是 AIGC 产品设计的重要能力。",
  },
  en: {
    sectionTitle: "AIGC Animated Short",
    title: "The Journey of Two Little Dogs",
    subtitle: "Multi-model AIGC Animation Production Workflow",
    format: "AIGC Animated Short · 45 sec",
    view: "View the Film and Production Workflow",
    coverAlt: "Two clay-style dogs reading and taking photos in a miniature bookshop",
    filmTitle: "Final Film",
    openFilm: "Open the original video",
    scriptTitle: "Script & Storyboard Timeline",
    shotCount: "14 shots · 16:9",
    timeline: "Timeline segmented by shot duration",
    thumbnails: "Storyboard thumbnails",
    thumbnailSource: "Stills are from the final film. Timecodes follow the generation prompt.",
    shotLabel: "Shot",
    action: "Scene & Character Action",
    cues: ["Camera & Framing", "Music & Sound", "Transition"],
    directionTitle: "Creative & Art Direction",
    direction: [
      ["Character personalities", "The white dog is lively and mischievous. The yellow dog is reserved and steady. Their gestures and reactions express that difference."],
      ["Composition & shot scale", "Symmetry frames the stage. Wide, medium and close shots alternate to show the setting, character exchanges and prop details."],
      ["Performance & music", "The dogs clap on the beat, with sound effects timed to their actions."],
      ["Scene rhythm", "Interiors alternate with exteriors, using changes in light and scale to pace the story."],
      ["Connecting shots", "The dogs walk between scenes, with sliding cardboard sets, lighting cues and prop match cuts connecting the action."],
      ["Opening & closing", "The opening curtain reveal is echoed by the final stage performance and curtain close."],
    ],
    workflowTitle: "Multi-model Production Workflow",
    workflow: [
      ["ChatGPT", "Develop the concept and script, create visual style references and write prompts."],
      ["Seedream 5.5", "Generate character turnarounds and scenes, then select storyboard stills across several rounds of generation."],
      ["HappyWan", "Validate with a pilot, then use multiple references and a structured video prompt to generate a complete film with sound."],
    ],
    assetTitle: "Character & Visual Design",
    ownership: "The characters come from the 线条小狗 comic. The Seedream 5.5 turnarounds anchor their proportions, clay texture and distinguishing accessories.",
    assets: ["Yellow Dog Turnaround", "White Dog Turnaround", "Sailboat Scene Style Reference · Generated with ChatGPT"],
    pilotTitle: "Halloween Pilot Test",
    pilotVideo: "6-second Halloween pilot",
    pilot: [
      ["Finding", "In the Halloween pilot, the yellow dog appeared in an unintended sailor outfit."],
      ["Cause", "The initial prompt did not specify whether the character turnarounds or the scene reference should govern wardrobe."],
      ["Revision", "The revised prompt makes the turnarounds the default for wardrobe, preserves signature accessories and allows costume changes only in specified scenes."],
    ],
    finalTitle: "Video Generation Prompt",
    openPrompt: "View the Full 45-second Video Prompt",
    promptNote: "English translation of the Chinese prompt. Reference IDs are retained and the final shot is titled Birthday Finale.",
    promptHeadings: ["Characters & Art Direction", "Storyboard & Timeline", "Music & Sound Design", "Transitions & Camera Language"],
    through: "s",
    reference: "Reference",
    summaryTitle: "AI PM Workflow Analysis",
    summary: [
      ["Structuring Requirements & Sequencing Events", "Translate a creative brief into executable generation instructions with timing constraints, character actions and audiovisual requirements."],
      ["Model Validation & Quality Control", "Use a pilot and review generated outputs to check whether the model meets complex content requirements."],
      ["Orchestrating Multiple Models", "Combine the capabilities of different models into an end-to-end AIGC production pipeline."],
    ],
    reflectionTitle: "PM Reflection",
    reflection: "Turning creative intent into structured requirements a model can understand, execute and validate is a core skill in AIGC product design.",
  },
};

const numberLabel = (index: number) => String(index + 1).padStart(2, "0");
const timecode = (second: number) => `00:${String(second).padStart(2, "0")}`;

export function AIGCDogProjectCard({ lang, onOpen }: { lang: Language; onOpen: (trigger: HTMLButtonElement) => void }) {
  const t = copy[lang];
  return (
    <section id="aigc-dogs" aria-labelledby="aigc-dogs-title" className="scroll-mt-24 bg-[#E9E2F4]/55 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 flex items-center gap-4">
          <h2 id="aigc-dogs-title" className="font-serif text-3xl font-black uppercase tracking-tighter font-elegant md:text-5xl">{t.sectionTitle}</h2>
          <div aria-hidden="true" className="h-px flex-1 bg-ink/20" />
        </div>
        <motion.button
          type="button"
          aria-haspopup="dialog"
          onClick={event => onOpen(event.currentTarget)}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="group retro-card-hover relative grid w-full cursor-pointer overflow-hidden rounded-2xl border-2 border-ink bg-[#FCEFD9] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:grid-cols-[.9fr_1.1fr]"
        >
          <span className="flex flex-col p-6 md:p-8">
            <span className="mb-5 flex items-start justify-between">
              <span className="rounded-xl border border-ink bg-paper p-4 text-amber-600 shadow-[3px_3px_0px_0px_rgba(45,45,45,1)] transition-transform group-hover:rotate-6">
                <Clapperboard aria-hidden="true" className="h-8 w-8" />
              </span>
              <ArrowRight aria-hidden="true" className="h-6 w-6 opacity-0 transition-all group-hover:translate-x-2 group-hover:opacity-100" />
            </span>
            <span className="mb-2 font-serif text-2xl font-black tracking-tight md:text-3xl">{t.title}</span>
            <span className="mb-4 text-xs font-bold uppercase tracking-wider text-amber-600">{t.format}</span>
            <span className="text-sm font-medium leading-relaxed text-ink/70 md:text-base">{t.subtitle}</span>
            <span className="mt-auto pt-6">
              <span className="mt-4 flex items-center gap-2 border-t border-ink/10 pt-4 text-xs font-bold">
                <BookOpen aria-hidden="true" className="h-4 w-4" /> {t.view}
              </span>
            </span>
          </span>
          <span className="flex items-center p-4 md:p-6 md:pl-0">
            <span className="w-full overflow-hidden rounded-xl border-2 border-ink bg-white shadow-[3px_3px_0_rgba(45,45,45,1)]">
              <img src={media + "cover.jpg"} alt={t.coverAlt} width={1600} height={900} loading="lazy" decoding="async" className="h-auto w-full" />
            </span>
          </span>
        </motion.button>
      </div>
    </section>
  );
}

function Storyboard({ lang }: { lang: Language }) {
  const t = copy[lang];
  const [selected, setSelected] = useState(0);
  const shot = shots[selected];

  return (
    <section aria-labelledby="storyboard-title">
      <h2 id="storyboard-title" className={`${sectionTitleClass} mb-5 scroll-mt-5`}>{t.scriptTitle}</h2>
      <div className="rounded-2xl border-2 border-ink bg-[#F5F0E5] p-3 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <p className="font-bold tabular-nums">00:00–00:45</p>
          <p className="text-xs font-semibold text-ink/65">{t.shotCount}</p>
        </div>
        <div role="group" aria-label={t.timeline} className="grid overflow-hidden rounded-lg border border-ink/35" style={{ gridTemplateColumns: shots.map(({ start, end }) => `minmax(0, ${end - start}fr)`).join(" ") }}>
          {shots.map((item, index) => (
            <button
              type="button"
              key={item.start}
              aria-label={`${item[lang].title}, ${timecode(item.start)}–${timecode(item.end)}`}
              title={`${item[lang].title} · ${timecode(item.start)}–${timecode(item.end)}`}
              aria-pressed={selected === index}
              aria-controls="dog-shot-script"
              onClick={() => setSelected(index)}
              className={`h-9 min-w-0 cursor-pointer border-r border-ink/25 text-center text-[10px] font-bold tabular-nums last:border-r-0 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 sm:text-xs ${selected === index ? "bg-[#6C5438] text-paper" : index % 2 === 0 ? "bg-[#E8D6B8] hover:bg-[#DCC29B]" : "bg-[#D5E0D1] hover:bg-[#BDCFB7]"}`}
            >
              {index + 1}
            </button>
          ))}
        </div>
        <div aria-hidden="true" className="mb-4 mt-2 flex justify-between text-[10px] font-semibold tabular-nums text-ink/65 sm:text-xs">
          {[0, 15, 30, totalSeconds].map(second => <span key={second}>{timecode(second)}</span>)}
        </div>

        <div role="group" aria-label={t.thumbnails} className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {shots.map((item, index) => (
            <button
              type="button"
              key={item.start}
              aria-pressed={selected === index}
              aria-controls="dog-shot-script"
              onClick={() => setSelected(index)}
              className={`group flex min-w-0 cursor-pointer flex-col items-center gap-1.5 rounded-md text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${selected === index ? "text-[#83451E]" : "text-ink/80"}`}
            >
              <img src={`${media}storyboard/${numberLabel(index)}.jpg`} alt="" width={432} height={243} loading="lazy" className={`aspect-video w-full rounded-md object-cover ring-inset transition-opacity group-hover:opacity-80 ${selected === index ? "ring-2 ring-[#9A5127] outline-2 -outline-offset-2 outline-[#9A5127]" : "outline -outline-offset-1 outline-ink/25"}`} />
              <span className="break-words text-[10px] font-bold leading-tight md:text-xs">{item[lang].title}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-[10px] font-medium text-ink/65">{t.thumbnailSource}</p>

        <article id="dog-shot-script" aria-live="polite" className="mt-3 border-t border-ink/15 pt-4">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 max-[360px]:flex-col max-[360px]:gap-1">
            <h3 className="font-serif text-xl font-black">{t.shotLabel} {numberLabel(selected)} · {shot[lang].title}</h3>
            <span className="text-xs font-bold tabular-nums text-ink/65">{timecode(shot.start)}–{timecode(shot.end)}</span>
          </div>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div className="col-span-full sm:col-span-1">
              <dt className="mb-0.5 text-xs font-bold text-ink">{t.action}</dt>
              <dd className="min-h-[2lh] text-xs leading-relaxed text-ink/75 max-[360px]:min-h-[3lh] sm:min-h-[4lh]">{shot[lang].summary}</dd>
            </div>
            {t.cues.map((label, index) => (
              <div key={index}>
                <dt className="mb-0.5 text-xs font-bold text-ink">{label}</dt>
                <dd className="min-h-[2lh] text-xs leading-relaxed text-ink/75 max-[360px]:min-h-[3lh]">{shot[lang].cues[index]}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </section>
  );
}

function FullPrompt({ lang }: { lang: Language }) {
  const t = copy[lang];
  const p = prompt[lang];
  const paragraphs = "whitespace-pre-line break-words text-sm leading-relaxed text-ink/75";
  const shotPrompts = shots.map(shot => ({
    start: shot.start,
    title: `${shot.start}–${shot.end}${t.through} · ${shot[lang].title}`,
    reference: `${t.reference} ${shot.reference}`,
    action: shot[lang].action,
  }));
  const fullText = [
    p.brief,
    `${t.promptHeadings[0]}\n\n${p.art}`,
    `${t.promptHeadings[1]}\n\n${shotPrompts.map(shot => [shot.title, shot.reference, shot.action].join("\n")).join("\n\n")}`,
    `${t.promptHeadings[2]}\n\n${p.music}`,
    `${t.promptHeadings[3]}\n\n${p.motion}`,
  ].join("\n\n");

  return (
    <details className="group rounded-xl border border-ink/25 bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 font-bold focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
        {t.openPrompt}
        <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 p-3 sm:px-5">
        <p className="text-xs text-ink/60">{t.promptNote}</p>
        <CopyPromptButton lang={lang} label={t.finalTitle} text={fullText} />
      </div>
      <div className="max-h-[60vh] space-y-5 overflow-y-auto border-t border-ink/10 p-4 sm:p-5">
        <p className={paragraphs}>{p.brief}</p>
        <section>
          <h4 className="mb-2 text-base font-black">{t.promptHeadings[0]}</h4>
          <p className={paragraphs}>{p.art}</p>
        </section>
        <section>
          <h4 className="mb-2 text-base font-black">{t.promptHeadings[1]}</h4>
          <ol className="divide-y divide-ink/10">
            {shotPrompts.map(shot => (
              <li key={shot.start} className="py-3">
                <p className="text-sm font-bold">{shot.title}</p>
                <p className="my-1 break-all text-[11px] text-ink/65">{shot.reference}</p>
                <p className={paragraphs}>{shot.action}</p>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h4 className="mb-2 text-base font-black">{t.promptHeadings[2]}</h4>
          <p className={paragraphs}>{p.music}</p>
        </section>
        <section>
          <h4 className="mb-2 text-base font-black">{t.promptHeadings[3]}</h4>
          <p className={paragraphs}>{p.motion}</p>
        </section>
      </div>
    </details>
  );
}

export function AIGCDogProjectDetail({ lang }: { lang: Language }) {
  const t = copy[lang];
  const filmUrl = media + encodeURIComponent(filmFile);
  const assets = ["yellow-dog-turnaround.png", "white-dog-turnaround.png", "sailboat-style.png"];

  return (
    <main className="mx-auto max-w-6xl space-y-14 px-5 pb-20 pt-24 md:space-y-17 md:px-6 md:pt-28">
      <section aria-labelledby="aigc-detail-title">
        <header className="mb-5">
          <p className="mb-2 text-xs font-black uppercase tracking-wider text-terracotta">{t.format}</p>
          <h1 id="aigc-detail-title" className="max-w-5xl font-serif text-[clamp(2.85rem,6vw,5.4rem)] font-black leading-tight font-elegant">{t.title}</h1>
          <p className="mt-2 text-sm font-medium text-ink/70 sm:text-base">{t.subtitle}</p>
        </header>
        <figure>
          <video className="aspect-video w-full rounded-2xl border-2 border-ink bg-[#22221F] shadow-[5px_5px_0_rgba(45,45,45,1)]" aria-label={t.filmTitle} src={filmUrl} controls playsInline preload="metadata">
            <a href={filmUrl}>{t.openFilm}</a>
          </video>
          <figcaption className="mt-3 text-xs font-bold text-ink/65">{t.filmTitle} · 00:45</figcaption>
        </figure>
      </section>

      <section aria-labelledby="dog-direction-title">
        <h2 id="dog-direction-title" className={`${sectionTitleClass} mb-5`}>{t.directionTitle}</h2>
        <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.direction.map(([title, description], index) => (
            <div key={index} className="border-t border-ink/20 pt-3">
              <dt className="font-bold">{title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/75">{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="dog-workflow-title">
        <h2 id="dog-workflow-title" className={`${sectionTitleClass} mb-5`}>{t.workflowTitle}</h2>
        <ol className="mb-7 grid gap-3 rounded-xl border border-ink/30 bg-[#DDE8DC] p-4 sm:grid-cols-3">
          {t.workflow.map(([model, description], index) => (
            <li key={model} className="min-w-0 sm:border-l sm:border-ink/20 sm:pl-3 sm:first:border-l-0 sm:first:pl-0">
              <h3 className="flex items-center gap-2 font-serif text-xl font-black">
                {model}
                {index < t.workflow.length - 1 && <ArrowRight aria-hidden="true" className="ml-auto mr-1 hidden h-4 w-4 text-ink/55 sm:block" />}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink/75">{description}</p>
            </li>
          ))}
        </ol>

        <h3 className="font-serif text-2xl font-black">{t.assetTitle}</h3>
        <p className="mb-3 mt-2 text-sm leading-relaxed text-ink/75">{t.ownership}</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {assets.map((file, index) => (
            <figure key={file} className="overflow-hidden rounded-xl border border-ink/25 bg-white">
              <a href={media + file} target="_blank" rel="noreferrer" className="block focus-visible:outline-2 focus-visible:-outline-offset-2">
                <img src={media + file} alt={t.assets[index]} className="aspect-[2/1] w-full bg-[#F8F2E8] object-contain" loading="lazy" />
              </a>
              <figcaption className="border-t border-ink/10 p-2 text-xs font-bold">{t.assets[index]}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <ImageGenerationStrategy lang={lang} />

      <Storyboard lang={lang} />

      <section aria-labelledby="dog-video-prompt-title">
        <div className="grid gap-4 border-y border-ink/15 py-5 sm:grid-cols-2 sm:items-center">
          <div>
            <h3 className="mb-3 font-serif text-2xl font-black">{t.pilotTitle}</h3>
            <dl className="space-y-2">
              {t.pilot.map(([label, description], index) => (
                <div key={index} className="grid grid-cols-[4.7rem_1fr] gap-2 text-sm">
                  <dt className="font-bold">{label}</dt>
                  <dd className="leading-relaxed text-ink/75">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
          <video className="aspect-video w-full rounded-lg border border-ink bg-ink" src={media + "halloween-pilot.mp4"} aria-label={t.pilotVideo} controls playsInline preload="metadata" />
        </div>

        <div className="mt-6">
          <h2 id="dog-video-prompt-title" className="mb-3 font-serif text-2xl font-black">{t.finalTitle}</h2>
          <FullPrompt lang={lang} />
        </div>
      </section>

      <section className="font-sans" aria-labelledby="dog-summary-title">
        <WorkflowSectionLabel id="dog-summary-title" spacing="my-4">{t.summaryTitle}</WorkflowSectionLabel>
        <WorkflowRows ring="#9A6A43" fill="#FFF1DC" ink="#734725" rows={t.summary.map(([title, desc], index) => ({
          n: numberLabel(index), title, desc, tags: [],
        }))} />
        <WorkflowReflection title={t.reflectionTitle} text={t.reflection} ring="#9A6A43" fill="#FFF1DC" />
      </section>
    </main>
  );
}
