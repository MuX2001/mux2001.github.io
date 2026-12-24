import { site, type LocalizedText } from './site.ts'

export interface Education {
  period: string
  school: LocalizedText
  degree: LocalizedText
  gpa: string
  coursework?: LocalizedText
}

export interface Position {
  period: string
  role: LocalizedText
  org: LocalizedText
  labUrl?: string
  advisor?: string
  projectId?: string
  highlights?: LocalizedText[]
}

const penn = { en: 'University of Pennsylvania', zh: '宾夕法尼亚大学' }

export const cv: {
  pdf: string | null
  education: Education[]
  research: Position[]
  selectedProjectIds: string[]
  other: Position[]
  skills: { label: LocalizedText; items: string }[]
} = {
  pdf: '/assets/CV.pdf',
  education: [
    {
      period: '2024.01 – 2025.05',
      school: penn,
      degree: { en: 'M.S.E. in Electrical Engineering', zh: '电气工程硕士（M.S.E.）' },
      gpa: '3.78/4.0',
      coursework: {
        en: 'Selected coursework in advanced robotics, convex optimization, robot learning, and autonomous racing.',
        zh: '主要课程包括高等机器人学、凸优化、机器人学习与自主赛车。',
      },
    },
    {
      period: '2019.09 – 2023.06',
      school: { en: 'Zhejiang University', zh: '浙江大学' },
      degree: { en: 'B.Eng. in Electrical Engineering, dual degree with UIUC', zh: '电气工程学士（B.Eng.），与 UIUC 联合培养双学位' },
      gpa: '3.56/4.0',
    },
    {
      period: '2019.09 – 2023.06',
      school: { en: 'University of Illinois Urbana-Champaign', zh: '伊利诺伊大学厄巴纳-香槟分校' },
      degree: { en: 'B.S. in Electrical Engineering, dual degree with Zhejiang University', zh: '电气工程学士（B.S.），与浙江大学联合培养双学位' },
      gpa: '3.26/4.0',
    },
  ],
  research: [
    {
      period: '2026.07 – Present',
      ...site.current,
      advisor: 'Ningxin Su',
      projectId: 'tactile-transfer',
    },
    {
      period: '2025.06 – 2026.06',
      role: { en: 'Research Assistant, xLAB (Safe Autonomous Systems Lab)', zh: 'xLAB（Safe Autonomous Systems Lab）研究助理' },
      labUrl: 'https://xlab.upenn.edu/',
      org: penn,
      advisor: 'Rahul Mangharam',
      projectId: 'l2o-miqp',
    },
  ],
  selectedProjectIds: ['f1tenth', 'quadrotor', 'beamng-ltv-mpc'],
  other: [
    {
      period: '2025.01 – 2025.05',
      role: { en: 'Teaching Assistant, Simulation Modeling and Analysis (ESE 5030)', zh: '《仿真建模与分析》（ESE 5030）助教' },
      org: penn,
      highlights: [
        { en: 'Graded assignments and exams on stochastic modeling and simulation for about 80 graduate students.', zh: '为约 80 名研究生批改随机建模与仿真相关的作业和试卷。' },
      ],
    },
    {
      period: '2023.07 – 2023.12',
      role: { en: 'Engineering Intern, Fusion Array Co., Ltd.', zh: 'Fusion Array Co., Ltd. 工程实习生' },
      org: { en: 'Hangzhou, China', zh: '中国杭州' },
      highlights: [
        { en: 'Developed FPGA logic and Verilog testbenches for an analog-to-digital converter test system. Validated high-speed data acquisition under varying operating conditions.', zh: '为模数转换器测试系统开发 FPGA 逻辑与 Verilog 测试平台，验证不同工况下的高速数据采集性能。' },
      ],
    },
  ],
  skills: [
    { label: { en: 'Programming and systems', zh: '编程与系统' }, items: 'Python, C/C++, MATLAB, Verilog, Linux, ROS 2, LaTeX' },
    { label: { en: 'Optimization and learning', zh: '优化与学习' }, items: 'Gurobi, OSQP, cvxpylayers, JAX, PyTorch' },
    { label: { en: 'Simulation', zh: '仿真' }, items: 'MuJoCo, Isaac Sim, OpenAI Gym, BeamNG.tech' },
  ],
}
