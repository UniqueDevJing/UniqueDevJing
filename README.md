<div align="center">

<img src="./assets/open-source-flow.svg" alt="从业务问题到可交付系统的工作流" width="100%" />

# 胡景晟 · AI 应用开发

把模型能力接进真实业务，把复杂流程做成可以使用、验证和交付的产品。

<a href="https://github.com/UniqueDevJing/CareNexus">CareNexus</a> ·
<a href="https://github.com/UniqueDevJing/minutestrace">MinutesTrace</a> ·
<a href="https://github.com/UniqueDevJing">全部项目</a>

</div>

<br />

## 现在在做什么

我关注 AI 应用与 Agent 工作流的工程落地：不只验证模型能否回答，还要把上下文、工具、业务状态、权限边界和失败恢复接起来，让结果可解释、可追踪、可交付。

```text
focus  = agent workflows · backend services · product delivery
method = clarify the state → constrain the tool → verify the result
ship   = local test → browser regression → production verification
```

## 两个主力项目

### 01 · [CareNexus](https://github.com/UniqueDevJing/CareNexus)

**医院就诊与运营协同系统**

围绕真实就诊流程，串起症状描述、风险分层、科室匹配、排班号源、预约确认、医生接诊和病历处理。模型负责理解与生成，权限、状态、事务和高风险规则由服务端控制。

`Java` `Spring Boot` `LangChain4j` `Vue 3` `MySQL`

[仓库](https://github.com/UniqueDevJing/CareNexus/) · [在线体验](http://114.215.186.113/CareNexus/)

### 02 · [MinutesTrace](https://github.com/UniqueDevJing/minutestrace)

**会议资料与纪要协同工作台**

从资料导入、异步处理、转写片段，到证据链纪要、人工审批、行动项和正式导出，保留每条结论的来源与版本，避免“生成了但无法复核”。

`Python` `FastAPI` `LangGraph` `Vue 3` `SQLAlchemy`

[仓库](https://github.com/UniqueDevJing/minutestrace/) · [在线体验](http://114.215.186.113/minutestrace/)

## 我的工程方法

| 方向 | 具体实践 |
| --- | --- |
| Agent | LangGraph、LangChain4j、多轮上下文、工具调用、状态机、失败重试与防死循环 |
| 后端 | Python、FastAPI、Java、Spring Boot、RESTful API、参数校验、权限与事务 |
| 数据 | MySQL、SQLite、SQLAlchemy、JDBC、幂等、并发控制 |
| 前端 | Vue 3、TypeScript、Vite、响应式工作台、SSE 进度更新 |
| 交付 | Git、Docker、Nginx、systemd、Linux、接口与浏览器回归 |

## 其他开源项目

| 项目 | 定位 | 入口 |
| --- | --- | --- |
| Mira | 文档检索与可溯源问答系统 | [GitHub](https://github.com/UniqueDevJing/Mira/) |
| Triagent | 多角色任务协作与工具编排框架 | [GitHub](https://github.com/UniqueDevJing/triagent/) |
| CodeCanvas | 从需求到可运行页面的开发验证工作台 | [GitHub](https://github.com/UniqueDevJing/CodeCanvas/) |

## 发布与验证

- CareNexus：患者、医生、护士、管理端工作台；包含后端测试、前端构建、浏览器回归和服务器激活流程。
- MinutesTrace：资料导入、异步处理、证据回溯、人工审批、版本管理和 Word/PDF 导出闭环。
- 每次交付都保留可复现的构建、接口和浏览器验证入口。

## 在线体验

公开演示环境只使用演示数据，不包含真实患者、医生或会议资料。

<details>
<summary>查看演示入口</summary>

| 项目 | 地址 | 演示账号 |
| --- | --- | --- |
| CareNexus | [114.215.186.113/CareNexus](http://114.215.186.113/CareNexus/) | `patient / 123456` · `doctor / 123456` · `admin / 123456` |
| MinutesTrace | [114.215.186.113/minutestrace](http://114.215.186.113/minutestrace/) | `demo / demo123456` · `admin / demo123456` |

</details>

<br />

<div align="center">

[GitHub](https://github.com/UniqueDevJing) · [CareNexus](https://github.com/UniqueDevJing/CareNexus/) · [MinutesTrace](https://github.com/UniqueDevJing/minutestrace/)

</div>
