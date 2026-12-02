export const usage = {
  amount: '400 亿+',
  date: '2026-12-02',
  label: '累计使用 AI Token',
  source: '个人使用统计（自报）',
};

type Milestone = {project: string; date: string; status: string; title: string; result: string; detail: string; proof?: [string, string]};
export const milestones: Milestone[] = [
  {project:'rpa', date:'2026-12-01', status:'生产运行 · 扩容验证中', title:'RPA 路由添加从生产巡检走向 2,000 票扩容', result:'批量巡检并按需补录路由，保存后回读确认。已只读核验 1,000 个真实唯一运单，并完成 2,000 票高峰隔离压测。', detail:'2,000 票隔离压测共保存并回读 3,000 个模拟节点。12 月 1 日完成双写入链路的小范围验收准备，尚未启用第二条生产写入链路。生产扩容仍需真实业务高峰的吞吐、积压与回读验证。', proof:['打开物流自动化门户','https://rpa.meiouyuncang.com/']},
  {project:'open-toolkit', date:'2026-12-02', status:'已开源', title:'跨境业务离线工具箱', result:'7 个开源工具，覆盖流水标准化、结算对账、FBA 移除件核对、PDF 与 Excel 预检、凭证导入预检及中文稿件数字核对。', detail:'每个工具均有可独立运行的虚构样例。FBA 示例特意让箱内总数一致，仍能按商品识别错货；财务工具保留来源行号，把证据不足的差异交给人工。', proof:['查看开源工具与样例','https://github.com/s1166921-png']},
  {project:'geo', date:'2026-12-01', status:'实验已验证', title:'GEO Lab 追溯回答里的每处引用', result:'固定问句、原文版本和来源快照，回放 DeepSeek 与腾讯元宝的回答，区分候选来源、正文引用和品牌提及。', detail:'一组元宝网页样本归档了 42 张来源卡与 21 处正文标注，回放覆盖 57 次编号关联。样本中没有观察到自有品牌引用，这次验证证明引用可追溯，不代表整体引用率提升。', proof:['查看公开内容站','https://news.meiouyuncang.com/']},
  {project:'geo-web', date:'2026-11-27', status:'单次发布已验证', title:'资讯发布补上失败恢复和去重', result:'将稿件与当前版本的来源审查绑定，归档生成回执；当主流程和备用流程均明确失败时，再按规则补发。', detail:'恢复当天的公开文章，部署后确认主任务不会重复生成或发文。部分分发平台的公开状态未核实，长期无人值守仍需持续观察。', proof:['查看当天公开文章','https://news.meiouyuncang.com/article/2026-11-27-warehouse-c780784c/']},
  {project:'sharkboom', date:'2026-11-24', status:'官网已上线', title:'鲨保保从 3D 官网接入业务办理', result:'以 3D 鲨鱼作为品牌首屏，展示 5 类险种，支持在线填表与本地 Excel 导出，并实现审核、报价、费用确认和出单跟进。', detail:'支付与订单在独立服务处理，商户未配置时禁用支付。GitHub Pages 是静态展样，正式网站提供业务入口。', proof:['打开鲨保保官网','https://sharkboom.meiouyuncang.com/']},
  {project:'ml', date:'2026-11-17', status:'模拟运行与回测', title:'Scalper 增加 QMT 原生模拟观察', result:'验证 QMT 原生模拟环境能用实时行情运行策略评估。另对 6 个标的、85 个交易日回放，比较最低起单金额、净利润门槛和趋势持有。', detail:'原生观察窗口没有虚拟成交。有限样本中部分候选减少了交易次数和常规情景亏损，但压力情景未稳定优于基线。回测不计入既有虚拟盘净值。'},
  {project:'accounting', date:'2026-11-10', status:'生产入口已核实', title:'从 PDF 转换升级到凭证迁账工作台', result:'按报表内容判断期间，支持跨月拆分、汇率选择、底稿复核及重新生成。把网页凭证生成与桌面迁账包提取、校验和回传接起来。', detail:'10 月发布验收中，4 份不同站点的真实单月 PDF 分别按月初、月末汇率各生成 15 张凭证。11 月核实生产已有按月任务，正式入账仍由财务复核。', proof:['打开凭证迁账工作台（需登录）','https://accounting.meiouyuncang.com/']},
  {project:'accounting-robot', date:'2026-11-10', status:'本机验收通过', title:'凭证生成流程做成本机机器人', result:'按资料齐备状态建任务，识别 PDF 公司与期间，最终将 33 份实际 PDF 处理为 67 张凭证，核对 339 项。', detail:'独立本机环境实测，重复扫描未重复建任务。公司归属不明确时保留待核查，不自动重放结果不明的操作；验收未执行正式账套写入。'},
  {project:'customer', date:'2026-10-26', status:'隔离场景测试', title:'AI 客服用多轮会话做行为回归', result:'通过真实接口和模型回放 50 个模拟客户场景、162 轮消息，原始自动断言的通过场景从 34 个提升至 50 个。', detail:'这组结果衡量预定义检查项，另有 10 项独立体验警示。测试在隔离实例运行，不代表线上满意度或真实客户转化。'},
];
