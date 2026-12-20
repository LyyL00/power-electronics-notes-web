window.PANELS = window.PANELS || {};
Object.assign(window.PANELS, {

  scr: {
    title: '短路比 SCR',
    tag: '电网强度',
    body: `
<h5>定义</h5>
<p>短路比（Short Circuit Ratio）定义为并网点短路容量与额定直流/交流输送功率之比：</p>
<div class="eq-row"><div class="eq">$$\\mathrm{SCR}=\\frac{S_{sc}}{P_N}=\\frac{U_N^2/X_g}{P_N}\\tag{P-1}$$</div></div>
<p class="small">$U_N$ 为并网点额定电压，$X_g$ 为电网等效电抗（标幺），$P_N$ 为变流器额定功率。</p>

<h5>推导要点</h5>
<ol>
  <li>短路容量 $S_{sc}=U_N^2/X_g$：并网点三相短路时，电网等效电抗上消耗的容量。</li>
  <li>把 $P_N$ 归一化为 1，则 $\\mathrm{SCR}=1/X_g$——<b>SCR 就是电网等效电抗的倒数</b>。</li>
  <li>代入 (0-1)：$P_{\\max}=EU/X=\\mathrm{SCR}\\cdot EU$（标幺下 $E=U=1$ 时 $P_{\\max}=\\mathrm{SCR}$）。</li>
</ol>

<h5>物理解释</h5>
<p>SCR 小 = 电网"软" = 同样的电流注入会把并网点电压顶得更高（电压灵敏度 $\\partial U/\\partial Q$ 大）。它同时压低功率极限、放大 PLL 的等效增益（因为 $v_q\\approx-U\\gamma$ 中的 $U$ 会被电流改变），是弱网难稳的统一根源。</p>
<p class="small">工程惯例：SCR &gt; 3 为强网，2–3 为弱网，&lt; 2 为极弱网（新能源基地经长距离交流送出常见）。</p>`
  },

  hconst: {
    title: '惯量常数 H',
    tag: '量纲：秒',
    body: `
<h5>定义</h5>
<div class="eq-row"><div class="eq">$$H=\\frac{\\tfrac12 J\\omega_0^2}{S_N}\\tag{P-2}$$</div></div>
<p>即"额定转速下储存的动能"除以"额定容量"，量纲为秒。物理含义：<b>额定功率下，转子动能能撑多少秒</b>。</p>

<h5>推导要点</h5>
<ol>
  <li>由 (0-2)，两边除以 $S_N$ 并改用标幺惯量 $M=2H$。</li>
  <li>得 $2H\\dfrac{d\\Delta\\omega}{dt}=P_m-P_e-D\\Delta\\omega$（$\\Delta\\omega$ 为标幺角速度偏差）。</li>
  <li>$H$ 越大，同样的功率不平衡引起的 $d\\Delta\\omega/dt$ 越小——加速越慢，临界切除时间越长。</li>
</ol>

<h5>物理解释</h5>
<p>同步机 $H$ 由转子实打实的质量决定（火电 2–6 s，水电 2–4 s）。构网变流器的 $H$ 是虚拟的，可以任意设大，但代价是：$H$ 越大，功率响应越慢，且与限流、内环带宽的冲突越明显。02 块的 $t_{cc}$–$H$ 曲线就是这条权衡的定量版本。</p>`
  },

  eac: {
    title: '等面积定则',
    tag: '能量视角',
    body: `
<h5>定义</h5>
<p>单机无穷大系统中，故障期间转子积累的动能（<b>加速面积</b>）必须小于等于故障切除后可释放的最大位能（<b>减速面积</b>），系统才能恢复同步。临界条件是两面积相等。</p>

<h5>推导（这是"面积=能量"的来源）</h5>
<p>把 (0-2) 写成 $M\\dfrac{d^2\\delta}{dt^2}=P_m-P_e(\\delta)$，两边乘 $\\dot\\delta$ 并对时间积分：</p>
<div class="eq-row"><div class="eq">$$\\int_{t_0}^{t_1}\\left(M\\ddot\\delta-P_m+P_e\\right)\\dot\\delta\\,dt=\\tfrac12M\\dot\\delta^2\\Big|_{t_0}^{t_1}+\\int_{\\delta_0}^{\\delta_1}\\left(P_e-P_m\\right)d\\delta=0\\tag{P-3}$$</div></div>
<ol>
  <li>左边第一项是动能增量 $\\Delta E_k$，第二项是位能增量（$P_e-P_m$ 对 $\\delta$ 的积分，即 $P\\text{–}\\delta$ 图上两块面积之差）。</li>
  <li>回到同步意味着 $\\dot\\delta=0$，于是 $\\Delta E_k=-\\Delta E_p$：<b>加速面积 = 减速面积</b>。</li>
  <li>把 $\\delta_1=\\delta_{cc}$ 代进去解方程，就得到临界切除角。</li>
</ol>

<h5>物理解释</h5>
<p>面积法的好处是把"解微分方程"降成"算两块面积"，可以在纸上估。局限也很硬：只对单机无穷大（或两机等值）严格成立；多机时"面积"变成多维积分，不再有唯一解——这正是 04 块要处理的事。</p>`
  },

  basin: {
    title: '吸引域',
    tag: '非线性系统',
    body: `
<h5>定义</h5>
<p>稳定平衡点 $x_s$ 的吸引域（region of attraction）是所有这样的初始状态的集合：从它出发的轨线最终收敛到 $x_s$。</p>
<div class="eq-row"><div class="eq">$$\\mathcal{A}(x_s)=\\left\\{x_0\\;\\middle|\\;\\lim_{t\\to\\infty}\\phi(t;x_0)=x_s\\right\\}\\tag{P-4}$$</div></div>

<h5>要点</h5>
<ol>
  <li>线性系统里吸引域是整个平面（只要稳定）；<b>非线性系统的吸引域有边界</b>，边界上通常是不稳定平衡点或闭轨。</li>
  <li>暂态稳定的"归属"问题，就是判断切除瞬间的 $(\\delta,\\dot\\delta)$ 在不在 $\\mathcal{A}$ 内。</li>
  <li>精确求 $\\mathcal{A}$ 一般做不到，工程上用<b>内近似</b>：能量函数等值面（Lyapunov 函数）给出保守的估计，反向时间积分给出更精确的边界。</li>
</ol>

<h5>物理解释</h5>
<p>等面积定则其实就是"用能量函数等值面近似吸引域"的一维特例：那条等值线与相平面交出的点，就是临界切除角对应的 $(\\delta,\\dot\\delta)$。03 块会用二维相平面把这件事画出来。</p>`
  },

  timescale: {
    title: '时间尺度分解',
    tag: '奇异摄动',
    body: `
<h5>定义</h5>
<p>当一个系统里同时存在"快"和"慢"两种动态，且时间常数相差一个数量级以上，可以把快变量当成瞬时达到准稳态，从而把高阶系统降成低阶系统。</p>

<h5>要点</h5>
<ol>
  <li>写成 $\\varepsilon\\dot z=f(z,y),\\;\\dot y=g(z,y)$，$\\varepsilon\\ll1$ 为小参数。</li>
  <li>令 $\\varepsilon\\to0$ 得代数约束 $f(z,y)=0$，解出 $z=h(y)$，代回得降阶系统 $\\dot y=g(h(y),y)$。</li>
  <li>Tikhonov 定理给的是"降阶解能逼近原解"的充分条件：快子系统须在慢流形上指数稳定。</li>
</ol>

<h5>物理解释</h5>
<p>PLL 的带宽通常是几十到几百赫兹（$\\tau\\sim$ 几毫秒到几十毫秒），VSG 的虚拟惯量时间常数是秒级。这个比值就是 03 块的 $\\varepsilon$。$\\varepsilon$ 够小，就可以先算 PLL 的准稳态，再算 VSG 的慢动态——这是"混合系统能分开分析"的全部依据，也是它失效的边界。</p>`
  },

  deadzone: {
    title: '限流死区',
    tag: '02 块核心',
    body: `
<h5>定义</h5>
<p>构网变流器在故障期间必须限流。限流一旦饱和，变流器从"电压源"退化成"电流源"，$P\\text{–}\\delta$ 关系被改写；某些参数组合下，故障期间的电磁功率<b>恒小于</b>机械功率，功角只能单调增大、永不回头——这个参数区域叫限流死区。</p>

<h5>判据的雏形</h5>
<div class="eq-row"><div class="eq">$$P_e^{\\text{sat}}(\\delta)=\\frac{EU}{X}\\sin\\delta\\Big|_{\\text{限流后}}&lt;P_m\\quad\\forall\\delta\\;\\Rightarrow\\;\\text{单调漂移}\\tag{P-5}$$</div></div>

<h5>物理解释</h5>
<p>死区的可怕之处在于：它不是"切除太晚"造成的，而是<b>故障期间就已经注定</b>。此时延长切除时间没有意义，只能改限流策略或降低故障期间的功率指令。02 块会给出三类限流方案各自的死区边界。</p>`
  }
});
