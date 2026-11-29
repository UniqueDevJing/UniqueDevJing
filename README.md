<div align="center">

<img src="./assets/open-source-flow.svg" alt="从业务问题到可交付系统的工作流" width="100%" />

# 胡景晟

AI 应用开发 · Agent 工作流 · 后端工程

在 Python/FastAPI 与 Java/Spring Boot 中，把模型能力接进真实业务流程。

<a href="https://github.com/UniqueDevJing/CareNexus">CareNexus</a> ·
<a href="https://github.com/UniqueDevJing/minutestrace">MinutesTrace</a> ·
<a href="https://github.com/UniqueDevJing">全部项目</a>

</div>

<br />

## Current focus

正在完善两个可以直接演示和验证的业务系统：医疗就诊协同、会议资料与纪要协同。

```text
working on  : CareNexus · MinutesTrace
build with  : Python · FastAPI · LangGraph · Java · Spring Boot
care about  : clear states · controlled tools · traceable results
ship by     : API tests · browser regression · production verification
```

## Selected work

### 01 · [CareNexus](https://github.com/UniqueDevJing/CareNexus)

**医院就诊与运营协同系统**

将症状描述、风险分层、科室匹配、排班号源、预约确认、医生接诊和病历处理串成一条业务链路。模型负责理解与生成，权限、状态、事务和高风险规则由服务端控制。

**重点工程**：患者上下文恢复、可预约号源校验、预约幂等与并发控制、医生接诊工作台、运营观测。

`Java` `Spring Boot` `LangChain4j` `Vue 3` `MySQL`

[仓库](https://github.com/UniqueDevJing/CareNexus/) · [在线体验](http://114.215.186.113/CareNexus/)

### 02 · [MinutesTrace](https://github.com/UniqueDevJing/minutestrace)

**会议资料与纪要协同工作台**

从资料导入、异步处理、转写片段，到证据链纪要、人工审批、行动项和正式导出，保留每条结论的来源与版本，让生成结果可以被复核。

**重点工程**：异步任务状态机、转写片段与时间戳、结论证据回溯、人工确认边界、失败重试与版本管理。

`Python` `FastAPI` `LangGraph` `Vue 3` `SQLAlchemy`

[仓库](https://github.com/UniqueDevJing/minutestrace/) · [在线体验](http://114.215.186.113/minutestrace/)

## Engineering profile

| 能力 | 我实际使用的技术与方法 |
| --- | --- |
| Agent workflows | LangGraph、LangChain4j、多轮上下文、工具调用、状态机、失败重试与防死循环 |
| Backend systems | Python、FastAPI、Java、Spring Boot、RESTful API、参数校验、权限与事务 |
| Data and state | MySQL、SQLite、SQLAlchemy、JDBC、幂等、并发控制 |
| Product delivery | Vue 3、TypeScript、Vite、SSE、Nginx、systemd、Linux |

## Other projects

| 项目 | 定位 | 入口 |
| --- | --- | --- |
| Mira | 文档检索与可溯源问答系统 | [GitHub](https://github.com/UniqueDevJing/Mira/) |
| Triagent | 多角色任务协作与工具编排框架 | [GitHub](https://github.com/UniqueDevJing/triagent/) |
| CodeCanvas | 从需求到可运行页面的开发验证工作台 | [GitHub](https://github.com/UniqueDevJing/CodeCanvas/) |

## Delivery notes

- 关键流程以服务端状态、权限、事务和数据校验为准，不把安全边界交给模型或前端。
- 项目保留接口测试、前端构建、浏览器回归和部署配置，方便复现和复核。
- 公开演示环境只使用演示数据，不包含真实患者、医生或会议资料。

<details>
<summary>演示入口</summary>

| 项目 | 地址 | 演示账号 |
| --- | --- | --- |
| CareNexus | [114.215.186.113/CareNexus](http://114.215.186.113/CareNexus/) | `patient / 123456` · `doctor / 123456` · `admin / 123456` |
| MinutesTrace | [114.215.186.113/minutestrace](http://114.215.186.113/minutestrace/) | `demo / demo123456` · `admin / demo123456` |

</details>

<br />

<div align="center">

[GitHub](https://github.com/UniqueDevJing) · [CareNexus](https://github.com/UniqueDevJing/CareNexus/) · [MinutesTrace](https://github.com/UniqueDevJing/minutestrace/)

</div>
