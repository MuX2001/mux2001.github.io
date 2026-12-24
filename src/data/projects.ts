import type { LocalizedText } from './site'
import { gpReport, l4dcPaper, misqpReport, type PubEntry } from './publications.ts'
import { hybridTabs, vehicleTabs, type ProjectTab } from './projectVisuals.ts'

export interface Project {
  id: string
  title: LocalizedText
  /** Short heading for project cards when the CV uses the full title. */
  cardTitle?: LocalizedText
  description: LocalizedText
  category: 'Research' | 'Independent' | 'Course'
  status?: LocalizedText
  /** When the project was carried out. Publication dates belong to the linked work. */
  period: string
  publication?: PubEntry
  org?: LocalizedText
  highlights?: LocalizedText[]
  url?: string
  demoUrl?: string
  /** An empty list keeps CV highlights off the card. */
  details?: LocalizedText[]
  tabs?: ProjectTab[]
  detailNote?: LocalizedText
  preview?: string
  previewWidth?: number
  previewHeight?: number
  previewAlt?: LocalizedText
  previewCaption?: LocalizedText
  previewCredit?: {
    prefix: LocalizedText
    source: string
    sourceUrl: string
    citation: string
    license: string
    licenseUrl: string
  }
  links?: { label: LocalizedText; url: string }[]
  featured?: boolean
  pinned?: boolean
}

export const projects: Project[] = [
  {
    id: 'l2o-miqp',
    title: { en: 'Hybrid Learning-to-Optimize for Mixed-Integer MPC', zh: '混合整数 MPC 的学习优化方法' },
    category: 'Research', period: '2025.09 – 2025.11',
    publication: l4dcPaper,
    org: { en: 'xLAB, University of Pennsylvania', zh: '宾夕法尼亚大学 xLAB' },
    featured: true, pinned: true, tabs: hybridTabs,
    description: {
      en: 'In mixed-integer MPC, imitating expert decisions can still leave the continuous problem infeasible. We trained an integer predictor through a differentiable QP and compared imitation, self-supervision and their combination on robot navigation and thermal energy storage.',
      zh: '在混合整数 MPC 中，神经网络根据问题参数预测离散决策，再由可微二次规划求解连续控制量。训练时，网络既要模仿专家的离散决策，也要考虑这些决策带来的控制代价和约束违反程度。',
    },
    links: l4dcPaper.links,
    highlights: [
      { en: 'Integrated a neural integer predictor with a differentiable quadratic program for mixed-integer MPC. Penalized slack variables with an ℓ₁ term to handle infeasible predictions.', zh: '在混合整数 MPC 中结合神经网络整数预测器与可微二次规划（QP），对松弛变量施加 ℓ₁ 惩罚，以处理不可行的预测。' },
      { en: 'Analyzed primal feasibility recovery via Hoffman error bounds. In robot navigation, hybrid training reduced the continuous constraint violation rate from 71.7% with supervised learning alone to 8.0%.', zh: '利用 Hoffman 误差界分析如何恢复原问题的可行性。在机器人导航任务中，从纯监督学习改用混合训练后，连续约束违反率从 71.7% 降至 8.0%。' },
      { en: 'Neural inference and the QP solve together averaged 7.55 ms versus 69.49 ms for Gurobi on navigation, and 1.31 ms versus 15.40 ms on thermal energy storage.', zh: '合计神经网络推理和 QP 求解时间，导航任务平均耗时 7.55 ms，Gurobi 为 69.49 ms。热储能任务的对应耗时为 1.31 ms 和 15.40 ms。' },
    ],
  },
  {
    id: 'l2o-misqp',
    title: { en: misqpReport.title, zh: '混合整数决策下非线性预测控制的 L2O-MISQP 方法' },
    category: 'Research', period: '2025.12 – 2026.06',
    publication: misqpReport,
    featured: true, pinned: true,
    description: {
      en: 'I investigated whether learned integer predictions could accelerate mixed-integer SQP for nonlinear MPC. The study compared fixing predicted integer decisions with allowing the optimizer to revise them under a penalty.',
      zh: '我研究了用学习模型预测整数决策能否加速非线性 MPC 中的混合整数 SQP 求解。研究比较了两种策略，一种固定预测的整数决策，另一种允许优化器修改这些决策，并对修改施加惩罚。',
    },
    links: misqpReport.links,
    highlights: [
      { en: 'Evaluated both strategies across 2,000 closed-loop navigation scenarios. The learned gate retained the shifted integer plan throughout, while the MIQP solver revised it in 4,775 of 58,000 updates.', zh: '在 2,000 个闭环导航场景中评估了两种策略。学习得到的门控始终保留平移后的整数计划，而 MIQP 求解器在 58,000 次更新中有 4,775 次修改了该计划。' },
      { en: 'Fixing integer decisions reduced recorded computation time but increased closed-loop cost. The experiments did not establish an additional speedup from learning.', zh: '固定整数决策时，记录到的计算耗时更短，但闭环代价更高。实验未能证实学习本身能进一步加速求解。' },
    ],
  },
  {
    id: 'gp-mppi',
    title: { en: gpReport.title, zh: '面向车辆动力学预测的高斯过程残差模型设计' },
    category: 'Research', period: '2025.06 – 2025.09',
    publication: gpReport,
    featured: true,
    tabs: vehicleTabs.filter(tab => tab.kind === 'method'),
    description: {
      en: 'I investigated how much vehicle prediction error a learned residual model can correct beyond known motion geometry. Using two simulated racing trajectories, I compared sparse variational Gaussian processes with analytical corrections and examined the effects of numerical integration and coordinate representation.',
      zh: '在考虑了已知的车辆运动几何关系后，学习得到的残差模型还能减少多少预测误差？我用两段仿真赛车轨迹比较了稀疏变分高斯过程（SVGP）与解析修正的效果，并考察了数值积分和坐标表示对预测误差的影响。',
    },
    links: [
      ...gpReport.links,
      { label: { en: 'JAX GP wrappers', zh: 'JAX 高斯过程接口' }, url: 'https://github.com/MuX2001/jax-gp-wrapper' },
    ],
    highlights: [
      { en: 'Compared a Gaussian process (GP) residual model with an analytical correction using measured sideslip and yaw rate. The analytical correction roughly halved 0.1 s position RMSE on two simulated runs.', zh: '对比高斯过程（GP）残差模型与基于实测侧偏角和横摆角速度的解析修正。在两段仿真轨迹上，解析修正将 0.1 秒位置预测的均方根误差（RMSE）降低了约一半。' },
      { en: 'Derived an O(h²) error term from a mismatch between the GP training target and the RK4 update. Correcting the update without retraining reduced one-step position RMSE by 14%–19% across the two runs.', zh: '推导出 GP 训练目标与 RK4 更新不一致引入的 O(h²) 误差项。无需重新训练，修正更新公式后，两段轨迹的单步位置 RMSE 降低了 14%–19%。' },
      { en: 'Tested GP rotation equivariance away from the heading wraparound. Rotating the state by 90° produced RMS velocity discrepancies of up to 0.84 m/s relative to the rotated predictions.', zh: '在航向角远离周期边界时测试 GP 的旋转等变性。将状态旋转 90° 后再预测，与先预测再旋转相比，速度差的均方根值最高达 0.84 m/s。' },
    ],
  },
  {
    id: 'f1tenth',
    title: { en: 'Autonomous Racing on a Physical F1TENTH Car', zh: 'F1TENTH 实车自主赛车' },
    cardTitle: { en: 'Autonomous Racing on a F1TENTH Car', zh: 'F1TENTH 实车自主竞速' },
    category: 'Course', period: '2025.01 – 2025.05',
    org: { en: 'University of Pennsylvania', zh: '宾夕法尼亚大学' },
    featured: true, pinned: true,
    preview: '/assets/projects/f1tenth/koishi-fumo-riding-f110.jpg',
    previewWidth: 791, previewHeight: 1055,
    previewAlt: { en: 'Koishi Fumo riding on our physical F1TENTH race car.', zh: '坐在 F1TENTH 实车上的古明地恋 Fumo。' },
    previewCaption: {
      en: 'Koishi, our unofficial overnight debugging MVP.',
      zh: '古明地恋，我们通宵调试的非官方 MVP。',
    },
    details: [],
    description: {
      en: 'I developed and deployed a C++/ROS 2 controller on a 1/10-scale autonomous race car, reaching 10 m/s on straights. During on-track testing, I addressed false braking from LiDAR measurements, diagnosed onboard CPU contention, and traced outdoor tracking failures to LiDAR dropouts in direct sunlight.',
      zh: '我用 C++ 和 ROS 2 开发了控制器，并将其部署到 1/10 比例的自动驾驶赛车上，直道车速达到 10 m/s。在赛道测试中，我处理了激光雷达读数引发的误刹车，诊断出车载 CPU 资源争用问题，还发现户外路径跟踪失败是因为阳光直射时激光雷达会丢点。',
    },
    highlights: [
      { en: 'Built a C++ and ROS 2 controller for a 1/10-scale car. Filtered forward LiDAR returns to reduce false braking and reached 10 m/s on straights. Our team placed first in Race 1.', zh: '用 C++ 和 ROS 2 为 1/10 比例赛车开发控制器。通过前向激光雷达滤波减少误刹车，直道速度达到 10 m/s，团队在第一场比赛中获得第一名。' },
      { en: 'Implemented speed-adaptive Pure Pursuit and switched speed profiles at runtime via ROS 2 parameters.', zh: '实现速度自适应纯追踪控制，通过 ROS 2 参数在运行时切换速度曲线。' },
      { en: 'Diagnosed onboard CPU contention from particle-filter localization and traced outdoor tracking failures to LiDAR dropouts in direct sunlight.', zh: '查出车载 CPU 资源竞争源于粒子滤波定位，并将户外跟踪失败的原因追溯到阳光直射下的激光雷达丢点。' },
    ],
  },
  {
    id: 'tactile-transfer',
    title: { en: 'Tactile Representation Learning for Multimodal Question Answering', zh: '面向多模态问答的触觉表征学习' },
    category: 'Research', period: '2026.07 – Present',
    status: { en: 'Ongoing Research', zh: '研究进行中' },
    org: { en: 'NEBULIS Lab, The Hong Kong University of Science and Technology (Guangzhou)', zh: '香港科技大学（广州）NEBULIS Lab' },
    featured: true,
    preview: '/assets/projects/tactile-transfer/overview.webp',
    previewWidth: 2240, previewHeight: 1000,
    previewAlt: {
      en: 'A tactile encoder turns video clips into representations that a language model uses to answer questions such as which object feels harder.',
      zh: '语言模型结合触觉视频的编码表征和问题，判断两个物体中哪一个更硬。',
    },
    previewCaption: { en: 'Method overview.', zh: '方法概览。' },
    previewCredit: {
      prefix: { en: 'GelSight Mini crops from', zh: 'GelSight Mini 图像裁剪自' },
      source: 'Sparsh / TacBench',
      sourceUrl: 'https://huggingface.co/datasets/facebook/gelsight-force-estimation',
      citation: 'Higuera et al., 2024',
      license: 'CC BY-NC 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
    },
    description: {
      en: 'Can a language model judge the hardness of an unfamiliar object from tactile video? I paired the same language model with different frozen encoders and tested how well it generalized to new objects. In zero-shot transfer to PhysiCLeAR, general-purpose vision encoders performed better on average than the dedicated tactile encoder I tested.',
      zh: '遇到训练时没见过的物体，语言模型能否根据触觉视频判断硬度？我冻结各编码器的参数，用同一个语言模型评估它们对新物体的泛化能力。在 PhysiCLeAR 上的零样本迁移测试中，通用视觉编码器的平均表现优于所测的专用触觉编码器。',
    },
    highlights: [
      { en: 'Built a pipeline for tactile question answering that pairs different vision encoders with the same language model to infer physical properties such as hardness from video.', zh: '搭建触觉问答系统，将不同的视觉编码器分别接入同一个语言模型，根据视频推断物体的硬度等物理属性。' },
      { en: 'Evaluated how well CLIP, DINOv2, SigLIP2, and tactile encoders generalized to unseen objects under different forms of supervision.', zh: '在不同监督方式下，评估 CLIP、DINOv2、SigLIP2 和触觉编码器对训练时未见物体的泛化能力。' },
      { en: 'Studied zero-shot transfer to PhysiCLeAR, where general-purpose vision encoders outperformed a dedicated tactile encoder on average.', zh: '在 PhysiCLeAR 数据集上的零样本迁移测试中，通用视觉编码器的平均表现优于所测的专用触觉编码器。' },
    ],
  },
  {
    id: 'quadrotor',
    title: { en: 'Nonlinear Quadrotor Control and Robustness Analysis', zh: '四旋翼非线性控制与鲁棒性分析' },
    cardTitle: { en: 'Quadrotor Trajectory Tracking', zh: '四旋翼轨迹跟踪' },
    category: 'Course', period: '2025.01 – 2025.05',
    org: { en: 'University of Pennsylvania', zh: '宾夕法尼亚大学' },
    details: [],
    description: {
      en: 'Implemented geometric attitude control and cascaded position control, and evaluated tracking robustness under inertia perturbations and wind disturbances.',
      zh: '实现了几何姿态控制和级联位置控制，并评估了惯量扰动和风扰动下轨迹跟踪的鲁棒性。',
    },
    highlights: [
      { en: 'Implemented geometric attitude control and cascaded position control for a six-degree-of-freedom quadrotor. Tested polynomial trajectory tracking under inertia perturbations and wind disturbances.', zh: '为六自由度四旋翼实现几何姿态控制和级联位置控制，测试惯量扰动和风扰动下的多项式轨迹跟踪性能。' },
    ],
  },
  {
    id: 'beamng-ltv-mpc',
    title: { en: 'Frenet LTV-MPC vs. Nonlinear SQP in BeamNG.tech (100 Hz)', zh: 'BeamNG.tech 中的 Frenet LTV-MPC 与非线性 SQP 对比（100 Hz）' },
    cardTitle: { en: 'Vehicle Path Tracking in BeamNG.tech', zh: 'BeamNG.tech 中的车辆路径跟踪' },
    category: 'Independent', period: '2026.02 – 2026.03',
    description: {
      en: 'Compared Frenet-frame LTV-MPC and SQP-based nonlinear MPC for high-speed path tracking under a 10 ms control budget.',
      zh: '在每周期 10 ms 的控制预算下，比较了 Frenet 坐标系下的 LTV-MPC 与基于 SQP 的非线性 MPC 在高速路径跟踪中的表现。',
    },
    url: 'https://github.com/MuX2001/BeamNG-LTV-MPC',
  },
]

// Homepage selections follow the order in projects, independent of dates.
export const pinnedProjects = projects.filter(p => p.pinned)

// The Projects page sorts by work period, independently of publication dates and CV order.
const newestFirst = [...projects].sort((a, b) => {
  const [startA, endA = startA] = a.period.split(' – ')
  const [startB, endB = startB] = b.period.split(' – ')
  if (endA === endB) return startB.localeCompare(startA)
  if (endA === 'Present') return -1
  if (endB === 'Present') return 1
  return endB.localeCompare(endA)
})

export const featuredProjects = newestFirst.filter(p => p.featured)
export const otherProjects = newestFirst.filter(p => !p.featured)

export interface Repository {
  name: string
  description: string
  url: string
  language?: string
  stars?: number
}
export const repositories: Repository[] = [{
  name: 'mlab-upenn/L2O-MIQP',
  description: 'Code for the hybrid learning-to-optimize framework for mixed-integer QP.',
  url: 'https://github.com/mlab-upenn/L2O-MIQP',
}]
