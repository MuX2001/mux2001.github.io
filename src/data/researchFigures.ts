import type { LocalizedText } from './site'
import { models } from './measurements.ts'

export type Study = 'misqp' | 'hybrid' | 'vehicle'
export interface Illustration {
  label: LocalizedText
  caption?: LocalizedText
  description: LocalizedText
}

// L2O-MISQP, Fig. 1, Algorithm 2, §§3–4, App. B.2. The diagram is the
// deployed policy. The unmasked training QP is a separate path in Fig. 1.
export const methods: Record<Study, Illustration> = {
  misqp: {
    label: { en: 'Replanning after initialization', zh: '初始化后的滚动规划' },
    description: {
      en: 'Roll out shifted controls from the measurement. Change probabilities condition a bidirectional LSTM and select between proposed and shifted binary groups. One trust-region SQP step either fixes the selected plan or permits penalized changes.',
      zh: '从实测状态出发，沿平移后的控制序列预测。变化概率既输入双向 LSTM，又决定各组采用新提案还是原计划。一步信赖域 SQP 可固定门控后的整数，也可允许修改并施加惩罚。',
    },
    caption: {
      en: 'At each update, the optimizer either fixes the gated integer plan or pays a penalty to revise it.',
      zh: '每次重新规划时，优化器可以固定门控选出的整数计划，也可以付出一定代价修改它。',
    },
  },
  // Le, Xie & Mangharam, Fig. 1(c), Remark 1, Eqs. 9–10, 16, §4 and App. B.1.
  hybrid: {
    label: { en: 'Hybrid training for robot navigation', zh: '机器人导航的混合训练' },
    description: {
      en: 'Schematic navigation example. State and goal feed the multilayer perceptron and the differentiable QP. The QP fixes the predicted integers and penalizes slack. Training combines imitation with cost and constraint violations. Backpropagation uses implicit QP derivatives and a surrogate for discrete prediction.',
      zh: '导航示意图。状态和目标同时输入多层感知机和可微 QP。QP 固定预测的整数并惩罚松弛量。训练结合模仿损失、目标值和约束违反量，通过 QP 隐式求导和离散预测的替代梯度反向传播。',
    },
  },
  // RoboRacer report, Fig. 2, Eqs. 4 and 6 (KS + GP).
  vehicle: {
    label: { en: 'One vehicle prediction interval', zh: '单个预测区间的车辆状态更新' },
    description: {
      en: 'The kinematic single-track model takes five 0.02 s RK4 substeps. Three independent SVGPs predict pose-rate residuals at the start of the interval. Each training target is the observed mean pose rate minus the initial rate from the kinematic model.',
      zh: '运动学单轨模型用 RK4 积分五个子步，每步 0.02 秒。三个独立的 SVGP 在区间起点预测位姿变化率残差。训练目标是区间内观测到的平均位姿变化率减去运动学模型在起点给出的变化率。',
    },
  },
}

// Section 5.6, Eq. 14. Only the +90° sample pair is available per input.
export const rotationTest: Illustration = {
  label: { en: 'Rotation test', zh: '旋转测试' },
  description: {
    en: 'At 230.4 s on trajectory A, rotate the position and heading by 90 degrees with the same internal state and commands. Both scenes are centered on the car. The GP velocity correction misses the expected rotated tip.',
    zh: '轨迹 A 第 230.4 秒，位置和航向逆时针旋转 90°，内部状态与指令保持不变。两图均以车辆为中心。GP 速度修正向量与预期旋转后的向量不一致。',
  },
  caption: {
    en: 'Rotating the world frame should rotate the velocity correction by the same angle. The fitted GP misses the expected direction and magnitude.',
    zh: '世界坐标系旋转时，速度修正向量应随之旋转相同角度。拟合得到的 GP 在方向和大小上都出现了偏差。',
  },
}

// Vehicle report, Table 2. Compute reductions from the source values in metres.
const [a,b] = models[1].errors.map(([ksGp],i) => Math.round(100*(1-models[2].errors[i][0]/ksGp)))
const horizonCaption = {
  en: 'Alignment reduced RMSE at all 20 horizons with the GP held fixed. Each horizon uses the same 2,981 starts on A and 981 on B.',
  zh: '固定 GP 并对齐更新后，全部 20 个预测时域的 RMSE 均降低。各时域使用相同的起点，轨迹 A 有 2,981 个，轨迹 B 有 981 个。',
}

export const results = {
  tradeoff: {
    label: { en: 'Time vs. cost', zh: '耗时与代价' },
    description: {
      en: 'Mean recorded time per update and mean executed cost gap. The fixed QP is fastest. Guided MIQP has the smallest mean gap. Each run has its own TR-MISQP baseline.',
      zh: '比较平均单步计时和平均执行代价差。固定整数的 QP 最快，引导式 MIQP 的平均代价差最小。两次实验各自配对 TR-MISQP 基线。',
    },
    caption: {
      en: 'Fixed QP took less time per update. Guided MIQP achieved a smaller mean executed cost gap.',
      zh: '固定整数的 QP 单步耗时更短，允许重新优化整数的引导式 MIQP 平均执行代价差更小。',
    },
  },
  quality: {
    label: { en: 'Solution quality', zh: '解的质量' },
    description: {
      en: 'Continuous and integer-only constraint violation rates and approximate optimality gap quartiles for three training methods. In robot navigation, the continuous violation rate fell from 71.7% with supervised learning to 8.0% with hybrid training.',
      zh: '比较三种训练方法的连续约束和纯整数约束违反率，以及最优性差距的近似四分位数。导航任务中，连续约束违反率从纯监督学习的 71.7% 降至混合训练的 8.0%。',
    },
    caption: {
      en: 'Hybrid training reduced continuous violations in navigation and integer violations in storage relative to imitation alone. On both tasks its median optimality gap fell between the two alternatives.',
      zh: '与纯监督学习相比，混合训练降低了导航任务中含连续变量约束的违反率，也降低了储能任务中纯整数约束的违反率。两个任务中，最优性差距的中位数都介于另外两种方法之间。',
    },
  },
  runtime: {
    label: { en: 'Runtime', zh: '耗时' },
    description: {
      en: 'Mean and standard deviation of solve time. Gurobi and L2O averaged 69.49 and 7.55 ms on robot navigation, and 15.40 and 1.31 ms on thermal energy storage.',
      zh: '求解时间的均值与标准差。机器人导航中 Gurobi 和 L2O 平均耗时分别为 69.49 和 7.55 ms，热储能中分别为 15.40 和 1.31 ms。',
    },
    caption: {
      en: 'Neural inference and the relaxed QP together took less time on average than the full MIQP solve. The paper reports one L2O timing for the shared architecture.',
      zh: '网络推理和松弛 QP 求解的平均总耗时低于直接求解 MIQP。论文为三种训练方式共用的 L2O 架构报告了一组计时结果。',
    },
  },
  step: {
    label: { en: 'One step', zh: '单步误差' },
    description: {
      en: 'One-step position RMSE on two simulated trajectories. The analytical reference has the smallest error on both.',
      zh: '两段仿真轨迹的单步位置 RMSE。两段轨迹上解析参考模型的误差均最小。',
    },
    caption: {
      en: `Aligning the update with the training target reduced position RMSE by ${a}% on A and ${b}% on B without retraining the GP.`,
      zh: `无需重新训练 GP，将更新方式与训练目标对齐后，轨迹 A 和 B 的位置 RMSE 分别降低了 ${a}% 和 ${b}%。`,
    },
  },
  position: {
    label: { en: 'Position curve', zh: '位置误差曲线' },
    description: {
      en: 'Position RMSE in metres for four predictors over 0.1 to 2 seconds of offline simulation replay.',
      zh: '离线回放仿真轨迹时，四种预测器在 0.1 至 2 秒内的位置 RMSE，单位为米。',
    },
    caption: horizonCaption,
  },
  heading: {
    label: { en: 'Heading curve', zh: '航向误差曲线' },
    description: {
      en: 'Heading RMSE in radians for four predictors over 0.1 to 2 seconds of offline simulation replay.',
      zh: '离线回放仿真轨迹时，四种预测器在 0.1 至 2 秒内的航向 RMSE，单位为弧度。',
    },
    caption: horizonCaption,
  },
} satisfies Record<string, Illustration>

export type Result = keyof typeof results
export const comparisons: Record<Study, Result[]> = {
  misqp: ['tradeoff'],
  hybrid: ['quality', 'runtime'],
  vehicle: ['step', 'position', 'heading'],
}
