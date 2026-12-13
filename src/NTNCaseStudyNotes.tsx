import { ArrowDown, ArrowRight, ChevronDown, Play, RotateCcw } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

type Props = { zh: boolean };

export function NTNProblemCard({ zh }: Props) {
  const loop = zh
    ? ["学业不确定", "向 AI 求证", "暂时安心", "担忧回来"]
    : ["Academic uncertainty", "Ask AI for reassurance", "Short-term relief", "The worry returns"];

  return (
    <aside className="min-w-0 self-start rounded-2xl border-2 border-ink bg-amber-50 p-4 shadow-[3px_3px_0_rgba(45,45,45,1)] md:p-5">
      <p className="mb-2 text-xs font-bold text-amber-800">{zh ? "为什么研究这个问题" : "The research question"}</p>
      <h5 className="text-xl font-serif font-black leading-snug">
        {zh ? "同一个担忧又出现了，AI 何时该提醒？" : "When a worry returns, when should AI point it out?"}
      </h5>
      <ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-xs font-semibold text-ink/75">
        {loop.map((stage, index) => (
          <li key={stage} className="inline-flex items-center gap-2">
            <span>{stage}</span>
            {index < loop.length - 1 ? <ArrowRight aria-hidden="true" className="h-3 w-3 text-amber-700" /> : <RotateCcw aria-hidden="true" className="h-3.5 w-3.5 text-amber-800" />}
          </li>
        ))}
      </ol>
      <div className="mt-3 border-t border-amber-900/15 pt-3 text-xs leading-relaxed text-ink/75">
        <p className="mb-1 font-bold text-ink">{zh ? "行业参考" : "Industry references"}</p>
        <div className="space-y-0.5">
          <p><a className="font-semibold underline underline-offset-2" href="https://openai.com/index/chatgpt-recognize-context-in-sensitive-conversations/" target="_blank" rel="noreferrer">ChatGPT</a>{zh ? " · 高风险时结合先前对话，调整回应" : " · uses prior context to adjust high-risk replies"}</p>
          <p><a className="font-semibold underline underline-offset-2" href="https://www.anthropic.com/research/claude-personal-guidance" target="_blank" rel="noreferrer">Claude</a>{zh ? " · 按用户需要倾听或帮忙解决问题" : " · listens or helps solve the problem"}</p>
        </div>
        <p className="mt-2"><strong>{zh ? "设计机会" : "Design opportunity"}</strong>{zh ? " · 已查公开资料中，两款产品尚未展示面向日常学业对话的可纠正反思提醒。" : " · The materials reviewed do not show a dedicated, correctable reflection for ordinary academic conversations in either product."}</p>
      </div>
    </aside>
  );
}

export function NTNArchitecture({ zh }: Props) {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:items-start">
      <figure className="rounded-[1.5rem] border-2 border-ink bg-white p-4 md:p-6">
        <div className="rounded-xl border border-emerald-700/40 bg-emerald-50 p-4">
          <p className="font-bold text-emerald-900">01 · {zh ? "自然对话" : "Natural conversation"}</p>
          <p className="mt-1 text-sm leading-relaxed">{zh ? "识别当下需要 → 承接情绪／处理具体任务／回应已有觉察 → 继续普通对话" : "Identify the current need → acknowledge emotion, help with a task, or acknowledge awareness → continue ordinary conversation"}</p>
        </div>
        <div className="my-2 flex items-center gap-2 text-xs font-semibold text-amber-900"><ArrowDown aria-hidden="true" className="h-4 w-4" />{zh ? "出现重复线索时，检查是否适合反思" : "When a concern recurs, check whether reflection is appropriate"}</div>
        <div className="rounded-xl border border-amber-700/40 bg-amber-50 p-4">
          <p className="font-bold text-amber-900">02 · {zh ? "条件式模式检测" : "Conditional pattern detection"}</p>
          <p className="mt-1 text-sm leading-relaxed">{zh ? "同次会话证据／跨会话证据。证据不足时回到普通对话。" : "Check evidence within or across sessions. With insufficient evidence, return to ordinary conversation."}</p>
          <div className="my-2 flex items-center gap-2 text-xs font-semibold text-amber-900"><ArrowDown aria-hidden="true" className="h-4 w-4" />{zh ? "证据充分时呈现提醒" : "Show a reflection when evidence is sufficient"}</div>
          <div className="rounded-lg border border-amber-700/30 bg-white p-3">
            <p className="font-bold">03 · {zh ? "反思与用户选择" : "Reflection and user choice"}</p>
            <p className="mt-1 text-sm leading-relaxed">{zh ? "接受、纠正或跳过。完成或跳过后回到普通对话。" : "Accept, correct, or skip. Return to ordinary conversation when done or after skipping."}</p>
          </div>
        </div>
        <div className="mt-3 rounded-xl border border-dashed border-blue-300 bg-blue-50 p-4">
          <p className="font-bold text-blue-900">{zh ? "04 · 每周回顾" : "04 · Weekly Reflection"}</p>
          <p className="mt-1 text-sm leading-relaxed">{zh ? "每周回看自己反复担心了什么、选过哪些应对方向。用户可以查看依据，纠正或删除相关记录。" : "Look back at worries that kept returning and directions you chose. View, correct, or delete the supporting records."}</p>
        </div>
      </figure>
      <NTNArchitectureMotion zh={zh} />
    </div>
  );
}

function NTNArchitectureMotion({ zh }: Props) {
  const [step, setStep] = useState(0);
  const [circling, setCircling] = useState(false);
  const comicRef = useRef<HTMLElement>(null);
  const comicVisible = useInView(comicRef, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const triggerScene = step === 3;
  const openingBranch = step === 1 && !reduceMotion;

  const captions = zh ? [
    "在缺少适时介入的 AI 情感倾诉中，用户可能反复为同一担忧求证，逐渐依赖 AI 的安慰。",
    "觉察辅助一 · 反思提醒。在原来的对话里打开一条岔路，帮助用户看见自己正在反复求证。",
    "觉察辅助二 · 每周回顾。汇总反复出现的担忧，帮助用户回看自己的对话模式。",
  ] : [
    "Without a timely intervention, a user may keep seeking reassurance about the same worry and grow reliant on AI for comfort.",
    "Awareness aid 1 · Reflection. A new branch helps the user notice the recurring worry.",
    "Awareness aid 2 · Weekly Reflection. Bring recurring worries together so the user can look back.",
  ];
  const nextLabels = zh ? ["看如何介入", "下一步", "看两类触发", "重来"] : ["Show the intervention", "Next", "Show the two triggers", "Restart"];
  const orbit = {
    x: [224, 257, 270, 257, 224, 191, 178, 191, 224],
    y: [59, 72, 105, 138, 151, 138, 105, 72, 59],
  };
  const fork = {
    x: [35, 129, 129, 151, 167, 200, 258],
    y: [59, 59, 59, 89, 133, 158, 158],
  };
  const walker = <><circle cy="-11" r="5" fill="#242522" stroke="#fff" strokeWidth="1.5" /><path d="M0-5v7 M-6-2H6 M0 2L-4 8 M0 2L4 8" stroke="#242522" strokeWidth="2.5" strokeLinecap="round" /></>;

  return (
    <aside ref={comicRef} className="rounded-2xl border border-ink/20 bg-white p-4 md:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h6 className="text-sm font-black">{triggerScene ? (zh ? "02 · 觉察辅助一的两类触发" : "02 · Two triggers for awareness aid 1") : (zh ? "01 · 两种觉察辅助" : "01 · Two awareness aids")}</h6>
        <button type="button" onClick={() => { setCircling(false); setStep((step + 1) % nextLabels.length); }} className="inline-flex items-center gap-1.5 rounded-lg border border-amber-800/30 bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100 focus-visible:outline-2">
          {triggerScene ? <RotateCcw aria-hidden="true" className="size-3" /> : <Play aria-hidden="true" className="size-3" />}
          {nextLabels[step]}
        </button>
      </div>
      {triggerScene ? (
        <motion.svg viewBox="0 0 340 224" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.4 }} className="w-full rounded-xl bg-paper" aria-hidden="true">
          <rect x="12" y="47" width="150" height="130" rx="14" fill="#fffbeb" stroke="#d9a968" />
          <rect x="178" y="47" width="150" height="130" rx="14" fill="#f5f3ff" stroke="#a793d7" />
          <g fill="#92400e" textAnchor="middle">
            <text x="87" y="75" fontSize="14" fontWeight="800">{zh ? "同次会话" : "Within one chat"}</text>
            <rect x="41" y="92" width="92" height="40" rx="12" fill="white" stroke="#b45309" />
            <path d="M62 130v9l11-9" fill="white" stroke="#b45309" strokeLinejoin="round" />
            {[59, 78, 97, 116].map(x => <circle key={x} cx={x} cy="112" r="4" />)}
            <text x="87" y="158" fontSize="11" fontWeight="700">{zh ? "同一担忧上持续停留" : "Evidence on one worry"}</text>
          </g>
          <g fill="#5b21b6" textAnchor="middle">
            <text x="253" y="75" fontSize="14" fontWeight="800">{zh ? "跨会话" : "Across chats"}</text>
            <rect x="207" y="92" width="92" height="44" rx="8" fill="white" stroke="#7c3aed" />
            <path d="M207 106h92 M222 88v9 M284 88v9" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
            {[["Mon", 224], ["Wed", 253], ["Fri", 282]].map(([day, x]) => (
              <g key={day}><text x={x} y="116" fontSize="8">{day}</text><circle cx={x} cy="125" r="3" /></g>
            ))}
            <text x="253" y="158" fontSize="11" fontWeight="700">{zh ? "同一事件跨会话重现" : "One event across chats"}</text>
          </g>
        </motion.svg>
      ) : (
        <svg viewBox="0 0 340 224" className="w-full rounded-xl bg-paper" aria-hidden="true">
          <path d={step === 0 ? "M140 59H224" : "M31 59H129"} fill="none" stroke="#08746a" strokeWidth="5" strokeLinecap="round" />
          {step > 0 && <path d="M129 59H224" fill="none" stroke="#08746a" opacity=".5" strokeWidth="4" strokeDasharray="4 5" />}
          <circle cx="224" cy="105" r="46" fill="none" stroke="#08746a" strokeWidth="4" strokeDasharray="5 5" opacity={step === 0 ? 1 : 0.5} />
          <text x={step === 0 ? 140 : 31} y="39" fill="#006456" fontSize="12" fontWeight="700">{zh ? "自然对话" : "Natural conversation"}</text>
          <text x="224" y="110" fill="#006456" fontSize="12" fontWeight="700" textAnchor="middle">{zh ? "反复求证" : "Recurring worry"}</text>
          <motion.g initial={false} animate={{ opacity: step >= 1 ? 1 : 0 }} transition={{ delay: openingBranch ? 1.4 : 0, duration: reduceMotion ? 0 : 0.30 }}>
            <path d="M129 59C146 68 147 97 167 133C175 149 184 158 200 158H301" fill="none" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
            <path d="M124 51c0-4-4-5-4-11a9 9 0 0 1 18 0c0 6-4 7-4 11z M126 55h6" fill="#fef3c7" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
            <path d="M116 32l-4-3 M129 26v-5 M142 32l4-3" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" />
            <text x="150" y="40" fill="#92400e" fontSize="12" fontWeight="800">{zh ? "觉察" : "Awareness"}</text>
          </motion.g>
          <motion.g initial={false} animate={{ opacity: step >= 1 ? 1 : 0 }} transition={{ delay: openingBranch ? 3.8 : 0, duration: reduceMotion ? 0 : 0.25 }}>
            <text x="301" y="179" fill="#92400e" fontSize="12" fontWeight="750" textAnchor="end">{zh ? "觉察辅助一 · 反思提醒" : "1 · Reflection prompt"}</text>
          </motion.g>
          {step === 0 && circling && comicVisible && !reduceMotion ? (
            <motion.g key="circle" initial={false} animate={orbit} transition={{ duration: 3.2, ease: "linear", repeat: Infinity }}>{walker}</motion.g>
          ) : step === 0 ? (
            <motion.g key="approach" initial={false} animate={{ x: comicVisible || reduceMotion ? 224 : 140, y: 59 }} transition={{ duration: reduceMotion ? 0 : 1.65, ease: "linear" }} onAnimationComplete={() => { if (comicVisible && !reduceMotion) setCircling(true); }}>{walker}</motion.g>
          ) : (
            <motion.g key="fork" initial={openingBranch ? { x: 35, y: 59 } : false} animate={openingBranch ? fork : { x: 258, y: 158 }} transition={openingBranch ? { duration: 4.05, ease: "linear", times: [0, 0.34, 0.44, 0.57, 0.72, 0.85, 1] } : { duration: 0 }}>{walker}</motion.g>
          )}
          <motion.g initial={false} animate={{ x: step === 2 ? 0 : -28, opacity: step === 2 ? 1 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.9 }}>
            <path d="M31 179h24v16H31z m0 0 12 9 12-9" fill="#dbeafe" stroke="#1e40af" strokeWidth="1.5" strokeLinejoin="round" />
            <text x="65" y="191" fill="#1e3a8a" fontSize="12" fontWeight="750">{zh ? "觉察辅助二 · 每周回顾" : "2 · Weekly Reflection"}</text>
          </motion.g>
        </svg>
      )}
      <motion.div key={step} initial={openingBranch ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ delay: openingBranch ? 3.8 : 0, duration: reduceMotion ? 0 : 0.25 }} className="mt-2 min-h-12 text-xs leading-relaxed text-ink/85" aria-live="polite">
        {triggerScene ? <div className="space-y-1.5">
          <p>{zh ? "我把反思提醒拆成同次会话和跨会话两种触发情境。" : "I divided reflection prompts into two scenarios."}</p>
          <p><strong className="text-amber-900">{zh ? "同次会话" : "Within one chat"}</strong>{zh ? " · 用户在这次对话里持续回到同一个担忧。看反复求证的证据分是否达到提醒阈值。" : " · The user returns to the same worry during one conversation. Check whether the evidence score reaches the prompt threshold."}</p>
          <p><strong className="text-violet-900">{zh ? "跨会话" : "Across chats"}</strong>{zh ? " · 回查一周内，同一件事在几个独立会话里重复出现。" : " · Count the distinct conversations in which the same event recurs within a week."}</p>
        </div> : <p>{captions[step]}</p>}
      </motion.div>
    </aside>
  );
}

export function NTNTriggerConditions({ zh }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-sm leading-relaxed text-ink/80">{zh ? "V5 用模拟情境展示两类提醒。下面是基于原型细化的触发方案。" : "V5 uses simulated scenarios to demonstrate both prompts. The rules below are a proposed refinement of the prototype."}</p>
      <article className="rounded-2xl border border-amber-700/25 bg-white p-5 md:p-6">
        <h6 className="text-lg font-black text-amber-900">{zh ? "同次会话 · Micro Mirror" : "Within one chat · Micro Mirror"}</h6>
        <p className="mt-1 text-base font-bold">{zh ? "这次对话里，同一担忧的反复求证证据有多强？" : "How strong is the evidence of recurring reassurance about this worry?"}</p>
        <div className="mt-4 grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <dl className="space-y-4 text-sm leading-relaxed">
            <div>
              <dt className="font-black">{zh ? "判断 · 两张词表找线索，上下文确认意图" : "Identify · two cue lists, then context"}</dt>
              <dd className="mt-1 space-y-2 text-ink/80">
                <div className="border-l-2 border-amber-400 pl-3">
                  <p><strong>{zh ? "话题词表" : "Topic lexicon"}</strong>{zh ? " · 74 个词项，覆盖五类场景（成绩与反馈、论文写作、进度与截止日期、导师沟通、求职与未来规划）。" : " · 74 terms across grades and feedback, writing, deadlines, supervisor communication, and careers."}</p>
                  <p><strong>{zh ? "求证词表" : "Reassurance lexicon"}</strong>{zh ? " · 19 个表达，如「你确定」「能保证」「再告诉我一次」。两张表都从代表词和句式起步，再补口语变体。" : " · 19 phrases, such as ‘Are you sure?’ and ‘Tell me again.’ Both lists start with representative terms and add conversational variants."}</p>
                </div>
                <p>{zh ? <><strong>为什么需要两张表？</strong>话题线索定位担忧，表达线索识别求证意图。两类线索一起看，再结合前文判断用户是否在寻求同一个保证。</> : <><strong>Why two lists?</strong> Topic cues locate the worry. Phrase cues flag possible reassurance-seeking. Use both with the surrounding conversation to check whether the user is seeking the same guarantee.</>}</p>
                <p className="rounded-xl bg-paper p-3 text-xs leading-relaxed text-ink/85">{zh ? <><strong>特殊情况</strong> · 「你确定论文是周五交吗？」同时命中两张词表。结合上下文判断，用户在核对一个可验证的截止日期，因此这句话不增加证据分。此类例子可以作为负例，校准系统对事实查询的判断。</> : <><strong>Edge case</strong> · ‘Are you sure the paper is due Friday?’ matches both lists. In context, the user is checking a verifiable deadline, so this message adds no evidence. Use examples like this as negatives to calibrate how the system identifies factual questions.</>}</p>
              </dd>
            </div>
            <div>
              <dt className="font-black">{zh ? "校验 · 同一担忧的有效停留时长" : "Check · active time spent on the same worry"}</dt>
              <dd className="mt-1 text-ink/80">{zh ? "统计用户实际围绕同一担忧讨论的时长。将有效停留时长与求证线索合成证据分。" : "Measure active time discussing the same worry. Combine that duration with the reassurance cues to calculate an evidence score."}<strong className="mt-1 block text-rose-900">{zh ? "证据分达到阈值，触发 Micro Mirror。" : "Trigger Micro Mirror when the evidence reaches the threshold."}</strong></dd>
            </div>
          </dl>
          <MicroEvidenceChart zh={zh} />
        </div>
      </article>
      <article className="rounded-2xl border border-violet-700/25 bg-white p-5 md:p-6">
        <h6 className="text-lg font-black text-violet-900">{zh ? "跨会话 · Across-time Mirror" : "Across chats · Across-time Mirror"}</h6>
        <p className="mt-1 text-base font-bold">{zh ? "同一个具体事件，在过去七天是否跨会话重现？" : "Did the same specific event recur across chats in the last seven days?"}</p>
        <div className="mt-4 grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <dl className="space-y-4 text-sm leading-relaxed">
            <div>
              <dt className="font-black">{zh ? "记录 · 按具体事件记" : "Record · identify the specific event"}</dt>
              <dd className="mt-1 text-ink/80">{zh ? "Micro Mirror 触发后，记录事件摘要、触发时间和会话 ID。例如「担心统计学期末挂科」，而不是笼统记成「成绩」。" : "After a Micro Mirror, record the event summary, time, and chat ID. For example, ‘worry about failing the statistics final’ is a specific event."}</dd>
            </div>
            <div>
              <dt className="font-black">{zh ? "回查 · 按独立会话累计" : "Look back · count distinct chats"}</dt>
              <dd className="mt-1 text-ink/80">{zh ? "回查最近七天，同一事件在每个会话只计一次。不同事件各自累计，达到门槛时给出跨会话提醒。" : "Look back seven days. Count each chat once per event and track different events separately. Offer the across-chat prompt when the threshold is met."}<strong className="mt-1 block text-rose-900">{zh ? "示例阈值 · 同一事件出现在 3 个独立会话" : "Example threshold · The same event in three distinct chats"}</strong></dd>
            </div>
          </dl>
          <AcrossTimeCount zh={zh} />
        </div>
      </article>
      <p className="text-xs leading-relaxed text-ink/75">{zh ? "阈值用少量对照对话起步。回放正常核对与反复求证两类对话，根据误提醒和漏提醒再校准。" : "Start with a few contrasting chats. Replay factual checks and recurring reassurance, then adjust for false or missed prompts."}</p>
    </div>
  );
}

function MicroEvidenceChart({ zh }: Props) {
  return (
    <figure className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-amber-950">
      <p className="text-sm font-black">{zh ? "同次会话 · 证据达到阈值" : "Within one chat · Evidence threshold"}</p>
      <svg viewBox="0 0 320 152" className="mt-2 w-full" role="img" aria-label={zh ? "横轴是对话进程，纵轴是证据分。证据曲线达到水平阈值时触发即时提醒。" : "A rising evidence curve meets the horizontal threshold and triggers Micro Mirror."}>
        <path d="M34 23V123H302" fill="none" stroke="#887961" strokeWidth="1.5" />
        <text x="34" y="15" fill="#554731" fontSize="11">{zh ? "证据分 E(t)" : "Evidence E(t)"}</text>
        <text x="302" y="144" textAnchor="end" fill="#554731" fontSize="11">{zh ? "对话进程 t" : "Conversation time t"}</text>
        <path d="M34 59H302" stroke="#b91c1c" strokeWidth="1.6" strokeDasharray="5 4" />
        <text x="41" y="52" fill="#991b1b" fontSize="11" fontWeight="700">{zh ? "提醒阈值 θ" : "Threshold θ"}</text>
        <path d="M223 59V123" stroke="#b45309" opacity=".65" strokeDasharray="4 4" />
        <path d="M35 116C59 116 69 105 89 100S123 99 137 91S150 83 171 80S205 75 223 59S253 32 296 28" fill="none" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
        <circle cx="223" cy="59" r="4.5" fill="#b91c1c" stroke="white" strokeWidth="1.5" />
        <text x="229" y="53" fill="#991b1b" fontSize="10" fontWeight="800">{zh ? "触发" : "Trigger"}</text>
      </svg>
      <figcaption className="mt-2 space-y-1 text-xs leading-relaxed">
        <p className="font-semibold">{zh ? "证据分 = α × 求证线索强度 + β × 有效停留时长（归一化）" : "Evidence = α × cue strength + β × normalised time on the same worry"}</p>
        <p>{zh ? "示意模型。权重与阈值通过对照对话校准。" : "Illustrative model. Use contrasting conversations to calibrate the weights and threshold."}</p>
      </figcaption>
    </figure>
  );
}

function AcrossTimeCount({ zh }: Props) {
  return (
    <figure className="rounded-xl border border-violet-200 bg-violet-50 p-3.5 text-violet-950">
      <p className="text-sm font-black">{zh ? "跨会话 · 七天内累计" : "Across chats · Seven-day count"}</p>
      <ol className="mt-3 grid grid-cols-7 gap-1 text-center">
        {Array.from({ length: 7 }, (_, index) => {
          const day = index + 1;
          const event = day === 1 || day === 3 || day === 7;
          return <li key={day} className={`rounded-md px-0.5 py-2 text-[10px] ${day === 7 ? "bg-violet-800 font-black text-white" : event ? "bg-white font-bold text-violet-900" : "text-violet-900/65"}`}>
            <span>{zh ? `第${day}天` : `D${day}`}</span>
            <span className="mt-1 block text-xs" aria-label={event ? (zh ? "同一事件的独立会话" : "Distinct chat about the same event") : undefined}>{event ? "●" : "·"}</span>
          </li>;
        })}
      </ol>
      <figcaption className="mt-3 text-xs leading-relaxed">{zh ? "同一事件在第 1、3、7 天各出现于一个独立会话。累计到第 3 个会话，达到示例阈值。" : "The same event appears in a separate chat on days 1, 3, and 7. The third chat meets the example threshold."}</figcaption>
    </figure>
  );
}

export function NTNResearch({ zh }: Props) {
  const activities = zh
    ? ["回顾使用经历", "点评早期原型", "绘制理想功能与交互"]
    : ["Map past AI use", "Review an early prototype", "Sketch preferred features"];
  const findings = zh ? [
    {
      title: "短暂安心之后，同一个担忧还会回来",
      quote: "它让我暂时感觉好了一点。我还是卡在那个循环里。",
      source: "PA02 · 等待面试结果时反复请 AI 分析面试记录",
    },
    {
      title: "把反思放进学生熟悉的对话",
      quote: "大家已经在用 ChatGPT 和 Claude 获得情感支持了，为什么还要做一个新应用？可以把它做成功能或插件，放进大家已经在用的工具里。",
      source: "PA02 · 讨论反思功能应该放在哪里",
    },
    {
      title: "提醒之后，让学生自己决定怎么继续",
      quote: "我希望有几种处理情况的选项，具体怎么做由我自己决定。",
      source: "PA05 · 对反思后如何继续的期待",
    },
  ] : [
    {
      title: "A worry can return after short-term relief",
      quote: "It made me feel better temporarily, but I was just stuck in a loop.",
      source: "PA02 · Repeatedly asking AI to analyse an interview while waiting for the outcome",
    },
    {
      title: "Put reflection inside a familiar conversation",
      quote: "People are already using ChatGPT and Claude for emotional support—why make a new app? Make it a skill or plugin that embeds into what they already use.",
      source: "PA02 · Discussing where the reflection feature should live",
    },
    {
      title: "Let the student decide how to continue",
      quote: "Different options on how I could handle situations rather than telling me what to do.",
      source: "PA05 · Preferences for what should happen after reflection",
    },
  ];

  return (
    <>
      <h6 className="mb-2 text-base font-black">{zh ? "研究方法梳理" : "Research methods"}</h6>
      <p className="max-w-3xl text-sm leading-relaxed text-ink/75"><strong>{zh ? "文献研究" : "Literature review"}</strong>{zh ? " · 即时安慰可以带来短暂安心。原有担忧仍在时，用户可能再次求证。" : " · Reassurance can bring short-term relief. If the worry persists, users may seek reassurance again."}</p>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/75"><strong>{zh ? "共创工作坊" : "Co-design workshop"}</strong>{zh ? " · 5 位熟悉对话式 AI 的帝国理工学生参与了三个环节。" : " · Five Imperial students familiar with conversational AI took part in three activities."}</p>
      <ol className="mt-3 mb-6 flex flex-wrap gap-2 text-sm">
        {activities.map((activity, index) => <li key={activity} className="rounded-lg border border-ink/15 bg-white px-3 py-2"><span className="mr-2 font-bold text-amber-800">{index + 1}</span>{activity}</li>)}
      </ol>
      <h6 className="mb-3 text-base font-black">{zh ? "从用户研究到设计决策" : "From user research to design decisions"}</h6>
      <p className="mb-2 text-xs font-bold text-ink/70">{zh ? "参与者的话 · 共创工作坊" : "Participant voices · Co-design workshop"}</p>
      <div className="grid gap-4 lg:grid-cols-3">
        {findings.map(({ title, quote, source }) => (
          <article key={title} className="flex flex-col rounded-2xl border border-ink/20 bg-white p-5">
            <h6 className="mb-3 text-base font-black leading-snug">{title}</h6>
            <figure className="mb-4 border-l-2 border-amber-300 pl-3">
              <blockquote className="text-sm leading-relaxed text-ink/75">“{quote}”</blockquote>
              <figcaption className="mt-2 text-xs leading-relaxed text-ink/65">{source}</figcaption>
            </figure>
          </article>
        ))}
      </div>
      <p className="mt-3 text-xs text-ink/60">{zh ? "参与者原话中译 · 论文 §3.3、§4.1 与附录 A" : "Participant excerpts · thesis §§3.3 and 4.1 and Appendix A"}</p>
      <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-5 md:p-7">
        <p className="mb-1 text-xs font-black text-rose-800">{zh ? "设计目标" : "Design goal"}</p>
        <h6 className="font-serif text-2xl font-black leading-snug text-rose-900 md:text-4xl">{zh ? "帮助用户觉察反复求证" : "Help users notice repeated reassurance-seeking"}</h6>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">
          {zh ? <>文献与用户研究提示了<strong>情感依赖</strong>的风险。有些学生得到短暂安心后，仍会回到同一个担忧。于是我把觉察作为设计目标。</> : <>Literature and user research showed how short-term relief can coexist with repeated reassurance-seeking and a risk of <strong>emotional reliance</strong>. The design goal is to <strong className="text-rose-800">help users notice when they return to the same worry</strong>.</>}
        </p>
        <p className="mt-3 text-sm font-bold">{zh ? "两种产品策略" : "Two product strategies"}</p>
        <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-ink/80">
          <li>{zh ? <><strong>即时反思提醒（Mirror）</strong> · 证据充分时，用一句可纠正的提醒，让用户留意正在发生的对话模式。</> : <><strong>In-chat reflection (Mirror)</strong> · When evidence is sufficient, a correctable prompt draws attention to the current pattern.</>}</li>
          <li>{zh ? <><strong>定期回顾</strong> · 原型以每周回顾为例，帮助用户回看反复出现的担忧，以及自己选过的应对方式。</> : <><strong>Periodic reflection</strong> · The prototype uses a weekly view to revisit recurring worries and chosen responses.</>}</li>
        </ol>
      </div>
      <NTNCoding zh={zh} />
    </>
  );
}

function NTNCoding({ zh }: Props) {
  const labels = zh ? [
    "感到被理解", "重复模式变得可见", "小步骤可执行", "缺少具体帮助", "表达重复或机械", "追问打断或加重担忧", "反思出现太早",
    "结束状态不清楚", "命名或入口不清楚", "误解语境或推断", "每周回顾帮助续接", "回顾的证据或措辞引起顾虑", "外部支持取决于情境", "下一步偏好随情境变化",
  ] : [
    "Feeling heard", "Recurrence made visible", "A small step helped", "Concrete help was missing", "Repetitive or mechanical wording", "Probing amplified worry", "Reflection arrived too early",
    "Unclear closure or state", "Unclear naming or entry point", "Context or inference misunderstood", "Weekly reflection supported continuity", "Concerns about evidence or wording", "Outside support depended on context", "Preferred direction depended on context",
  ];
  const themes = zh
    ? ["支持贴合当下需要", "反思清楚且有依据", "节奏、延续性与用户控制", "按情境选择支持方向"]
    : ["Support fits the user’s purpose", "Clear, evidence-based reflection", "Pacing, continuity, and control", "Context-sensitive support choices"];
  const decisions = zh
    ? ["具体任务优先", "显示依据，允许纠正", "减少追问，明确退出", "保留四种支持方向"]
    : ["Prioritise concrete tasks", "Show evidence and allow correction", "Limit probing and clarify exits", "Offer four support directions"];
  const groups = [[1, 3, 4, 5], [2, 9, 11, 12], [6, 7, 8, 10], [13, 14]];
  const colors = ["#08746a", "#ac4162", "#7456a0", "#a35b0e"];
  const sources = (code: number) => 43 + (code - 1) * 17;
  const targets = (theme: number, offset: number) => 60 + theme * 56 + offset * 5;

  return (
    <details open className="group mt-5 rounded-2xl border border-ink/20 bg-white p-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-black">
        {zh ? "设计决策推演" : "How feedback informed design decisions"}
        <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-amber-800 group-open:rotate-180" />
      </summary>
      <p className="mt-4 text-sm leading-relaxed text-ink/75">
        {zh ? "V4 原型评估涵盖 13 个学生案例。第一轮 Coding 整理出 14 个描述标签，第二轮跨案例归纳为 4 个主题。每个主题再落实为 V5 的具体改动，专家反馈按专业领域单独分析。" : "The V4 evaluation included 13 student cases. The first coding cycle produced 14 descriptive labels. The second compared cases to form four themes, each informing a concrete V5 change. Expert feedback was analysed separately by domain."}
      </p>
      <figure className="mt-4 max-w-[54rem] rounded-xl border border-ink/15 bg-paper p-2">
        <svg viewBox="0 0 930 280" aria-hidden="true" className="hidden w-full md:block">
          <g fill="#302d29" fontSize="14" fontWeight="700">
            <text x="10" y="23">{zh ? "第一轮 · 14 个标签" : "First cycle · 14 labels"}</text>
            <text x="418" y="23">{zh ? "第二轮 · 4 个主题" : "Second cycle · 4 themes"}</text>
            <text x="668" y="23">{zh ? "V5 设计决策" : "V5 design decisions"}</text>
          </g>
          {groups.flatMap((codes, theme) => codes.map((code, order) => (
            <path key={code} d={'M 240 ' + sources(code) + ' C 308 ' + sources(code) + ' 347 ' + targets(theme, order) + ' 405 ' + targets(theme, order)} fill="none" stroke={colors[theme]} strokeWidth="2.5" opacity=".68" />
          )))}
          <path d={'M 240 ' + sources(3) + ' C 320 ' + sources(3) + ' 347 ' + targets(3, 2) + ' 405 ' + targets(3, 2)} fill="none" stroke={colors[3]} strokeWidth="2.5" opacity=".55" />
          {labels.map((label, index) => <text key={label} x="10" y={sources(index + 1) + 4} fill="#302d29" fontSize="12">{String(index + 1).padStart(2, "0")} · {label}</text>)}
          {themes.map((theme, index) => (
            <g key={theme}>
              <rect x="405" y={targets(index, 0) - 4} width="4" height={groups[index].length * 6 + 4} rx="2" fill={colors[index]} />
              <text x="418" y={targets(index, 1) + 4} fontSize="13" fontWeight="700" fill={colors[index]}>{theme}</text>
              <path d={'M 608 ' + targets(index, 1) + ' H 651 m -4 -4 l 4 4 -4 4'} fill="none" stroke={colors[index]} strokeWidth="1.4" />
              <text x="668" y={targets(index, 1) + 4} fontSize="13" fill="#302d29">{decisions[index]}</text>
            </g>
          ))}
        </svg>
        <ul className="grid gap-2 px-2 md:sr-only">
          {themes.map((theme, index) => <li key={theme} className="text-sm"><strong style={{ color: colors[index] }}>{theme}</strong><span className="block text-xs leading-relaxed text-ink/75">{groups[index].map(code => labels[code - 1]).join(zh ? "、" : ", ")}</span><span className="block text-xs font-semibold">→ {decisions[index]}</span></li>)}
        </ul>
        <figcaption className="mt-2 px-2 text-xs leading-relaxed text-ink/70">
          {zh ? "上方引语来自 Co-design Workshop。本图梳理 V4 原型评估反馈的 Coding 与 V5 设计决策，见论文 §3.7、附录 C。" : "The quotes above come from the co-design workshop. This chart traces coding from V4 prototype feedback to V5 design decisions. See thesis §3.7 and Appendix C."}
        </figcaption>
      </figure>
    </details>
  );
}
