import type { LocalizedText } from './site'

export interface PubEntry {
  id: string
  kind: 'conference' | 'submitted' | 'report'
  year: number
  reportDate?: string
  badge: LocalizedText
  title: string
  authors: readonly string[]
  me: string
  venue: LocalizedText
  tags: string[]
  selected?: boolean
  abstract?: LocalizedText
  bibtex?: string
  links?: { label: LocalizedText; url: string }[]
}

export const publicationGroups = [
  { kind: 'conference', title: { en: 'Conference Publications', zh: '会议论文' } },
  { kind: 'submitted', title: { en: 'Submitted Manuscript', zh: '已投稿论文' } },
  { kind: 'report', title: { en: 'Technical Reports', zh: '技术报告' } },
] as const

export const l4dcPaper = {
  id: 'le2026hybrid',
  kind: 'conference',
  year: 2026,
  badge: 'L4DC 2026',
  title: 'A Hybrid Learning-to-Optimize Framework for Mixed-Integer Quadratic Programming',
  authors: ['Viet-Anh Le', 'Mu Xie', 'Rahul Mangharam'],
  me: 'Mu Xie',
  venue: 'Learning for Dynamics and Control Conference (L4DC), PMLR 331, pp. 1055–1069, 2026.',
  tags: ['Learning-to-Optimize', 'Mixed-Integer MPC', 'Optimization'],
  selected: true,
  abstract: {
    en: 'A neural network predicts integer decisions for parametric mixed-integer quadratic programs. A differentiable QP layer solves for the continuous variables, with an ℓ₁ penalty on slack for infeasible predictions. We combine imitation and feasibility losses and evaluate the framework on robot navigation and thermal energy storage. On navigation, the continuous constraint violation rate fell from 71.7% with supervised learning alone to 8.0% with hybrid training.',
    zh: '对于参数化混合整数二次规划，神经网络预测整数决策，可微 QP 层求解连续变量。当预测不可行时，对松弛变量施加 ℓ₁ 惩罚。我们结合模仿损失与可行性损失，在机器人导航和热储能任务上评估该框架。在导航任务中，从纯监督学习改用混合训练后，连续约束违反率从 71.7% 降至 8.0%。',
  },
  bibtex: `@inproceedings{le2026hybrid,
  title = {A Hybrid Learning-to-Optimize Framework for Mixed-Integer Quadratic Programming},
  author = {Le, Viet-Anh and Xie, Mu and Mangharam, Rahul},
  booktitle = {Learning for Dynamics and Control Conference (L4DC)},
  series = {Proceedings of Machine Learning Research},
  volume = {331},
  pages = {1055--1069},
  year = {2026},
  url = {https://proceedings.mlr.press/v331/le26a.html}
}`,
  links: [
    { label: { en: 'Paper', zh: '论文' }, url: 'https://proceedings.mlr.press/v331/le26a.html' },
    { label: 'arXiv', url: 'https://arxiv.org/abs/2511.19383' },
    { label: { en: 'Code', zh: '代码' }, url: 'https://github.com/mlab-upenn/L2O-MIQP' },
  ],
} satisfies PubEntry

const submittedManuscript: PubEntry = {
  id: 'zhou2026underwater',
  kind: 'submitted',
  year: 2026,
  badge: { en: 'Submitted', zh: '已投稿' },
  title: 'Constrained Trajectory Tracking of Underwater Vehicles Using Tube NMPC with Causal Deep Residual Learning',
  authors: ['Zizhao Zhou', 'Bufan Zhang', 'Mu Xie', 'Baoshen Zhang', 'Zuyi Wang', 'Hai Liu', 'Peng Qian'],
  me: 'Mu Xie',
  venue: {
    en: 'Submitted to IEEE Transactions on Industrial Electronics, Dec 2026.',
    zh: '2026 年 12 月投稿至 IEEE Transactions on Industrial Electronics。',
  },
  tags: ['Tube NMPC', 'Trajectory Tracking', 'Residual Learning'],
  selected: true,
}

const reportMetadata = {
  kind: 'report',
  year: 2026,
  reportDate: '2026.12',
  badge: { en: 'Technical Report', zh: '技术报告' },
  authors: ['Mu Xie'],
  me: 'Mu Xie',
  venue: { en: 'Retrospective Technical Report, December 2026', zh: '回顾性技术报告，2026 年 12 月' },
  selected: true,
} as const

export const misqpReport = {
  ...reportMetadata,
  id: 'xie2026misqp',
  title: 'L2O-MISQP for Nonlinear Predictive Control with Mixed-Integer Decisions',
  tags: ['Nonlinear MPC', 'MISQP', 'Learning-to-Optimize'],
  abstract: {
    en: 'Across 2,000 closed-loop navigation scenarios, the change detector blocked all learned edits after initialization. Fixing the shifted binary plan gave a mean executed cost 5.91% above the nonlinear reference. With a Hamming penalty, the optimizer revised the plan on 4,775 of 58,000 updates (8.2%) and the mean cost gap fell to 0.37%. The policy timers excluded neural inference, so the incremental speed benefit of learning remains open.',
    zh: '在 2,000 个闭环导航场景中，变化检测器拦截了初始化后网络提出的所有修改。固定平移后的二元决策序列时，平均执行代价比非线性参考解高 5.91%。引入 Hamming 距离惩罚后，58,000 次更新中有 4,775 次（8.2%）由优化器修改了决策序列，平均代价差距缩小到 0.37%。策略计时未包含神经网络推理，学习能否带来额外加速仍待验证。',
  },
  bibtex: `@misc{xie2026misqp,
  author = {Xie, Mu},
  title = {{L2O-MISQP} for Nonlinear Predictive Control with Mixed-Integer Decisions},
  howpublished = {Retrospective Technical Report},
  year = {2026},
  month = dec
}`,
  links: [{ label: 'PDF', url: '/assets/projects/l2o-misqp/L2O-MISQP.pdf' }],
} satisfies PubEntry

export const gpReport = {
  ...reportMetadata,
  id: 'xie2026gpmppi',
  title: 'On the Design of Gaussian Process Residual Models for Vehicle Dynamics Prediction',
  tags: ['Vehicle Dynamics', 'Gaussian Processes', 'Numerical Integration'],
  abstract: {
    en: 'In offline replay of two simulated drives, a Gaussian process (GP) residual improved on a kinematic predictor. An analytical correction using the same measured sideslip and yaw rate roughly halved 0.1 s position RMSE relative to the GP. Aligning the RK4 update with the GP training target reduced one-step position RMSE by 14%–19% without retraining. The replay evaluates prediction accuracy. A closed-loop comparison would require matched driving conditions and objectives.',
    zh: '离线回放两段仿真行驶轨迹时，高斯过程（GP）残差模型改善了运动学模型的预测。使用相同的实测侧偏角与横摆角速度进行解析修正，0.1 秒位置预测的均方根误差（RMSE）约为 GP 修正的一半。保持 GP 参数不变，让 RK4 更新与训练目标一致，两段轨迹的单步位置 RMSE 降低了 14%–19%。回放评估的是预测精度，闭环控制效果仍需在相同工况和目标下对比。',
  },
  bibtex: `@misc{xie2026gpmppi,
  author = {Xie, Mu},
  title = {On the Design of Gaussian Process Residual Models for Vehicle Dynamics Prediction},
  howpublished = {Retrospective Technical Report},
  year = {2026},
  month = dec
}`,
  links: [
    { label: 'PDF', url: '/assets/projects/gp-mppi/RoboRacer_Technical_Report.pdf' },
    { label: { en: 'SVGP code', zh: 'SVGP 代码' }, url: 'https://github.com/MuX2001/F1Tenth-LearningDynamics-SVGP' },
  ],
} satisfies PubEntry

export const publications: PubEntry[] = [l4dcPaper, submittedManuscript, misqpReport, gpReport]
