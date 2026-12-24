// L2O-MISQP Tables 2–3. TR and MINLP episode costs match across runs
// (§6.4), but timings differ. Keep the two measured baseline times.
export const runs = [
  { name: 'A', time: 3.395, gap: 5.9091, baseline: 5.439 },
  { name: 'B', time: 8.370, gap: 0.3690, baseline: 5.463 },
]
export const baselineGap = 0.7198

// PMLR 331, Le et al. Figs. 2–3 (validation violation rates in %).
// Gap quartiles are for drawing only, digitized from the PDF box edges
// and median strokes, calibrated against the 0 and 50% gridlines.
export const benchmarks = [
  {
    name: { en: 'Robot navigation', zh: '机器人导航' },
    continuous: [71.7, 0.6, 8.0], integer: [0.1, 0.0, 0.0],
    quartiles: [[0, 0.003, 0.241], [11.817, 33.034, 52.395], [1.998, 6.205, 11.721]],
    // Table 1, mean and standard deviation (ms), Gurobi then L2O.
    timing: [[69.49, 19.06], [7.55, 1.31]],
  },
  {
    name: { en: 'Thermal energy storage', zh: '热储能' },
    continuous: [4.8, 11.0, 5.6], integer: [5.7, 0.0, 1.1],
    quartiles: [[0.006, 0.035, 0.106], [3.423, 11.734, 33.589], [0.046, 0.560, 3.683]],
    timing: [[15.40, 8.61], [1.31, 0.39]],
  },
]
export const training = [
  { en: 'Supervised', zh: '纯监督' },
  { en: 'Self-supervised', zh: '自监督' },
  { en: 'Hybrid', zh: '混合训练' },
]

// Vehicle report, Table 2 (all transitions, unlike the fixed starts in Fig. 5).
// Each pair is [position in m, wrapped heading in rad].
export const models = [
  { name: 'KS', stroke: 'ink', dash: '6 3', errors: [[0.22310, 0.01618], [0.33515, 0.02903]] },
  { name: 'KS + GP', stroke: 'green', dash: '', errors: [[0.07187, 0.01243], [0.13496, 0.01852]] },
  { name: { en: 'Aligned GP', zh: '对齐更新的 GP' }, stroke: 'ochre', dash: '2 2', errors: [[0.05813, 0.01140], [0.11558, 0.01592]] },
  { name: { en: 'Analytical reference', zh: '解析参考模型' }, stroke: 'gray', dash: '7 2 1 2', errors: [[0.03655, 0.00796], [0.06115, 0.00849]] },
]
export const rotations = [-90, -30, 30, 90, 180]

// Vehicle report §5.6, Eq. 14. Re-evaluation of the archived posterior at
// trajectory A, 230.4 s. Components in world axes (m/s, m/s, rad/s).
export const turn = {
  heading: 0.7647595405578613,
  mean: [-3.368149076467214, 2.372996894269534, 0.14629711673684465],
  rotated: [-3.352274981853721, -1.700274305595059, 0.09449402368480984],
}

// Story: A, 230.6 s. Displacements in metres in initial body axes,
// relative to the initial-rate endpoint. See Eqs. 4, 8–10.
export const transition = {
  excess: [-0.0006006000585102034, -0.16625060837632558],
  correction: [-0.06907332705013292, 0.6957033359655845],
  observed: [-0.11864894933240044, 0.7827082868839862],
}
