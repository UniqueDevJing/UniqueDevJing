<div align="center">

# OPEN SOURCE INDEX

### 胡景晟 · AI 应用开发

把模型能力接进真实业务，把复杂流程做成可以使用、验证和交付的产品。

<a href="#项目索引">项目索引</a> · <a href="#工程方向">工程方向</a> · <a href="#文档入口">文档入口</a> · <a href="#在线体验">在线体验</a>

</div>

<br />

<table>
<tr>
<td width="58%" valign="top">

## 当前在做

我主要做 AI 应用和 Agent 工作流，关注的不只是模型输出，还包括角色权限、状态流转、工具调用、异常恢复和数据可追溯。

目前维护两个主力项目：一个面向真实就医协同，一个面向会议资料与纪要协作。它们都从业务链路出发，再决定模型应该参与什么、什么时候交给确定性规则处理。

</td>
<td width="42%" valign="top">

### 工作方式

```text
问题定义
   ↓
业务状态与数据边界
   ↓
Agent / API / 前端工作流
   ↓
测试、观测与上线
```

</td>
</tr>
</table>

<br />

## 项目索引

### 01 · CareNexus

**医院就诊与运营协同系统**

患者从症状描述开始，经过风险分层、就诊方向、排班号源和预约确认，进入医生接诊与病历处理流程。项目重点是把模型建议放在可控边界内，让权限、状态和事务由服务端负责。

`Java` `Spring Boot` `LangChain4j` `Vue 3` `MySQL`

[仓库](https://github.com/UniqueDevJing/CareNexus/) · [在线体验](http://114.215.186.113/CareNexus/)

<br />

### 02 · MinutesTrace

**会议资料与纪要协同工作台**

从资料导入、异步处理、转写片段到证据链纪要、人工审批和正式导出，保留每条结论的来源与版本。项目重点是异步任务、Agent 状态流转、人工确认和失败恢复。

`Python` `FastAPI` `LangGraph` `Vue 3` `SQLAlchemy`

[仓库](https://github.com/UniqueDevJing/minutestrace/) · [在线体验](http://114.215.186.113/minutestrace/)

<br />

## 工程方向

| 方向 | 我实际使用的技术与方法 |
| --- | --- |
| Agent 应用 | LangGraph、LangChain4j、多轮上下文、工具调用、状态机、失败重试 |
| 后端服务 | Python、FastAPI、Java、Spring Boot、RESTful API、异步任务 |
| 数据与一致性 | MySQL、SQLite、事务控制、权限校验、幂等与并发处理 |
| 前端工作台 | Vue 3、TypeScript、Vite、响应式布局、SSE 进度更新 |
| 交付验证 | 接口测试、浏览器回归、生产构建、Nginx、systemd、Linux |

## 发布记录

| 项目 | 最近一次可核验的工作 |
| --- | --- |
| CareNexus | 完成患者、医生、护士和管理端的响应式布局与内容遮挡修复；生产部署由 GitHub Actions 完成构建、浏览器回归和服务器激活。 |
| MinutesTrace | 保持资料导入、异步处理、证据回溯、人工审批和导出的完整工作流，并提供接口与前端构建验证。 |

## 文档入口

- [CareNexus README](https://github.com/UniqueDevJing/CareNexus/blob/main/README.md) · [架构与业务说明](https://github.com/UniqueDevJing/CareNexus/tree/main/docs)
- [MinutesTrace README](https://github.com/UniqueDevJing/minutestrace/blob/main/README.md)
- [Mira](https://github.com/UniqueDevJing/Mira/) · [Triagent](https://github.com/UniqueDevJing/triagent/) · [CodeCanvas](https://github.com/UniqueDevJing/CodeCanvas/)

## 在线体验

两个演示环境均为公开演示数据，不包含真实患者、医生或会议资料。

<details>
<summary>查看演示入口与账号</summary>

| 项目 | 地址 | 演示账号 |
| --- | --- | --- |
| CareNexus | [114.215.186.113/CareNexus](http://114.215.186.113/CareNexus/) | `patient / 123456` · `doctor / 123456` · `admin / 123456` |
| MinutesTrace | [114.215.186.113/minutestrace](http://114.215.186.113/minutestrace/) | `demo / demo123456` · `admin / demo123456` |

</details>

<br />

<div align="center">

[GitHub](https://github.com/UniqueDevJing) · [CareNexus](https://github.com/UniqueDevJing/CareNexus/) · [MinutesTrace](https://github.com/UniqueDevJing/minutestrace/)

</div>
