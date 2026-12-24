/**
 * "The Bittest Lesson" — the research story, in four acts.
 * Text supports inline Markdown: **bold**, *italic*, `code`.
 */
import { gpReport, misqpReport } from './publications.ts'

type Bi = { en: string; zh: string }

export type Figure = 'fork' | 'alignment'
type Paragraph = Bi & { illustration?: Figure }

export interface Act {
  id: string
  kicker: Bi
  title: Bi
  /** A paragraph with a note doubles as its expandable summary. */
  paragraphs: (Paragraph & { note?: Paragraph[] })[]
  report?: { title: string; url: string }
  /** Margin notes shown only in "Unfiltered" mode. */
  notes: Bi[]
}

export const story = {
  title: 'The Bittest Lesson',
  subtitle: {
    en: 'Bits, alien fingers, and finding my way back to continuous control',
    zh: '从比特、外星手指，再回到连续控制',
  },
  teaser: {
    en: 'What 200 binary decisions, a camera in a fingertip, and two lapses in my intuition taught me about robot learning.',
    zh: '200 个二元决策、一颗藏在指尖的摄像头，还有两次出乎意料的实验结果。',
  },
  prologue: {
    en: 'Two papers got me into this field. **MPPI** made me want to control a robot by sampling trajectories in parallel. **OptNet** made me want to put a solver inside a neural network. A few months later, I found myself trying to put a neural network inside a solver.',
    zh: '把我带进这个领域的是两篇论文。读完 **MPPI**，我想用并行轨迹采样来控制机器人。读完 **OptNet**，我想把求解器塞进神经网络。几个月后，我发现自己正忙着把神经网络塞进求解器。',
  },
}

export const acts: Act[] = [
  {
    id: 'act-1',
    kicker: { en: 'Act I · The ρM² Awakening', zh: '第一幕 · ρM² 给我上了一课' },
    title: {
      en: 'Watching a Solver Twitch',
      zh: '轨迹怎么抖起来了？',
    },
    paragraphs: [
      {
        en: 'My first real fight with numerical optimization involved an augmented Lagrangian solver (AL-iLQR) and Big-M constraints. I’d made M big enough to switch off a constraint. Then I went and squared it in the penalty. The outer loop crawled. As I cranked up the penalty ρ, terms on the scale of ρM² made the problem increasingly ill-conditioned. Even in `float64`, the trajectories on my screen looked like a plate of twitching spaghetti.',
        zh: '我第一次跟数值优化正面交手，是用增广拉格朗日 iLQR（AL-iLQR）处理 Big-M 约束。写约束时，我光顾着琢磨 M 得多大才能把约束「关掉」，没怎么想过它在罚项里还得平方。外层迭代时，约束残差降得太慢，我就把惩罚系数 ρ 往上调。我越调，罚项里的 ρM² 就越大，数值条件也越差。即使用了 `float64`，屏幕上的轨迹还是像一盘抖个不停的意大利面。',
      },
      {
        en: 'I switched to **trust-region MISQP**. With a coding agent doing a lot of the typing, I put trust-region updates, rollbacks, and feasibility restoration into one enormous file. Then one day I watched a trajectory settle neatly along the edge of an obstacle in just a few iterations. For about a week I felt like a tech-priest. *Technologia!*',
        zh: '我改用**信赖域 MISQP**。试探步没通过，就保留原解，缩小信赖域。这些逻辑连同可行性恢复，全被我塞进了一个大文件里。说实话，不少代码是 AI 编程助手写的。有一天，只迭代了几次，轨迹就稳稳地贴着障碍物边缘绕了过去。那一周我都觉得自己是个机械神甫。',
      },
      {
        en: 'That one plot was a terrible benchmark. I could see where the robot went, but I couldn’t tell which part of the solver deserved the credit.',
        zh: '不过，光凭一张轨迹图就给求解器打分，实在有点离谱。机器人怎么走的，我看得一清二楚。求解器里哪一部分立了功，我却说不上来。',
      },
    ],
    notes: [
      { en: '*Technologia! Technologia!*', zh: '*Technologia! Technologia!*' },
      { en: 'The solver is one eldritch 1,000-line file. It works. Please don’t look at it directly.', zh: '求解器是一件克苏鲁风格的单文件艺术品。一千多行，能跑，请勿直视。' },
    ],
  },
  {
    id: 'act-2',
    kicker: { en: 'Act II · The Bittest Lesson', zh: '第二幕 · 比特的教训' },
    title: { en: 'Who Changed the Plan?', zh: '到底是谁改了计划？' },
    paragraphs: [
      {
        en: 'I should back up. Before MISQP, I worked on Hybrid L2O (**L4DC 2026**). For each navigation problem, our network predicted integer decisions from the starting state and goal. A differentiable QP solved for the continuous variables. Someone at a meeting stumped me. *When is it worth paying for all that data and training?*',
        zh: '把时间拨回到做 MISQP 之前。我们做 Hybrid L2O（**L4DC 2026**）时，每个导航问题都从头算起。网络根据初始状态和目标位置预测整数决策，再由可微 QP 求出连续变量。有次开会，有人一句话就把我问住了：*「花这么多力气采数据、训网络，什么时候才值得？」*',
      },
      {
        en: 'I spent the next few months trying to answer that with L2O-MISQP. Five obstacles, four faces each, ten steps ahead. That gave me 200 binary decisions to predict at every control step.',
        zh: '接下来几个月，我带着这个问题做起了 L2O-MISQP。五个障碍物，每个四条边，往前规划十步。算下来，每个控制周期都得预测 200 个二元决策。',
      },
      {
        en: 'With model predictive control (MPC), I replanned every 0.1 s. Nine of the ten steps were still ahead of the robot. I could shift the plan forward and repeat the last step. *Which bits actually needed changing?*',
        zh: '可到了闭环里，模型预测控制器（MPC）每隔 0.1 秒就得重新规划。上一轮规划了十步，机器人只走了第一步。把剩下的九步依次前移，复制最后一步补齐序列，*这 200 个比特里，究竟还有哪几个需要改？*',
      },
      {
        en: 'Then I checked how often my controller actually used the network’s updates.',
        zh: '后来我翻了翻日志，想看看控制器到底采纳过几次网络提出的修改。',
      },
      {
        en: 'Across 2,000 closed-loop scenarios, the answer after initialization was **zero**.',
        zh: '2,000 个闭环场景，初始化后**一次也没有**。',
      },
      {
        en: 'In these runs, my change detector blocked every edit the network proposed. One controller kept those bits fixed. In the other, the optimizer could revise them, and it did so thousands of times.',
        zh: '变化检测器按组估计这些比特需要修改的概率，达到 50% 才放行网络的建议。这组实验里，没一组过线。于是，两版控制器都用各自平移后的旧计划作初值。一版锁定了这 200 个比特，另一版允许求解器自己改。求解器还真改了几千次。',
        illustration: 'fork',
      },
      {
        en: 'I’d measured the cost of letting the optimizer reconsider. How much time had learning saved me? I still owed that researcher an answer. With a nod to Sutton’s *Bitter Lesson*, I call mine **The Bittest Lesson**.',
        zh: '让求解器改主意要多花多少时间，我算出来了。可这笔账里还没算网络推理的开销。学习到底帮我省了多少时间？会上那个问题，我还欠一个答案。借用 Sutton 的《苦涩的教训》，我给这一课取名 **The Bittest Lesson**。',
      },
    ],
    report: { title: misqpReport.title, url: misqpReport.links[0].url },
    notes: [
      { en: 'How often did anyone listen to the predictor?', zh: '预测器说了那么多，到底有几次听了它的？' },
      { en: 'Solver → network → solver. The network is the filling.', zh: '求解器 → 网络 → 求解器。网络是夹心。' },
      {
        en: '**That Time I Got Reincarnated in Another World, Proved P\u00a0=\u00a0NP, and Still Lost to a Warm Start**\n\nThe algorithm runs in polynomial time. Unfortunately, the polynomial is *n*⁴⁷.',
        zh: '**《关于我转生异世界证明了 P\u00a0=\u00a0NP，回来却还是跑不过上一帧的自己这件事》**\n\n算法确实是多项式时间的。可惜这个多项式是 *n*⁴⁷。',
      },
    ],
  },
  {
    id: 'act-3',
    kicker: { en: 'Act III · Alien Fingers', zh: '第三幕 · 手指长眼的外星人' },
    title: { en: 'Which One Feels Harder?', zh: '哪个摸起来更硬？' },
    paragraphs: [
      {
        en: 'An optical tactile sensor can be as simple as a camera looking at a piece of silicone from behind. We’re putting eyeballs in robots’ fingertips. Aliens.',
        zh: '在一块硅胶背后放颗摄像头，就能做出一个简单的光学触觉传感器。仔细一想，我们这是在造手指上长眼睛的机器人。活脱脱的外星人。',
      },
      {
        en: 'At NEBULIS Lab, I wanted a language model to tell which of two objects felt harder. If the sensor produces images, how much do I gain from an encoder trained specifically for touch?',
        zh: '在 NEBULIS Lab，我想让语言模型判断两个物体哪个更硬。既然指尖传回来的是图像，专门为触觉训练的编码器能比通用视觉编码器多看出什么？',
      },
      {
        en: 'I swapped encoders on the same language model. In one zero-shot test on PhysiCLeAR, the general-purpose vision encoders did better on average than the tactile one. Now I’m trying to understand when tactile pretraining actually helps, and how much that depends on the objects and labeled data available to us.',
        zh: '我给同一个语言模型换了几种编码器。在 PhysiCLeAR 的零样本迁移测试中，通用视觉编码器的平均表现比我测试的专用触觉编码器还好。我现在正琢磨，触觉预训练究竟什么时候能帮上忙？数据集里的物体类别分布和标注规模，又会在多大程度上左右答案？',
      },
    ],
    notes: [
      { en: 'Visuo-tactile sensing, or a camera staring at silicone from behind.', zh: '「闭上眼睛，凭手感判断。」这下连手感也没了。' },
      { en: 'Robot arms get matching uniforms. Every fingertip gets its own custom skin.', zh: '机械臂穿统一制服，指尖却个个有定制皮肤。' },
    ],
  },
  {
    id: 'act-4',
    kicker: { en: 'Act IV · Coming Home to Continuous Control', zh: '第四幕 · 回到连续控制' },
    title: { en: 'What Can the Car Already Tell Me?', zh: '车自己已经告诉了我什么？' },
    paragraphs: [
      {
        en: 'I revisited **RoboRacer**, an earlier project, with a question I wish I’d asked sooner. *Before I ask a model to learn something, how much can I already work out from the last plan or the current measurement?*',
        zh: '回头看早先做的 **RoboRacer**，我真希望当时就问过自己：*在让模型去学之前，光靠上一步的计划或眼前的测量值，我能先算出多少？*',
      },
      {
        en: 'Even when the car slid through a turn, my kinematic model assumed it went wherever its nose pointed. I trained a Gaussian process (GP) to correct that error. Yet two of its inputs, measured sideslip and yaw rate, already told me which way the car was moving and how fast it was turning.',
        zh: '赛车侧滑过弯时，我的运动学模型还认定车头朝哪儿，车就往哪儿走。我训练了一个高斯过程（GP）来修正这个误差。可我喂给它的实测侧偏角和横摆角速度，已经告诉了我车实际往哪儿走、车头转得有多快。',
      },
      {
        en: 'I replayed two simulated drives and calculated the correction directly from those same measurements. On both drives, the position RMSE at 0.1 s was about half the GP’s.',
        zh: '我回放了两段仿真轨迹，用同样的测量值直接算出修正量。预测 0.1 秒后的位置时，两段轨迹上的均方根误差（RMSE）都只有 GP 的一半左右。',
      },
      {
        en: 'I’d also trained the GP to correct one prediction and then added its correction to a different one.',
        zh: '我还干了件怪事。训练时让 GP 修正匀速外推的结果，预测时却换了基线，把修正量加到了 RK4 的积分结果上。',
        note: [
          {
            en: 'I went back to the subtraction I’d used to make the training labels. I took the car’s average rate of change in pose over 0.1 s and subtracted the initial rate from my kinematic single-track model (KS). At prediction time, I added the GP correction to a position that RK4 had already carried partway around the bend.',
            zh: '我回头看了看做训练标签时的那道减法。我用车在这 0.1 秒内的位姿平均变化率，减去运动学单轨模型（KS）在这一步开始时给出的瞬时变化率。可到了预测时，还没加上 GP 的修正量，RK4 就已经把这段时间里车身转向带来的位移算进去了。',
            illustration: 'alignment',
          },
          {
            en: 'What if the GP got its target exactly right? With my original update, I’d still be about 17 cm off to the right in this turn.',
            zh: '假如 GP 把目标值猜得分毫不差呢？照我原来的加法，图里这一步算出来的位置还是会往右偏约 17 厘米。',
          },
        ],
      },
      {
        en: 'I left the trained GP alone and added back the same initial velocity I’d subtracted to make the labels. One-step position RMSE fell on both drives, though the original update was more accurate at small sideslip.',
        zh: '我没动训练好的 GP。做标签时减掉的是当前预测步的初速度，我就把它加回去，再算车会走到哪儿。两段回放的单步位置 RMSE 都降了，不过侧偏角小时，原来的更新方式反而更准。',
      },
      {
        en: 'Would a better prediction have helped MPPI choose a better moment to brake? The replay only contains the commands the car actually received.',
        zh: '预测更准了，MPPI 就能选到更好的刹车时机吗？光靠回放还答不上来。日志里只有当时实际执行的指令。',
      },
      {
        en: 'The way we teach robots to act will keep changing. But a car entering a corner will still have a limited amount of grip, imperfect knowledge of the road, and a fraction of a second to decide how much to brake and steer.',
        zh: '我们教机器人做决策的方式会一直变。可车到弯前，轮胎的抓地力依然有限，前方路面的附着条件也很难摸准。刹车踩多重，方向打多少，车得在零点几秒内做出决定。',
      },
      {
        en: 'I love that the limit on grip fits into a trajectory optimization problem as an inequality. Overestimate it and the car can run wide. I want to work out what the physics tells me, learn what’s missing, and ultimately test those decisions on a real vehicle.',
        zh: '在轨迹优化里，抓地力的极限可以写成一条不等式。高估了它，车就可能拐不过弯。我想弄清楚，靠物理规律能推算到哪一步，还有哪些得靠学习来补。最终，我希望能在实车上检验这一脚刹车、这一下转向选得好不好。',
      },
      {
        en: 'That’s what keeps bringing me back to control.',
        zh: '这就是我总会回到控制的原因。',
      },
    ],
    report: { title: gpReport.title, url: gpReport.links[0].url },
    notes: [
      { en: 'KKT is still my best friend.', zh: 'KKT 依然是我最好的朋友。' },
      { en: 'I still make electronic music. A −24 dB/oct filter on a sawtooth wave is my other favorite way to smooth things out.', zh: '我还在做电子乐。拿 −24 dB/oct 的滤波器磨一磨锯齿波，是我喜欢的另一种平滑处理。' },
    ],
  },
]
