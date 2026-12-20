window.PANELS = window.PANELS || {};
Object.assign(window.PANELS, {

  ksfull: {
    title: '同步功率矩阵 <b>S</b> 的完整推导',
    tag: '★ 主线补全',
    body: `
<h5>0. 符号约定</h5>
<p>$E_i$ 为内电势<b>相电压峰值</b>，$\\dot E_i=E_ie^{j\\delta_i}$，$Y_{ij}=G_{ij}+jB_{ij}$ 为<b>已收缩</b>到 $n$ 个内电势节点的导纳矩阵（收缩办法见 Kron 消去）。复功率用 $S_i=\\frac32\\dot E_i\\dot I_i^{*}$，所以后面每式都带 $\\frac32$；若改用 rms 相电压，把 $\\frac32$ 换成 $3$ 即可，其他不变。</p>

<h5>1. 从 KCL 写出电流</h5>
<div class="eq-row"><div class="eq">$$\\dot I_i=\\sum_{j=1}^{n}Y_{ij}\\dot E_j=\\sum_j E_j(G_{ij}+jB_{ij})e^{j\\delta_j}\\tag{P4-1}$$</div></div>
<p>这一步只用了节点导纳矩阵的定义，没有任何近似。$n$ 是保留下来的内电势节点数，PCC、负荷、变压器内部节点已在收缩时消掉。</p>

<h5>2. 代入复功率</h5>
<div class="eq-row"><div class="eq">$$S_i=\\frac32\\dot E_i\\dot I_i^{*}=\\frac32\\sum_j E_iE_j(G_{ij}-jB_{ij})e^{j(\\delta_i-\\delta_j)}\\tag{P4-2}$$</div></div>
<p>令 $\\varphi_{ij}=\\delta_i-\\delta_j$，并用 $e^{j\\varphi}=\\cos\\varphi+j\\sin\\varphi$：</p>
<div class="eq-row"><div class="eq">$$(G-jB)(\\cos\\varphi+j\\sin\\varphi)=\\underbrace{(G\\cos\\varphi+B\\sin\\varphi)}_{P\\text{ 的核}}+j\\underbrace{(G\\sin\\varphi-B\\cos\\varphi)}_{Q\\text{ 的核}}\\tag{P4-3}$$</div></div>
<p>取实部、虚部分开写：</p>
<div class="eq-row"><div class="eq">$$P_i=\\frac32\\sum_jE_iE_j\\left[G_{ij}\\cos\\varphi_{ij}+B_{ij}\\sin\\varphi_{ij}\\right]\\tag{P4-4}$$</div></div>
<div class="eq-row"><div class="eq">$$Q_i=\\frac32\\sum_jE_iE_j\\left[G_{ij}\\sin\\varphi_{ij}-B_{ij}\\cos\\varphi_{ij}\\right]\\tag{P4-5}$$</div></div>
<p>(P4-4) 就是正文 (4-2)。注意 $j=i$ 项：$\\varphi_{ii}=0$，贡献 $\\frac32E_i^2G_{ii}$，即自功率（本地负荷与损耗）。</p>

<h5>3. 对 $\\delta_j$ 求导：负号从哪里来</h5>
<p>关键只有一句：$\\varphi_{ij}=\\delta_i-\\delta_j$，所以</p>
<div class="eq-row"><div class="eq">$$\\frac{\\partial\\varphi_{ij}}{\\partial\\delta_j}=-1\\quad(j\\ne i)\\tag{P4-6}$$</div></div>
<p>对 (P4-4) 用链式法则，$j\\ne i$ 时：</p>
<div class="eq-row"><div class="eq">$$S_{ij}=\\frac{\\partial P_i}{\\partial\\delta_j}=\\frac32E_iE_j\\left[-G_{ij}\\sin\\varphi_{ij}+B_{ij}\\cos\\varphi_{ij}\\right]\\cdot(-1)\\tag{P4-7}$$</div></div>
<div class="eq-row"><div class="eq">$$\\boxed{\\;S_{ij}=\\frac32E_iE_j\\left[G_{ij}\\sin\\varphi_{ij}-B_{ij}\\cos\\varphi_{ij}\\right]\\;}\\tag{P4-8}$$</div></div>
<p>这就是正文 (4-4)。<b>最常见的错误</b>是漏掉 (P4-6) 的负号，写成 $-G\\sin\\varphi+B\\cos\\varphi$。它在 $G=0$ 时把整个矩阵变成原来的相反数，代进特征值问题就得到 $\\lambda_2=-2K\\cos\\delta&lt;0$——于是"任何运行点都不稳定"，与仿真矛盾。看到这种结论先查符号。</p>

<h5>4. 对角元与行和</h5>
<p>对 $\\delta_i$ 求导时，$\\varphi_{ij}$ 对 $\\delta_i$ 的偏导为 $+1$（$j\\ne i$），所以</p>
<div class="eq-row"><div class="eq">$$S_{ii}=\\frac32\\sum_{j\\ne i}E_iE_j\\left[-G_{ij}\\sin\\varphi_{ij}+B_{ij}\\cos\\varphi_{ij}\\right]=-\\sum_{j\\ne i}S_{ij}\\tag{P4-9}$$</div></div>
<p>更一般的论证：$P_i$ 只依赖角度<b>差</b>，把全体 $\\delta$ 同时平移 $c$，$P_i$ 不变，故</p>
<div class="eq-row"><div class="eq">$$\\sum_{j=1}^{n}S_{ij}=\\frac{d}{dc}P_i(\\delta+c\\mathbf 1)\\Big|_{c=0}=0\\quad\\Longrightarrow\\quad\\mathbf S\\mathbf 1=\\mathbf 0\\tag{P4-10}$$</div></div>
<p>(P4-10) 对<b>有损耗</b>网络同样成立——它只依赖"功率是角度差的函数"，与 $G_{ij}$ 是否为零无关。但它<b>不</b>说明 $\\mathbf S$ 对称：</p>
<div class="eq-row"><div class="eq">$$S_{ij}-S_{ji}=3E_iE_jG_{ij}\\sin\\varphi_{ij}\\tag{P4-11}$$</div></div>
<p>有损耗时 $G_{ij}\\ne0$，$\\mathbf S$ 不对称；无损耗时 $G_{ij}=0$，$\\mathbf S$ 对称。这一点决定了后面能不能用"实对称矩阵第二特征值"这套工具。</p>

<h5>5. 两机特例：把 $\\lambda_2$ 算出来</h5>
<p>两台机、无本地负荷、无损耗、只经电抗 $X$ 互联。此时 $B_{12}=1/X$，$B_{11}=B_{22}=-1/X$，$G=0$，$E_1,E_2$ 视为常数：</p>
<div class="eq-row"><div class="eq">$$P_{e,1}=K\\sin\\delta,\\qquad K=\\frac{3E_1E_2}{2X},\\qquad \\delta=\\delta_1-\\delta_2\\tag{P4-12}$$</div></div>
<div class="eq-row"><div class="eq">$$\\mathbf S=\\begin{bmatrix}K\\cos\\delta&-K\\cos\\delta\\\\-K\\cos\\delta&K\\cos\\delta\\end{bmatrix}=K\\cos\\delta\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}\\tag{P4-13}$$</div></div>
<p>该矩阵特征值为 $0$ 与 $2K\\cos\\delta$，故</p>
<div class="eq-row"><div class="eq">$$\\lambda_2(\\mathbf S)=2K\\cos\\delta=\\frac{3E_1E_2}{X}\\cos\\delta\\tag{P4-14}$$</div></div>
<p>算例 $E_1=E_2=1$、$X=0.5$ 时 $K=3$，$\\lambda_2=6\\cos\\delta$：$\\delta=11.5^\\circ$ 时 $5.88$，$\\delta=74.1^\\circ$ 时 $1.64$，$\\delta=90^\\circ$ 时过零。这与图 04-3 的两条曲线一致（$X=1.0$ 那条是 $3\\cos\\delta$）。</p>

<h5>6. 自检三问</h5>
<ol>
  <li>$\\mathbf S$ 的行和为零，说明什么？——存在全体同摆的零模态，$\\lambda_1=0$ 永远在，不能拿"最小特征值"当判据。</li>
  <li>有损耗时还能用 $\\lambda_2&gt;0$ 吗？——严格说不能直接用：$\\mathbf S$ 不对称，特征值可能为复数。保守做法是查对称部分 $(\\mathbf S+\\mathbf S^{\\mathsf T})/2$ 的特征值，或直接对 $\\mathbf M^{-1}\\mathbf S$ 做数值特征值分析。</li>
  <li>$\\lambda_2$ 随 $\\delta$ 减小，物理上对应什么？——同步转矩 $\\partial P/\\partial\\delta$ 随功角增大而下降，到 $90^\\circ$ 降为零，再大就变负（失去同步转矩）。</li>
</ol>
<p><span class="judge">【判断】</span>写论文时把 (P4-6) 的负号单独点出来，比事后解释"仿真与理论不符"省事得多。审稿人也常从这里查推导。</p>`
  },

  lap: {
    title: '拉普拉斯结构与"第二特征值"',
    tag: '线性代数',
    body: `
<h5>1. 为什么叫"拉普拉斯型"</h5>
<p>把 $\\mathbf S$ 的非对角元记为 $-w_{ij}$（$w_{ij}&gt;0$ 表示耦合强度），对角元为 $\\sum_{j\\ne i}w_{ij}$，则 $\\mathbf S$ 就是一个加权图拉普拉斯矩阵：行和为零、对角占优、非对角非正。无损耗两机系统里 $w_{12}=K\\cos\\delta$，正是这种结构。</p>
<div class="eq-row"><div class="eq">$$\\mathbf S=\\begin{bmatrix}\\sum_j w_{1j}&-w_{12}&\\cdots\\\\-w_{21}&\\sum_j w_{2j}&\\cdots\\\\\\vdots&\\vdots&\\ddots\\end{bmatrix},\\qquad w_{ij}\\ge0\\tag{P4-15}$$</div></div>

<h5>2. 三条立刻可用的性质</h5>
<ol>
  <li><b>零特征值必存在</b>：$\\mathbf S\\mathbf 1=\\mathbf 0$，对应特征向量 $\\mathbf 1$，即所有机组同摆。</li>
  <li><b>半正定</b>（无损耗、$w_{ij}\\ge0$ 时）：二次型 $\\frac12\\sum_{i,j}w_{ij}(x_i-x_j)^2\\ge0$，故所有特征值 $\\lambda_k\\ge0$。</li>
  <li><b>$\\lambda_2$ 是代数连通度</b>：它衡量"图有多连通"。$\\lambda_2=0$ 当且仅当图分裂成两个互不连接的子图——物理上就是系统解列成两个各自同摆的机群。</li>
</ol>
<p><span class="fact">【事实】</span>$\\lambda_2$ 的大小与"最弱割集"直接相关：把机群分成两半、切断耦合最小的那组边，$\\lambda_2$ 近似等于该割集的等效耦合除以规模。这就是"失稳先从弱联系断面开始"的线性代数版本。</p>

<h5>3. 严格判据：不是 $\\lambda_2(\\mathbf S)$，而是广义特征值</h5>
<p>摇摆方程 $\\mathbf M\\ddot{\\delta}+\\mathbf D\\dot{\\delta}+\\mathbf S\\delta=\\mathbf 0$ 中 $\\mathbf M$ 是对角正定但<b>各机不等</b>。令 $\\delta=\\mathbf M^{-1/2}x$，则</p>
<div class="eq-row"><div class="eq">$$\\ddot x+\\mathbf M^{-1/2}\\mathbf D\\mathbf M^{-1/2}\\dot x+\\underbrace{\\mathbf M^{-1/2}\\mathbf S\\mathbf M^{-1/2}}_{\\tilde{\\mathbf S}}x=\\mathbf 0\\tag{P4-16}$$</div></div>
<p>稳定性由 $\\tilde{\\mathbf S}$ 的特征值决定，而不是 $\\mathbf S$ 的。两者只有在 $\\mathbf M\\propto\\mathbf I$（各机惯量相同）时才一致。</p>
<div class="eq-row"><div class="eq">$$\\tilde{\\mathbf S}\\mathbf v=\\mu\\mathbf v\\quad\\Longleftrightarrow\\quad\\mathbf S\\mathbf v=\\mu\\mathbf M\\mathbf v\\tag{P4-17}$$</div></div>
<p>这就是"广义特征值问题"。$\\mu_1=0$（对应 $\\mathbf v=\\mathbf 1$），$\\mu_2&gt;0$ 才是相对摆动稳定。</p>
<p><span class="judge">【判断】</span>正文为叙述简洁写成"$\\lambda_2(\\mathbf S)&gt;0$"，隐含了各机惯量相近。若各机 $H$ 相差 2 倍以上，建议改算 (P4-17) 的 $\\mu_2$；两者给出的临界功角可能差几度，写进论文时要说明用的是哪一个。</p>

<h5>4. 有损耗时怎么办</h5>
<p>$G_{ij}\\ne0$ 时 $\\mathbf S$ 不对称，特征值可能成对出现共轭复根。此时：</p>
<ul>
  <li>工程判据：$\\max_k\\mathrm{Re}\\,\\mu_k&lt;0$（除零模态），即所有模态阻尼为正；</li>
  <li>保守替代：查对称部分 $\\mathbf S_{sym}=(\\mathbf S+\\mathbf S^{\\mathsf T})/2$ 的最小非零特征值，它给出稳定性的一个充分条件；</li>
  <li>不要直接把"$\\lambda_2$ 最小"当成"最危险模式"——不对称时特征向量不再正交，模态耦合会改变参与因子。</li>
</ul>`
  },

  kron: {
    title: 'Kron 消去：把中间节点藏起来',
    tag: '网络收缩',
    body: `
<h5>1. 要解决什么</h5>
<p>一个 $N$ 节点网络里，只有 $n$ 个内电势节点有电流注入，其余节点（PCC、负荷母线、变压器内部节点）注入为零。我们想要一个只含这 $n$ 个节点的等值导纳矩阵，使 $\\mathbf I_a=\\mathbf Y_{red}\\mathbf V_a$ 与原始网络<b>在端口上完全等效</b>。</p>

<h5>2. 分块与推导</h5>
<p>把节点分成"保留"$a$ 与"消去"$b$ 两组：</p>
<div class="eq-row"><div class="eq">$$\\begin{bmatrix}\\mathbf I_a\\\\\\mathbf 0\\end{bmatrix}=\\begin{bmatrix}\\mathbf Y_{aa}&\\mathbf Y_{ab}\\\\\\mathbf Y_{ba}&\\mathbf Y_{bb}\\end{bmatrix}\\begin{bmatrix}\\mathbf V_a\\\\\\mathbf V_b\\end{bmatrix}\\tag{P4-18}$$</div></div>
<p>第二行给出 $\\mathbf V_b=-\\mathbf Y_{bb}^{-1}\\mathbf Y_{ba}\\mathbf V_a$（要求 $\\mathbf Y_{bb}$ 可逆，即被消去的子网络自身连通到参考点）。代回第一行：</p>
<div class="eq-row"><div class="eq">$$\\boxed{\\;\\mathbf Y_{red}=\\mathbf Y_{aa}-\\mathbf Y_{ab}\\mathbf Y_{bb}^{-1}\\mathbf Y_{ba}\\;}\\tag{P4-19}$$</div></div>
<p>这就是 Schur 补。它是<b>精确的代数消去</b>，不是近似——前提是 $\\mathbf V_b$ 上确实没有注入，且网络参数不随运行点变化。</p>

<h5>3. 三个代价</h5>
<ul>
  <li><b>变密</b>：$\\mathbf Y_{ab}\\mathbf Y_{bb}^{-1}\\mathbf Y_{ba}$ 一般是满阵，原来"只有相邻机组才耦合"的稀疏结构被破坏。$n$ 很大时，$\\mathbf S$ 变成稠密矩阵，$\\lambda_2$ 的计算量从稀疏 $O(n)$ 升到稠密 $O(n^3)$。</li>
  <li><b>丢信息</b>：被消去节点的电压算不出来，无法检查它们的电压越限、无法在那些节点加故障。要做电压校验就得保留该节点，或事后回代 $\\mathbf V_b$。</li>
  <li><b>不能跨拓扑复用</b>：故障会改变网络拓扑（比如短路点投入），故障前做的 Kron 收缩在故障后不再成立。正确顺序是：<b>每个拓扑各自收缩一次</b>，或保留故障节点。</li>
</ul>

<h5>4. 什么时候值得用</h5>
<p>内部节点远多于机组节点（例如一个风场几十台机、内部集电线路几百个节点）时，Kron 消去能把 $\\mathbf S$ 的维数降到机组数，特征值分析才做得动。此时要注意：消去后的 $\\mathbf S$ 仍然是"行和为零"的，因为等效网络仍在端口上守恒功率。</p>
<p><span class="judge">【判断】</span>论文里写"采用 Kron 消去得到等值模型"时，必须交代三件事：哪些节点被消去、$\\mathbf Y_{bb}$ 是否可逆、消去后是否还校验过被消去节点的电压。缺一项，审稿人就会怀疑等值模型的有效性。</p>`
  },

  coi: {
    title: '惯性中心（COI）与临界机群',
    tag: '坐标变换',
    body: `
<h5>1. 定义</h5>
<p>把各机功角按惯量加权平均，得到惯性中心：</p>
<div class="eq-row"><div class="eq">$$\\delta_{COI}=\\frac{\\sum_iM_i\\delta_i}{\\sum_iM_i},\\qquad \\omega_{COI}=\\frac{\\sum_iM_i\\omega_i}{\\sum_iM_i},\\qquad M_i=\\frac{2H_i}{\\omega_0}\\tag{P4-20}$$</div></div>
<p>定义相对坐标 $\\tilde\\delta_i=\\delta_i-\\delta_{COI}$，则 $\\sum_iM_i\\tilde\\delta_i=0$——零模态被<b>显式移除</b>，数值积分不会因为全体漂移而污染相对运动。</p>

<h5>2. 为什么必须先去掉 COI</h5>
<p>原始方程有一个中性方向（全体同摆），它的"特征值 0"对应的是能量守恒下的自由漂移，不是失稳。若直接对 $\\mathbf S$ 求最小特征值，得到的是 0，永远"稳定"。去掉 COI 后，剩下的 $n-1$ 维系统才对应真正的相对摆动。</p>
<div class="eq-row"><div class="eq">$$\\mathbf M\\ddot{\\tilde\\delta}+\\mathbf D\\dot{\\tilde\\delta}+\\mathbf S\\tilde\\delta=\\mathbf 0,\\qquad \\mathbf 1^{\\mathsf T}\\mathbf M\\tilde\\delta=0\\tag{P4-21}$$</div></div>

<h5>3. 临界机群怎么分</h5>
<p>工程做法：故障清除时刻 $t_{cl}$，按 $\\omega_i$ 排序，加速最快的一组作为临界机群 $\\mathcal C$，其余为 $\\mathcal R$。相干性用两个阈值判：</p>
<div class="eq-row"><div class="eq">$$|\\omega_i-\\omega_{\\mathcal C}|\\le\\varepsilon_\\omega,\\qquad |\\delta_i-\\delta_{\\mathcal C}|\\le\\varepsilon_\\delta\\tag{P4-22}$$</div></div>
<p>典型取值 $\\varepsilon_\\omega=(0.05\\sim0.1)$ pu、$\\varepsilon_\\delta=(5^\\circ\\sim10^\\circ)$，但<b>没有普适值</b>：它取决于 $\\lambda_2$ 对应的模态周期，阈值应小于该模态在一个周期内的幅值变化的十分之一。</p>

<h5>4. 与特征向量的关系</h5>
<p>$\\lambda_2$ 对应的特征向量 $\\mathbf v_2$ 给出"最慢模态的形状"：$v_{2,i}$ 同号的机组倾向于同摆，异号的机组反向摆。因此</p>
<div class="eq-row"><div class="eq">$$\\mathcal C\\approx\\{i:\\;v_{2,i}\\cdot v_{2,k}&gt;0\\},\\qquad k=\\arg\\max_i|v_{2,i}|\\tag{P4-23}$$</div></div>
<p>这是临界机群的<b>线性化版本</b>：它只在小扰动下严格，大扰动时要用 $t_{cl}$ 时刻的实际轨迹修正（见正文四步流程）。</p>
<p><span class="judge">【判断】</span>把 $\\lambda_2$ 特征向量当机群划分的初值，再用轨迹校核，比"凭经验选机群"可复现得多；论文里这样写也更容易通过审稿。</p>`
  },

  qv: {
    title: 'Q–V 耦合：$E$ 不是常数',
    tag: '第二条通道',
    body: `
<h5>1. 无功—电压关系</h5>
<p>无损耗、单机无穷大母线（$V\\angle0$、内电势 $E\\angle\\delta$、电抗 $X$）：由 (P4-5) 令 $G=0$、$B=1/X$，</p>
<div class="eq-row"><div class="eq">$$Q=\\frac{3E(E-V\\cos\\delta)}{2X}\\tag{P4-24}$$</div></div>
<p>$\\delta$ 增大时 $\\cos\\delta$ 减小，$Q$ 增大；若无功环把 $Q$ 调回给定值，$E$ 必须<b>下降</b>。</p>

<h5>2. 对同步功率的修正</h5>
<p>$P=K\\sin\\delta$、$K=\\frac{3E_1E_2}{2X}$，$E$ 随 $\\delta$ 变化时</p>
<div class="eq-row"><div class="eq">$$\\frac{dP}{d\\delta}=\\underbrace{K\\cos\\delta}_{\\text{传统同步转矩}}+\\underbrace{\\frac{K\\sin\\delta}{E}\\frac{dE}{d\\delta}}_{\\text{Q–V 修正}}\\tag{P4-25}$$</div></div>
<p>由 (P4-24) 在 $Q$、$V$ 恒定时隐函数求导：</p>
<div class="eq-row"><div class="eq">$$(2E-V\\cos\\delta)\\,dE+EV\\sin\\delta\\,d\\delta=0\\;\\Longrightarrow\\;\\frac{dE}{d\\delta}=-\\frac{EV\\sin\\delta}{2E-V\\cos\\delta}\\tag{P4-26}$$</div></div>
<p>取 $E\\approx V\\approx1$：$dE/d\\delta\\approx-\\sin\\delta/(2-\\cos\\delta)$，于是</p>
<div class="eq-row"><div class="eq">$$\\frac{K_{eff}}{K}=\\cos\\delta-\\frac{\\sin^2\\delta}{2-\\cos\\delta}\\tag{P4-27}$$</div></div>
<p><b>代数字</b>：$\\delta=30^\\circ$ 时 $0.866-0.25/1.134=0.646$，比传统值低 <b>25%</b>；$\\delta=45^\\circ$ 时 $0.707-0.5/1.293=0.320$，低 <b>55%</b>。也就是说，<b>Q–V 耦合让大功角下的同步转矩显著变弱</b>，临界功角比"$E$ 恒定"模型更早到来。</p>

<h5>3. 什么时候可以忽略</h5>
<p>把 P–δ 环与 Q–V 环看成两个一阶环节，带宽分别为 $f_P$、$f_Q$。准稳态近似（$E$ 瞬时跟上）要求</p>
<div class="eq-row"><div class="eq">$$f_Q\\ge(5\\sim10)f_P\\tag{P4-28}$$</div></div>
<p>构网变流器两者常在同一个数量级（都是 1–10 Hz），(P4-28) 往往<b>不满足</b>，所以 (P4-25) 的修正项不能省。真要省，应给出数值误差估计，而不是一句"假设 $E$ 恒定"。</p>

<h5>4. 严格做法</h5>
<p>把 $E$ 也当状态，线性化后得到 $2\\times2$ 的雅可比：</p>
<div class="eq-row"><div class="eq">$$\\begin{bmatrix}\\Delta P\\\\\\Delta Q\\end{bmatrix}=\\begin{bmatrix}S_{P\\delta}&S_{PE}\\\\S_{Q\\delta}&S_{QE}\\end{bmatrix}\\begin{bmatrix}\\Delta\\delta\\\\\\Delta E\\end{bmatrix}\\tag{P4-29}$$</div></div>
<p>消去快的 $\\Delta E$（令 $\\Delta Q=0$）就回到 (P4-25) 的 $K_{eff}$；保留全部四个元素则得到完整的两模态结果，可看出 P–δ 与 Q–V 是否发生模态耦合。</p>
<p><span class="judge">【判断】</span>"构网变流器 $E$ 恒定"是一个在弱网、大功角下明显偏乐观的假设。若论文的临界切除时间比仿真长 20% 以上，先查这一项。</p>`
  },

  jump: {
    title: '相位跳变：$t=0^+$ 的功率阶跃',
    tag: '故障类型',
    body: `
<h5>1. 发生了什么</h5>
<p>电网侧电压相位瞬间跳变 $\\Delta\\theta$、幅值不变。变流器内电势由控制环节决定，<b>一个控制周期内来不及改变</b>，所以</p>
<div class="eq-row"><div class="eq">$$\\delta_i(0^+)=\\delta_i(0^-)+\\Delta\\theta,\\qquad P_{e,i}(0^+)=K_i\\sin\\left(\\delta_i(0^-)+\\Delta\\theta\\right)\\tag{P4-30}$$</div></div>
<p>这不是"功率随电压平缓下降"，而是<b>功率瞬时跳到新值</b>，可能为负。</p>

<h5>2. 与幅值跌落的对比</h5>
<p>取 $\\delta_0=17^\\circ$、$K=3$、$P_m=0.6$：</p>
<table>
  <thead><tr><th>扰动</th><th>$t=0^+$ 的 $P_e$</th><th>加速功率 $P_m-P_e$</th><th>是否触发限流</th></tr></thead>
  <tbody>
    <tr><td>电压跌到 0.5 pu</td><td class="num">0.44</td><td class="num">0.16</td><td>视电流而定，常触发</td></tr>
    <tr><td>相位跳变 $-30^\\circ$</td><td class="num">$-0.68$</td><td class="num">1.28</td><td>不一定</td></tr>
  </tbody>
</table>
<p>同样"扰动 50%"，相位跳变的初始加速功率是幅值跌落的 <b>8 倍</b>，而且因为电压幅值没变，电流可能仍在限值以内——<b>保护和控制都没有明显动作，但转子已经在被猛推</b>。</p>

<h5>3. 三个容易忽略的细节</h5>
<ul>
  <li><b>跳变方向</b>：$\\Delta\\theta&gt;0$ 使 $P_e$ 先增大（减速），$\\Delta\\theta&lt;0$ 使 $P_e$ 先减小甚至反向（加速）。两者不对称。</li>
  <li><b>跳变持续时间</b>：若相位在几十毫秒内恢复，加速面积是有限的一块；若持续几百毫秒，可能直接越过临界功角。</li>
  <li><b>PLL 的频率尖峰</b>：相位阶跃对 PLL 是一个 $\\Delta\\theta$ 的相角误差冲击，$\\omega_{PLL}$ 会出现尖峰，可能触发频率保护或让电流指令突变。</li>
</ul>

<h5>4. 算例读法</h5>
<p>图 04-5 中 $\\Delta\\theta=-17^\\circ$ 时 $P_e(0^+)=0$，$\\Delta\\theta=-30^\\circ$ 时 $-0.68$。从 $P_m-P_e$ 看，跳变 $-30^\\circ$ 的初始加速功率是 $1.28$ pu，而稳态时只有 $0.6-0.88=-0.28$ pu（减速）——<b>符号都反了</b>。这解释了为什么有些现场记录里"电压看起来正常，机组却失步"。</p>
<p><span class="judge">【判断】</span>做暂态稳定算例时，至少应把"幅值跌落"和"相位跳变"分成两组，不要只做三相短路。相位跳变往往是小扰动试验里最容易复现、也最容易被忽略的工况。</p>`
  },

  feas: {
    title: '功率可行域 $\\Omega$ 怎么画',
    tag: '运行边界',
    body: `
<h5>1. 四条约束</h5>
<div class="eq-row"><div class="eq">$$\\Omega=\\left\\{(P_i,Q_i):\\;|I_i|\\le I_{\\max,i},\\;V_{\\min}\\le V_i\\le V_{\\max},\\;\\lambda_2(\\mathbf S)&gt;0,\\;\\Delta V_{energy}&gt;0\\right\\}\\tag{P4-31}$$</div></div>
<ul>
  <li><b>电流</b>：器件热约束，$|I_i|\\le I_{\\max,i}$，在构网限流模式下直接决定 $P$–$\\delta$ 曲线形状；</li>
  <li><b>电压</b>：$V_{\\min}\\le V_i\\le V_{\\max}$，由并网标准给定；</li>
  <li><b>小信号</b>：$\\lambda_2(\\mathbf S)&gt;0$（严格写是 (P4-17) 的 $\\mu_2&gt;0$）；</li>
  <li><b>暂态</b>：能量裕度 $\\Delta V_{energy}&gt;0$，即故障后减速面积大于加速面积。</li>
</ul>

<h5>2. 边界是"最先被违反的那条"</h5>
<p>在 $(P,Q)$ 平面上逐点校验四条约束，$\\Omega$ 的边界由<b>最先失效</b>的约束决定：</p>
<div class="eq-row"><div class="eq">$$\\partial\\Omega=\\bigcup_k\\left\\{x:\\;g_k(x)=0,\\;g_j(x)\\ge0\\;\\forall j\\ne k\\right\\}\\tag{P4-32}$$</div></div>
<p>两条边界的交点就是<b>约束切换点</b>。工程上常见：低负荷区先碰小信号边界（阻尼不足），高负荷区先碰暂态边界（能量裕度不足），中间有一个拐点。</p>

<h5>3. 三个坑</h5>
<ul>
  <li><b>$\\Omega$ 不一定凸</b>：限流的分段特性会让边界出现折角甚至"洞"（某些中间负荷反而不可行）。不能用"凸包"代替真实边界。</li>
  <li><b>约束之间不独立</b>：$P$ 增大改变 $\\delta$，$\\delta$ 改变 $Q$，$Q$ 又改变 $E$——四条约束通过潮流耦合在一起，逐条单独扫描会高估可行域。</li>
  <li><b>故障场景要固定</b>：$\\Delta V_{energy}$ 依赖故障类型、地点、清除时间。谈"可行域"必须说明"在某个故障场景下"，否则没有意义。</li>
</ul>
<p><span class="judge">【判断】</span>把约束切换点解析地算出来，是"功率可行域"方向最容易做出新意的地方：它把"逐点仿真画边界"变成"分段解析 + 少量校验"，计算量和可解释性都更好。</p>`
  },

  meq: {
    title: '等效惯量 $M_{eq}$ 与三个推论',
    tag: '两机严格解',
    body: `
<h5>1. 推导</h5>
<p>两台机只经电抗 $X$ 互联、无损耗、无本地负荷：$P_{e,1}=K\\sin\\delta=-P_{e,2}$，$\\delta=\\delta_1-\\delta_2$。摇摆方程：</p>
<div class="eq-row"><div class="eq">$$M_1\\ddot\\delta_1=P_{m,1}-K\\sin\\delta,\\qquad M_2\\ddot\\delta_2=P_{m,2}+K\\sin\\delta\\tag{P4-33}$$</div></div>
<p>第一式除以 $M_1$、第二式除以 $M_2$ 后相减：</p>
<div class="eq-row"><div class="eq">$$\\ddot\\delta=\\left(\\frac{P_{m,1}}{M_1}-\\frac{P_{m,2}}{M_2}\\right)-K\\sin\\delta\\left(\\frac{1}{M_1}+\\frac{1}{M_2}\\right)\\tag{P4-34}$$</div></div>
<div class="eq-row"><div class="eq">$$\\boxed{\\;\\ddot\\delta=\\Delta P_M-\\frac{K\\sin\\delta}{M_{eq}},\\qquad M_{eq}=\\frac{M_1M_2}{M_1+M_2}\\;}\\tag{P4-35}$$</div></div>

<h5>2. 三个推论</h5>
<ol>
  <li><b>$M_{eq}$ 小于任一台</b>：$M_{eq}=M_1/(1+M_1/M_2)&lt;M_1$。两机相同时 $M_{eq}=M/2$。</li>
  <li><b>$t_{cr}\\propto\\sqrt{M}$</b>：故两机相同时 $t_{cr}$ 只有"把另一台当无穷大母线"估计的 $\\sqrt{1/2}=0.707$ 倍，单机判据把裕度高估约 <b>41%</b>。</li>
  <li><b>惯量比越小越接近单机</b>：$H_2/H_1\\to0$ 时 $M_{eq}\\to M_1$，单机判据才成立；$H_2/H_1=0.2$ 时比值 $\\sqrt{1/1.2}=0.913$，误差约 9%。</li>
</ol>

<h5>3. 推广到机群</h5>
<p>把临界机群 $\\mathcal C$ 与其余机群 $\\mathcal R$ 各聚合成一台等效机：</p>
<div class="eq-row"><div class="eq">$$M_{\\mathcal C}=\\sum_{i\\in\\mathcal C}M_i,\\qquad M_{\\mathcal R}=\\sum_{j\\in\\mathcal R}M_j,\\qquad M_{eq}=\\frac{M_{\\mathcal C}M_{\\mathcal R}}{M_{\\mathcal C}+M_{\\mathcal R}}\\tag{P4-36}$$</div></div>
<p>成立条件是两群内部相干（(P4-22) 满足）。相干性差时，(P4-36) 仍可算，但等效功率曲线 $P_{e,\\mathcal C}(\\delta_{\\mathcal C})$ 要按"群外机组固定在故障后平衡点、只让 $\\delta_{\\mathcal C}$ 变化"逐点生成，不能简单相加。</p>

<h5>4. 一句话记住</h5>
<p><span class="fact">【推导】</span>两机相对运动<b>严格</b>等于一台单机，只是惯量换成 $M_{eq}$；机群近似成立的前提是"相干"。所有"逐台套单机判据"的错误，都源于忽略了这一步惯量折算。</p>
<p><span class="judge">【判断】</span>论文里给出 $M_{eq}$ 时，最好同时给出相干性检验结果（$\\varepsilon_\\omega$、$\\varepsilon_\\delta$ 的实际值），否则"等效"二字没有依据。</p>`
  }

});
