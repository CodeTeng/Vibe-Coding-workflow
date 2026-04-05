import part1 from './part1-zh.md?raw'
import part2 from './part2-zh.md?raw'
import part3 from './part3-zh.md?raw'
import part4 from './part4-zh.md?raw'
import step5 from './step5-zh.md?raw'

export interface WorkflowStep {
  id: string
  slug: string
  title: string
  shortTitle: string
  duration: string
  checklist: string[]
  promptMarkdown: string
  upstreamRef: string
}

export const steps: WorkflowStep[] = [
  {
    id: '1',
    slug: 'deep-research',
    title: '第一步：深度调研',
    shortTitle: '深度调研',
    duration: '约 20–30 分钟',
    upstreamRef: 'part1-deepresearch.md',
    checklist: [
      '在 ChatGPT、Claude、Gemini 等中新建对话（建议打开联网/工具）。',
      '将下方整段 Prompt 复制到对话中发送。',
      '按 AI 追问逐项回答（一次一题）。',
      '完成「确认复述」后，使用生成的调研请求产出调研文档。',
      '保存为 research-[应用名].txt 或 .md，供第二步使用。',
    ],
    promptMarkdown: part1,
  },
  {
    id: '2',
    slug: 'prd-mvp',
    title: '第二步：PRD（MVP 产品需求）',
    shortTitle: 'PRD',
    duration: '约 15–20 分钟',
    upstreamRef: 'part2-prd-mvp.md',
    checklist: [
      '附上第一步调研（没有可说明「无文件」）。',
      '复制下方 Prompt，选择路径 A / B / C。',
      '答完所有问题并完成「确认复述」。',
      '让 AI 生成 PRD，保存为 PRD-[应用名]-MVP.md。',
      '自检：必备功能、用户故事、成功指标、非 MVP 范围是否齐全。',
    ],
    promptMarkdown: part2,
  },
  {
    id: '3',
    slug: 'tech-design',
    title: '第三步：技术方案（MVP）',
    shortTitle: '技术方案',
    duration: '约 15–20 分钟',
    upstreamRef: 'part3-tech-design-mvp.md',
    checklist: [
      '附上第二步 PRD（必填）与第一步调研（可选）。',
      '复制下方 Prompt，选择 A/B/C 并回答技术问题。',
      '确认复述后生成 TechDesign-[应用名]-MVP.md。',
      '核对：栈与预算、时间与复杂度、安全是否匹配。',
    ],
    promptMarkdown: part3,
  },
  {
    id: '4',
    slug: 'agent-setup',
    title: '第四步：AGENTS 与智能体配置',
    shortTitle: '智能体文档',
    duration: '约 1–2 分钟（常由 IDE 内 AI 执行）',
    upstreamRef: 'part4-notes-for-agent.md',
    checklist: [
      '在 IDE 中附上 PRD + 技术方案（+ 可选调研）。',
      '将下方 Prompt 发给编程助手，实例化模板。',
      '得到 AGENTS.md、agent_docs/ 与所选工具的配置文件。',
      '放到项目根目录，目录结构与上游推荐一致。',
    ],
    promptMarkdown: part4,
  },
  {
    id: '5',
    slug: 'build-mvp',
    title: '第五步：分步构建 MVP',
    shortTitle: '构建 MVP',
    duration: '约 1–3 小时（视范围而定）',
    upstreamRef: 'README · Quick start 步骤 5',
    checklist: [
      '确认 AGENTS.md 已在项目文件夹中。',
      '首条指令建议：先读 AGENTS.md，提出 Phase 1 计划，等你批准再实现。',
      '循环：计划（你批准）→ 一次一个功能 → 测试/验证。',
      '上线前：安全检视与部署检查（环境变量、密钥、限流等）。',
    ],
    promptMarkdown: step5,
  },
]

export function getStepBySlug(slug: string): WorkflowStep | undefined {
  return steps.find((s) => s.slug === slug)
}
