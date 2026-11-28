<div align="center">

# 胡景晟 · AI 应用开发

把模型能力接进真实业务，把复杂流程做成可以使用、验证和交付的产品。

`Python` `FastAPI` `LangGraph` `Java` `Spring Boot` `Vue 3` `MySQL`

<a href="#关于我">关于我</a> · <a href="#项目索引">项目索引</a> · <a href="#工程方向">工程方向</a> · <a href="#在线体验">在线体验</a>

</div>

<br />

## 关于我

我主要做 AI 应用与 Agent 工作流，关注的不只是模型能不能回答，还包括：角色和权限是否清楚，业务状态是否完整，工具失败后能不能恢复，最终结果能不能被追溯。

| 后端工程 | AI 应用工程 | 交付验证 |
| --- | --- | --- |
| Python、FastAPI、Java、Spring Boot、RESTful API、异步任务 | LangGraph、LangChain4j、RAG、工具调用、结构化输出、状态机 | 接口测试、浏览器回归、生产构建、Nginx、systemd、Linux |

## Focus Console

```text
> profile
  role        : AI Application Developer
  focus       : Agent workflows, backend services, product delivery
  current     : CareNexus · MinutesTrace
  principles  : clear states, controlled tools, traceable results
  ship        : test locally → verify in browser → deploy with rollback
```

<p align="center">
  <img src="./assets/open-source-flow.svg" alt="Projects flow into releases and documentation" width="100%" />
</p>

## 项目索引

### 01 · CareNexus

**医院就诊与运营协同系统**

从症状描述、风险分层、就诊方向，到排班号源、预约确认、医生接诊和病历处理，打通患者、医生与运营侧的业务链路。模型负责理解与生成，权限、状态、事务和高风险规则由服务端控制。

`Java` `Spring Boot` `LangChain4j` `Vue 3` `MySQL`

[仓库](https://github.com/UniqueDevJing/CareNexus/) · [在线体验](http://114.215.186.113/CareNexus/)

### 02 · MinutesTrace

**会议资料与纪要协同工作台**

从资料导入、异步处理、转写片段，到证据链纪要、人工审批、行动项和正式导出，保留结论来源与版本。项目重点是 Agent 状态流转、异步任务、人工确认和失败恢复。

`Python` `FastAPI` `LangGraph` `Vue 3` `SQLAlchemy`

[仓库](https://github.com/UniqueDevJing/minutestrace/) · [在线体验](http://114.215.186.113/minutestrace/)

## 工程方向

| 模块 | 技术与实践 |
| --- | --- |
| Agent | LangGraph、LangChain4j、多轮上下文、工具调用、状态机、失败重试与防死循环 |
| 后端 | Python、FastAPI、Java、Spring Boot、参数校验、权限与事务 |
| 数据 | MySQL、SQLite、SQLAlchemy、JDBC、幂等、并发控制 |
| 前端 | Vue 3、TypeScript、Vite、响应式工作台、SSE 进度更新 |
| 交付 | Git、Docker、Nginx、systemd、Linux、接口与浏览器回归 |

## 开源项目

| 项目 | 定位 | 入口 |
| --- | --- | --- |
| Mira | 文档检索与可溯源问答系统 | [GitHub](https://github.com/UniqueDevJing/Mira/) |
| Triagent | 多角色任务协作与工具编排框架 | [GitHub](https://github.com/UniqueDevJing/triagent/) |
| CodeCanvas | 从需求到可运行页面的开发验证工作台 | [GitHub](https://github.com/UniqueDevJing/CodeCanvas/) |

## 发布记录

| 项目 | 当前可核验的交付内容 |
| --- | --- |
| CareNexus | 患者、医生、护士、管理端响应式工作台；GitHub Actions 完成后端测试、前端构建、浏览器回归和服务器激活。 |
| MinutesTrace | 资料导入、异步处理、证据回溯、人工审批、版本管理和 Word/PDF 导出闭环。 |

## 文档入口

- [CareNexus README](https://github.com/UniqueDevJing/CareNexus/blob/main/README.md) · [项目文档](https://github.com/UniqueDevJing/CareNexus/tree/main/docs)
- [MinutesTrace README](https://github.com/UniqueDevJing/minutestrace/blob/main/README.md)
- [个人简历与作品集说明](https://github.com/UniqueDevJing/UniqueDevJing)

## 在线体验

公开演示环境只使用演示数据，不包含真实患者、医生或会议资料。

<details>
<summary>查看入口与演示账号</summary>

| 项目 | 地址 | 演示账号 |
| --- | --- | --- |
| CareNexus | [114.215.186.113/CareNexus](http://114.215.186.113/CareNexus/) | `patient / 123456` · `doctor / 123456` · `admin / 123456` |
| MinutesTrace | [114.215.186.113/minutestrace](http://114.215.186.113/minutestrace/) | `demo / demo123456` · `admin / demo123456` |

</details>

<br />

<div align="center">

[GitHub](https://github.com/UniqueDevJing) · [CareNexus](https://github.com/UniqueDevJing/CareNexus/) · [MinutesTrace](https://github.com/UniqueDevJing/minutestrace/)

</div>
