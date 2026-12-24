/** Text that is either the same in both languages, or given per language. */
export type LocalizedText = string | { en: string; zh: string }

export interface NavItem {
  id: string
  path: string
  label: { en: string; zh: string }
  enabled: boolean
  external?: boolean
}

// [id, path, English label, Chinese label, enabled]
// enabled=false hides the menu entry, skips the page at build time and blocks the route.
export const navItems: NavItem[] = (
  [
    ['about', '/', 'about', '主页', true],
    ['story', '/story', 'story', '故事', true],
    ['publications', '/publications', 'publications', '论文', true],
    ['projects', '/projects', 'projects', '项目', true],
    ['repositories', '/repositories', 'repositories', '开源', false],
    ['blog', '/blog', 'blog', '随笔', false],
    ['cv', '/cv', 'cv', '简历', true],
    ['talks', '/talks', 'talks', '报告', false],
    ['teaching', '/teaching', 'teaching', '教学', false],
  ] as const
).map(([id, path, en, zh, enabled]) => ({ id, path, label: { en, zh }, enabled }))

export function isDisabledPath(path: string, items: NavItem[] = navItems) {
  return items.some(
    n => !n.enabled && !n.external && n.path !== '/' && (path === n.path || path.startsWith(n.path + '/')),
  )
}

const optimalControl = { en: 'Optimal control', zh: '最优控制' }
const robotLearning = { en: 'Robot learning', zh: '机器人学习' }

export const site = {
  name: 'Mu Xie',
  photo: '/assets/mu-xie.jpg',
  emails: ['muxie@hkust-gz.edu.cn', 'mux2001@seas.upenn.edu', 'xiem@live.com'],
  github: 'https://github.com/mux2001',
  current: {
    role: { en: 'Research Assistant, NEBULIS Lab', zh: 'NEBULIS Lab 研究助理' },
    labUrl: 'https://nebulis-lab.com/',
    org: { en: 'The Hong Kong University of Science and Technology (Guangzhou)', zh: '香港科技大学（广州）' },
  },
  researchFocus: {
    en: 'I am interested in how robots can use physical models and sensory data to make decisions under uncertainty.',
    zh: '我关注机器人如何结合物理模型与传感器数据，在不确定性下做出决策。',
  },
  homeInterests: [
    optimalControl,
    { en: 'Learning-based control', zh: '基于学习的控制' },
    robotLearning,
  ],
  interests: [
    optimalControl,
    { en: 'Numerical optimization', zh: '数值优化' },
    robotLearning,
  ],
  bio: {
    en:
      'At NEBULIS Lab, I test how well vision and tactile encoders generalize to new objects and datasets in tactile question answering. ' +
      'At the University of Pennsylvania’s xLAB, I studied how learning affects feasibility and computation time in mixed-integer model predictive control for robot navigation. ' +
      'I earned my M.S.E. in electrical engineering at Penn.',
    zh:
      '我在 NEBULIS Lab 研究触觉问答，评估视觉和触觉编码器对新物体和新数据集的泛化能力。' +
      '此前，我在宾夕法尼亚大学 xLAB 研究机器人导航中的混合整数模型预测控制，考察学习方法对解的可行性和计算时间的影响。' +
      '我在宾大获得了电气工程硕士学位。',
  },
}

export const news: { date: string; text: LocalizedText }[] = [
  {
    date: '2026.12',
    text: {
      en: 'We submitted our manuscript on underwater vehicle tracking with tube NMPC and causal deep residual learning to IEEE Transactions on Industrial Electronics.',
      zh: '我们关于水下航行器轨迹跟踪的论文已投稿至 IEEE Transactions on Industrial Electronics，研究方法结合了管束 NMPC 和因果深度残差学习。',
    },
  },
  {
    date: '2026.12',
    text: {
      en: 'I wrote two technical reports on reusing binary decisions in nonlinear MPC and designing GP residuals for vehicle dynamics prediction.',
      zh: '完成两份技术报告，分别讨论非线性 MPC 中二元决策的复用，以及车辆动力学预测中高斯过程残差模型的设计。',
    },
  },
  {
    date: '2026.07',
    text: {
      en: 'Joined NEBULIS Lab at HKUST(GZ) as a research assistant.',
      zh: '加入香港科技大学（广州）NEBULIS Lab，担任研究助理。',
    },
  },
  {
    date: '2026',
    text: {
      en: 'Our paper on hybrid learning-to-optimize for mixed-integer quadratic programming appeared in the proceedings of L4DC 2026.',
      zh: '我们关于混合整数二次规划的学习优化论文发表于 L4DC 2026。',
    },
  },
  {
    date: '2025.05',
    text: {
      en: 'Graduated from the University of Pennsylvania (M.S.E., Electrical Engineering).',
      zh: '获得宾夕法尼亚大学电气工程硕士学位。',
    },
  },
]
