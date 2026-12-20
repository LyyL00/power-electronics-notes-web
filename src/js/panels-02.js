window.PANELS = window.PANELS || {};
Object.assign(window.PANELS, {

  xr: {
    title: '为什么可以忽略电阻 R',
    tag: '建模假设',
    body: `
<h5>精确式（含 R）</h5>
<p>设 $\dot E=E\angle\delta$、$\dot U=U\angle0$，线路阻抗 $Z=R+jX$，$Z^2=R^2+X^2$。电流 $\dot I=(\dot E-\dot U)/Z$，复功率 $S=3\dot E\dot I^{*}$，取实部：</p>
<div class="eq-row"><div class="eq">$$P_e=\frac{3\left[(E^2-EU\cos\delta)R+EU\sin\delta\,X\right]}{2Z^2}\tag{P2-1}$$</div></div>
<p>令 $R=0$ 立刻退化为 (2-2) 的 $P_e=\frac{3EU}{2X}\sin\delta$。所以"忽略 R"不是近似技巧，而是<b>只保留分子中含 $X$ 的那一项</b>。</p>

<h5>误差有多大</h5>
<p>把 (P2-1) 对 $R/X$ 展开，一阶误差项是 $\frac{R}{X}\cdot\frac{E^2-EU\cos\delta}{EU\sin\delta}$。在 $E=U$、$\delta=30^\circ$ 附近，这一项约为 $\frac{R}{X}\cdot 1.73$。</p>
<ul>
  <li>$R/X=0.05$（架空线）：功率误差约 8%，工程可接受。</li>
  <li>$R/X=0.3$（低压电缆、长距离配网）：误差可达 50%，<b>相角—功率关系已经不可用</b>。</li>
  <li>更严重的是，含 R 后 $P_e$ 出现 $\cos\delta$ 项，$\delta=0$ 时仍有功率输送，等面积定则的几何前提被破坏。</li>
</ul>

<h5>两个连带前提</h5>
<ol>
  <li><b>内环带宽远高于同步环</b>：$E$ 被视为"瞬时可控"，$P_e(\delta)$ 才能写成代数关系。若内环带宽与同步环同量级，$E$ 的响应滞后会等效成附加阻尼甚至负阻尼。</li>
  <li><b>基波相量近似</b>：忽略开关次谐波与负序。不平衡故障下负序分量会引入二倍频功率脉动，$P_m-P_e$ 不再是准稳态量。</li>
</ol>
<p><span class="judge">【判断】</span>写论文时这三个假设要显式列出，并说明适用工况；审稿人最先问的就是"你的 $R/X$ 是多少、内环带宽多少"。</p>`
  },

  limit3: {
    title: '三类限流方案',
    tag: '限流外特性',
    body: `
<h5>为什么限流会改写稳定性</h5>
<p>限流前变流器是"电压源"：$E$ 由控制器给定，$P_e$ 随 $\delta$ 按正弦变化。限流后电流被钉在 $I_{\max}$，变流器退化为"电流源"，$P_e$ 由电流幅值与功率因数决定，<b>不再是 $\delta$ 的单一正弦函数</b>。三种主流实现改写曲线的方式不同，对应的失稳机理也不同。</p>

<h5>方案对比</h5>
<table>
  <thead><tr><th>方案</th><th>实现</th><th>限流后 $P_e(\delta)$</th><th>死区类型</th></tr></thead>
  <tbody>
    <tr><td>d-q 轴优先削顶</td><td>$i_q$ 优先保无功，$i_d=\sqrt{I_{\max}^2-i_q^2}$</td><td>正弦削顶，出现平顶与负斜率段</td><td>角度不可行（第 1 类）</td></tr>
    <tr><td>虚拟阻抗</td><td>按电流连续投入 $X_v(I)$</td><td>正弦整体下压，连续可微</td><td>一般不产生切换面；$X_v$ 过大会自失步</td></tr>
    <tr><td>参考值切换</td><td>越限即切到电流源模式</td><td>切换时刻跳变</td><td>边界滑动 + 积分饱和（第 2、3 类）</td></tr>
  </tbody>
</table>

<h5>三者的数学差别</h5>
<ol>
  <li><b>削顶</b>：$P_e^{cl}=\min(K_f\sin\delta,\ U_fI_{\max})$ (2-11)。曲线连续但不可微，平顶高度与 $P_m$ 无交点，一旦进入平顶就没有平衡点。</li>
  <li><b>虚拟阻抗</b>：$X_{eff}=X+X_v(I)$ (2-12)。$X_v$ 是电流的连续函数，$P_e$ 连续可微，向量场不跳变，因此不存在"粘在约束面上"的滑动模态。代价是 $X_v$ 等效削弱同步转矩，取大了会把平衡点推出可行域。</li>
  <li><b>模式切换</b>：切换面 $h(x)=I_{\max}^2-|I(x)|^2=0$ 把状态空间分成两片，每片有自己的平衡点与吸引域。若两侧向量场都指向 $|I|\ge I_{\max}$（$\nabla h\cdot f^{\pm}\ge0$），轨迹被粘在约束面上，形成滑动模态——这就是"退出失败"的几何解释。</li>
</ol>

<h5>工程选择</h5>
<p>削顶实现最简单、最常用，但死区风险最高；虚拟阻抗平滑、适合需要连续支撑的场合，但要整定 $X_v$ 上限；模式切换响应最快，却最容易抖。三者没有绝对优劣，取决于故障期间更需要"保无功"还是"保同步"。</p>`
  },

  'vsg-equiv': {
    title: 'VSG 与同步机的逐项对应',
    tag: '同构关系',
    body: `
<h5>对应表</h5>
<table>
  <thead><tr><th>同步机</th><th>VSG</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>转子运动方程 $J\dot\omega=T_m-T_e-D\Delta\omega$</td><td>(2-4) 同式</td><td>形式完全一致，区别在参数来源</td></tr>
    <tr><td>转动惯量 $J$</td><td>$J=2H S_{base}/\omega_s^2$</td><td>VSG 的"惯量"由算法给出，可在线修改</td></tr>
    <tr><td>机械功率 $T_m$</td><td>功率指令 $P_m$</td><td>来自上层调度，不含调速器动态</td></tr>
    <tr><td>阻尼绕组 $D$</td><td>阻尼系数 $D_{pu}$</td><td>纯控制量，可取负（危险）</td></tr>
    <tr><td>励磁系统 → $E$</td><td>无功环积分 → $E$</td><td>时间尺度相近，但不能强行励磁</td></tr>
    <tr><td>物理惯性（能量在转子里）</td><td>算法惯性（能量在直流母线/储能）</td><td><b>这是本质差别</b></td></tr>
  </tbody>
</table>

<h5>哪些结论可以直接搬</h5>
<p>凡是从摇摆方程出发、只用到 $P_e(\delta)$ 形状的结论——等面积定则、临界切除角、临界切除时间、单调漂移判据——都可以直接搬过来，只需把 $K=EU/X$ 换成对应表达式。</p>

<h5>哪些不能搬</h5>
<ol>
  <li><b>惯量的物理约束</b>：同步机的 $H$ 由转子质量决定，故障期间不会变；VSG 的 $H$ 是算法参数，但受直流侧能量约束——大 $H$ 意味着故障期间要持续从直流母线抽/储能量，母线电压会先崩。</li>
  <li><b>强励能力</b>：同步机故障时可以把励磁顶到 2–3 倍额定，VSG 的 $E$ 受 $I_{\max}$ 硬约束，这正是 02 块限流死区的来源。</li>
  <li><b>阻尼的来源</b>：同步机的阻尼来自阻尼绕组物理效应，恒为正；VSG 的 $D$ 是控制增益，与 PLL、电压环耦合后可能等效为负阻尼。</li>
</ol>
<p><span class="judge">【判断】</span>论文里写"VSG 等效于同步机"时，最好补一句"仅在摇摆方程层面同构"，否则容易被追问直流侧能量与限流约束。</p>`
  },

  jd: {
    title: 'J 与 D 的物理含义与量级',
    tag: '参数整定',
    body: `
<h5>J 是什么</h5>
<p>$J$ 是虚拟转动惯量，单位 $\mathrm{kg\cdot m^2}$。由 $H=J\omega_s^2/(2S_{base})$ 反解：</p>
<div class="eq-row"><div class="eq">$$J=\frac{2H S_{base}}{\omega_s^2}\tag{P2-2}$$</div></div>
<p>取 $S_{base}=1$ MVA、$H=3$ s、$\omega_s=314.16$ rad/s：$J=2\times3\times10^6/314.16^2\approx60.8\ \mathrm{kg\cdot m^2}$。这个数字与一台 1 MVA 同步机的转子惯量同量级，可作为"像不像同步机"的直观标尺。</p>

<h5>D 是什么</h5>
<p>$D_{pu}$ 是阻尼系数（标幺，以 $S_{base}/\omega_s$ 为基）。它提供与转速偏差成正比的制动功率 $D_{pu}\Delta\omega$。线性化后与 $H$ 一起决定二阶系统的阻尼比：</p>
<div class="eq-row"><div class="eq">$$\zeta=\frac{D_{pu}}{2\sqrt{2H\omega_s K_s}}\tag{P2-3}$$</div></div>
<p>其中 $K_s=\partial P_e/\partial\delta=K\cos\delta_0$ 是同步功率系数。$H$ 越大，同样的 $D$ 对应阻尼比越小——"加大惯量会变晃"的定量解释。</p>

<h5>量级感</h5>
<ul>
  <li>$H=2\sim8$ s：接近真实同步机（火电 4–8 s，水电 2–4 s，风机 3–6 s）。</li>
  <li>$D_{pu}=0\sim50$：工程上常按"阻尼比 0.6–0.8"反推，而不是直接给 $D$。</li>
  <li>$J$ 的上限由直流侧能量决定：$H$ 越大，故障期间需要的能量缓冲越大。1 MVA / $H=3$ s 意味着满功率下 3 s 的动能，即 3 MJ——这对纯电容母线是不可能的，必须有储能或降额。</li>
</ul>
<p><span class="judge">【判断】</span>很多仿真论文把 $H$ 设到 20 s 却不说明能量来源，这在实际装置上无法实现，是可以质疑的点。</p>`
  },

  monodrift: {
    title: '单调漂移的严格论证',
    tag: '稳定性证明',
    body: `
<h5>命题</h5>
<p>若在故障期间对所有 $\delta$ 都有 $P_m>P_e^{f}(\delta)$，且初始转速 $\omega(0)\ge\omega_0$，则 $\delta(t)$ 严格单调递增，且 $\delta\to\infty$（失去同步）。</p>

<h5>证明</h5>
<p>由 (2-4)：</p>
<div class="eq-row"><div class="eq">$$\frac{d\omega}{dt}=\frac{P_m-P_e^{f}(\delta)}{J}>0\quad\forall\delta\tag{P2-4}$$</div></div>
<p>所以 $\omega(t)$ 严格递增。又 $\omega(0)\ge\omega_0$，故 $\omega(t)>\omega_0$ 对所有 $t>0$ 成立，于是</p>
<div class="eq-row"><div class="eq">$$\frac{d\delta}{dt}=\omega-\omega_0>0\tag{P2-5}$$</div></div>
<p>$\delta$ 严格递增。若 $\delta$ 有界，则 $\delta\to\delta_\infty$，从而 $\dot\delta\to0$，即 $\omega\to\omega_0$；但 $\omega$ 严格递增且 $\omega(0)\ge\omega_0$，矛盾。故 $\delta\to\infty$。</p>

<h5>三点注意</h5>
<ol>
  <li><b>阻尼救不了</b>：证明只用到 $P_m>P_e$，与 $D$ 无关。阻尼项 $-D\Delta\omega$ 只会减小加速度，不改变符号。</li>
  <li><b>条件是充分的</b>：$P_m>P_e$ 对所有 $\delta$ 成立是充分条件。即使存在交点，只要 $\delta$ 已越过不稳定平衡点且转速为正，同样漂移——此时用能量函数判断，不能用这个命题。</li>
  <li><b>限流让条件更容易成立</b>：削顶把 $P_e$ 压在 $U_fI_{\max}$ 以下，若 $U_fI_{\max}<P_m$，条件对<b>所有</b> $\delta$ 成立，漂移与初始角度无关，只与残压有关。</li>
</ol>`
  }
});
