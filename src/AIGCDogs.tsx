import { useState } from "react";
import { ArrowDown, ArrowRight, BookOpen, Clapperboard } from "lucide-react";
import { motion } from "motion/react";
import { shots, totalSeconds } from "./aigcDogScript";
import { ImageGenerationStrategy, ShotAcceptanceReview } from "./AIGCDogPrompts";

type Language = "zh" | "en";
const media = "/aigc-dogs/";
const filmFile = "HBD2fei💓.mp4";
const sectionTitleClass = "font-serif text-3xl font-black font-elegant md:text-4xl";

const copy = {
  zh: {
    sectionTitle: "AIGC 动画短片",
    title: "线条小狗的旅程",
    subtitle: "用角色四视图和多图参考，把真实旅行素材做成一支黏土风短片。",
    format: "45 秒成片 · 14 个分镜",
    view: "查看成片与生产链路",
    coverAlt: "两只黏土风格的小狗在微缩书店里翻书和拍照",
    filmTitle: "最终成片",
    openFilm: "打开原始视频",
    scriptTitle: "结构化剧本与时间轴",
    scriptTransition: "把生成好的场景图编排成分镜，明确每个镜头的时长、动作和转场。",
    shotCount: "14 个镜头 · 16:9",
    timeline: "按镜头时长划分的时间轴",
    thumbnails: "分镜缩略图",
    thumbnailSource: "缩略图取自成片，时间节点采用生成 Prompt。",
    shotLabel: "镜头",
    action: "场景与角色动作",
    cues: ["镜头语言", "音乐与音效", "转场"],
    directionTitle: "导演与美术设计（为 Prompt 提供依据）",
    direction: [
      ["角色性格", "小白狗活泼搞怪，小黄狗内敛沉稳。用不同的动作和反应表现角色性格。"],
      ["构图与景别", "以对称构图框住舞台，在远景、中景、近景之间切换，交代地点、互动和道具细节。"],
      ["表演与音乐", "设计小狗拍手卡音乐节拍，让表演动作与音效互相配合。"],
      ["场景节奏", "将室内外镜头交替编排，用明暗和空间尺度的变化调节叙事节奏。"],
      ["串场与转场", "用小狗走路串起场景，搭配纸板布景滑动、灯光和道具匹配。"],
      ["首尾呼应", "以拉幕揭开故事，以舞台表演和合幕收束，呼应开场。"],
    ],
    workflowTitle: "从旅行照片到成片",
    workflowFocus: "角色与画风固定，场景与动作按镜头调整。",
    workflow: [
      ["定角色与画风", "ChatGPT", "生成两只小狗的四视图和黏土风格参考。"],
      ["生成场景资产", "Seedream 5.5", "用旅行照做场景参考，大部分场景图一轮可用。"],
      ["编排剧本与时间轴", "分镜编排", "用已有场景图组织镜头顺序、动作与时长。"],
      ["试跑与生成成片", "HappyWan", "先跑 6 秒小样，修正规则后生成有声短片。"],
    ],
    assetTitle: "角色与美术设定",
    ownership: "角色源自《线条小狗》漫画。我用 ChatGPT 生成两只小狗的四视图和帆船风格图，分别用来固定角色外观与黏土风格。",
    assets: ["小黄狗四视图 · ChatGPT 生成", "小白狗四视图 · ChatGPT 生成", "帆船场景风格参考 · ChatGPT 生成"],
    generationTitle: "动画成片 Workflow",
    videoStageTitle: "试跑与生成成片",
    videoTransition: "把分镜时间轴和场景参考图交给 HappyWan，先试跑 6 秒小样，再生成 45 秒有声成片。",
    pilotTitle: "小样纠偏 · 小黄狗的海军服",
    pilotVideo: "6 秒万圣节小样",
    pilot: [
      ["发现", "6 秒小样里，小黄狗穿上了指令未要求的海军服。"],
      ["判断", "角色四视图和场景参考都进了视频生成流程，初版 Prompt 没说清服装以哪张图为准。"],
      ["修正", "明确以角色四视图为默认服装和标志性配饰的依据。正式制作时，只有分镜明确指定才换装。"],
    ],
  },
  en: {
    sectionTitle: "AIGC Animated Short",
    title: "The Journey of Two Little Dogs",
    subtitle: "I used character turnarounds and multiple reference images to turn travel photos into a clay-style short film.",
    format: "45-second film · 14 storyboard shots",
    view: "View the Film and Production Workflow",
    coverAlt: "Two clay-style dogs reading and taking photos in a miniature bookshop",
    filmTitle: "Final Film",
    openFilm: "Open the original video",
    scriptTitle: "Script & Storyboard Timeline",
    scriptTransition: "Arrange the generated scenes into shots and specify their durations, actions, and transitions.",
    shotCount: "14 shots · 16:9",
    timeline: "Timeline segmented by shot duration",
    thumbnails: "Storyboard thumbnails",
    thumbnailSource: "Stills are from the final film. Timecodes follow the generation prompt.",
    shotLabel: "Shot",
    action: "Scene & Character Action",
    cues: ["Camera & Framing", "Music & Sound", "Transition"],
    directionTitle: "Creative & Art Direction (Basis for the Prompts)",
    direction: [
      ["Character personalities", "The white dog is lively and mischievous. The yellow dog is reserved and steady. Their gestures and reactions express that difference."],
      ["Composition & shot scale", "Symmetry frames the stage. Wide, medium and close shots alternate to show the setting, character exchanges and prop details."],
      ["Performance & music", "The dogs clap on the beat, with sound effects timed to their actions."],
      ["Scene rhythm", "Interiors alternate with exteriors, using changes in light and scale to pace the story."],
      ["Connecting shots", "The dogs walk between scenes, with sliding cardboard sets, lighting cues and prop match cuts connecting the action."],
      ["Opening & closing", "The opening curtain reveal is echoed by the final stage performance and curtain close."],
    ],
    workflowTitle: "From Travel Photos to Film",
    workflowFocus: "Keep character and style fixed. Adapt the setting and action to each shot.",
    workflow: [
      ["Set character and style", "ChatGPT", "Generate both turnarounds and a clay-style reference."],
      ["Generate scene assets", "Seedream 5.5", "Build scenes from travel photos. Most stills were usable on the first generation."],
      ["Build the script and timeline", "Storyboarding", "Use the scene images to plan shot order, action, and duration."],
      ["Run a pilot and generate the film", "HappyWan", "Run a six-second pilot, revise the rules, then generate the film with sound."],
    ],
    assetTitle: "Character & Visual Design",
    ownership: "The characters come from the 线条小狗 comic. I used ChatGPT to generate both turnarounds and the sailboat reference, which anchor the character designs and clay style.",
    assets: ["Yellow Dog Turnaround · ChatGPT", "White Dog Turnaround · ChatGPT", "Sailboat Scene Style Reference · ChatGPT"],
    generationTitle: "Animation Production Workflow",
    videoStageTitle: "Pilot and Final Film",
    videoTransition: "Give HappyWan the storyboard timeline and scene references. Run a six-second pilot, then generate the 45-second film with sound.",
    pilotTitle: "Pilot Fix · The Yellow Dog’s Sailor Outfit",
    pilotVideo: "6-second Halloween pilot",
    pilot: [
      ["Finding", "The yellow dog appeared in an unrequested sailor outfit in the six-second pilot."],
      ["Assessment", "Both the character turnarounds and scene references went into video generation. The prompt left wardrobe priority unclear."],
      ["Fix", "Use the turnarounds as the source for default wardrobe and signature accessories. Change costumes only when explicitly specified in the storyboard."],
    ],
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
      <h3 id="storyboard-title" className="mb-2 scroll-mt-5 font-serif text-xl font-black md:text-2xl">{t.scriptTitle}</h3>
      <p className="mb-4 text-sm leading-relaxed text-ink/75">{t.scriptTransition}</p>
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

export function AIGCDogProjectDetail({ lang }: { lang: Language }) {
  const t = copy[lang];
  const filmUrl = media + encodeURIComponent(filmFile);
  const assets = ["yellow-dog-turnaround.png", "white-dog-turnaround.png", "sailboat-style.png"];

  return (
    <main className="mx-auto max-w-6xl space-y-14 px-5 pb-20 pt-24 md:space-y-17 md:px-6 md:pt-28">
      <section aria-labelledby="aigc-detail-title">
        <header className="mb-5">
          <h1 id="aigc-detail-title" className="max-w-5xl font-serif text-[clamp(2.85rem,6vw,5.4rem)] font-black leading-tight font-elegant">{t.title}</h1>
          <p className="mt-2 text-sm font-medium text-ink/75 sm:text-base">{t.subtitle}</p>
          <p className="mt-3 font-serif text-xl font-black text-rose-900 sm:text-2xl">{t.format}</p>
        </header>
        <video className="aspect-video w-full rounded-2xl border-2 border-ink bg-[#22221F] shadow-[5px_5px_0_rgba(45,45,45,1)]" aria-label={t.filmTitle} src={filmUrl} poster={media + "cover.jpg"} controls playsInline preload="metadata">
          <a href={filmUrl}>{t.openFilm}</a>
        </video>
      </section>

      <section aria-labelledby="dog-workflow-title">
        <h2 id="dog-workflow-title" className={`${sectionTitleClass} mb-3`}>{t.workflowTitle}</h2>
        <p className="mb-4 text-sm font-medium leading-relaxed text-ink/75 md:text-base">{t.workflowFocus}</p>
        <ol className="mb-7 grid gap-4 rounded-xl border border-ink/30 bg-[#DDE8DC] p-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.workflow.map(([title, model, description], index) => (
            <li key={title} className="min-w-0 border-ink/20 lg:border-l lg:pl-3 lg:first:border-l-0 lg:first:pl-0">
              <h3 className="flex items-center gap-2 font-serif text-lg font-black">
                {title}
                {index < t.workflow.length - 1 && <ArrowRight aria-hidden="true" className="ml-auto mr-1 hidden size-4 shrink-0 text-ink/55 lg:block" />}
              </h3>
              <p className="mt-1 text-xs font-bold text-ink/65">{model}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="dog-direction-title">
        <h2 id="dog-direction-title" className={`${sectionTitleClass} mb-5`}>{t.directionTitle}</h2>
        <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.direction.map(([title, description]) => (
            <div key={title} className="border-t border-ink/20 pt-3">
              <dt className="font-bold">{title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/75">{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="dog-assets-title">
        <h2 id="dog-assets-title" className={sectionTitleClass}>{t.assetTitle}</h2>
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

      <section aria-labelledby="dog-generation-title">
        <h2 id="dog-generation-title" className={`${sectionTitleClass} mb-5`}>{t.generationTitle}</h2>
        <div className="rounded-2xl border border-ink/20 bg-[#F9F6EE] p-4 md:p-6">
          <ImageGenerationStrategy lang={lang} />
          <ArrowDown aria-hidden="true" className="mx-auto my-4 size-5 text-[#9A6A43]" />
          <Storyboard lang={lang} />
          <ArrowDown aria-hidden="true" className="mx-auto my-4 size-5 text-[#9A6A43]" />
          <section aria-labelledby="dog-video-stage-title">
            <h3 id="dog-video-stage-title" className="mb-2 font-serif text-xl font-black md:text-2xl">{t.videoStageTitle}</h3>
            <p className="mb-4 text-sm leading-relaxed text-ink/75">{t.videoTransition}</p>
            <div className="rounded-2xl border border-amber-900/20 bg-[#FFF7EC] p-4 md:p-6">
              <h4 id="dog-pilot-title" className="mb-4 font-serif text-lg font-black leading-snug md:mb-5 md:text-xl">{t.pilotTitle}</h4>
              <div className="grid items-start gap-4 md:grid-cols-2 md:gap-6">
                <video className="aspect-video w-full rounded-lg border border-ink bg-ink" src={media + "halloween-pilot.mp4"} aria-label={t.pilotVideo} controls playsInline preload="metadata" />
                <dl className="space-y-3 text-sm">
                  {t.pilot.map(([label, description], index) => (
                    <div key={label} className={`grid grid-cols-[4.7rem_1fr] gap-2 rounded-lg px-3 py-2 ${index === 2 ? "bg-rose-50" : "bg-white"}`}>
                      <dt className={index === 2 ? "font-black text-rose-900" : "font-bold"}>{label}</dt>
                      <dd className={index === 2 ? "font-black leading-relaxed text-rose-900" : "leading-relaxed text-ink/75"}>{description}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>
        </div>
      </section>

      <ShotAcceptanceReview lang={lang} />
    </main>
  );
}
