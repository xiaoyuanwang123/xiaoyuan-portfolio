import NTNDemo from "./NTNDemo";
import { NTNArchitecture, NTNProblemCard, NTNResearch, NTNTriggerConditions } from "./NTNCaseStudyNotes";
import Roadmap from "./Roadmap";
import MakerProjects, { MakerProjectDetail, type MakerProjectId } from "./MakerProjects";
import { AIGCDogProjectCard, AIGCDogProjectDetail } from "./AIGCDogs";
import { IterationCard, NinjaCard, ModalWeekend, ModalNinja, ShotStrip, Verdict, WorkflowRows, WorkflowSectionLabel, WorkflowReflection, vibeText } from "./VibeExtra";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles, Heart, Brain, Car, User, Languages, ArrowLeft, ArrowRight,
  BookOpen, Target, Lightbulb, Plus, Flower2, Zap, Download,
  ExternalLink, Play, GitBranch, Menu, X
} from "lucide-react";

type Language = "zh" | "en";

const homeNavigation = [
  { id: "education", zh: "教育背景", en: "Education" },
  { id: "roadmap", zh: "项目时间轴", en: "Roadmap" },
  { id: "projects", zh: "项目经历", en: "Projects" },
  { id: "aigc-dogs", zh: "AIGC 动画短片", en: "AIGC Short" },
  { id: "vibe-coding", zh: "Vibe Coding", en: "Vibe Coding" },
  { id: "maker", zh: "创客作品", en: "Maker Works" },
  { id: "other-projects", zh: "其他项目", en: "Other Projects" },
  { id: "contact", zh: "联系我", en: "Contact" },
];

const translations = {
  zh: {
    name: "王小元",
    role: "帝国理工学院研究生",
    intro1: "目前在伦敦帝国理工学院攻读设计与行为科学硕士。",
    intro2: "我用研究和设计，把复杂系统转化为用户可以理解和使用的产品。",
    projectsTitle: "项目经历",
    aboutTitle: "教育背景",
    viewMore: "查看详情",
    aboutText: "好的设计不是给出答案，而是帮人找到自己的路。建筑、行为科学、AI 研究——这些构成了我的思考方式。研究与设计的交叉是我探索的方向。",
    contactText: "欢迎一起交流学习！",
    vibeCodingTitle: "Vibe Coding",
    vibeCodingView: "查看详情",
    proj1Label: "项目一 · V1",
    proj1Title: "私人导游行程规划小工具",
    proj1Status: "❆ 已上线",
    proj1Cat: "行程规划 · 交互工具",
    proj1Desc: "用选择题代替填空题，解决双向信息不对称，为朋友定制伦敦5日行程。",
    proj2Label: "项目三",
    proj2Title: "大富翁桌游投资决策小工具",
    proj2Status: "❆ 已上线",
    proj2Cat: "数据建模 · 决策工具",
    proj2Desc: "将棋盘规则数字化，构建地产投资决策系统。",
    tags: ["AI", "研究", "产品", "设计", "心理学", "数据"],
    projectDetails: {
      1: { problem: "用户在向 AI 倾诉情绪压力时，重复安慰可能让对话停留在反复求证，而不是走向新的理解或行动。", solution: "设计自然对话与模式识别反思双层架构，通过两类 Mirror、四个可选方向和周度回顾支持自主反思。", impact: "完成五轮原型迭代，并以 13 位参与者与 3 位专家的正式评估证据形成 V5 最终规范。", tools: "混合方法研究, Co-design, LLM Workflow, Web Prototype" },
      2: { problem: "非专业购车用户面临信息过载，难以评估长期成本与生态影响。", solution: "将复杂参数转化为三维决策框架：当前成本、三年预测、碳排放。", impact: "基于 RShiny 开发可运行产品，接入 Maps API，运用 ARIMA 模型预测价格。", tools: "R, Shiny, Maps API, ARIMA" },
      3: { problem: "医学教育中自主练习工具缺失，学生难以准确识别脑肿瘤位置。", solution: "支持即时反馈的交互训练工具，包含肿瘤分类与位置定位两个模块。", impact: "分类模块基于 ResNet-18 迁移学习，测试集准确率达 94.31%。", tools: "MATLAB App Designer, ResNet-18, 图像处理" },
      4: { problem: "自闭症女孩在初潮前缺乏可预期的行动框架，易产生焦虑。", solution: "以自我决定理论(SDT)为框架，设计包含故事书、玩偶、产品的工具包。", impact: "与 autism charity 合作，通过 8 章节故事书帮助用户建立预期。", tools: "产品设计, 用户研究, SDT 理论" }
    }
  },
  en: {
    name: "Xiaoyuan Wang",
    role: "MSc Student at Imperial College London",
    intro1: "MSc Design with Behavioural Science student at Imperial College London.",
    intro2: "I use research and design to turn complex systems into products people can use.",
    projectsTitle: "Project Portfolio",
    aboutTitle: "Education",
    viewMore: "View Details",
    aboutText: "Good design doesn't hand people answers — it builds the conditions for them to find their own. Architecture, behavioural science, AI research — these are the lenses I look through. This intersection is where I belong.",
    contactText: "Always happy to connect and exchange ideas!",
    vibeCodingTitle: "Vibe Coding",
    vibeCodingView: "View Details",
    proj1Label: "Project 1 · V1",
    proj1Title: "Personal Tour Itinerary Planner",
    proj1Status: "Live",
    proj1Cat: "Trip Planner · Interactive Tool",
    proj1Desc: "Replacing open questions with structured choices to solve two-way information asymmetry.",
    proj2Label: "Project 3",
    proj2Title: "Monopoly Investment Decision Tool",
    proj2Status: "Live",
    proj2Cat: "Data Modelling · Decision Tool",
    proj2Desc: "Digitising board game rules to build a property investment decision system.",
    tags: ["AI", "Research", "Product", "Design", "Psychology", "Data"],
    projectDetails: {
      1: { problem: "When people disclose emotional strain to AI, repeated reassurance can keep the conversation inside a validation loop rather than support new understanding or action.", solution: "Designed a two-layer conversation and reflection architecture with two Mirrors, four optional directions, and a weekly review.", impact: "Completed five prototype iterations and translated formal evaluation with 13 participants and 3 experts into the final V5 specification.", tools: "Mixed Methods, Co-design, LLM Workflow, Web Prototype" },
      2: { problem: "Non-professional car buyers face information overload regarding long-term costs and eco-impact.", solution: "Transformed complex parameters into a 3D decision framework: current cost, 3-year forecast, CO2.", impact: "Developed a functional RShiny app with Maps API integration and ARIMA price forecasting.", tools: "R, Shiny, Maps API, ARIMA" },
      3: { problem: "Lack of autonomous practice tools in medical education for brain tumor identification.", solution: "Interactive training tool with instant feedback, featuring classification and localization modules.", impact: "Classification module based on ResNet-18 transfer learning, achieving 94.31% accuracy.", tools: "MATLAB App Designer, ResNet-18, Image Processing" },
      4: { problem: "Autistic girls lack predictable frameworks before menarche, leading to anxiety.", solution: "Designed a toolkit based on Self-Determination Theory (SDT) with storybooks and dolls.", impact: "Collaborated with autism charity to help users build expectations through 8-chapter stories.", tools: "Product Design, User Research, SDT Framework" }
    }
  }
};

const projects = [
  { id: 1, title: { zh: "回声之外", en: "Navigating the Noise" }, category: { zh: "AI 情感支持", en: "AI Emotional Support" }, description: { zh: "用可跳过、可纠正的反思机制，帮助用户识别反复求证模式，同时保留自然对话与自主选择。", en: "A correctable reflection layer that helps users notice repeated reassurance-seeking while preserving natural conversation and choice." }, icon: <Brain className="w-8 h-8" />, color: "bg-[#FEF3C7]", accent: "text-amber-600" },
  { id: 2, title: { zh: "选车有数", en: "CarEcoCompare" }, category: { zh: "车辆决策数据产品", en: "Vehicle Decision Data Product" }, description: { zh: "将复杂技术参数转化为通勤场景下的三维决策框架，辅助车辆选购。", en: "Transforming complex parameters into a 3D decision framework for car buyers." }, icon: <Car className="w-8 h-8" />, color: "bg-[#DBEAFE]", accent: "text-blue-600" },
  { id: 3, title: { zh: "阅影有方", en: "TumorTutor" }, category: { zh: "脑肿瘤识别工具", en: "Brain Tumor Recognition Tool" }, description: { zh: "基于深度学习的脑肿瘤识别工具，支持分类与位置定位交互训练。", en: "Deep learning tool for brain tumor classification and localization training." }, icon: <Plus className="w-8 h-8" />, color: "bg-[#F3E8FF]", accent: "text-purple-600" },
];

const schools = [
  { id: "icl", name: { zh: "伦敦帝国理工学院", en: "Imperial College London" }, degree: { zh: "设计与行为科学 理学硕士 (在读)", en: "MSc Design with Behavioural Science (Ongoing)" }, period: "2025.09 - 2026.12", image: "IC.jpg", rotation: "-2deg", zIndex: 10 },
  { id: "nju", name: { zh: "南京大学", en: "Nanjing University" }, degree: { zh: "建筑学硕士 | 一等奖学金(x1)、二等奖学金(x2)", en: "Master of Architecture | 1st Class Scholarship (x1), 2nd Class (x2)" }, period: "2022.09 - 2025.06", image: "NJU.jpeg", rotation: "0deg", zIndex: 11 },
  { id: "wit", name: { zh: "武汉理工大学", en: "Wuhan University of Technology" }, degree: { zh: "建筑学学士 | GPA: 3.91/4.00; 优秀毕业生", en: "Bachelor of Architecture | GPA: 3.91/4.00; Outstanding Graduate" }, period: "2017.09 - 2022.06", image: "WHUT.jpg", rotation: "2deg", zIndex: 12 }
];

const p1Content = {
  zh: {
    researchQuestion: "当 AI 成为随手可得的情绪支持工具，即时安慰是否也在悄悄塑造依赖？",
    roles: ["独立项目", "混合方法研究", "AI 与行为设计"],
    whyMatters: [
      { title: "新兴现象", desc: "年轻人越来越多地将 AI 作为日常情感伴侣" },
      { title: "研究张力", desc: "即时安慰虽然有效，但重复的肯定可能强化依赖" },
      { title: "核心问题", desc: "感知依赖是否与情绪负担正相关？" }
    ],
    approach: {
      quant: { title: "定量分析 (N=60)", items: ["使用模式分析", "相关性检验 (Pearson)", "回归模型验证"] },
      qual: { title: "定性分析 (N=11)", items: ["Bigram 词云提取", "语义聚类分析", "情绪极性分析", "核心主题提取"] }
    },
    findings: [
      { id: "A", text: "感知依赖程度越高，用户报告的情绪负担越重 (r=0.53, p<.001)" },
      { id: "B", text: "AI 被体验为'即时、可用、无评判'的避风港" },
      { id: "C", text: "核心问题在于'情感舒适循环'，而非简单的利弊故事" }
    ],
    stories: [
      { title: "情感舒适循环", icon: <Heart className="w-4 h-4" />, desc: "无评判的表达空间，但也可能成为'情绪辅助轮'。", quote: "“它就像我的情绪辅助轮，在压力大时提供支撑。”" },
      { title: "人际连接张力", icon: <User className="w-4 h-4" />, desc: "AI 交流的便捷性可能削弱现实社交的动力。", quote: "“如果我因为跟 AI 倾诉而逃避跟伴侣沟通，这就是红灯。”" },
      { title: "自主性侵蚀", icon: <Brain className="w-4 h-4" />, desc: "用户开始质疑频繁使用 AI 是否影响了独立性。", quote: "“我变得更独立还是更依赖了？老实说，两者都有。”" },
      { title: "设计敏感度", icon: <Sparkles className="w-4 h-4" />, desc: "用户意识到 AI 设计如何塑造了他们的情感期待。", quote: "“我最想改变的是那种'友谊的幻觉'。”" }
    ],
    strategies: [
      { title: "反思性提示", desc: "在对话中加入停顿，引导用户评估当前的自我调节状态。" },
      { title: "边界提示", desc: "通过设计明确 AI 的支持属性，减少'友谊幻觉'。" },
      { title: "社交引导", desc: "在适当的时机引导用户回归现实社交支持网络。" }
    ]
  },
  en: {
    researchQuestion: "As AI becomes an accessible emotional support tool, is instant reassurance quietly shaping dependency?",
    roles: ["Independent Project", "Mixed-methods Research", "AI & Behaviour"],
    whyMatters: [
      { title: "Emerging Phenomenon", desc: "Young adults increasingly use AI as everyday emotional companions." },
      { title: "Research Tension", desc: "Reassurance feels helpful, but repeated cycles may reinforce reliance." },
      { title: "Core Question", desc: "Is perceived reliance associated with increased emotional strain?" }
    ],
    approach: {
      quant: { title: "Quantitative Analysis (N=60)", items: ["Usage patterns", "Pearson correlation", "OLS regression"] },
      qual: { title: "Qualitative Analysis (N=11)", items: ["Bigram extraction", "Semantic clusters", "Sentiment analysis", "Thematic interpretation"] }
    },
    findings: [
      { id: "A", text: "Higher perceived reliance is associated with higher emotional strain (r=0.53, p<.001)" },
      { id: "B", text: "AI is experienced as an 'immediate, available, and non-judgemental' space" },
      { id: "C", text: "The core issue is an 'emotional comfort loop' rather than a simple pro/con story" }
    ],
    stories: [
      { title: "Emotional Comfort Loop", icon: <Heart className="w-4 h-4" />, desc: "A non-judgemental space that can become 'emotional training wheels'.", quote: "'It's like emotional training wheels during moments of stress.'" },
      { title: "Human Connection Tension", icon: <User className="w-4 h-4" />, desc: "The ease of AI interaction may create trade-offs with real social life.", quote: "'Avoiding difficult talks with a partner by venting to AI is a red flag.'" },
      { title: "Autonomy Erosion", icon: <Brain className="w-4 h-4" />, desc: "Users question if frequent AI use influences their sense of independence.", quote: "'Do I feel more or less independent? Honestly, both.'" },
      { title: "Design Sensitivity", icon: <Sparkles className="w-4 h-4" />, desc: "Awareness of how AI design shapes emotional expectations.", quote: "'The first thing I'd change is the illusion of friendship.'" }
    ],
    strategies: [
      { title: "Reflective Prompts", desc: "Encourage users to pause and consider if interaction is helping self-management." },
      { title: "Boundary Cues", desc: "Clarify that AI is a support tool rather than a substitute for human care." },
      { title: "Social Signposting", desc: "Guide users back to friends, family, or professional support networks." }
    ]
  }
};

const p3Content = {
  zh: {
    hero: { title: "TumorTutor", subtitle: "Interactive learning tool for MRI tumor recognition", oneLiner: "通过交互与反馈，学习解读 MRI 扫描影像" },
    whyMatters: [
      { title: "理论依赖", desc: "医学影像学习往往过度依赖理论，缺乏实操感" },
      { title: "工具缺失", desc: "市面上缺少专门针对学生自主练习的交互工具" },
      { title: "反馈滞后", desc: "传统学习方式无法提供即时的判断反馈与纠偏" }
    ],
    interaction: [
      { step: "Step 1", title: "分类肿瘤类型", desc: "在四个类别中进行初步判断", img: "4-type.png" },
      { step: "Step 2", title: "点击肿瘤位置", desc: "在影像中精准定位病灶区域", img: "4-location.png" }
    ],
    howItWorks: {
      classification: { title: "A. Classification", items: ["使用 ResNet-18 深度学习模型", "预测 4 类常见脑肿瘤", "实时反馈用于教学交互"], img: "4-classificationpipeline.png" },
      detection: { title: "B. Detection", items: ["Plane-aware segmentation 算法", "针对不同扫描切面采用不同策略", "精准输出肿瘤区域 (Tumor Region)"], img: "4-segmentationpipeline.png" }
    }
  },
  en: {
    hero: { title: "TumorTutor", subtitle: "Interactive learning tool for MRI tumor recognition", oneLiner: "Learn to interpret MRI scans through interaction and feedback" },
    whyMatters: [
      { title: "Theory Reliance", desc: "Medical imaging education relies heavily on theory over practice." },
      { title: "Lack of Tools", desc: "Few interactive tools exist for autonomous student practice." },
      { title: "Delayed Feedback", desc: "Traditional methods lack instant correction and guidance." }
    ],
    interaction: [
      { step: "Step 1", title: "Classify Tumor Type", desc: "Make an initial judgement among four categories.", img: "4-type.png" },
      { step: "Step 2", title: "Locate Tumor Position", desc: "Precisely pinpoint the lesion area in the scan.", img: "4-location.png" }
    ],
    howItWorks: {
      classification: { title: "A. Classification", items: ["ResNet-18 deep learning architecture", "Predicts 4 types of brain tumors", "Real-time inference for interaction"], img: "4-classificationpipeline.png" },
      detection: { title: "B. Detection", items: ["Plane-aware segmentation algorithm", "Specific strategies for different scan planes", "Outputs precise tumor regions"], img: "4-segmentationpipeline.png" }
    }
  }
};

const p4Content = {
  zh: {
    subtitle: "A sensory-aware learning system",
    oneLiner: "一个多组件干预系统，通过设计降低焦虑并建立自我管理能力",
    heroImg: "5-head.png",
    problem: [
      { quote: "很难沟通这种身体上的变化，她会感到极度恐慌。", context: "沟通困难" },
      { quote: "她无法感知身体内部的变化，直到血迹出现。", context: "感知障碍" },
      { quote: "学校环境太嘈杂，她根本无法在厕所处理这些。", context: "环境压力" }
    ],
    insights: [
      { title: "不可预期性", desc: "对未知身体变化的恐惧" },
      { title: "感官超负荷", desc: "对卫生用品触感的过度敏感" },
      { title: "沟通障碍", desc: "难以表达不适与需求" },
      { title: "缺乏框架", desc: "缺乏结构化的行动流程" }
    ],
    concept: {
      title: "A system, not a single product",
      columns: [
        { title: "WHAT", desc: "包含故事书、玩偶、感官友好产品的综合工具包" },
        { title: "WHY", desc: "通过多感官预演降低不确定性，建立掌控感" },
        { title: "HOW", desc: "将抽象的生理过程转化为可感知的视觉与触觉体验" }
      ]
    },
    breakdown: [
      { title: "Storybook", label: "学习", desc: "通过视觉故事建立可预期的行动框架，8章节覆盖从生理知识到实操流程。", img: "5-storybook.png" },
      { title: "Doll", label: "练习", desc: "在玩偶上模拟卫生用品的使用流程，提供无压力的身体预演空间。", img: "5-doll.png" },
      { title: "Products", label: "体验", desc: "感官友好的卫生用品，提供从触摸到使用的渐进式暴露体验。", img: "5-product.png" },
      { title: "Routine Sheet", label: "结构", desc: "可视化的日常管理清单，将行动步骤转化为可执行的固定流程。", img: "5-routine.png" }
    ],
    sdt: [
      { title: "Competence", desc: "通过练习获得处理技能" },
      { title: "Autonomy", desc: "建立自我管理的信心" },
      { title: "Predictability", desc: "减少对未知的恐惧" },
      { title: "Exposure", desc: "温和的感官脱敏过程" }
    ],
    experience: ["Learn", "Practice", "Try", "Build", "Apply"],
    impact: [
      { title: "减少焦虑", desc: "降低对初潮的恐惧感与不确定性" },
      { title: "提高自我效能", desc: "增强独立处理生理变化的能力" }
    ]
  },
  en: {
    subtitle: "A sensory-aware learning system",
    oneLiner: "A multi-component intervention system designed to reduce anxiety and build self-management skills.",
    heroImg: "5-head.png",
    problem: [
      { quote: "It's so hard to communicate these changes; she feels extreme panic.", context: "Communication Barrier" },
      { quote: "She can't perceive internal changes until the blood appears.", context: "Perception Gap" },
      { quote: "The school environment is too noisy for her to handle this in the toilet.", context: "Environmental Stress" }
    ],
    insights: [
      { title: "Unpredictability", desc: "Fear of unknown bodily changes." },
      { title: "Sensory Overload", desc: "Over-sensitivity to product textures." },
      { title: "Communication Gap", desc: "Difficulty expressing discomfort and needs." },
      { title: "Lack of Routine", desc: "Absence of a structured action framework." }
    ],
    concept: {
      title: "A system, not a single product",
      columns: [
        { title: "WHAT", desc: "A toolkit with storybooks, dolls, and sensory-friendly products." },
        { title: "WHY", desc: "Reduces uncertainty through multi-sensory rehearsal." },
        { title: "HOW", desc: "Transforms abstract physiology into tangible visual and tactile experiences." }
      ]
    },
    breakdown: [
      { title: "Storybook", label: "Learn", desc: "8 chapters covering body changes and product knowledge, building a predictable action framework through visual stories.", img: "5-storybook.png" },
      { title: "Doll", label: "Practice", desc: "Simulates product usage on a doll, providing a low-pressure space to rehearse physical routines.", img: "5-doll.png" },
      { title: "Products", label: "Experience", desc: "Sensory-friendly hygiene products for graduated exposure from touch to use.", img: "5-product.png" },
      { title: "Routine Sheet", label: "Structure", desc: "Visual management checklists that convert action steps into a predictable, executable routine.", img: "5-routine.png" }
    ],
    sdt: [
      { title: "Competence", desc: "Gaining skills through practice." },
      { title: "Autonomy", desc: "Building confidence in self-management." },
      { title: "Predictability", desc: "Reducing fear of the unknown." },
      { title: "Exposure", desc: "Gentle sensory desensitization." }
    ],
    experience: ["Learn", "Practice", "Try", "Build", "Apply"],
    impact: [
      { title: "Reduced Anxiety", desc: "Lowers fear and uncertainty around menarche." },
      { title: "Improved Self-efficacy", desc: "Enhances ability to independently manage physiological changes." }
    ]
  }
};

function SH({ i, label, prominent = false, featured = false }: { i: number; label: string; prominent?: boolean; featured?: boolean }) {
  return (
    <div className={`flex items-center gap-4 ${prominent ? "mb-5 md:mb-6" : "mb-10"}`}>
      <h5 className={featured ? "font-serif text-2xl font-black leading-snug text-rose-900 md:text-4xl" : prominent ? "text-lg font-serif font-black leading-snug text-ink md:text-2xl" : "text-[9px] font-black uppercase tracking-[0.3em] text-ink/30 whitespace-nowrap"}>
        {String(i).padStart(2, "0")} / {label}
      </h5>
      <div className="h-px flex-1 bg-ink/10" />


    </div>
  );
}

function Modal1Legacy({ lang }: { lang: Language }) {
  const p = p1Content[lang];
  const [openStrategy, setOpenStrategy] = useState<number | null>(null);

  const strategyDetails = {
    zh: [
      { title: "反思性提示", desc: "在对话中加入停顿，引导用户评估当前的自我调节状态。", detail: ["在连续对话超过 N 轮后，插入「你现在感觉好一点了吗？」类提示", "提示用户思考：「这次对话对你有帮助吗？」", "设计目标：打破情感舒适循环，引导主动自我觉察"] },
      { title: "边界提示", desc: "通过设计明确 AI 的支持属性，减少「友谊幻觉」。", detail: ["在对话界面加入 AI 身份标识：「我是一个工具，不是朋友」", "避免过度拟人化的回应措辞（如「我也很担心你」）", "设计目标：建立用户对 AI 角色的清晰认知"] },
      { title: "社交引导", desc: "在适当的时机引导用户回归现实社交支持网络。", detail: ["识别高情绪强度对话，适时推荐「和朋友聊聊吧」", "在会话结尾提示专业支持渠道（心理咨询、信任的人）", "设计目标：AI 作为过渡桥梁，而非终点"] }
    ],
    en: [
      { title: "Reflective Prompts", desc: "Encourage users to pause and consider if interaction is helping self-management.", detail: ["After N consecutive turns, insert: 'Do you feel a bit better now?'", "Prompt users to reflect: 'Has this conversation been helpful?'", "Goal: break the comfort loop and encourage active self-awareness"] },
      { title: "Boundary Cues", desc: "Clarify that AI is a support tool rather than a substitute for human care.", detail: ["Add identity markers: 'I'm a tool, not a friend'", "Avoid over-anthropomorphised responses like 'I'm worried about you too'", "Goal: build clear user understanding of AI's role"] },
      { title: "Social Signposting", desc: "Guide users back to friends, family, or professional support networks.", detail: ["Detect high-emotion conversations and suggest 'Try talking to a friend'", "End sessions with prompts toward professional or trusted support", "Goal: AI as a bridge, not a destination"] }
    ]
  };

  const researchImgs = [
    { label: lang === "zh" ? "Bigram 词云" : "Bigram Word Cloud", src: "1-bigram.png" },
    { label: lang === "zh" ? "Bunka 语义地图" : "Bunka Semantic Map", src: "1-Bunka Semantic Map.png" },
    { label: lang === "zh" ? "概念交互模型" : "Conceptual Model", src: "1-Interaction.png" }
  ];
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="p-6 md:p-12">
      <header className="mb-16 text-center md:text-left">
        <div className="flex flex-col md:flex-row md:items-end gap-5 mb-8">
          <div className="p-5 bg-amber-100 border-2 border-ink rounded-3xl shadow-[3px_3px_0px_0px_rgba(45,45,45,1)] w-fit mx-auto md:mx-0">
            <Brain className="w-10 h-10 text-amber-600" />
          </div>
          <div>
            <h3 className="text-3xl md:text-5xl font-serif font-black mb-1">Navigating the Noise</h3>
            <p className="text-lg text-amber-600 font-bold">{lang === "zh" ? "AI 情感依赖研究" : "AI Emotional Reliance Research"}</p>
          </div>
        </div>
        <div className="max-w-3xl">
          <h4 className="text-xl md:text-2xl font-serif font-bold leading-tight mb-6 text-ink/80">
            {lang === "zh" ? `"${p.researchQuestion}"` : <span className="italic">"{p.researchQuestion}"</span>}
          </h4>
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {p.roles.map(r => <span key={r} className="px-3 py-1 bg-ink text-paper rounded-lg text-[9px] font-bold uppercase tracking-widest">{r}</span>)}
          </div>
        </div>
      </header>

      <section className="mb-24">
        <SH i={1} label={lang === "zh" ? "PROMPT 设计演示" : "PROMPT DESIGN DEMO"} />
        <NTNDemo lang={lang} />
      </section>

      <section className="mb-24">
        <SH i={2} label="WHY THIS MATTERS" />
        <div className="grid md:grid-cols-3 gap-6">
          {(lang === "zh" ? [
            { title: "现有产品的结构性问题", desc: "AI 情感产品以次日留存为核心指标，通过持续可用、无评判回应、即时安慰来提升黏性——这些设计特征与诱导依赖的机制高度重合。" },
            { title: "用户真实处境", desc: "用户体验到情感舒适，但同时意识到自己在回避真实社交、质疑自主性。AI 带来的不是单纯的好或坏，而是一种持续的「舒适–自主」张力。" },
            { title: "设计介入的缺失", desc: "学术研究关注依赖的存在，但没有研究从产品设计视角提出具体的干预策略。这个问题需要设计师来回答，而不只是研究者。" }
          ] : [
            { title: "Structural problem in existing products", desc: "AI emotional products optimise for day-1 retention through always-on availability, non-judgemental responses, and instant reassurance — design features structurally identical to dependency-inducing mechanisms." },
            { title: "The user's real experience", desc: "Users feel emotional comfort, yet simultaneously recognise they're avoiding real relationships and questioning their own autonomy. AI creates not a simple positive or negative, but a sustained comfort–autonomy tension." },
            { title: "The missing design intervention", desc: "Academic research identifies dependency as a phenomenon, but no study approaches it as a design problem with concrete intervention strategies. This is a question for designers, not just researchers." }
          ]).map((item, i) => (
            <div key={i} className="p-6 bg-white border-2 border-ink rounded-2xl shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
              <h6 className="text-lg font-black mb-3">{item.title}</h6>
              <p className="text-ink/60 text-sm leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 p-5 bg-terracotta/5 border-l-4 border-terracotta rounded-r-xl">
          <p className="text-base font-bold text-terracotta italic">
            {lang === "zh" ? "「AI 情感支持可以有效缓解即时压力，但重复的安慰循环可能悄悄侵蚀用户的情感自主性。」" : '"AI emotional support can effectively relieve immediate distress — but repeated comfort loops may quietly erode users\' emotional autonomy."'}
          </p>
        </div>
      </section>

      <section className="mb-24">
        <SH i={3} label={lang === "zh" ? "用户调研" : "USER RESEARCH"} />
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {(lang === "zh" ? [
            { label: "市场背景", desc: "AI 伴侣应用数量激增 700%，次日留存率仅 20–30%。现有产品以「留存」为核心指标，系统性强化用户依赖，而非真实情感健康。" },
            { label: "研究空白", desc: "现有研究缺乏针对英国高校学生群体的定性研究，且无研究从产品设计视角提出具体干预策略。" }
          ] : [
            { label: "Market Context", desc: "AI companion apps surged 700%, yet day-1 retention sits at just 20–30%. Products optimise for retention metrics, systematically deepening reliance rather than supporting emotional health." },
            { label: "Research Gap", desc: "No existing qualitative studies focus on UK university students, and none approach this from a product design intervention angle." }
          ]).map((item, i) => (
            <div key={i} className="p-6 bg-white border-2 border-ink rounded-2xl shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
              <p className="text-[9px] font-black uppercase tracking-widest opacity-50 mb-3">{item.label}</p>
              <p className="text-sm font-medium leading-relaxed text-ink/70">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-5 bg-blue-50 border border-blue-200 rounded-2xl">
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-3">{lang === "zh" ? "定量分析 · N=60" : "Quantitative · N=60"}</p>
            <ul className="space-y-1.5 mb-4">
              {(lang === "zh" ? ["描述性统计分析使用模式", "Pearson 相关检验（r=0.533）", "OLS 回归验证（R²=0.30）"] : ["Descriptive stats on usage patterns", "Pearson correlation (r=0.533)", "OLS regression (R²=0.30)"]).map((item, i) => (
                <li key={i} className="flex gap-2 text-[11px] text-ink/70 font-medium"><span className="text-blue-400">·</span>{item}</li>
              ))}
            </ul>
            <details>
              <summary className="text-[9px] font-black uppercase tracking-widest text-blue-400 cursor-pointer list-none flex items-center gap-2 select-none">
                <span>{lang === "zh" ? "▼ 展开定量图表" : "▼ View charts"}</span>
              </summary>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[{src:"1-freq.png",label:lang==="zh"?"使用频率分布":"AI Use Frequency"},{src:"1-strain.png",label:lang==="zh"?"情绪负担分布":"Emotional Strain"},{src:"1-correlation.png",label:lang==="zh"?"依赖与负担相关":"Reliance & Strain"}].map((img,i)=>(
                  <div key={i} className="border border-ink/10 rounded-lg overflow-hidden bg-white">
                    <img src={img.src} alt={img.label} className="w-full aspect-[4/3] object-contain bg-white" referrerPolicy="no-referrer" />
                    <p className="text-[8px] font-bold text-ink/40 uppercase text-center py-1 tracking-wide">{img.label}</p>
                  </div>
                ))}
              </div>
            </details>
          </div>
          <div className="p-5 bg-purple-50 border border-purple-200 rounded-2xl">
            <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest mb-3">{lang === "zh" ? "定性分析 · N=11" : "Qualitative · N=11"}</p>
            <ul className="space-y-1.5 mb-4">
              {(lang === "zh" ? ["Bigram 词云提取", "Bunka 语义地图", "情绪极性分析", "核心主题归纳（4类）"] : ["Bigram word cloud extraction", "Bunka semantic mapping", "Sentiment polarity analysis", "4 core themes identified"]).map((item, i) => (
                <li key={i} className="flex gap-2 text-[11px] text-ink/70 font-medium"><span className="text-purple-400">·</span>{item}</li>
              ))}
            </ul>
            <details>
              <summary className="text-[9px] font-black uppercase tracking-widest text-purple-400 cursor-pointer list-none flex items-center gap-2 select-none">
                <span>{lang === "zh" ? "▼ 展开定性图表" : "▼ View visuals"}</span>
              </summary>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[{src:"1-bigram.png",label:lang==="zh"?"Bigram 词云":"Bigram Word Cloud",full:false},{src:"1-Bunka Semantic Map.png",label:lang==="zh"?"Bunka 语义地图":"Bunka Semantic Map",full:false},{src:"1-Interaction.png",label:lang==="zh"?"概念交互模型":"Conceptual Model",full:false}].map((img,i)=>(
                  <div key={i} className={`border border-ink/10 rounded-lg overflow-hidden bg-white${img.full?" col-span-2 max-w-[60%] mx-auto w-full":""}`}>
                    <img src={img.src} alt={img.label} className="w-full aspect-[4/3] object-contain bg-white" referrerPolicy="no-referrer" />
                    <p className="text-[8px] font-bold text-ink/40 uppercase text-center py-1 tracking-wide">{img.label}</p>
                  </div>
                ))}
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="mb-24">
        <SH i={4} label="Key findings" />
        <div className="grid md:grid-cols-3 gap-6">
          {p.findings.map(f => (
            <div key={f.id} className="finding-card group hover:bg-ink hover:text-paper transition-all duration-500 p-6">
              <span className="text-4xl font-serif font-black text-terracotta group-hover:text-paper/20 transition-colors mb-4 block">{f.id}</span>
              <p className="text-base font-bold leading-snug">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <SH i={5} label="Human stories" />
        <div className="grid md:grid-cols-2 gap-6">
          {p.stories.map((s, i) => (
            <div key={i} className="p-8 bg-white border-2 border-ink rounded-[2rem] shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-paper border border-ink rounded-full flex items-center justify-center text-terracotta">{s.icon}</div>
                <h6 className="text-lg font-black">{s.title}</h6>
              </div>
              <p className="text-ink/60 text-sm mb-6 font-medium">{s.desc}</p>
              <div className="p-3 bg-paper rounded-xl border border-dashed border-ink/20 italic text-xs text-ink/80">{s.quote}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SH i={6} label="Product direction" />
        <div className="grid md:grid-cols-3 gap-6">
          {strategyDetails[lang].map((s, i) => (
            <div key={i} className="border-2 border-ink rounded-[2rem] overflow-hidden bg-paper">
              <button
                className="w-full p-6 text-left group hover:bg-ink hover:text-paper transition-all duration-300"
                onClick={() => setOpenStrategy(openStrategy === i ? null : i)}
              >
                <h6 className="text-lg font-black mb-2">{s.title}</h6>
                <p className="text-xs font-medium leading-relaxed opacity-70">{s.desc}</p>
                <div className="mt-4 flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-terracotta group-hover:text-paper transition-colors">
                  <span>Strategy</span>
                  <span className={`transition-transform duration-300 ${openStrategy === i ? "rotate-180" : ""}`}>▼</span>
                </div>
              </button>
              {openStrategy === i && (
                <div className="px-6 pb-6 pt-2 border-t border-ink/10 bg-ink/5">
                  <ul className="space-y-2">
                    {s.detail.map((d, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs font-medium text-ink/70 leading-relaxed">
                        <span className="text-terracotta mt-0.5 shrink-0">→</span>{d}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const ntnResponseSubheading = "font-serif text-lg font-black leading-snug text-rose-900 md:text-2xl";

function Modal1({ lang }: { lang: Language }) {
  const zh = lang === "zh";
  const [pathwayStep, setPathwayStep] = useState(0);
  const iteration = zh ? [
    { version: "V1–V3", title: "探索交互机制", goal: "验证什么", text: "反思提示、Mirror 与 Weekly Reflection 能否被理解，而不显得像诊断或说教。", result: "形成两种时间尺度、柔和语言和用户控制的核心方向。", image: "ntn-v3.webp" },
    { version: "V4", title: "构建可评估体验", goal: "做了什么", text: "把开放输入、三日压缩流程、两类 Mirror 和四条支持方向整合为完整测试原型。", result: "让参与者能够真正经历整条路径，而不只是评价静态概念。", image: "ntn-v4.webp" },
    { version: "V5", title: "用证据收敛规则", goal: "改变什么", text: "根据参与者与专家反馈，重写触发资格、回应顺序、完成状态与关闭逻辑。", result: "最终产出是一套更清晰、可控且有伦理边界的交互规范。", image: "ntn-weekly-reflection.webp" },
  ] : [
    { version: "V1–V3", title: "Explore the mechanism", goal: "What was tested", text: "Could reflection prompts, Mirrors, and weekly reflection be understood without feeling diagnostic or instructional?", result: "Established two timescales, tentative language, and user control as the core direction.", image: "ntn-v3.webp" },
    { version: "V4", title: "Build an evaluable experience", goal: "What was built", text: "Combined open input, a compressed three-day flow, two Mirrors, and four directions into a complete test prototype.", result: "Participants could experience the pathway rather than judge isolated screens.", image: "ntn-v4.webp" },
    { version: "V5", title: "Converge through evidence", goal: "What changed", text: "Participant and expert feedback rewrote eligibility, response order, completion states, and off-state logic.", result: "The final output is a clearer, controllable, ethically bounded interaction specification.", image: "ntn-weekly-reflection.webp" },
  ];
  const pathwayLabels = zh
    ? ["需求识别", "同次会话判断", "跨会话判断", "提醒后分流"]
    : ["Need recognition", "Same-session check", "Cross-session check", "Post-reflection routing"];

  return (
    <div className="w-full max-w-[1440px] mx-auto px-5 py-8 sm:px-12 md:px-24 md:py-16 lg:px-32" data-project="ntn">
      <header className="mb-9 grid gap-6 md:mb-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-10">
        <div className="min-w-0 md:flex md:flex-col md:justify-center">
          <div className="mb-6 flex items-center gap-4 md:gap-5">
            <div className="w-fit shrink-0 rounded-3xl border-2 border-ink bg-amber-100 p-4 shadow-[3px_3px_0_rgba(45,45,45,1)] md:p-5"><Brain className="h-8 w-8 text-amber-600 md:h-10 md:w-10" /></div>
            <div><p className="mb-2 text-[9px] font-black uppercase tracking-[.22em] text-amber-700">{zh ? "AI 产品 · 独立研究与设计" : "AI PRODUCT · INDEPENDENT PROJECT"}</p><h3 className="text-3xl font-serif font-black md:text-5xl">{zh ? "回声之外" : "Navigating the Noise"}</h3></div>
          </div>
          <h4 className="mb-3 text-xl font-serif font-bold leading-snug lg:text-3xl">Responsible AI</h4>
          <ul className="mb-3 flex flex-wrap gap-x-3 gap-y-1 text-base font-black leading-snug text-rose-900 lg:text-xl">
            {(zh ? ["定义安全问题", "重构回应链路", "交付可体验原型"] : ["Define the safety problem", "Redesign the response flow", "Deliver an interactive prototype"]).map((item, index) => <li key={item} className="flex items-center gap-3">{index > 0 && <span aria-hidden="true" className="text-rose-900/45">·</span>}{item}</li>)}
          </ul>
          <p className="max-w-[41rem] text-sm font-medium leading-relaxed text-ink/80 lg:text-base">
            {zh ? <><span className="block">聚焦英国高校学生在 AI 时代的情感支持需求（以学业为例）。</span><span className="block">探索通用对话 AI 如何提供情感支持，并帮助学生觉察反复求证。</span></> : "This project explores UK university students’ emotional support needs in the AI era, using academic concerns as a case. It asks how conversational AI can offer support and help students notice repeated reassurance-seeking."}
          </p>
        </div>
        <NTNProblemCard zh={zh} />
      </header>
      <Verdict lang={lang} color="#B45309"
        text={zh ? ["我把「好的情感支持」这个目标拆成了两个产品任务。", "一是回应用户此刻的需要。", "二是适时帮用户看见对话模式，重新做选择。"] : ["I broke good emotional support into two product tasks.", "First, respond to what the user needs now.", "Second, help the user notice the pattern at the right moment and choose how to continue."]}
        facts={zh ? [["V1 → V5", "五版原型"], ["13 + 3", "学生与专家评估"], ["双层架构", "Web Demo · 可体验"]] : [["V1 → V5", "five prototype versions"], ["13 + 3", "students and expert reviewers"], ["Two layers", "interactive web demo"]]}
        role={zh ? "独立完成研究、交互设计、Prompt 策略、GPT 接入与 Web Demo" : "Independent research, interaction design, prompt strategy, GPT integration and web demo"} />

      <div className="mb-12 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm leading-relaxed text-ink/75">
        <p>{zh ? "原型可以体验两件事：在对话中收到反思提醒，以及回看一周里反复出现的担忧。" : "The prototype shows two moments: a reflection during chat and a look back at recurring worries over a week."}</p>
        <a href="#ntn-v5-demo" className="font-bold text-amber-800 underline underline-offset-4">{zh ? "查看原型演示" : "See the prototype"}</a>
        <a href="Xiaoyuan_Wang-MSc_Thesis_Navigating_the_Noise.pdf" target="_blank" rel="noopener noreferrer" className="font-bold text-amber-800 underline underline-offset-4">{zh ? "论文全文（PDF）" : "Full thesis (PDF)"}</a>
      </div>

      <section className="mb-16" aria-label={zh ? "用户研究如何推动设计" : "How user research informed the design"}>
        <SH i={1} prominent label={zh ? "用户研究如何推动设计" : "How user research informed the design"} />
        <NTNResearch zh={zh} />
      </section>

      <section className="mb-20">
        <SH i={2} prominent label={zh ? "两层交互架构" : "Two-layer interaction architecture"} />
        <NTNArchitecture zh={zh} />
      </section>

      <section className="mb-20">
        <SH i={3} prominent featured label={zh ? "对话回应策略" : "Conversation response strategy"} />
        <p className="mb-4 text-base font-bold leading-relaxed">{zh ? <>先回应当下需要。<strong className="text-rose-900">证据充分时，才开启反思分支。</strong></> : <>Respond to the current need first. <strong className="text-rose-900">Open the reflection branch when there is enough evidence.</strong></>}</p>
        <dl className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(zh ? [
            ["输入", "判断用户此刻需要情绪支持、具体帮助，还是已经觉察到自己的模式。"],
            ["条件判断", "分别检查同次会话的反复求证，以及同一事件是否跨会话重现。"],
            ["分流", "有具体任务就先处理。反思条件满足时给出提醒，并提供可选的支持方向。"],
            ["退出", "用户可纠正或跳过提醒。跳过或完成选择后回到普通对话。"],
          ] : [
            ["Input", "Identify the current need: emotion, a task, or self-awareness."],
            ["Condition", "Check evidence within and across conversations separately."],
            ["Routing", "Handle new tasks first. Offer reflection when evidence is sufficient."],
            ["Exit", "Return to ordinary conversation after completion or skipping."],
          ]).map(([title, detail], index) => <div key={title} className={`rounded-xl border p-3 ${index === 1 || index === 2 ? "border-rose-200 bg-rose-50" : "border-ink/15 bg-white"}`}><dt className={`font-black ${index === 1 || index === 2 ? "text-rose-900" : "text-ink"}`}>{title}</dt><dd className="mt-1 text-sm leading-relaxed text-ink/80">{detail}</dd></div>)}
        </dl>
        <h6 className={`mt-6 mb-4 ${ntnResponseSubheading}`}>{zh ? "03.1 / 回应链路" : "03.1 / Response flow"}</h6>
        <div className="space-y-4" data-ntn-pathway>
          <figure className="overflow-hidden rounded-[2rem] border-2 border-ink bg-white shadow-[5px_5px_0_rgba(45,45,45,1)]">
            <div className="relative">
              <img src={zh ? "ntn-v5-response-pathway-zh.webp" : "ntn-v5-response-pathway.webp"} alt={zh ? "NTN V5 对话回应链路" : "NTN V5 conversational response pathway"} className="w-full h-auto" />
              {["top-[13%] h-[25%]", "top-[38%] h-[19%]", "top-[57%] h-[22%]", "top-[79%] h-[21%]"].map((position, step) => (
                <button key={position} type="button" aria-label={pathwayLabels[step]} aria-pressed={pathwayStep === step} aria-controls="ntn-pathway-detail" onClick={() => setPathwayStep(step)} className={`absolute inset-x-0 w-full border-0 transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-700 ${position} ${pathwayStep === step ? "bg-amber-300/10 ring-2 ring-inset ring-amber-500/45" : "bg-transparent hover:bg-white/10"}`} />
              ))}
            </div>
            <figcaption className="px-5 py-3 border-t border-ink/10 text-xs text-ink/70">{zh ? "点击图中的任一阶段，下方会切换到对应的链路解析。" : "Select a stage in the diagram to update the pathway detail below."}</figcaption>
          </figure>
          <div id="ntn-pathway-detail" aria-live="polite"><NTNDemo lang={lang} activeStep={pathwayStep} showSelector={false} /></div>
        </div>
      </section>

      <section className="mb-14" aria-label={zh ? "反思触发策略" : "Reflection trigger strategy"}>
        <h6 className={`mb-4 ${ntnResponseSubheading}`}>{zh ? "03.2 / 反思触发策略" : "03.2 / Reflection trigger strategy"}</h6>
        <NTNTriggerConditions zh={zh} />
      </section>

      <section id="ntn-v5-demo" className="mb-20 scroll-mt-8" aria-label={zh ? "V5 设计展示" : "V5 design showcase"}>
        <h5 className="mb-2 text-2xl font-serif font-black md:text-3xl">{zh ? "V5 原型界面" : "V5 prototype screens"}</h5>
        <p className="mb-5 text-sm leading-relaxed text-ink/75">{zh ? "对话中的 Mirror 帮助学生及时看见反复求证。每周回顾把多次对话放在一起，帮助学生回看自己反复在意了什么、试过哪些应对方向。" : "A Mirror makes repeated reassurance-seeking visible during chat. Weekly Reflection brings conversations together so students can see what they kept returning to and which responses they chose."}</p>
        <div className="grid md:grid-cols-[1fr_1.35fr] gap-5">
          <figure><div className="rounded-[1.5rem] overflow-hidden border-2 border-ink bg-white shadow-[4px_4px_0_rgba(45,45,45,1)]"><img src={zh ? "ntn-v5-mirror-zh.webp" : "ntn-v5-mirror.webp"} alt={zh ? "V5：对话中出现 Mirror 与支持方向" : "A Mirror and support directions inside the chat"} className="w-full h-auto" /></div><figcaption className="text-xs text-ink/70 mt-2">{zh ? "① V5 对话中：提醒出现后，用户仍可以决定接下来怎么聊。" : "① V5 in chat: after a reflection appears, the user chooses how to continue."}</figcaption></figure>
          <figure><div className="rounded-[1.5rem] overflow-hidden border-2 border-ink bg-white shadow-[4px_4px_0_rgba(45,45,45,1)]"><img src="ntn-weekly-reflection.webp" alt={zh ? "Weekly Reflection 报告" : "Weekly Reflection report"} className="w-full h-auto" /></div><figcaption className="text-xs text-ink/55 mt-2">{zh ? "② 每周回顾：看看这一周反复担心了什么、选过哪些应对方向。" : "② Weekly Reflection: users can inspect, correct, or delete the evidence used to summarise recurring worries."}</figcaption></figure>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-amber-800">
          <a href={`ntn-v5-participant-final.html?lang=${zh ? "zh" : "en"}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline underline-offset-4"><ExternalLink className="h-4 w-4" />{zh ? "打开 V5 原型" : "Open the V5 prototype"}</a>
          <a href="ntn-v5-participant-final.html" download="NTN-V5-Participant-Final.html" className="inline-flex items-center gap-2 underline underline-offset-4"><Download className="h-4 w-4" />{zh ? "下载 HTML" : "Download HTML"}</a>
        </div>
      </section>

      <section className="mb-20">
        <SH i={4} prominent label={zh ? "V1–V5 Demo 迭代" : "V1–V5 prototype iterations"} />
        <div className="grid md:grid-cols-3 gap-5">{iteration.map((item) => <article key={item.version} className="overflow-hidden bg-white border-2 border-ink rounded-2xl"><div className="p-5"><div className="flex items-center gap-2 mb-2"><GitBranch className="w-4 h-4 text-terracotta" /><span className="text-xs font-black text-terracotta">{item.version}</span></div><h6 className="text-lg font-black mb-3">{item.title}</h6><p className="text-[9px] font-black uppercase tracking-widest text-ink/40 mb-1">{item.goal}</p><p className="text-xs leading-relaxed text-ink/65">{item.text}</p></div><img src={item.image} alt={`${item.version} ${item.title}`} className="w-full aspect-[16/10] object-cover object-top border-y border-ink/10" /><p className="p-4 text-xs font-medium leading-relaxed bg-amber-50"><span className="font-black text-terracotta">→ </span>{item.result}</p></article>)}</div>
      </section>

      <section className="mb-20">
        <SH i={5} prominent label={zh ? "最终验证" : "Prototype validation"} />
        <p className="w-full text-sm md:text-base text-ink/75 leading-relaxed mb-5">{zh ? "13 名学生体验了三个压缩模拟日的虚构学业情境，3 位专家分别从 AI 安全、AI 产品和心理学角度评审原型。" : "Thirteen students tried fictional academic scenarios across three compressed days. Three experts reviewed the prototype from AI safety, AI product, and psychology perspectives."}</p>
        <div className="grid lg:grid-cols-2 gap-5 mb-6">
          <figure className="overflow-hidden rounded-2xl border-2 border-ink bg-white"><img src={zh ? "ntn-participant-evaluation-zh.webp" : "ntn-participant-evaluation.webp"} alt={zh ? "参与者评估分析" : "Participant evaluation analysis"} className="w-full h-auto" /><figcaption className="p-4 border-t border-ink/10"><strong className="block text-xs mb-1">{zh ? "参与者体验证据" : "Participant experience evidence"}</strong><span className="block text-[10px] text-ink/50">{zh ? "比较 Mirror、四个支持方向与 Weekly Reflection 的清晰度、时机、语气和感知价值。" : "Comparing clarity, timing, tone, and perceived value across Mirrors, support directions, and weekly reflection."}</span></figcaption></figure>
          <figure className="overflow-hidden rounded-2xl border-2 border-ink bg-white"><img src={zh ? "ntn-expert-evaluation-zh.webp" : "ntn-expert-evaluation.webp"} alt={zh ? "专家评估分析" : "Expert evaluation analysis"} className="w-full h-auto" /><figcaption className="p-4 border-t border-ink/10"><strong className="block text-xs mb-1">{zh ? "专家审查证据" : "Expert review evidence"}</strong><span className="block text-[10px] text-ink/50">{zh ? "汇总 AI 安全、产品和心理学视角对机制价值、风险和可实施性的判断。" : "Synthesising AI safety, product, and psychology perspectives on value, risk, and feasibility."}</span></figcaption></figure>
        </div>
        <h6 className="mt-6 mb-3 text-base font-black">{zh ? "评估结论" : "Evaluation findings"}</h6>
        <div className="grid items-stretch gap-5 md:grid-cols-[.62fr_1.38fr]">
          <div className="flex flex-col justify-between gap-6 rounded-[2rem] bg-ink p-7 text-paper">
            <p className="text-xs font-black">{zh ? "V4 评估样本" : "V4 evaluation sample"}</p>
            <div className="flex gap-8">
              <div><strong className="text-5xl font-serif text-amber-300">13</strong><p className="mt-1 text-xs">{zh ? "学生参与者" : "students"}</p></div>
              <div><strong className="text-5xl font-serif text-amber-300">3</strong><p className="mt-1 text-xs">{zh ? "专家" : "experts"}</p></div>
            </div>
            <p className="text-xs leading-relaxed text-paper/70">{zh ? "形成性评估覆盖提醒的清晰度、语气、时机和用户控制。" : "The formative evaluation covered clarity, tone, timing, and user control."}</p>
          </div>
          <div className="grid gap-3">
            <article className="rounded-2xl border border-ink/15 bg-white p-4 md:p-5">
              <h6 className="mb-1 text-sm font-black">{zh ? "学生体验" : "Student experience"}</h6>
              <p className="text-sm leading-relaxed text-ink/80">{zh ? <><strong>学生反馈整体偏正向，提醒语气评价最高。</strong>13 名学生中，11 人给语气打了 4–5 分，9 人给时机打了 4–5 分，8 人给有用性打了 4–5 分。有学生喜欢先被倾听、再决定下一步，也有人觉得过深或重复的追问带来了压力。贴合当前任务的帮助和具体可行的小步骤受到肯定。</> : <><strong>Student feedback was generally positive, with tone rated highest.</strong> Of 13 students, 11 rated tone 4–5, nine rated timing 4–5, and eight rated usefulness 4–5. Some valued being heard before choosing a next step, while others found deep or repeated probing pressuring. Students appreciated concrete task help and manageable next steps.</>}</p>
            </article>
            <article className="rounded-2xl border border-ink/15 bg-white p-4 md:p-5">
              <h6 className="mb-1 text-sm font-black">{zh ? "专家判断" : "Expert review"}</h6>
              <p className="text-sm leading-relaxed text-ink/80">{zh ? <>3 位专家对原型的逻辑连贯性均给出 <strong>4/5 分</strong>。AI 安全专家关注上下文缺失或历史线索过时时的误判，AI 产品专家关注具体任务能否得到处理、流程能否顺畅收尾，心理学专家强调让用户掌握反思的深度和节奏。</> : <>All three experts rated logical coherence <strong>4/5</strong>. The AI safety reviewer focused on misclassification when context was incomplete or outdated. The product reviewer focused on handling concrete tasks and closing the flow. The psychology reviewer emphasised user control over the depth and pace of reflection.</>}</p>
            </article>
            <article className="rounded-2xl border border-rose-200 bg-rose-50 p-4 md:p-5">
              <h6 className="mb-1 text-sm font-black text-rose-900">{zh ? "设计结论" : "Design conclusion"}</h6>
              <p className="text-base font-black leading-snug text-rose-900">{zh ? "反思提醒有助于用户觉察自己正在反复求证。" : "Reflection prompts helped users notice their repeated reassurance-seeking."}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">{zh ? "在模拟情境中，有学生借助提醒看见自己反复回到了同一个担忧。反馈也说明，提醒要选对时机，并让用户能纠正、跳过或自行选择下一步。" : "In the simulated scenarios, some students used the prompt to notice that they were returning to the same worry. Feedback also highlighted the importance of timing and letting users correct, skip, or choose what to do next."}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="mb-20">
        <SH i={6} label={zh ? "研究基础" : "RESEARCH FOUNDATIONS"} />
        <div className="grid md:grid-cols-2 gap-4">
          {(zh ? [
            ["01 · 学生为什么会向 AI 倾诉", "即时回应、随时可用、较少感到被评判，让 AI 成为一些学生容易开口的对象。", "Luo et al. (2025); Al-Zahrani (2025); Rackoff, Zhang & Newman (2025)"],
            ["02 · 反复求证如何发生", "安慰能让人暂时安心。担忧仍在时，用户可能换一种问法继续寻求确定的答案。", "Parrish & Radomsky (2010); Radomsky et al. (2019); Nolen-Hoeksema et al. (2008)"],
            ["03 · 什么情况下值得介入", "根据对话内容判断用户是否反复回到同一担忧，同时保留普通对话的支持价值。", "Laestadius et al. (2024); Phang et al. (2025); Fang et al. (2025)"],
            ["04 · 怎样把决定权留给用户", "参考自我决定理论，让用户能跳过或纠正提醒，也能选择一个小行动或寻找现实支持。", "Deci & Ryan (1985); Ryan & Deci (2000); Alberts, Lyngs & Lukoff (2024)"],
          ] : [
            ["01 · Why support attracts use", "Immediacy, availability, and non-judgement help explain why students turn to general-purpose AI for emotional support.", "Luo et al. (2025); Al-Zahrani (2025); Rackoff, Zhang & Newman (2025)"],
            ["02 · How comfort may become cyclical", "Short-term relief can coexist with continued reassurance-seeking, so design attends to function rather than message counts.", "Parrish & Radomsky (2010); Radomsky et al. (2019); Nolen-Hoeksema et al. (2008)"],
            ["03 · Benefit and risk can coexist", "Support, companionship, and dependency risk may occur together; design should recognise risk without pathologising all use.", "Laestadius et al. (2024); Phang et al. (2025); Fang et al. (2025)"],
            ["04 · Reflection needs autonomy and limits", "Autonomy, competence, and relatedness become skippable, correctable, non-scored interaction requirements.", "Deci & Ryan (1985); Ryan & Deci (2000); Alberts, Lyngs & Lukoff (2024)"],
          ]).map(([title,logic,papers]) => <article key={title} className="p-5 rounded-2xl border border-ink/15 bg-white"><h6 className="text-sm font-black text-terracotta mb-2">{title}</h6><p className="text-sm text-ink/70 leading-relaxed">{logic}</p><p className="mt-3 pt-3 border-t border-ink/10 text-[10px] font-semibold text-ink/45 leading-relaxed">{papers}</p></article>)}
        </div>
      </section>

      <p className="border-t border-ink/10 pt-4 text-xs leading-relaxed text-ink/65">
        <strong>{zh ? "验证范围" : "Validation scope"}</strong>{zh ? " · V5 用模拟学业对话展示并检验了提醒、选择和回顾的交互。自动识别的准确性、触发门槛和长期效果仍需在真实对话中验证。" : " · V5 demonstrated and tested reflection, choice, and review in simulated academic chats. Recognition accuracy, trigger thresholds, and long-term effects remain open for real conversations."}
      </p>
    </div>
  );
}

function Modal2({ lang }: { lang: Language }) {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-12 py-8 md:px-24 md:py-16 lg:px-32">
      <header className="mb-20">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-100 border-2 border-ink rounded-2xl shadow-[3px_3px_0px_0px_rgba(45,45,45,1)]">
                <Car className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest text-blue-600">{lang === "zh" ? "从数据到产品" : "From data to product"}</span>
            </div>
            <h3 className="text-4xl md:text-6xl font-serif font-black mb-3">{lang === "zh" ? "选车有数" : "CarEcoCompare"}</h3>
            <p className="text-lg md:text-xl font-serif text-ink/70 mb-3 leading-tight">
              {lang === "zh" ? "帮助非专业用户同时理解用车成本与环境影响的决策工具" : "Helping non-professional users understand both running costs and environmental impact"}
            </p>
            <p className={`text-sm font-bold mb-6 ${lang === "zh" ? "text-blue-600" : "text-blue-600 italic"}`}>
              {lang === "zh" ? "核心产品决策：以通勤场景为切入点，而非车辆参数" : "Key product decision: anchor on commute context, not vehicle specs"}
            </p>
            <div className="flex flex-wrap gap-2">
              {["Data product", "R Shiny", "Forecasting", "Decision support"].map(t => (
                <span key={t} className="px-3 py-1 bg-ink text-paper rounded-lg text-[9px] font-bold uppercase tracking-widest">{t}</span>
              ))}
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="aspect-video bg-blue-50 border-2 border-ink rounded-[2rem] overflow-hidden shadow-[6px_6px_0px_0px_rgba(45,45,45,1)] group">
              <img src="2-head.png" alt="Dashboard" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </header>
      <Verdict lang={lang} color="#2563EB"
        text={lang === "zh" ? "从通勤场景而不是车辆参数切入，让用车成本和碳排放变得可比较；复盘发现两者高度相关，差异化还不够。" : "Anchoring on the commute rather than vehicle specs made cost and CO₂ comparable; the two turned out highly correlated, so differentiation was limited."}
        facts={lang === "zh" ? [["3 类", "公开数据源整合"], ["WS-ARIMA", "预测能源价格"], ["3,425 辆", "车辆数据预计算"]] : [["3", "public data sources"], ["WS-ARIMA", "energy price forecast"], ["3,425", "cars pre-computed"]]} />


      <section className="mb-24">
        <SH i={1} label="Why this product exists" />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: lang === "zh" ? "信息缺失" : "Information Gap", desc: lang === "zh" ? "用户不了解长期能源成本" : "Users unaware of long-term energy costs" },
            { title: lang === "zh" ? "生态不可感知" : "Eco-intangibility", desc: lang === "zh" ? "CO₂数据抽象，难以理解" : "CO₂ data is abstract and hard to grasp" },
            { title: lang === "zh" ? "决策复杂" : "Decision Complexity", desc: lang === "zh" ? "参数过多，普通用户难以比较" : "Too many parameters for average users to compare" }
          ].map((item, i) => (
            <div key={i} className="p-6 bg-white border-2 border-ink rounded-2xl shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
              <h5 className="text-lg font-black mb-2">{item.title}</h5>
              <p className="text-xs font-medium leading-relaxed opacity-70">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <div className="text-center mb-10">
          <h4 className="text-2xl md:text-3xl font-serif font-black mb-3">Turning complex data into everyday decisions</h4>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: <Target className="w-6 h-6 text-blue-600" />, title: "Commute-based cost calculation", desc: "Personalised cost based on real routes" },
            { icon: <Lightbulb className="w-6 h-6 text-yellow-600" />, title: "Energy price forecasting", desc: "WS-ARIMA model for future trends" },
            { icon: <Heart className="w-6 h-6 text-red-600" />, title: "Eco impact visualisation", desc: "Tangible metrics like penguin habitats" }
          ].map((item, i) => (
            <div key={i} className="text-center p-4">
              <div className="w-12 h-12 bg-paper border-2 border-ink rounded-xl flex items-center justify-center mx-auto mb-4 shadow-[3px_3px_0px_0px_rgba(45,45,45,1)]">{item.icon}</div>
              <h5 className="text-sm font-black mb-1">{item.title}</h5>
              <p className="text-[10px] font-medium opacity-60 leading-tight">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <SH i={2} label="How it works" />
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-ink text-paper rounded-[2rem]">
            <h5 className="text-xl font-serif font-black mb-4">Data Pipeline</h5>
            <div className="space-y-4">
              {[{ label: "Vehicle data", source: "VCA" }, { label: "Energy price", source: "UK Gov" }, { label: "Commute", source: "Google Maps API" }].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 border border-paper/20 rounded-xl">
                  <span className="font-bold text-sm">{item.label}</span>
                  <span className="text-[9px] font-black bg-paper text-ink px-2 py-1 rounded uppercase">{item.source}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="p-6 bg-paper border-2 border-ink rounded-[2rem]">
            <h5 className="text-xl font-serif font-black mb-4">Forecast Modelling</h5>
            <div className="p-4 bg-blue-50 border-2 border-dashed border-blue-200 rounded-xl mb-4">
              <p className="text-xs font-bold text-blue-800 mb-1">WS-ARIMA Model</p>
              <p className="text-[10px] leading-relaxed opacity-70">Sliding window predictions for future energy prices, outperforming baseline models in accuracy.</p>
            </div>
            <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-widest opacity-40">
              <span>Data</span><ArrowRight className="w-2 h-2" /><span>Model</span><ArrowRight className="w-2 h-2" /><span>Dashboard</span>
            </div>
          </div>
        </div>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {[
            { label: lang === "zh" ? "数据架构图" : "Data Architecture", src: "2-data sourcing.png" },
            { label: lang === "zh" ? "系统结构图" : "System Structure", src: "2-structure.png" },
            { label: lang === "zh" ? "预测折线图" : "Forecast Chart", src: "2-forecast.png" }
          ].map((img, i) => (
            <div key={i} className="group">
              <div className="aspect-square bg-paper border-2 border-ink rounded-2xl overflow-hidden shadow-sm">
                <img src={img.src} alt={img.label} className="w-full h-full object-contain bg-white group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <p className="text-[10px] font-bold text-ink/40 uppercase tracking-widest mt-2 text-center">{img.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <SH i={3} label="Product experience" />
        <div className="grid grid-cols-3 gap-4">
          {[
            { step: "Step 1", title: lang === "zh" ? "首页" : "Home", desc: lang === "zh" ? "产品入口与核心价值" : "Product entry & core value", img: "3-Home Page.png" },
            { step: "Step 2", title: lang === "zh" ? "通勤输入" : "Commute Input", desc: lang === "zh" ? "地图界面，输入路线" : "Map interface, enter route", img: "3-Commute Input Page.png" },
            { step: "Step 3", title: lang === "zh" ? "车辆选择" : "Vehicle Selection", desc: lang === "zh" ? "筛选与对比" : "Filter & compare", img: "3-Vehicle Selection Page.png" },
            { step: "Step 4", title: lang === "zh" ? "结果页 1" : "Results 1", desc: lang === "zh" ? "成本与CO₂排名" : "Cost & CO₂ ranking", img: "3-Result Page-1.png" },
            { step: "Step 5", title: lang === "zh" ? "结果页 2" : "Results 2", desc: lang === "zh" ? "雷达图与个性化推荐" : "Radar chart & recommendation", img: "3-Result Page-2.png" },
            { step: "Appendix", title: lang === "zh" ? "计算公式" : "Formula", desc: lang === "zh" ? "成本与生态影响计算逻辑" : "Cost & eco impact calculation", img: "3-Formula.png" }
          ].map((item, i) => (
            <div key={i} className="group">
              <div className="aspect-[2/3] bg-paper border border-ink rounded-xl overflow-hidden mb-3 shadow-[3px_3px_0px_0px_rgba(45,45,45,1)]">
                <img src={item.img} alt={item.title} className="w-full h-full object-contain bg-white" referrerPolicy="no-referrer" />
              </div>
              <p className="text-[9px] font-black text-terracotta uppercase mb-0.5">{item.step}</p>
              <h6 className="text-xs font-black mb-0.5">{item.title}</h6>
              <p className="text-[9px] opacity-60 leading-tight">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SH i={4} label="Limitations & Next Steps" />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: lang === "zh" ? "决策维度局限" : "Decision Dimensions", desc: lang === "zh" ? "CO₂与成本高度相关，两个维度未能提供差异化视角，削弱了决策价值。" : "CO₂ and cost are highly correlated, limiting the tool's ability to offer genuinely distinct perspectives." },
            { title: lang === "zh" ? "缺乏用户验证" : "No User Validation", desc: lang === "zh" ? "产品尚未经过真实购车用户的测试，实际决策效果有待验证。" : "The product has not been tested with real car buyers. Actual decision-making impact remains unvalidated." },
            { title: lang === "zh" ? "下一步产品方向" : "Next Steps", desc: lang === "zh" ? "扩展至全生命周期成本（维护、保险、折旧），并引入真实用户测试迭代产品设计。" : "Expand to full lifecycle costs and conduct user testing to validate and iterate on the product design." }
          ].map((item, i) => (
            <div key={i} className="p-5 border border-ink/20 rounded-xl">
              <h6 className="text-sm font-black mb-1">{item.title}</h6>
              <p className="text-[10px] opacity-70 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Modal3({ lang }: { lang: Language }) {
  const p = p3Content[lang];
  return (
    <div className="w-full max-w-[1440px] mx-auto px-12 py-8 md:px-24 md:py-16 lg:px-32">
      <header className="mb-24">
        <div className="max-w-3xl">
          <h3 className="text-4xl md:text-6xl font-serif font-black mb-4 leading-tight">{lang === "zh" ? "阅影有方" : p.hero.title}</h3>
          <p className="text-terracotta font-bold text-lg mb-6">{p.hero.subtitle}</p>
          <p className="text-xl md:text-2xl font-serif italic text-ink/70 mb-4">"{p.hero.oneLiner}"</p>
          <p className={`text-sm font-bold mb-10 ${lang === "zh" ? "text-purple-600" : "text-purple-600 italic"}`}>
            {lang === "zh" ? "设计洞察：医学生缺的不是知识，是练习机会和即时反馈" : "Design insight: students need feedback loops, not more textbooks"}
          </p>
        </div>
        <div className="relative aspect-[4/1] bg-paper border-2 border-ink rounded-[2.5rem] overflow-hidden shadow-2xl">
          <img src="4-head.png" alt="TumorTutor GUI" className="w-full h-full object-contain bg-white" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-ink/5 pointer-events-none" />
        </div>
      </header>
      <Verdict lang={lang} color="#7C3AED"
        text={lang === "zh" ? "模型准确率高不等于产品好用；数据质量和边界场景，决定了练习体验。" : "High model accuracy doesn't make a good product; data quality and edge cases decide the practice experience."}
        facts={lang === "zh" ? [["4 类", "脑肿瘤类型判断"], ["2 步", "先判断类型，再点击定位"], ["94.31%", "ResNet-18 分类测试集准确率"]] : [["4", "tumour types"], ["2 steps", "classify, then locate"], ["94.31%", "ResNet-18 test accuracy"]]}
        role={lang === "zh" ? "两人项目：我负责产品定义、研究策略、交互流程和轴状面定位；分类模型由同学完成" : "Two-person project: I led product definition, research strategy, interaction flow and axial-plane localisation; a teammate built the classifier"} />


      <section className="mb-24">
        <SH i={1} label="Why this matters" />
        <div className="grid md:grid-cols-3 gap-6">
          {p.whyMatters.map((item, i) => (
            <div key={i} className="p-8 bg-white border-2 border-ink rounded-2xl shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
              <h5 className="text-lg font-black mb-3">{item.title}</h5>
              <p className="text-xs font-medium leading-relaxed opacity-70">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <SH i={2} label="Interaction Design" />
        <div className="text-center mb-12">
          <p className="text-xl font-serif font-black">{lang === "zh" ? "用户 → 判断 → 反馈 → 学习" : "Observe → Judge → Feedback → Learn"}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          {p.interaction.map((item, i) => (
            <div key={i} className="group">
              <div className="aspect-[4/3] bg-paper border-2 border-ink rounded-3xl overflow-hidden mb-6 shadow-xl">
                <img src={item.img} alt={item.title} className="w-full h-full object-contain bg-white group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              <div className="flex items-start gap-4">
                <span className="text-xs font-black text-terracotta bg-terracotta/10 px-3 py-1 rounded-full shrink-0">{item.step}</span>
                <div>
                  <h6 className="text-lg font-black mb-1">{item.title}</h6>
                  <p className="text-sm opacity-60 font-medium">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <SH i={3} label="How it works" />
        <div className="grid md:grid-cols-2 gap-12">
          <div className="p-8 bg-ink text-paper rounded-[2.5rem]">
            <h5 className="text-xl font-serif font-black mb-6">{p.howItWorks.classification.title}</h5>
            <div className="aspect-video rounded-xl overflow-hidden mb-6 border border-paper/20">
              <img src={p.howItWorks.classification.img} alt="Classification" className="w-full h-full object-contain bg-white" referrerPolicy="no-referrer" />
            </div>
            <ul className="space-y-3">
              {p.howItWorks.classification.items.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium opacity-80">
                  <div className="w-1.5 h-1.5 bg-terracotta rounded-full shrink-0" />{item}
                </li>
              ))}
            </ul>
            <details className="mt-4">
              <summary className="text-[9px] font-black uppercase tracking-widest text-paper/50 cursor-pointer hover:text-paper transition-colors list-none flex items-center gap-2">
                <span>{lang === "zh" ? "训练详情" : "Training Details"}</span>
                <span>▼</span>
              </summary>
              <div className="mt-3 space-y-3">
                <img src="4-The training progress.png" alt="Training Progress" className="w-full rounded-lg border border-paper/20 object-contain bg-black" />
                <img src="4-the confusion matrix.png" alt="Confusion Matrix" className="w-full rounded-lg border border-paper/20 object-contain bg-black" />
              </div>
            </details>
          </div>
          <div className="p-8 bg-paper border-2 border-ink rounded-[2.5rem]">
            <h5 className="text-xl font-serif font-black mb-6">{p.howItWorks.detection.title}</h5>
            <div className="aspect-video rounded-xl overflow-hidden mb-6 border border-ink/10">
              <img src={p.howItWorks.detection.img} alt="Detection" className="w-full h-full object-contain bg-white" referrerPolicy="no-referrer" />
            </div>
            <ul className="space-y-3">
              {p.howItWorks.detection.items.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium opacity-80">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />{item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <SH i={4} label="Limitations & Next Steps" />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: lang === "zh" ? "定位精度有限" : "Localization Accuracy", desc: lang === "zh" ? "当前版本对边界模糊的肿瘤定位仍不稳定，影响用户判断反馈的可靠性。" : "Localization is unstable for tumors with blurred boundaries, reducing feedback reliability." },
            { title: lang === "zh" ? "缺乏真实用户验证" : "No Real User Testing", desc: lang === "zh" ? "工具尚未经过医学生的系统测试，学习效果与信心提升有待数据支撑。" : "The tool has not been tested with real medical students. Learning outcomes remain unvalidated." },
            { title: lang === "zh" ? "下一步产品方向" : "Next Product Direction", desc: lang === "zh" ? "引入难度分级与学习进度追踪，使工具从练习器演变为完整的自主学习系统。" : "Introduce difficulty levels and progress tracking to evolve the tool into a full self-learning system." }
          ].map((item, i) => (
            <div key={i} className="p-6 border border-ink/10 rounded-2xl bg-ink/5">
              <h6 className="text-sm font-black mb-2">{item.title}</h6>
              <p className="text-xs font-medium leading-relaxed opacity-70">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Modal4({ lang }: { lang: Language }) {
  const p = p4Content[lang];
  return (
    <div className="p-6 md:p-12 bg-[#FFF9F5]">
      <header className="mb-20 text-center">
        <div className="inline-block px-5 py-1.5 bg-rose-100 border border-rose-200 rounded-full mb-6 rotate-[-1.5deg]">
          <span className="text-[10px] font-black uppercase tracking-widest text-rose-500">{p.subtitle}</span>
        </div>
        <h3 className="text-5xl md:text-7xl font-serif font-black mb-4 leading-none tracking-tighter text-ink uppercase">
          Supporting <span className="text-rose-500">Autistic</span> Girls
          <br />Through Their <span className="underline decoration-rose-300/60">First Period</span>
        </h3>
        <p className="text-lg md:text-xl font-serif text-ink/60 mb-10 max-w-2xl mx-auto">{p.oneLiner}</p>
        <div className="relative w-full aspect-[16/7] bg-white border-4 border-ink rounded-[2.5rem] overflow-hidden shadow-[10px_10px_0px_0px_rgba(45,45,45,1)]">
          <img src={p.heroImg} alt="The Kit" className="w-full h-full object-contain bg-white" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-rose-500/5 mix-blend-multiply pointer-events-none" />
        </div>
      </header>

      <section className="mb-20">
        <SH i={1} label="The Problem" />
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {p.problem.map((item, i) => (
            <div key={i} className="p-8 bg-white border-2 border-ink rounded-3xl shadow-[5px_5px_0px_0px_rgba(45,45,45,1)]" style={{ rotate: i % 2 === 0 ? "1deg" : "-1deg" }}>
              <p className="text-base font-serif leading-relaxed mb-5 text-ink/80">"{item.quote}"</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-rose-400 rounded-full" />
                <span className="text-[10px] font-black uppercase tracking-widest text-ink/40">{item.context}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {p.insights.map((item, i) => (
            <div key={i} className="p-5 bg-rose-50 border border-dashed border-rose-200 rounded-2xl text-center">
              <h6 className="text-xs font-black mb-1 uppercase tracking-widest text-rose-500">{item.title}</h6>
              <p className="text-[10px] font-medium opacity-60 leading-tight">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <SH i={2} label="Concept" />
        <div className="text-center mb-10">
          <h4 className="text-3xl md:text-4xl font-serif font-black mb-3">{p.concept.title}</h4>
          <div className="w-20 h-1 bg-rose-400 mx-auto rounded-full" />
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {p.concept.columns.map((col, i) => (
            <div key={i} className="text-center">
              <span className="text-4xl font-serif font-black text-rose-200 mb-3 block">{col.title}</span>
              <p className="text-sm font-bold leading-relaxed">{col.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <SH i={3} label="System Breakdown" />
        <div className="space-y-16">
          {p.breakdown.map((item, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-10 items-center`}>
              <div className="w-full md:w-3/5 flex-shrink-0">
                <div className="aspect-[16/9] bg-paper border-2 border-ink rounded-[2rem] overflow-hidden shadow-[6px_6px_0px_0px_rgba(45,45,45,1)] group">
                  <img src={item.img} alt={item.title} className="w-full h-full object-contain bg-white group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="flex-1 space-y-3">
                <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest block">{item.label}</span>
                <h5 className="text-2xl md:text-3xl font-serif font-black">{item.title}</h5>
                <p className="text-sm font-medium text-ink/60 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <SH i={4} label="Why it works — SDT Framework" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {p.sdt.map((item, i) => (
            <div key={i} className="p-7 bg-ink text-paper rounded-[2rem] text-center group hover:bg-rose-500 transition-colors duration-500">
              <h6 className="text-base font-serif font-black mb-2">{item.title}</h6>
              <p className="text-[10px] opacity-60 font-medium leading-tight">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <SH i={5} label="Experience Path" />
        <div className="flex items-center justify-center gap-3 md:gap-6 flex-wrap">
          {p.experience.map((step, i) => (
            <div key={i} className="flex items-center gap-3 md:gap-6">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-ink bg-white flex items-center justify-center font-serif font-black text-xs uppercase tracking-widest shadow-md hover:scale-110 transition-transform text-center px-2">
                {step}
              </div>
              {i < p.experience.length - 1 && <ArrowRight className="w-5 h-5 text-rose-300" />}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <SH i={6} label="Impact" />
        <div className="grid md:grid-cols-3 gap-6">
          {p.impact.map((item, i) => (
            <div key={i} className="p-10 bg-ink text-paper rounded-[3rem] text-center group hover:bg-rose-500 transition-colors duration-500 shadow-lg">
              <h6 className="text-3xl font-serif font-black mb-2">{item.title}</h6>
              <p className="text-sm font-medium opacity-80">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <SH i={7} label="Limitations & Next Steps" />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: lang === "zh" ? "缺乏实证验证" : "No Empirical Validation", desc: lang === "zh" ? "工具包尚未经过自闭症女孩及其家长的系统测试，干预效果有待真实数据支撑。" : "The toolkit has not been systematically tested with autistic girls and their caregivers. Intervention outcomes remain unvalidated." },
            { title: lang === "zh" ? "个体差异挑战" : "Individual Differences", desc: lang === "zh" ? "自闭症谱系差异显著，现有方案难以覆盖所有用户需求，需要更灵活的定制化机制。" : "The autism spectrum varies widely. The current design cannot address all user needs and requires more flexible personalisation." },
            { title: lang === "zh" ? "下一步产品方向" : "Next Steps", desc: lang === "zh" ? "与学校和自闭症机构合作开展小规模试点，并探索数字版 Routine Sheet 以支持家庭场景使用。" : "Run a small-scale pilot with schools and autism charities, and explore a digital Routine Sheet to support home use." }
          ].map((item, i) => (
            <div key={i} className="p-6 border border-rose-200 rounded-2xl bg-rose-50/50">
              <h6 className="text-sm font-black mb-2 text-rose-600">{item.title}</h6>
              <p className="text-xs font-medium leading-relaxed opacity-70">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


function ModalVibe1({ lang }: { lang: Language }) {
  const t = translations[lang];
  return (
    <div className="font-sans max-w-5xl mx-auto">
      <div className="p-6 md:p-10 pb-4 border-b border-ink/10">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-3 py-1 bg-ink text-paper rounded-full text-[9px] font-bold uppercase tracking-widest">Vibe Coding</span>
          <span className="px-3 py-1 bg-[#FFF0F7] text-[#C2185B] rounded-full text-[9px] font-bold uppercase tracking-widest">AI PM Perspective</span>
        </div>
        <p className="text-[9px] font-black uppercase tracking-widest text-[#E91E8C] mb-2">{t.proj1Label}</p>
        <h2 className="text-3xl md:text-4xl font-serif font-black text-ink mb-1">{t.proj1Title}</h2>
        <p className="text-sm text-[#E91E8C] italic">{lang === "zh" ? "用自然语言指令驱动 AI，把想法变成可交互的产品" : "Turning ideas into interactive products with natural language"}</p>
      </div>
      <div className="p-6 md:p-10">
        <Verdict lang={lang} color="#E91E8C"
          text={lang === "zh" ? "用户说不清需求时，把开放问题改成选择题，就能降低表达成本、让推荐可执行。" : "When users can't articulate needs, turning open questions into choices lowers the cost of expressing them."}
          facts={lang === "zh" ? [["2 小时", "从想法到上线"], ["4 道题", "风格、节奏、美食、预算"], ["5 日", "行程 + 每日餐厅"]] : [["2 hours", "idea to launch"], ["4 questions", "style, pace, food, budget"], ["5 days", "plan + restaurants"]]}
          role={lang === "zh" ? "需求定义与产品测试，AI 负责写代码" : "Problem definition and testing; AI wrote the code"} />
        <ShotStrip url="yangyang-london.vercel.app" href="https://yangyang-london.vercel.app" openLabel={lang === "zh" ? "↗ 打开" : "↗ Open"} bar="#FCE4EC" link="#C2185B" bg="linear-gradient(135deg,#FFF0F5,#FFF8F3)"
          shots={[{ src: "london-1.jpg", cap: lang === "zh" ? "① 选日期查天气，4 道选择题代替填空题" : "① Pick dates, then 4 multiple-choice questions instead of blanks" },
                  { src: "london-2.jpg", cap: lang === "zh" ? "② 生成专属 5 日行程与偏好标签" : "② A personal 5-day plan with preference tags" },
                  { src: "london-3.jpg", cap: lang === "zh" ? "③ 每天的时间线；帝国理工那天固定不动" : "③ Daily timeline; the Imperial day stays fixed" }]} />
        <div className="flex gap-3 mb-4">
          <a href="https://yangyang-london.vercel.app" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E91E8C] text-white text-xs font-bold border-2 border-[#C2185B]">{lang === "zh" ? "↗ 打开工具" : "↗ Open Tool"}</a>
          
          <a href="london-tour.html" download="london-tour.html" className="text-[11px] text-ink/40 underline mt-1 block">{lang === "zh" ? "无法访问？下载离线版本" : "Can't access? Download offline version"}</a>
        </div>
        <WorkflowSectionLabel spacing="my-4">AI PM 工作流分析</WorkflowSectionLabel>
        <WorkflowRows ring="#E91E8C" fill="#FFF0F7" ink="#C2185B" rows={[
            { n:"01", title: lang==="zh" ? "定义需求与痛点" : "Define the Problem", desc: lang==="zh" ? "朋友对伦敦景点没有概念，无从表达偏好；我熟悉景点，却不了解她的需求——双向信息不对称。用「选择题」代替「填空题」，将开放式需求转化为结构化问卷。" : "My friend had no knowledge of London attractions; I knew the sights but not her needs. Replacing open questions with structured choices made recommendation logic executable.", tags: ["双向信息不对称", "选择题 vs 填空题"] },
            { n:"02", title: lang==="zh" ? "自然语言指令" : "Natural Language Prompting", desc: lang==="zh" ? "用中文描述 UI 结构、问卷流程与行程卡片逻辑，Claude 生成完整 HTML+JS。" : "Described UI structure and flow in plain language. Claude generated the full HTML+JS.", tags: ["Claude.ai Artifact", "HTML / JS"] },
            { n:"03", title: lang==="zh" ? "实时预览 → 反馈迭代" : "Preview and Iterate", desc: lang==="zh" ? "对话框内直接看效果，用语言描述问题而非修改代码。多轮迭代覆盖行程数据、粉色视觉风格、问卷交互逻辑。" : "Previewed results in chat and described issues in words. Multiple rounds covered itinerary data, visual style and questionnaire logic.", tags: ["多轮迭代"] },
            { n:"04", title: lang==="zh" ? "部署 & 分享" : "Deploy and Share", desc: lang==="zh" ? "导出代码 → GitHub → Vercel → 可分享链接。从想法到上线仅 2 小时。" : "Exported code to GitHub to Vercel to a shareable link. From idea to launch in roughly 2 hours.", tags: ["Vercel"] },
        ]} />
        <WorkflowReflection title="PM 反思" ring="#E91E8C" fill="#FFF0F7"
          text={lang === "zh" ? "我在这个过程中的角色是：需求定义者与产品测试者——识别真实痛点，将其转化为可执行的设计决策，并在迭代中持续验证产品是否解决了最初的问题。" : "My role was: problem definer and product tester — identifying real pain points, translating them into actionable design decisions, and validating whether the product solved the original problem."} />
      </div>
    </div>
  );
}

function ModalVibe2({ lang }: { lang: Language }) {
  const t = translations[lang];
  return (
    <div className="font-sans max-w-5xl mx-auto">
      <div className="p-6 md:p-10 pb-4 border-b border-ink/10">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-3 py-1 bg-ink text-paper rounded-full text-[9px] font-bold uppercase tracking-widest">Vibe Coding</span>
          <span className="px-3 py-1 bg-[#FFFBEB] text-[#92400E] rounded-full text-[9px] font-bold uppercase tracking-widest">AI PM Perspective</span>
        </div>
        <p className="text-[9px] font-black uppercase tracking-widest text-[#CA8A04] mb-2">{t.proj2Label}</p>
        <h2 className="text-3xl md:text-4xl font-serif font-black text-ink mb-1">{t.proj2Title}</h2>
        <p className="text-sm text-[#CA8A04] italic">{lang === "zh" ? "将棋盘规则数字化，构建地产投资决策系统" : "Digitising board game rules into a property investment decision system"}</p>
      </div>
      <div className="p-6 md:p-10">
        <Verdict lang={lang} color="#CA8A04"
          text={lang === "zh" ? "把棋盘规则数字化之后，建议必须说得清为什么：每条都附地价、租金、ROI 与现金占比。" : "Once the board is digitised, advice has to explain itself: every suggestion shows price, rent, ROI and cash share."}
          facts={lang === "zh" ? [["22 块", "地产数据化"], ["6 档", "购地决策规则"], ["逐条核验", "AI 生成的数据表"]] : [["22", "properties"], ["6 tiers", "of buy rules"], ["Line by line", "data verification"]]}
          role={lang === "zh" ? "数据架构定义者与逻辑把关者" : "Data architect and logic gatekeeper"} />
        <ShotStrip url="monopoly-tool.vercel.app" href="https://monopoly-tool.vercel.app" openLabel={lang === "zh" ? "↗ 打开" : "↗ Open"} bar="#FEF3C7" link="#B45309" bg="linear-gradient(135deg,#FFFBEB,#FFF4E0)"
          shots={[{ src: "monopoly-1.jpg", cap: lang === "zh" ? "① 开局设置：玩家数、你是第几位、初始现金" : "① Setup: players, your seat, starting cash" },
                  { src: "monopoly-2.jpg", cap: lang === "zh" ? "② 落地一块地，按 6 档规则给出可解释的买入建议" : "② Land on a property and get an explainable buy recommendation" },
                  { src: "monopoly-3.jpg", cap: lang === "zh" ? "③ 记录其他玩家的操作，追踪现金与地产" : "③ Log other players' moves and track cash and properties" }]} />
        <div className="flex gap-3 mb-4">
          <a href="https://monopoly-tool.vercel.app" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#CA8A04] text-white text-xs font-bold border-2 border-[#B45309] shadow-[2px_2px_0_#92400E]">{lang === "zh" ? "↗ 打开工具" : "↗ Open Tool"}</a>
          <a href="monopoly-tool.html" download="monopoly-tool.html" className="text-[11px] text-ink/40 underline mt-1 block">{lang === "zh" ? "无法访问？下载离线版本" : "Can't access? Download offline version"}</a>
        </div>
        <div className="flex items-center gap-3 my-4">
          <span className="text-[10px] font-black uppercase tracking-widest text-ink/30 whitespace-nowrap">AI PM 工作流分析</span>
          <div className="h-px flex-1 bg-ink/10" />
        </div>
        <div className="border border-ink/10 rounded-xl overflow-hidden">
          {([
            { n:"01", title: lang==="zh" ? "定义需求与痛点" : "Define the Problem", desc: lang==="zh" ? "大富翁棋盘数据复杂，玩家难以快速评估地产投资价值。核心需求：将棋盘规则数字化，辅助实时投资决策。" : "Monopoly board data is complex. Players struggle to evaluate property value quickly. Core need: digitise board rules to support real-time decision-making.", tags: ["规则数字化", "决策辅助"] },
            { n:"02", title: lang==="zh" ? "数据驱动的指令设计" : "Data-Driven Prompting", desc: lang==="zh" ? "用自然语言描述数据结构，让 AI 生成数据模型与交互界面。遇到数据匹配问题时，截图反馈精确纠正。" : "Described data structures in plain language, letting AI generate the data model and interface. Screenshots gave precise correction feedback.", tags: ["Claude.ai Artifact", "数据建模"] },
            { n:"03", title: lang==="zh" ? "多轮数据校验" : "Multi-round Validation", desc: lang==="zh" ? "用棋盘原始数据逐条核验 AI 生成的数据表。数据准确性是系统可用的前提。" : "Verified AI-generated data tables line by line against the original board. Data accuracy is the prerequisite for a usable system.", tags: ["数据验证"] },
            { n:"04", title: lang==="zh" ? "部署上线" : "Deployed", desc: lang==="zh" ? "已部署至 Vercel，可直接在线体验。" : "Deployed to Vercel. Try it live now.", tags: ["Live"] },
          ] as {n:string;title:string;desc:string;tags:string[]}[]).map((row, i) => (
            <div key={i} className="flex gap-3 p-3.5 border-b border-ink/[0.07] bg-white last:border-b-0">
              <div className="w-5 h-5 rounded-full border-[1.5px] border-[#CA8A04] bg-[#FFFBEB] flex items-center justify-center text-[10px] font-bold text-[#92400E] flex-shrink-0 mt-0.5">{row.n}</div>
              <div>
                <p className="text-[13px] font-bold text-ink mb-1">{row.title}</p>
                <p className="text-[11px] text-ink/55 leading-relaxed">{row.desc}</p>
                <div className="flex gap-1.5 mt-1.5 flex-wrap">{row.tags.map(tag => <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded bg-ink/5 text-ink/50">{tag}</span>)}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-4 border-l-[3px] border-[#CA8A04] bg-[#FFFBEB] rounded-r-xl">
          <span className="text-[9px] font-black uppercase tracking-widest text-ink/30 block mb-2">PM 反思</span>
          <p className="text-xs text-ink/65 leading-relaxed italic">{lang === "zh" ? "我在这个过程中的角色是：数据架构定义者与逻辑把关者。这款工具的价値在于：它让普通玩家也能完成原本需要较强经济学直觉才能快速完成的计算——ROI 分析、豁价边界、流动性风险评估。AI 负责执行运算，玩家负责做决定。" : "My role in this process was: data architecture definer and logic gatekeeper. This tool lets ordinary players complete calculations that would otherwise require strong economic intuition — ROI analysis, auction price boundaries, liquidity risk assessment. AI handles the computation, the player makes the call."}</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>("zh");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | MakerProjectId | null>(null);
  const [showVibe1, setShowVibe1] = useState(false);
  const [showVibe2, setShowVibe2] = useState(false);
  const [showWeekend, setShowWeekend] = useState(false);
  const [showNinja, setShowNinja] = useState(false);
  const [showAigcDogs, setShowAigcDogs] = useState(false);
  const aigcOpener = useRef<HTMLButtonElement | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const t = translations[lang];
  const navigationLinks = homeNavigation.map(({ id, ...label }) => (
    <li key={id}>
      <a href={`#${id}`} onClick={() => setMenuOpen(false)} className="block whitespace-nowrap rounded px-2 py-2 text-sm font-bold text-ink/80 hover:bg-ink/5 hover:text-terracotta focus-visible:outline-2 focus-visible:outline-terracotta lg:px-1.5 xl:px-2">
        {label[lang]}
      </a>
    </li>
  ));

  const makerProjectId = typeof selectedProject === "number" ? null : selectedProject;
  const makerDetailOpen = makerProjectId !== null;
  const detailOpen = selectedProject !== null || showVibe1 || showVibe2 || showAigcDogs;
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  useEffect(() => {
    if (!showAigcDogs) return;
    document.querySelector<HTMLElement>("#aigc-project-dialog button")?.focus({ preventScroll: true });
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.fullscreenElement) setShowAigcDogs(false);
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [showAigcDogs]);

  const openAigc = (trigger: HTMLButtonElement) => {
    aigcOpener.current = trigger;
    setShowAigcDogs(true);
  };

  const restoreAigcFocus = () => {
    if (showAigcDogs) return;
    aigcOpener.current?.focus({ preventScroll: true });
    aigcOpener.current = null;
  };

  useEffect(() => {
    if (!detailOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [detailOpen]);

  useEffect(() => {
    if (!makerDetailOpen) return;
    const trigger = document.activeElement;
    const dialog = document.getElementById("maker-project-dialog");
    dialog?.querySelector("button")?.focus({ preventScroll: true });

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
      if (event.key !== "Tab" || !dialog) return;
      const controls = dialog.querySelectorAll<HTMLElement>("button, a[href]");
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [makerDetailOpen]);

  return (
    <div className={`min-h-screen relative selection:bg-terracotta/20 ${lang === "zh" ? "lang-zh" : ""}`}>
      <div className="texture-overlay" />

      <div inert={showAigcDogs || undefined}>
      <nav aria-label={lang === "zh" ? "首页导航" : "Main navigation"} className="fixed top-0 left-0 right-0 z-50 px-4 py-3 sm:px-6 sm:py-4" onKeyDown={event => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}>
        <div className="mx-auto max-w-6xl border-b border-ink/10 bg-paper/95 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2 pb-3 sm:gap-3">
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="w-10 h-10 bg-ink text-paper flex items-center justify-center font-serif font-bold text-xl rotate-3">W</div>
              <span className="font-serif text-base font-bold tracking-tight font-zh-display sm:text-xl xl:text-2xl">{t.name}</span>
            </div>
            <ul className="hidden items-center justify-center lg:flex xl:gap-1">{navigationLinks}</ul>
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" ref={menuButton} aria-expanded={menuOpen} aria-controls="home-navigation-menu" aria-label={lang === "zh" ? "目录" : "Menu"} onClick={() => setMenuOpen(open => !open)} className="grid size-9 place-items-center rounded-full border border-ink/40 focus-visible:outline-2 focus-visible:outline-terracotta lg:hidden">
                {menuOpen ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
              </button>
              <button type="button" onClick={() => setLang(l => l === "zh" ? "en" : "zh")} className="flex items-center gap-1.5 rounded-full border border-ink px-2.5 py-2 text-xs font-medium transition-all hover:bg-ink hover:text-paper sm:gap-2 sm:px-3 md:text-sm">
                <Languages aria-hidden="true" className="size-4" />
                {lang === "zh" ? "English" : "中文"}
              </button>
            </div>
          </div>
          <ul id="home-navigation-menu" className={`${menuOpen ? "grid" : "hidden"} grid-cols-2 gap-x-3 border-t border-ink/10 px-1 py-2 lg:hidden`}>
            {navigationLinks}
          </ul>
        </div>
      </nav>

      <section className="pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto space-y-20">
          <div className="grid md:grid-cols-2 gap-0 min-h-[420px] rounded-3xl overflow-hidden border-2 border-ink shadow-[6px_6px_0px_0px_rgba(45,45,45,1)]">
            <motion.div
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
              className="bg-paper p-10 md:p-12 flex flex-col justify-center space-y-5"
            >
              <div className="inline-block px-4 py-1.5 rounded-full border border-ink/20 text-[10px] font-black uppercase tracking-widest bg-paper rotate-[-1deg] shadow-sm w-fit">
                {t.role}
              </div>
              <h1 className="font-serif font-black leading-tight">
                {lang === "zh" ? (
                  <>
                    <span className="text-2xl md:text-3xl text-ink/60 block mb-1">你好，我是</span>
                    <span className="text-terracotta text-5xl md:text-7xl block font-zh-display">王小元</span>
                  </>
                ) : (
                  <>
                    <span className="text-xl md:text-2xl text-ink/60 block mb-1">Hello, I'm</span>
                    <span className="text-terracotta italic text-4xl md:text-5xl block">Xiaoyuan Wang</span>
                  </>
                )}
              </h1>
              <p className={`text-sm md:text-base text-ink/70 leading-relaxed font-medium ${lang === "zh" ? "max-w-sm text-pretty" : "max-w-xs"}`}>{t.intro1}</p>
              <p className="text-sm md:text-base text-ink/50 leading-relaxed max-w-xs font-medium italic">{t.intro2}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}
              className="relative min-h-[320px] md:min-h-full"
            >
              <img src="HEAD.jpg" alt="Xiaoyuan at Imperial" className="absolute inset-0 w-full h-full object-cover object-top" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-terracotta font-black text-xs uppercase tracking-[0.2em] mb-1">
                  {lang === "zh" ? "伦敦 · 帝国理工" : "London · Imperial College"}
                </p>
                <p className="text-paper font-serif text-sm leading-snug opacity-90">
                  {lang === "zh" ? "Dyson 设计工程学院" : "Dyson School of Design Engineering"}
                </p>
              </div>
            </motion.div>
          </div>

          <div id="education" className="scroll-mt-24 border-t border-ink/5 pt-16">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-shrink-0">
                <h2 className="text-xl font-serif font-black text-ink/20 uppercase tracking-[0.3em] md:[writing-mode:vertical-rl]">{t.aboutTitle}</h2>
              </div>
              <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-8 md:-space-x-16">
                {schools.map((school, i) => (
                  <motion.div
                    key={school.id}
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.2 }}
                    whileHover={{ y: -10, zIndex: 50, rotate: 0 }}
                    className="w-full md:w-72 bg-white border-2 border-ink rounded-2xl overflow-hidden shadow-xl p-4 flex flex-col transition-all duration-300 relative"
                    style={{ rotate: school.rotation, zIndex: school.zIndex }}
                  >
                    <div className="relative h-40 overflow-hidden rounded-lg mb-4">
                      <img src={school.image} alt={school.name[lang]} className="w-full h-full object-cover grayscale contrast-125" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-ink/5" />
                      {i === 0 && (
                        <div className="absolute top-2 left-2 w-8 h-8 bg-terracotta text-paper rounded-full flex items-center justify-center border border-ink shadow-sm rotate-12 font-serif font-black text-sm z-10">W</div>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-serif font-black text-sm leading-tight">{school.name[lang]}</h3>
                      <p className="text-[10px] font-bold text-terracotta uppercase tracking-wider">{school.degree[lang]}</p>
                      <p className="text-[10px] font-medium opacity-40">{school.period}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <Roadmap lang={lang} onJump={(j, trigger) => {
              if (j === "london") setShowVibe1(true);
              else if (j === "weekend") setShowWeekend(true);
              else if (j === "monopoly") setShowVibe2(true);
              else if (j === "ninja") setShowNinja(true);
              else if (j === "ntn") setSelectedProject(1);
              else if (j === "aigc-dogs") openAigc(trigger);
              else if (j === "maker") {
                document.getElementById("maker-title")?.focus({ preventScroll: true });
                document.getElementById("maker")?.scrollIntoView();
              }
            }} />
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 bg-ink/5 px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-serif font-black uppercase tracking-tighter font-elegant">{t.projectsTitle}</h2>
            <div className="h-px flex-1 bg-ink/20" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            onClick={() => setSelectedProject(1)}
            className={`group cursor-pointer rounded-2xl border-2 border-ink ${projects[0].color} retro-card-hover relative overflow-hidden grid md:grid-cols-[.9fr_1.1fr]`}
          >
            <div className="p-6 md:p-8 flex flex-col">
              <div className="flex justify-between items-start mb-5">
                <div className={`p-4 bg-paper border border-ink rounded-xl shadow-[3px_3px_0px_0px_rgba(45,45,45,1)] group-hover:rotate-6 transition-transform ${projects[0].accent}`}>{projects[0].icon}</div>
                <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-black mb-2">{projects[0].title[lang]}</h3>
              <p className={`text-xs font-bold uppercase tracking-wider mb-4 ${projects[0].accent}`}>{projects[0].category[lang]}</p>
              <p className="text-sm md:text-base text-ink/70 font-medium leading-relaxed">{projects[0].description[lang]}</p>
              <div className="mt-auto pt-6 text-base md:text-lg font-semibold leading-relaxed text-[#806F58]">{(lang === "zh" ? ["帝国理工硕士毕业设计", "独立研究与开发", "研究型设计"] : ["Imperial College MSc Thesis", "Independent Research & Development", "Research-led Design"]).map(item => <p key={item}>{item}</p>)}</div>
              <div className="mt-4 pt-4 border-t border-ink/10 flex items-center gap-2 font-bold text-xs"><BookOpen className="w-4 h-4" />{t.viewMore}</div>
            </div>
            <div className="p-4 md:p-6 md:pl-0 flex items-center">
              <div className="w-full rounded-xl overflow-hidden border-2 border-ink bg-white shadow-[3px_3px_0_rgba(45,45,45,1)]"><img src={lang === "zh" ? "ntn-v5-mirror-zh.webp" : "ntn-v5-mirror.webp"} alt={lang === "zh" ? "回声之外 V5：对话中的 Mirror" : "Navigating the Noise: a Mirror in chat"} className="w-full h-auto" loading="lazy" /></div>
            </div>
          </motion.div>
        </div>
      </section>

      <AIGCDogProjectCard lang={lang} onOpen={openAigc} />

      <section id="vibe-coding" className="scroll-mt-24 px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-serif font-black uppercase tracking-tighter">{t.vibeCodingTitle}</h2>
            <div className="h-px flex-1 bg-ink/20" />
          </div>
          <p className="-mt-6 mb-10 max-w-3xl text-sm md:text-base text-ink/60 font-medium leading-relaxed">{vibeText[lang].intro}</p>
          <div className="grid md:grid-cols-2 gap-8">
            <IterationCard lang={lang} t={t} onLondon={() => setShowVibe1(true)} onWeekend={() => setShowWeekend(true)} />
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} onClick={() => setShowVibe2(true)} className="group cursor-pointer p-8 rounded-2xl border-2 border-ink bg-[#FFFBEB] retro-card-hover">
              <div className="flex justify-between items-start mb-8">
                <div className="p-4 bg-paper border border-ink rounded-xl shadow-[3px_3px_0_rgba(45,45,45,1)] group-hover:rotate-6 transition-transform text-[#CA8A04]"><Zap className="w-8 h-8" /></div>
                <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
              </div>
              <p className="text-[9px] font-black uppercase tracking-widest text-[#CA8A04] mb-1">{t.proj2Label}</p>
              <h3 className="text-2xl md:text-3xl font-serif font-black mb-2">{t.proj2Title}</h3>
              <p className="text-xs font-bold uppercase tracking-wider mb-4 text-[#CA8A04]">{t.proj2Cat}</p>
              <p className="text-sm text-ink/70 font-medium leading-relaxed">{t.proj2Desc}</p>
              <div className="mt-8 pt-6 border-t border-ink/10 flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xs"><BookOpen className="w-4 h-4" />{t.vibeCodingView}</div>
                <span className="text-[10px] font-bold text-[#185FA5]">{t.proj2Status}</span>
              </div>
            </motion.div>
            <NinjaCard lang={lang} onClick={() => setShowNinja(true)} />
          </div>
        </div>
      </section>

      <MakerProjects lang={lang} onSelect={setSelectedProject} />

      <section id="other-projects" className="scroll-mt-24 bg-ink/5 px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-serif font-black uppercase tracking-tighter font-elegant">{lang === "zh" ? "其他项目" : "Other Projects"}</h2>
            <div className="h-px flex-1 bg-ink/20" />
          </div>
          <div className="grid md:grid-cols-2 gap-5 md:auto-rows-[250px]">
            {projects.filter(p => p.id !== 1).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedProject(project.id)}
                className={`group cursor-pointer p-6 rounded-2xl border-2 border-ink ${project.color} retro-card-hover relative overflow-hidden flex flex-col ${project.id === 1 ? "md:row-span-2 md:p-8" : ""}`}
              >
                <div className="flex justify-between items-start mb-5">
                  <div className={`p-4 bg-paper border border-ink rounded-xl shadow-[3px_3px_0px_0px_rgba(45,45,45,1)] group-hover:rotate-6 transition-transform ${project.accent}`}>
                    {project.icon}
                  </div>
                  <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                </div>
                <h3 className="text-2xl md:text-3xl font-serif font-black mb-2">{project.title[lang]}</h3>
                <p className={`text-xs font-bold uppercase tracking-wider mb-4 ${project.accent}`}>{project.category[lang]}</p>
                <p className="text-sm md:text-base text-ink/70 font-medium leading-relaxed">{project.description[lang]}</p>
                {project.id === 1 && <div className="mt-auto pt-6 text-base md:text-lg font-semibold leading-relaxed text-[#806F58]">{(lang === "zh" ? ["帝国理工硕士毕业设计", "独立研究与开发", "研究型设计"] : ["Imperial College MSc Thesis", "Independent Research & Development", "Research-led Design"]).map(item => <p key={item}>{item}</p>)}</div>}
                <div className={`${project.id === 1 ? "mt-4" : "mt-auto"} pt-4 border-t border-ink/10 flex items-center gap-2 font-bold text-xs`}>
                  <BookOpen className="w-4 h-4" />{t.viewMore}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-paper/30">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl md:text-3xl font-serif font-black leading-tight text-ink mb-10">
            {lang === "zh" ? `"${t.aboutText}"` : <span className="italic">"{t.aboutText}"</span>}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {t.tags.map(tag => (
              <span key={tag} className="px-6 py-2 bg-white border-2 border-ink rounded-full font-black text-xs hover:bg-terracotta hover:text-paper transition-all cursor-default shadow-[3px_3px_0px_0px_rgba(45,45,45,1)]">#{tag}</span>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="scroll-mt-24 rounded-t-[2.5rem] bg-ink px-6 py-12 text-paper">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-black mb-4 leading-tight font-elegant">Let's <span className="text-terracotta">Connect</span></h2>
            <p className="text-paper/60 text-sm max-w-sm">{t.contactText}</p>
          </div>
          <div className="bg-paper/5 p-6 rounded-2xl border border-paper/10 min-w-[300px]">
            <div className="space-y-4">
              <div className="flex justify-between items-center gap-8">
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-paper/40">Email</p>
                <div className="flex flex-col gap-1 text-right">
                  <p className="text-sm font-serif">13072733711@163.com</p>
                  <p className="text-sm font-serif">xiaoyuan.wang.sylvia@outlook.com</p>
                </div>
              </div>
              <div className="pt-2 border-t border-paper/10">
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-paper/40 mb-2">Phone</p>
                <div className="flex flex-col gap-0.5 text-right">
                  <p className="text-sm font-serif">+86 15251823911</p>
                  <p className="text-sm font-serif">+44 7940847898</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-6 pt-4 border-t border-paper/10 flex flex-col md:flex-row justify-between items-center gap-4 text-paper/40 text-[9px] font-bold">
          <p>© 2026 {t.name}.</p>
          <p>WITH FIGMA, GOOGLE AI STUDIO & CLAUDE</p>
        </div>
      </footer>
      </div>

      <AnimatePresence onExitComplete={restoreAigcFocus}>
        {showAigcDogs && (
          <motion.div id="aigc-project-dialog" role="dialog" aria-modal="true" aria-labelledby="aigc-detail-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] overflow-y-auto bg-paper">
            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} className="relative min-h-screen w-full bg-paper">
              <div className="fixed right-5 top-5 z-[120] flex items-center gap-2 md:right-8 md:top-7">
                <button aria-label={lang === "zh" ? "返回作品集" : "Back to portfolio"} onClick={() => setShowAigcDogs(false)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-paper shadow-[2px_2px_0_rgba(45,45,45,1)] hover:bg-ink hover:text-paper">
                  <ArrowLeft aria-hidden="true" className="h-5 w-5" />
                </button>
                <button onClick={() => setLang(value => value === "zh" ? "en" : "zh")} className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-ink bg-paper px-3 text-sm font-bold shadow-[2px_2px_0_rgba(45,45,45,1)] hover:bg-ink hover:text-paper">
                  <Languages aria-hidden="true" className="h-4 w-4" /> {lang === "zh" ? "English" : "中文"}
                </button>
              </div>
              <AIGCDogProjectDetail lang={lang} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {selectedProject && (
          <motion.div id={makerDetailOpen ? "maker-project-dialog" : undefined} role={makerDetailOpen ? "dialog" : undefined} aria-modal={makerDetailOpen || undefined} aria-labelledby={makerDetailOpen ? "maker-detail-title" : undefined} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-paper overflow-y-auto">
            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} className="bg-paper w-full min-h-screen relative">
              <button aria-label={lang === "zh" ? "返回项目列表" : "Back to projects"} onClick={() => setSelectedProject(null)} className="fixed top-5 right-5 md:top-7 md:right-8 z-[120] p-3 bg-paper/90 backdrop-blur border-2 border-ink rounded-full shadow-[4px_4px_0_rgba(45,45,45,1)] hover:-translate-x-1 transition-all">
                <ArrowLeft className="w-6 h-6" />
              </button>
              {selectedProject === 1 && <Modal1 lang={lang} />}
              {selectedProject === 2 && <Modal2 lang={lang} />}
              {selectedProject === 3 && <Modal3 lang={lang} />}
              {makerProjectId && <MakerProjectDetail id={makerProjectId} lang={lang} />}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showVibe1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-paper overflow-y-auto">
            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} className="bg-paper w-full min-h-screen relative">
              <button aria-label={lang === "zh" ? "返回作品集" : "Back to portfolio"} onClick={() => setShowVibe1(false)} className="fixed top-5 right-5 md:top-7 md:right-8 z-[120] p-3 bg-paper/90 backdrop-blur border-2 border-ink rounded-full shadow-[4px_4px_0_rgba(45,45,45,1)] hover:-translate-x-1 transition-all"><ArrowLeft className="w-6 h-6" /></button>
              <ModalVibe1 lang={lang} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showVibe2 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-paper overflow-y-auto">
            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} className="bg-paper w-full min-h-screen relative">
              <button aria-label={lang === "zh" ? "返回作品集" : "Back to portfolio"} onClick={() => setShowVibe2(false)} className="fixed top-5 right-5 md:top-7 md:right-8 z-[120] p-3 bg-paper/90 backdrop-blur border-2 border-ink rounded-full shadow-[4px_4px_0_rgba(45,45,45,1)] hover:-translate-x-1 transition-all"><ArrowLeft className="w-6 h-6" /></button>
              <ModalVibe2 lang={lang} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showWeekend && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-paper overflow-y-auto">
            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} className="bg-paper w-full min-h-screen relative">
              <button aria-label={lang === "zh" ? "返回作品集" : "Back to portfolio"} onClick={() => setShowWeekend(false)} className="fixed top-5 right-5 md:top-7 md:right-8 z-[120] p-3 bg-paper/90 backdrop-blur border-2 border-ink rounded-full shadow-[4px_4px_0_rgba(45,45,45,1)] hover:-translate-x-1 transition-all"><ArrowLeft className="w-6 h-6" /></button>
              <ModalWeekend lang={lang} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showNinja && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-paper overflow-y-auto">
            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} className="bg-paper w-full min-h-screen relative">
              <button aria-label={lang === "zh" ? "返回作品集" : "Back to portfolio"} onClick={() => setShowNinja(false)} className="fixed top-5 right-5 md:top-7 md:right-8 z-[120] p-3 bg-paper/90 backdrop-blur border-2 border-ink rounded-full shadow-[4px_4px_0_rgba(45,45,45,1)] hover:-translate-x-1 transition-all"><ArrowLeft className="w-6 h-6" /></button>
              <ModalNinja lang={lang} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
