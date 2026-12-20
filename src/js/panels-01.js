window.PANELS = window.PANELS || {};
Object.assign(window.PANELS, {

  pll: {
    title: '锁相环 PLL',
    tag: '同步机构',
    body: `
<h5>定义</h5>
<p>锁相环是一个闭环控制器：它产生一个内部相位 $\\theta_p$，通过比较"电网相位 $\\theta_g$"与 $\\theta_p$ 的差，不断修正自己的频率，最终使 $\\theta_p$ 跟踪 $\\theta_g$。跟网变流器的一切"同步"能力都建立在它上面。</p>

<h5>三个部件</h5>
<ol>
  <li><b>鉴相器</b>：Park 变换输出的 $v_q$。它把"相位差"翻译成"电压"，$v_q=U\\sin\\gamma$。</li>
  <li><b>环路滤波器</b>：PI 调节器。把 $v_q$ 变成频率修正量，同时决定环路带宽与阻尼。</li>
  <li><b>压控振荡器 VCO</b>：积分器。把频率变成相位，$\\theta_p=\\int\\omega_p dt$。</li>
</ol>

<h5>为什么叫"跟网"</h5>
<p>因为它的相位是<b>测出来的</b>，不是<b>定出来的</b>。电网相位变了，PLL 要花时间跟；跟不上的时候，注入电流的相位就错，功率就错。这个"跟"的滞后，就是跟网变流器暂态稳定的全部脆弱性来源。</p>`
  },

  clarke: {
    title: 'Clarke 变换',
    tag: 'abc → αβ',
    body: `
<h5>定义</h5>
<p>把三相静止坐标系 $(a,b,c)$ 投影到两相静止坐标系 $(\\alpha,\\beta)$。$\\alpha$ 轴与 $a$ 轴重合，$\\beta$ 轴超前 $90^\\circ$。</p>

<h5>两种系数约定</h5>
<p><b>幅值不变型</b>（本文采用）：</p>
<div class="eq-row"><div class="eq">$$\\begin{bmatrix}v_\\alpha\\\\v_\\beta\\end{bmatrix}=\\frac23\\begin{bmatrix}1&-\\frac12&-\\frac12\\\\0&\\frac{\\sqrt3}{2}&-\\frac{\\sqrt3}{2}\\end{bmatrix}\\begin{bmatrix}v_a\\\\v_b\\\\v_c\\end{bmatrix}\\tag{P1-1}$$</div></div>
<p><b>功率不变型</b>：矩阵前乘 $\\sqrt{2/3}$，三相功率等于 $\\alpha\\beta$ 两相功率，但矢量幅值变为原来的 $\\sqrt{3/2}$ 倍。</p>

<h5>推导要点</h5>
<ol>
  <li>把 (1-1) 的三个余弦代入 (P1-1)，用 $\\cos(\\theta-120^\\circ)+\\cos(\\theta+120^\\circ)=-\\cos\\theta$ 化简。</li>
  <li>得 $v_\\alpha=U\\cos\\theta_g$、$v_\\beta=U\\sin\\theta_g$——幅值仍是 $U$，相位信息完整保留。</li>
  <li>反变换（幅值不变型）为 $v_a=v_\\alpha$、$v_b=-\\frac12v_\\alpha+\\frac{\\sqrt3}{2}v_\\beta$、$v_c=-\\frac12v_\\alpha-\\frac{\\sqrt3}{2}v_\\beta$。</li>
</ol>

<h5>物理解释</h5>
<p>三相系统里有一相是"冗余"的（$v_a+v_b+v_c=0$），Clarke 只是把这个冗余去掉，把三个标量换成一个平面矢量。<b>没有信息损失，也没有近似</b>——它不是"简化"，是等价变换。</p>`
  },

  park: {
    title: 'Park 变换',
    tag: 'αβ → dq',
    body: `
<h5>定义</h5>
<p>把静止的 $\\alpha\\beta$ 矢量投影到一个<b>以 $\\theta_p$ 旋转</b>的坐标系上，得到直流量 $v_d$、$v_q$。</p>
<div class="eq-row"><div class="eq">$$\\begin{bmatrix}v_d\\\\v_q\\end{bmatrix}=\\begin{bmatrix}\\cos\\theta_p&\\sin\\theta_p\\\\-\\sin\\theta_p&\\cos\\theta_p\\end{bmatrix}\\begin{bmatrix}v_\\alpha\\\\v_\\beta\\end{bmatrix}\\tag{P1-2}$$</div></div>

<h5>几何解释（这是"为什么用 $v_q$ 做误差"的答案）</h5>
<ol>
  <li>电网矢量幅值 $U$、角度 $\\theta_g$；旋转坐标系的角度是 $\\theta_p$。</li>
  <li>$v_d$ 是矢量在 $d$ 轴上的投影：$U\\cos(\\theta_g-\\theta_p)$。</li>
  <li>$v_q$ 是在 $q$ 轴上的投影：$U\\sin(\\theta_g-\\theta_p)$。</li>
  <li>当 $\\theta_p=\\theta_g$（对准）时，矢量完全落在 $d$ 轴上，$v_q=0$、$v_d=U$。</li>
  <li>所以 <b>$v_q$ 的大小就是"对准程度"</b>，把它驱动到零，就等于把 $\\theta_p$ 拉到 $\\theta_g$。</li>
</ol>

<h5>物理解释</h5>
<p>Park 变换相当于"坐在旋转的椅子上看电网矢量"。坐对了，矢量不动（直流）；坐偏了，矢量在 $q$ 方向上有分量。<b>PLL 要做的就是调整椅子转速，让 $q$ 分量归零。</b>这也解释了为什么 $v_q$ 的符号能告诉你"该加速还是减速"。</p>`
  },

  'pll-lin': {
    title: 'PLL 小信号线性化',
    tag: '★ 完整推导',
    body: `
<h5>目标</h5>
<p>把 (1-6)(1-7) 的非线性环路在工作点 $\\gamma_0=0$ 附近线性化，得到传递函数、自然频率 $\\omega_n$ 与阻尼比 $\\zeta$，并说明<b>为什么弱网会让 PLL 变慢</b>。</p>

<h5>第 1 步：线性化鉴相器</h5>
<p>由 (1-4)，$v_q=U\\sin\\gamma$。在 $\\gamma_0=0$ 处展开：</p>
<div class="eq-row"><div class="eq">$$v_q\\approx U\\gamma,\\qquad \\left.\\frac{\\partial v_q}{\\partial\\gamma}\\right|_{\\gamma=0}=U\\tag{P1-3}$$</div></div>
<p class="small">增益 $U$ 就是"鉴相灵敏度"。<b>电压跌落时 $U$ 变小，鉴相灵敏度直接下降</b>——这是弱网/故障期间 PLL 变慢的第一个原因。</p>

<h5>第 2 步：写出环路方程</h5>
<p>把 (1-6) 代入 $\\dot\\theta_p=\\omega_p$，并令 $\\gamma=\\theta_g-\\theta_p$：</p>
<div class="eq-row"><div class="eq">$$\\dot\\gamma=\\omega_g-\\omega_0-k_pU\\gamma-k_i\\!\\int\\! U\\gamma\\,dt\\tag{P1-4}$$</div></div>
<p class="small">设电网频率恒定，$\\omega_g=\\omega_0$，第一项为零。</p>

<h5>第 3 步：拉普拉斯变换求传递函数</h5>
<p>对 (P1-4) 取拉氏变换（零初值）：</p>
<div class="eq-row"><div class="eq">$$s\\Gamma(s)=-k_pU\\,\\Gamma(s)-\\frac{k_iU}{s}\\Gamma(s)\\;\\Rightarrow\\;\\frac{\\Theta_p(s)}{\\Theta_g(s)}=\\frac{k_pUs+k_iU}{s^2+k_pUs+k_iU}\\tag{P1-5}$$</div></div>
<p class="small">误差传递函数 $\\Gamma/\\Theta_g=1-\\Theta_p/\\Theta_g=\\dfrac{s^2}{s^2+k_pUs+k_iU}$：分母有两个积分器，<b>对相位阶跃的稳态误差为零</b>（II 型）。</p>

<h5>第 4 步：对照标准二阶形式</h5>
<div class="eq-row"><div class="eq">$$\\omega_n=\\sqrt{k_iU},\\qquad \\zeta=\\frac{k_p}{2}\\sqrt{\\frac{U}{k_i}}\\tag{P1-6}$$</div></div>
<p class="small">$s^2+2\\zeta\\omega_ns+\\omega_n^2$ 与 $s^2+k_pUs+k_iU$ 逐项对照即得。</p>

<h5>第 5 步：读结论</h5>
<ol>
  <li><b>$\\omega_n\\propto\\sqrt{U}$</b>：电压跌到 0.5 pu，环路带宽降到 $1/\\sqrt2\\approx0.7$ 倍；跌到 0.2 pu，降到 0.45 倍。</li>
  <li><b>$\\zeta\\propto\\sqrt{U}$</b>：电压跌落同时降低阻尼，更容易振荡。</li>
  <li>若按固定 $k_p,k_i$ 设计（工程常态），故障期间 PLL 必然"变慢变晃"。<b>这就是"弱网 PLL 失稳"在线性层面的完整解释</b>。</li>
  <li>反过来，若要让 $\\omega_n$ 不随 $U$ 变，需令 $k_i\\propto1/U$、$k_p\\propto1/U$——即<b>增益归一化</b>，这也是很多工程改进的出发点。</li>
</ol>

<h5>适用边界</h5>
<p>以上全部建立在 $|\\gamma|\\ll1$ 上。一旦 $\\gamma$ 超过 $30^\\circ$，$\\sin\\gamma\\ne\\gamma$ 的误差超过 5%；超过 $90^\\circ$，线性模型连符号都错（阻尼为负），必须回到 (1-9) 的非线性分析。</p>`
  },

  'pi-freq': {
    title: 'PI 输出为什么是角频率',
    tag: 'II 型环路',
    body: `
<h5>问题</h5>
<p>PI 的输入是电压 $v_q$（代表相位误差），为什么输出不直接是相位 $\\theta_p$，而要绕一圈输出角频率 $\\omega_p$？</p>

<h5>推导</h5>
<p>假设 PI 直接输出相位：$\\theta_p=k_pv_q+k_i\\!\\int\\!v_qdt$。代入 $v_q=U(\\theta_g-\\theta_p)$：</p>
<div class="eq-row"><div class="eq">$$\\theta_p=k_pU(\\theta_g-\\theta_p)+k_iU\\!\\int\\!(\\theta_g-\\theta_p)dt\\tag{P1-7}$$</div></div>
<p>整理得 $\\dfrac{\\Theta_p}{\\Theta_g}=\\dfrac{k_pUs+k_iU}{(1+k_pU)s+k_iU}$。令 $s\\to0$：比值 $\\to1$，看似无静差；但对<b>频率阶跃</b>（$\\theta_g$ 为斜坡），稳态误差 $\\lim s\\cdot\\frac{s}{(1+k_pU)s+k_iU}\\cdot\\frac{\\omega}{s^2}\\ne0$——</p>
<p>即：<b>PI 直接输出角度，环路里只有一个积分器（I 型），跟踪不上频率偏差，稳态存在相位误差。</b></p>

<h5>正确做法</h5>
<p>让 PI 输出频率、再由 VCO 积分成相位，环路里就有两个积分器（PI 的 $k_i$ 支路 + VCO）：</p>
<div class="eq-row"><div class="eq">$$\\theta_p=\\frac1s\\left[\\omega_0+k_pv_q+\\frac{k_i}{s}v_q\\right]\\;\\Rightarrow\\;\\text{开环含 }\\frac1{s^2}\\tag{P1-8}$$</div></div>
<p class="small">II 型系统对相位阶跃、频率阶跃均无静差，只对频率<b>斜坡</b>（即频率变化率）有有限误差。</p>

<h5>物理解释</h5>
<p>电网频率不是绝对恒定的。若 PLL 只能"对准角度"而不能"记住频率"，电网频率稍偏，PLL 就会一直差一个固定角度。<b>把频率作为状态量积起来，等于让 PLL 记住"电网现在跑多快"</b>，这才是锁相的含义。</p>`
  },

  ilimit: {
    title: '电流限幅与功率上限',
    tag: '饱和非线性',
    body: `
<h5>定义</h5>
<p>变流器电流不能超过 $I_{\\max}$（器件热极限）。跟网变流器是电流源，限流是它的固有属性，不是附加保护。</p>

<h5>推导（(1-11)(1-12) 的完整过程）</h5>
<p>设电流与端电压同相（$i_q=0$，全部电流送有功），相量三角形给出：</p>
<div class="eq-row"><div class="eq">$$U_p=U\\cos\\gamma,\\qquad XI=U\\sin\\gamma\\tag{P1-9}$$</div></div>
<p class="small">$U_p$ 与 $XI$ 正交，斜边是电网电压 $U$。</p>
<p>有功 $P=\\frac32U_pI=\\frac32I\\sqrt{U^2-X^2I^2}$，对 $I$ 求导令其为零：</p>
<div class="eq-row"><div class="eq">$$\\frac{dP}{dI}=\\frac32\\frac{U^2-2X^2I^2}{\\sqrt{U^2-X^2I^2}}=0\\;\\Rightarrow\\;I=\\frac{U}{\\sqrt2X},\\quad P_{\\max}=\\frac{0.75U^2}{X}\\tag{P1-10}$$</div></div>

<h5>物理解释</h5>
<p>电流越大，$XI$ 越大，端电压 $U_p$ 被"顶"得越低；两者相乘在 $I=U/(\\sqrt2X)$ 处取极大。<b>这是电路决定的硬顶，与控制策略无关</b>：SCR 低于 1.33 时，1 pu 有功物理上送不出去。</p>
<p>暂态层面还有第二重影响：限流饱和使电流环的等效增益突变为零（输出被钉住），PLL 看到的 $v_q$ 与实际功率解耦，摆方程 (1-9) 的系数在饱和前后发生跳变——这是 02 块"限流死区"在跟网侧的对应物。</p>`
  },

  energyfn: {
    title: '能量函数的构造',
    tag: '为什么乘 γ̇',
    body: `
<h5>做法</h5>
<p>对二阶系统 $\\ddot\\gamma+f(\\gamma)\\dot\\gamma+g(\\gamma)=0$，两边乘 $\\dot\\gamma$ 再对时间积分，就能把二阶方程降成一阶"能量守恒"形式。</p>

<h5>推导</h5>
<div class="eq-row"><div class="eq">$$\\ddot\\gamma\\dot\\gamma=\\frac{d}{dt}\\left(\\tfrac12\\dot\\gamma^2\\right),\\qquad g(\\gamma)\\dot\\gamma=\\frac{d}{dt}G(\\gamma),\\quad G'=g\\tag{P1-11}$$</div></div>
<p>于是 $\\dfrac{d}{dt}\\left[\\tfrac12\\dot\\gamma^2+G(\\gamma)\\right]=-f(\\gamma)\\dot\\gamma^2\\le0$（当 $f\\ge0$）。</p>
<p class="small">取 $g(\\gamma)=k_iU\\sin\\gamma$，则 $G(\\gamma)=k_iU(1-\\cos\\gamma)$，即 (1-10)。</p>

<h5>三个必须说清的点</h5>
<ol>
  <li><b>乘 $\\dot\\gamma$ 不是技巧，是内积</b>：相当于用"速度"去投影力，得到功率，再对时间积分得能量。</li>
  <li><b>有阻尼时不是守恒量</b>：$f(\\gamma)=k_pU\\cos\\gamma$ 在 $|\\gamma|&lt;90^\\circ$ 时为正，能量单调减，可作为 Lyapunov 函数；一旦 $\\gamma&gt;90^\\circ$，$f&lt;0$，能量反而增长——<b>函数还在，但不再是 Lyapunov 函数</b>。</li>
  <li><b>临界能量取在哪</b>：取不稳定平衡点 $\\gamma=\\pi$（$\\dot\\gamma=0$）处的能量 $E_c=2k_iU$ 偏保守；取 $\\gamma=90^\\circ$ 处 $E_c=k_iU$ 更贴近实际（因为阻尼在此过零）。本文取后者。</li>
</ol>`
  }
});
