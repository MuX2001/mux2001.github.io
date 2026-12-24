import type { Study } from './researchFigures'
import type { LocalizedText } from './site'

type Bilingual = { en: string; zh: string }

interface LegendItem {
  mark: 'green' | 'charcoal' | 'dashed' | 'dots' | 'goal'
  label: LocalizedText
}

export interface ProjectView {
  label: Bilingual
  image: string
  video?: string
  samplePeriodMs?: number
  alt: Bilingual
  caption: Bilingual
  legend: LegendItem[]
}

const navigation = '/assets/projects/l2o-misqp'
const racing = '/assets/projects/gp-mppi'

const modeB: LegendItem = { mark: 'green', label: { en: 'B · Refined', zh: 'B · 重新优化' } }
const modeA: LegendItem = { mark: 'dashed', label: { en: 'A · Fixed', zh: 'A · 固定决策' } }

export const horizonView: ProjectView = {
  label: { en: 'Horizon', zh: '预测时域' },
  image: navigation + '/horizon.svg',
  alt: {
    en: 'The path ends at the robot’s current pose. Ten planned positions continue past the next square obstacle.',
    zh: '已执行轨迹止于机器人当前位置，十个规划点沿下一个方形障碍物的上方延伸。',
  },
  caption: {
    en: 'At 2.4 s, the controller plans ten steps ahead. The robot executes just the first step before replanning.',
    zh: '在 2.4 秒时，控制器向前规划十步。机器人只执行第一步，随后就会重新规划。',
  },
  legend: [
    { mark: 'green', label: { en: 'Executed', zh: '已执行轨迹' } },
    { mark: 'dots', label: { en: 'Next 1 s · planned', zh: '未来 1 秒的规划' } },
  ],
}

// The three views show different trials (seeds 1728, 1127, and 35).
const navigationViews: ProjectView[] = [
  {
    label: { en: 'Paths', zh: '绕行路径' },
    image: navigation + '/teaser.svg',
    samplePeriodMs: 100,
    alt: {
      en: 'Three recorded paths start together. Guided MIQP goes above the first square obstacle. Fixed QP and TR-MISQP pass below it. The goal is beyond all three paths.',
      zh: '三条实测轨迹起点相同。引导式 MIQP 从首个方形障碍物上方绕行，固定整数 QP 和 TR-MISQP 从下方绕行。三条轨迹均未到达目标。',
    },
    caption: {
      en: 'All three controllers steer toward the same goal around square obstacles. The replay shows 3 s of executed motion.',
      zh: '三个控制器从同一起点出发，绕开方形障碍物，朝同一目标前进。回放展示了 3 秒内实际执行的轨迹。',
    },
    legend: [modeB, { mark: 'charcoal', label: 'TR-MISQP' }, modeA],
  },
  {
    label: { en: 'Full map', zh: '完整地图' },
    image: navigation + '/map.svg',
    samplePeriodMs: 100,
    alt: {
      en: 'Five square obstacles separate the two short paths from a target on the right.',
      zh: '地图上有五个方形障碍物，两条轨迹的终点都与右侧的目标相距较远。',
    },
    caption: {
      en: 'In the trial from Fig. 2b, both paths stop at the 3 s time limit with the goal still ahead.',
      zh: '报告图 2b 所示的场景中，实验在 3 秒时结束，两条路径都还没有到达目标。',
    },
    legend: [modeB, modeA, { mark: 'goal', label: { en: 'Goal', zh: '目标' } }],
  },
]

const forecastLegend: LegendItem[] = [
  { mark: 'green', label: { en: 'Recorded', zh: '仿真记录' } },
  { mark: 'charcoal', label: 'KS + GP' },
  { mark: 'dashed', label: 'KS' },
]

export const sideslipView: ProjectView = {
  label: { en: 'Sideslip', zh: '侧偏角' },
  image: racing + '/sideslip.svg',
  alt: {
    en: 'The velocity vector points 20.2° to the left of the car’s heading. The arc marks sideslip β.',
    zh: '速度向量相对车头向左偏转 20.2°，圆弧标出侧偏角 β。',
  },
  caption: {
    en: 'At 230.5 s on trajectory A, the car moves 20.2° to the left of its heading. The angle between the arrows is sideslip β.',
    zh: '轨迹 A 的第 230.5 秒，车辆的运动方向相对车头向左偏了 20.2°。两支箭头的夹角就是侧偏角 β。',
  },
  legend: [
    { mark: 'green', label: { en: 'Velocity', zh: '速度方向' } },
    { mark: 'dashed', label: { en: 'Body heading', zh: '车身航向' } },
  ],
}

const roboRacerViews: ProjectView[] = [
  {
    label: { en: 'Replay', zh: '回放' },
    image: racing + '/poster.webp',
    video: racing + '/replay.mp4',
    alt: {
      en: 'The car follows the recorded Spa turn. From the same start, the 2 s endpoint errors are 25.0 m for KS and 9.0 m for KS + GP.',
      zh: '车辆沿 Spa 仿真记录过弯。从同一起点预测 2 秒后，KS 的终点误差为 25.0 米，KS + GP 为 9.0 米。',
    },
    caption: {
      en: 'The car follows the recording. From the same pose and commands, KS and KS + GP predict 2 s offline. Lines connect each forecast to the recorded endpoint.',
      zh: '车辆沿仿真记录行驶。KS 和 KS + GP 从同一位姿出发，按相同指令离线预测 2 秒。细线连接预测终点与记录终点。',
    },
    legend: [
      forecastLegend[0],
      { mark: 'charcoal', label: { en: 'KS + GP (corrected)', zh: 'KS + GP（修正）' } },
      { mark: 'dashed', label: { en: 'KS (nominal)', zh: 'KS（标称）' } },
    ],
  },
  {
    label: { en: 'Spa bend', zh: 'Spa 弯道' },
    image: racing + '/teaser.svg',
    alt: {
      en: 'At a Spa bend, the recorded path turns less sharply than both two-second forecasts from the same pose.',
      zh: '在 Spa 弯道，同一起点出发的两条预测轨迹都比仿真记录转得更急。',
    },
    caption: {
      en: 'RoboRacer at Spa. The kinematic single-track model (KS) and KS + GP use the same recorded commands for a 2 s offline forecast.',
      zh: 'RoboRacer 在 Spa 过弯时，运动学单轨模型（KS）和 KS + GP 用同一组记录指令离线预测未来 2 秒的轨迹。',
    },
    legend: forecastLegend,
  },
  {
    label: { en: 'Circuit', zh: '赛道' },
    image: racing + '/circuit.svg',
    alt: {
      en: 'A marker on the Spa circuit locates the enlarged turn where the forecasts change order.',
      zh: '左侧 Spa 赛道标出了右侧弯道的位置，两种模型的预测误差在该弯道发生反转。',
    },
    caption: {
      en: 'On this turn from trajectory B (Fig. 6b), KS + GP is closer to the recording after 1 s. KS is closer after 2 s.',
      zh: '在轨迹 B 的这处弯道（报告图 6b），预测 1 秒时 KS + GP 更接近记录位置，预测 2 秒时则是 KS 更接近。',
    },
    legend: forecastLegend,
  },
]

export type ProjectTab = { label: Bilingual } & (
  | { kind: 'media'; views: ProjectView[] }
  | { kind: 'method' | 'results'; study: Study }
)

function gallery(study: Study, views?: ProjectView[]): ProjectTab[] {
  const tabs: ProjectTab[] = [
    { kind: 'method', study, label: { en: 'Method', zh: '方法' } },
    { kind: 'results', study, label: { en: 'Results', zh: '结果' } },
  ]
  if (views) tabs.push({ kind: 'media', views, label: { en: 'Demo', zh: '演示' } })
  return tabs
}

export const misqpTabs = gallery('misqp', [...navigationViews, horizonView])
export const hybridTabs = gallery('hybrid')
export const vehicleTabs = gallery('vehicle', [...roboRacerViews, sideslipView])
