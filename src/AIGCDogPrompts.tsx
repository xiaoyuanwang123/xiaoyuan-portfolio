import { useState } from "react";
import { ArrowDown, ArrowRight, Check, ChevronDown, Copy, Plus } from "lucide-react";

type Language = "zh" | "en";

const media = "/aigc-dogs/";
const promptTextClass = "whitespace-pre-wrap break-words text-sm leading-relaxed text-ink/75";
const nodeClass = "min-w-0 rounded-lg border border-ink/20 px-2 py-2 text-center";

const labels = {
  zh: {
    title: "生成资产",
    strategy: "多参考图生成 · Seedream 5.5",
    reviewTitle: "验收自评",
    dimension: "维度",
    criterion: "判定标准",
    scoreLabel: "自评",
    scale: "六项等权，每项满分 3 分。",
    verdict: "整体成片达到创作预期。",
    resultTitle: "成片结论",
    showScenePrompt: "查看该镜头的 Prompt",
    criteria: [
      ["指令遵循", "动作、道具符合分镜。", 3],
      ["角色一致性", "角色可辨认，少数镜头配饰有偏差。", 2.5],
      ["环境信息", "地点及关键元素可辨，个别场景多出非预期元素。", 2.5],
      ["光影、色彩与材质", "哑光黏土、纸板布景和场景光色统一。", 3],
      ["构图与空间透视", "主次清楚，比例和前后关系合理。", 3],
      ["文字", "有文字要求的画面，内容正确、可读。", 3],
    ],
    references: [
      ["角色参考", "双角色四视图 · 角色一致性"],
      ["风格参考", "帆船出海图 · 材质与美术风格"],
      ["场景参考", "真实旅行照片 · 场景还原"],
    ],
    global: "固定 Prompt",
    globalRole: "角色一致性、美术规范",
    globalSource: "整理版",
    scenes: "场景变量 Prompt",
    sceneRole: "构图、动作、道具、光影",
    output: "Seedream 5.5 · 场景资产生产",
    comparison: "生成效果对照",
    referencePhoto: "真实照片",
    generatedImage: "生成图",
    reconstructed: "根据生成结果整理",
    copy: "复制",
    copied: "已复制",
    fallback: "请手动复制已选中的文本。",
  },
  en: {
    title: "Generate Assets",
    strategy: "Multi-reference generation · Seedream 5.5",
    reviewTitle: "Acceptance Self-Assessment",
    dimension: "Dimension",
    criterion: "What to check",
    scoreLabel: "Score",
    scale: "Six equally weighted dimensions, up to 3 points each.",
    verdict: "The finished film met the creative brief.",
    resultTitle: "Final Assessment",
    showScenePrompt: "View the scene prompt",
    criteria: [
      ["Instruction following", "Actions and props match the storyboard.", 3],
      ["Character consistency", "The characters remain recognisable. Accessories vary in a few shots.", 2.5],
      ["Environment", "Locations and key elements are recognisable. A few shots add unintended elements.", 2.5],
      ["Lighting, colour, and material", "The matte clay, cardboard sets, and lighting work together.", 3],
      ["Composition and perspective", "Clear focus, plausible proportions, and consistent depth.", 3],
      ["Text", "Required text is correct and legible.", 3],
    ],
    references: [
      ["Character reference", "Both turnarounds · Character consistency"],
      ["Style reference", "Sailboat scene · Materials and visual style"],
      ["Scene reference", "Travel photos · Scene fidelity"],
    ],
    global: "Global Prompt",
    globalRole: "Character consistency and art direction",
    globalSource: "Reconstructed",
    scenes: "Scene-specific Prompt",
    sceneRole: "Composition, action, props and lighting",
    output: "Seedream 5.5 · Scene Asset Production",
    comparison: "Photo-to-Generation Comparisons",
    referencePhoto: "Reference Photo",
    generatedImage: "Generated Image",
    reconstructed: "Reconstructed from the generated image",
    copy: "Copy",
    copied: "Copied",
    fallback: "Copy the selected text manually.",
  },
} as const;

const globalPrompt = {
  zh: `以小白狗和小黄狗的四视图为固定角色参考，保持脸型、下垂耳朵、黑色豆豆眼、粉色脸颊和身体比例一致。小白狗保留绿色花帽，小黄狗保留胸前红色爱心。仅在场景 Prompt 明确指定时更换服饰。

整体采用手工黏土定格动画风格。角色呈现哑光黏土质感与细微捏塑痕迹，环境采用多层手绘纸板布景，以真实微缩模型摄影呈现景深和柔和阴影。用细腻的电影灯光保持统一的视觉风格，具体色温和光线方向由场景 Prompt 指定。`,
  en: `Use the white and yellow dogs’ four-view turnarounds as the fixed character references. Keep their face shapes, floppy ears, black bead eyes, pink cheeks and proportions consistent. Retain the white dog’s green flower hat and the yellow dog’s red chest heart. Change outfits only when the scene prompt specifies it.

Use a handcrafted clay stop-motion style. Give the characters a matte clay finish with subtle sculpting marks. Build the environment from layered, hand-painted cardboard and use miniature photography to create depth of field and soft shadows. Keep the cinematic lighting consistent in style, using the scene prompt to specify colour temperature and direction.`,
};

const comparisons = [
  {
    id: "crepe",
    photo: "crepe-reference.jpg",
    photoSize: [1280, 1920],
    result: "crepe.jpg",
    zh: {
      title: "草莓可丽饼",
      visualFocus: "前景哑光黏土 · 背景手绘纸板",
      photoAlt: "真实参考照：街上手持草莓巧克力可丽饼",
      resultAlt: "Seedream 生成图：两只黏土小狗在甜品店前分享可丽饼",
      prompt: "场景为暖色街边甜品店，红白条纹遮阳篷下，两只小狗在橱窗前分享草莓巧克力可丽饼。采用双角色中景，将可丽饼放在两只小狗之间，保留卷起的饼皮、巧克力与红色草莓的层次。用柔和暖光表现黏土角色与手工微缩店面。",
    },
    en: {
      title: "Strawberry Crêpe",
      visualFocus: "Matte clay characters · Hand-painted cardboard background",
      photoAlt: "Reference photo of a strawberry and chocolate crêpe held on the street",
      resultAlt: "Seedream output showing two clay dogs sharing a crêpe outside a dessert shop",
      prompt: "Set the scene outside a warmly lit dessert shop with a red-and-white striped awning. Use a medium two-shot of the dogs sharing a strawberry and chocolate crêpe, placing the crêpe between them. Keep the rolled pastry, chocolate and red strawberries distinct. Use soft, warm light to show the clay characters and handcrafted miniature shopfront.",
    },
  },
  {
    id: "theatre",
    photo: "theatre-reference.jpg",
    photoSize: [1440, 1080],
    result: "theatre.jpg",
    zh: {
      title: "伦敦音乐剧",
      visualFocus: "深蓝夜色 · 暖黄门厅灯光",
      photoAlt: "真实参考照：《悲惨世界》剧院内景、节目册和演出票",
      resultAlt: "Seedream 生成图：两只小狗站在亮着暖光的《悲惨世界》剧院门前",
      prompt: "场景为伦敦夜晚的《悲惨世界》剧院门口。正面远景保留招牌、木质入口和两侧街灯，将拿着演出票的两只小狗置于画面前景。用深蓝夜色衬托剧院门厅的暖黄色灯光，表现手绘纸板立面与哑光黏土材质。",
    },
    en: {
      title: "London Musical",
      visualFocus: "Deep blue night · Warm theatre lighting",
      photoAlt: "Reference photo of the Les Misérables theatre interior, programme and tickets",
      resultAlt: "Seedream output showing the two dogs outside the warmly lit Les Misérables theatre",
      prompt: "Set the scene outside the Les Misérables theatre in London at night. Use a frontal wide shot that keeps the sign, wooden entrance and street lamps visible. Place the two dogs in the foreground holding their tickets. Contrast the deep blue street with warm theatre lights, showing the hand-painted cardboard façade and matte clay textures.",
    },
  },
] as const;

export function CopyPromptButton({ lang, text, label }: { lang: Language; text: string; label: string }) {
  const t = labels[lang];
  const [result, setResult] = useState<{ text: string; status: "copied" | "manual" } | null>(null);
  const status = result?.text === text ? result.status : "ready";

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text);
      setResult({ text, status: "copied" });
    } catch {
      setResult({ text, status: "manual" });
    }
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={copyText} aria-label={`${t.copy} · ${label}`} className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-ink/25 bg-paper px-2.5 py-1.5 text-xs font-bold text-ink hover:bg-[#FCEFD9] focus-visible:outline-2 focus-visible:outline-offset-2">
          {status === "copied" ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
          {t.copy}
        </button>
        <span role="status" className="text-xs text-ink/70">{status === "copied" ? t.copied : status === "manual" ? t.fallback : ""}</span>
      </div>
      {status === "manual" && (
        <textarea
          aria-label={label}
          autoFocus
          onFocus={event => event.currentTarget.select()}
          readOnly
          rows={3}
          value={text}
          className="mt-2 w-full rounded-md border border-ink/25 bg-white p-2 text-xs"
        />
      )}
    </>
  );
}

export function ShotAcceptanceReview({ lang }: { lang: Language }) {
  const t = labels[lang];
  const maxPerCriterion = 3;
  const total = t.criteria.reduce<number>((sum, [, , score]) => sum + score, 0);
  const scoreSummary = `${total}/${t.criteria.length * maxPerCriterion}`;

  return (
    <section aria-labelledby="dog-image-review-title">
      <h2 id="dog-image-review-title" className="mb-4 font-serif text-3xl font-black font-elegant md:text-4xl">{t.reviewTitle}</h2>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="overflow-hidden rounded-2xl border border-ink/20 bg-white">
          <table className="w-full text-left text-sm leading-snug">
            <thead className="bg-[#F5F0E5]">
              <tr><th scope="col" className="w-1/3 px-3 py-2.5 sm:px-4">{t.dimension}</th><th scope="col" className="px-3 py-2.5 sm:px-4">{t.criterion}</th><th scope="col" className="whitespace-nowrap px-3 py-2.5 text-right sm:px-4">{t.scoreLabel}</th></tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {t.criteria.map(([name, criterion, score]) => (
                <tr key={name} className={score < maxPerCriterion ? "bg-rose-50/70" : undefined}>
                  <th scope="row" className="px-3 py-2.5 align-top font-semibold sm:px-4">{name}</th>
                  <td className="px-3 py-2.5 align-top text-ink/80 sm:px-4">{criterion}</td>
                  <td className="px-3 py-2.5 text-right align-top tabular-nums sm:px-4">
                    <span className={score < maxPerCriterion ? "font-black text-rose-800" : "font-semibold"}>{score}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-t border-ink/10 px-3 py-2.5 text-xs leading-relaxed text-ink/70 sm:px-4">{t.scale}</p>
        </div>

        <aside className="flex flex-col justify-center gap-3 rounded-2xl bg-[#3A2B36] p-5 text-[#FFF4E7] md:p-7">
          <h3 className="text-sm font-bold">{t.resultTitle}</h3>
          <p className="font-serif text-5xl font-black tabular-nums text-[#FFD996]">{scoreSummary}{lang === "zh" && <span className="ml-2 text-lg">分</span>}</p>
          <p className="text-base font-semibold">{t.verdict}</p>
        </aside>
      </div>
    </section>
  );
}

function ImageComparison({ lang }: { lang: Language }) {
  const t = labels[lang];
  const [comparison, setComparison] = useState<(typeof comparisons)[number]>(comparisons[0]);
  const scene = comparison[lang];

  return (
    <section className="min-w-0 rounded-2xl border border-ink/20 bg-[#FAF2E5] p-3 sm:p-4" aria-labelledby="dog-image-comparison-title">
      <h3 id="dog-image-comparison-title" className="mb-3 font-serif text-lg font-black">{t.comparison}</h3>
      <div role="group" aria-label={t.comparison} className="mb-3 flex flex-wrap gap-2">
        {comparisons.map(item => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === comparison.id}
            aria-controls="dog-image-comparison"
            onClick={() => setComparison(item)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold focus-visible:outline-2 ${item.id === comparison.id ? "border-[#79512C] bg-[#FAECD8] text-[#794220]" : "border-ink/20 text-ink/75 hover:bg-paper"}`}
          >
            {item[lang].title}
          </button>
        ))}
      </div>
      <figure id="dog-image-comparison">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
          <div className="min-w-0">
            <img src={media + comparison.photo} alt={scene.photoAlt} width={comparison.photoSize[0]} height={comparison.photoSize[1]} loading="lazy" className={`aspect-video w-full rounded-lg object-cover ${comparison.id === "theatre" ? "object-[center_65%]" : "object-center"}`} />
            <p className="mt-1 text-xs text-ink/70">{t.referencePhoto}</p>
          </div>
          <ArrowRight aria-hidden="true" className="size-4 text-[#9A6A43]" />
          <div className="min-w-0">
            <img src={media + comparison.result} alt={scene.resultAlt} width={1600} height={900} loading="lazy" className="aspect-video w-full rounded-lg object-cover" />
            <p className="mt-1 text-xs text-ink/70">{t.generatedImage}</p>
          </div>
        </div>
        <figcaption className="mt-3 text-sm font-bold">{scene.visualFocus}</figcaption>
      </figure>
      <details key={comparison.id} className="mt-3 border-t border-ink/10 pt-2">
        <summary className="cursor-pointer text-xs font-bold underline underline-offset-4">{t.showScenePrompt}</summary>
        <div className="mt-3 space-y-2">
          <p className="text-xs text-ink/65">{t.reconstructed}</p>
          <p className={promptTextClass}>{scene.prompt}</p>
          <CopyPromptButton lang={lang} label={scene.title} text={scene.prompt} />
        </div>
      </details>
    </section>
  );
}

export function ImageGenerationStrategy({ lang }: { lang: Language }) {
  const t = labels[lang];
  const [showGlobal, setShowGlobal] = useState(false);

  return (
    <section aria-labelledby="dog-image-strategy-title">
      <h3 id="dog-image-strategy-title" className="mb-2 font-serif text-xl font-black md:text-2xl">{t.title}</h3>
      <p className="mb-4 text-sm leading-relaxed text-ink/75">{t.strategy}</p>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <div className="space-y-2 rounded-2xl border border-ink/20 bg-white p-3 sm:p-4">
          <ul className="grid grid-cols-3 gap-2">
            {t.references.map(([name, description]) => (
              <li key={name} className={`${nodeClass} bg-[#FCEFD9]`}>
                <strong className="block text-xs sm:text-sm">{name}</strong>
                <span className="mt-1 block text-[11px] leading-snug text-ink/70 sm:text-xs">{description}</span>
              </li>
            ))}
          </ul>
          <ArrowDown aria-hidden="true" className="mx-auto h-4 w-4 text-[#9A6A43]" />
          <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-2">
            <button
              type="button"
              aria-expanded={showGlobal}
              aria-controls="dog-global-image-prompt"
              onClick={() => setShowGlobal(open => !open)}
              className={`${nodeClass} cursor-pointer bg-white hover:bg-[#FCEFD9] focus-visible:outline-2 focus-visible:outline-offset-2`}
            >
              <span className="flex items-center justify-center gap-1.5 text-xs font-bold sm:text-sm">
                {t.global}
                <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 shrink-0 transition-transform ${showGlobal ? "rotate-180" : ""}`} />
              </span>
              <span className="mt-1 block text-[11px] leading-snug text-ink/70 sm:text-xs">{t.globalRole}</span>
            </button>
            <Plus aria-hidden="true" className="h-3.5 w-3.5 self-center text-[#9A6A43]" />
            <div className={`${nodeClass} bg-paper`}>
              <strong className="block text-xs sm:text-sm">{t.scenes}</strong>
              <span className="mt-1 block text-[11px] leading-snug text-ink/70 sm:text-xs">{t.sceneRole}</span>
            </div>
          </div>
          <div id="dog-global-image-prompt" hidden={!showGlobal} className="space-y-3 rounded-lg border border-ink/20 bg-white p-3">
            <p className="text-xs font-medium text-ink/65">{t.globalSource}</p>
            <p className={promptTextClass}>{globalPrompt[lang]}</p>
            <CopyPromptButton lang={lang} label={t.global} text={globalPrompt[lang]} />
          </div>
          <ArrowDown aria-hidden="true" className="mx-auto h-4 w-4 text-[#9A6A43]" />
          <p className={`${nodeClass} bg-[#DDE8DC] text-xs font-bold sm:text-sm`}>{t.output}</p>
        </div>
        <ImageComparison lang={lang} />
      </div>
    </section>
  );
}
