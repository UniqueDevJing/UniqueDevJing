<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/banner-light.svg" />
  <img src="./assets/banner-dark.svg" alt="胡景晟 · UniqueDevJing" width="100%" />
</picture>

<br />

<a href="https://github.com/UniqueDevJing">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=16&duration=3200&pause=1100&color=58A6FF&center=true&vCenter=true&width=760&lines=AI+Application+%26+Agent+Engineer+%C2%B7+Henan+Polytechnic+University;ReAct+Tool+Calling+%C2%B7+LangGraph+%26+LangChain4j+%C2%B7+Read-Only+MCP;Hybrid+RAG+%C2%B7+PageRank+RepoMap+%C2%B7+Guardrails+%26+Golden+Eval" alt="Typing SVG" />
</a>

<br />

<img src="https://komarev.com/ghpvc/?username=UniqueDevJing&style=flat-square&color=0969da&label=Profile+Views" alt="Profile Views" />
<img src="https://img.shields.io/badge/Focus-AI%20Agent%20Engineering-58a6ff?style=flat-square" alt="Focus" />
<img src="https://img.shields.io/badge/CI%20%26%20Quality-SonarCloud%20%7C%20Golden%20Eval-3fb950?style=flat-square" alt="Quality" />
<img src="https://img.shields.io/badge/Education-HPU%20AI%20Track-a371f7?style=flat-square" alt="Education" />

</div>

---

<table>
  <tr>
    <td width="52%" valign="top">
      <h3>AI Agent Engineering Focus</h3>
      <p>专注 <b>AI 应用与智能体（Agent）工程化落地</b>：解决大模型在真实业务中的幻觉、上下文膨胀、工具失控与不可评估问题。</p>
      <ul>
        <li><b>Agent 编排与安全护栏</b>：ReAct 并行 Tool Calling、假设驱动排查、只读 MCP 策略、<code>fail-closed</code> 拦截、Human-in-the-Loop</li>
        <li><b>RAG 与上下文工程</b>：Vector + BM25 RRF 混合检索、句级语义引用归因、<b>PageRank Repo Map</b>、Prompt 压缩与按需注入</li>
        <li><b>评测、可观测与 FinOps</b>：Fault Arena 对抗靶场、Golden Eval 回归门禁、SSE 瀑布流追踪、路由成本台账离线回测</li>
      </ul>
      <p><b>Education</b>：河南理工大学（HPU）· 本科 · AI 应用与智能体方向</p>
    </td>
    <td width="48%" valign="top">
      <h3>Tech Stack &amp; Ecosystem</h3>
      <p>
        <a href="https://skillicons.dev">
          <img src="https://skillicons.dev/icons?i=python,java,fastapi,spring,react,vue,ts,tailwind,vite,postgres,mysql,redis,sqlite,docker,githubactions,linux&perline=8" alt="Engineering Tech Stack" />
        </a>
      </p>
      <p>
        <img src="https://img.shields.io/badge/LangGraph-1C3C3C?style=flat-square&logo=langchain&logoColor=white" alt="LangGraph" />
        <img src="https://img.shields.io/badge/LangChain4j-4D6BFE?style=flat-square" alt="LangChain4j" />
        <img src="https://img.shields.io/badge/MCP-Read--Only-0969da?style=flat-square" alt="MCP" />
        <img src="https://img.shields.io/badge/LanceDB-Hybrid%20RAG-238636?style=flat-square" alt="LanceDB" />
        <img src="https://img.shields.io/badge/Playwright-E2E-2EAD33?style=flat-square&logo=playwright&logoColor=white" alt="Playwright" />
        <img src="https://img.shields.io/badge/SonarCloud-Quality%20Gate-F3702A?style=flat-square&logo=sonarcloud&logoColor=white" alt="SonarCloud" />
        <img src="https://img.shields.io/badge/OpenTelemetry-Tracing-425CC7?style=flat-square&logo=opentelemetry&logoColor=white" alt="OpenTelemetry" />
      </p>
    </td>
  </tr>
</table>

## Agent Engineering Ecosystem

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/agent-matrix-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/agent-matrix-light.svg" />
    <img src="./assets/agent-matrix-dark.svg" alt="AI Agent Engineering Ecosystem Matrix" width="100%" />
  </picture>
</div>

## Flagship Agent Systems

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>01 · <a href="https://github.com/UniqueDevJing/CareNexus">CareNexus</a></h3>
      <p><b>高可靠多角色临床分诊智能体（ReAct + Hybrid RAG + 护栏）</b></p>
      <p>采用“生成与控制分离”设计：两阶段受控 ReAct 循环、否定词感知症状记忆账本、RRF 临床指南溯源、4 秒 SSE 首字看门狗，以及 Golden Eval 自动化回归与 Agent 瀑布流可观测台。</p>
      <p><code>LangChain4j</code> <code>ReAct</code> <code>Hybrid RAG</code> <code>Guardrails</code> <code>SSE</code> <code>Golden Eval</code></p>
      <p><a href="https://github.com/UniqueDevJing/CareNexus">Repository</a> · <a href="http://182.92.240.104/CareNexus/">Live System</a></p>
    </td>
    <td width="50%" valign="top">
      <h3>02 · <a href="https://github.com/UniqueDevJing/TraceOps">TraceOps</a></h3>
      <p><b>事件驱动 AI SRE 故障排查与根因分析智能体（<code>v0.4.0</code>）</b></p>
      <p><code>TelemetryProvider</code> 解耦异步调查平台：支持 Alertmanager 拓扑聚合 + SSE 实时流、并行假设取证 + <code>ToolHealthGuard</code>、只读 MCP 策略、PAVE 漂移/噪音加固、可选 HMAC/Bearer 鉴权、非 root Docker 栈及 10 场景 Fault Arena 基准（<code>SonarCloud OK</code>）。</p>
      <p><code>Python</code> <code>FastAPI</code> <code>RO-MCP</code> <code>SSE</code> <code>PAVE</code> <code>SonarCloud</code></p>
      <p><a href="https://github.com/UniqueDevJing/TraceOps">Repository</a></p>
    </td>
  </tr>
</table>

## Agent Infra, Context Engineering & RAG Tooling

<table>
  <tr>
    <td width="50%" valign="top">
      <b><a href="https://github.com/UniqueDevJing/CodeCanvas">CodeCanvas</a></b> · <code>286+ tests · 6/6 CI</code><br />
      五阶段生成式应用 Agent：自检修复闭环、<b>Aider 式 PageRank Repo Map</b>、<code>CrossFileContractChecker</code> 跨文件校验、JSONL 路由成本台账离线回测与模型分级路由。
    </td>
    <td width="50%" valign="top">
      <b><a href="https://github.com/UniqueDevJing/Mira">Mira</a></b> · <code>723+ tests · R@10=1.00</code><br />
      多模态可信 RAG 问答 Agent：混合检索 + <b>句级语义引用与极性反转核验</b> + 金融数值护栏 2.0（N 元子集复算，硬攻击 29/29、误拒 0/6）。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <b><a href="https://github.com/UniqueDevJing/promptslim">promptslim</a></b><br />
      支持 Prefix-Safe KV 缓存保护与 Tool JSON 紧凑打包的 Prompt 瘦身工具（附保护区掩码与净收益回退闸门）。
    </td>
    <td width="50%" valign="top">
      <b><a href="https://github.com/UniqueDevJing/ai-cost-sentinel">ai-cost-sentinel</a></b><br />
      轻量级 LLM FinOps 网关，一行 <code>base_url</code> 接入，支持 LiteLLM 定价同步、缓存折扣计费、TTFT/业务归因与 Agent 死循环熔断。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <b><a href="https://github.com/UniqueDevJing/minutestrace">MinutesTrace</a></b><br />
      证据链可追溯的多阶段会议协同智能体：支持双栏纪要工作台、逐字稿时间戳反向溯源、行内行动项编辑、说话人合并、人工审批边界（HITL）与安全审计治理。
    </td>
    <td width="50%" valign="top">
      <b><a href="https://github.com/UniqueDevJing/AgentGate">AgentGate</a></b><br />
      通用 AI Agent 红队对抗、轨迹回放与 CI 回归门禁平台：支持 SQLite 历史 Diff、<code>pass@k</code>/<code>pass^k</code> 抖动检测、OpenAI/MCP Adapter 与间接提示注入红队（<a href="http://182.92.240.104/agentgate/">Live Console</a> · <a href="https://github.com/UniqueDevJing/AgentGate/pull/1">PR Gate Demo</a>）。
    </td>
  </tr>
</table>

## Open Source Contributions & PRs

| Repository | Pull Request | Focus | Status |
| :--- | :--- | :--- | :--- |
| `e2b-dev/awesome-ai-agents` | [#2315](https://github.com/e2b-dev/awesome-ai-agents/pull/2315) | 收录 CareNexus（临床 AI 分诊与可控 ReAct 护栏系统） | `Open · CLA Signed` |
| `langchain4j/awesome-langchain4j` | [#36](https://github.com/langchain4j/awesome-langchain4j/pull/36) | 收录 CareNexus（LangChain4j 医疗多智能体实践） | `Open` |
| `UniqueDevJing/TraceOps` | [#1](https://github.com/UniqueDevJing/TraceOps/pull/1) – [#5](https://github.com/UniqueDevJing/TraceOps/pull/5) | 异步 SSE、并行假设取证、`ToolHealthGuard`、只读 MCP、SonarCloud Docker 加固 | `Merged` |
| `UniqueDevJing/Mira` | [#21](https://github.com/UniqueDevJing/Mira/pull/21) – [#22](https://github.com/UniqueDevJing/Mira/pull/22) | 句级引用语义/极性反转核验、金融数值护栏 2.0（N 元复算） | `Merged` |
| `UniqueDevJing/CodeCanvas` | [#4](https://github.com/UniqueDevJing/CodeCanvas/pull/4) – [#5](https://github.com/UniqueDevJing/CodeCanvas/pull/5) | PageRank Repo Map、跨文件契约校验、JSONL 路由成本台账离线回测 | `Merged` |
| `UniqueDevJing/CareNexus` | [#1](https://github.com/UniqueDevJing/CareNexus/pull/1) – [#28](https://github.com/UniqueDevJing/CareNexus/pull/28) | 临床红旗护栏、鉴权加固、N+1 分页优化、覆盖率门禁与无障碍修复 | `Merged` |

## Activity & Metrics

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/stats-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/stats-light.svg" />
    <img src="./assets/stats-light.svg" alt="UniqueDevJing GitHub Stats" width="48%" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/agent-stack-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/agent-stack-light.svg" />
    <img src="./assets/agent-stack-light.svg" alt="Core AI & Agent Stack" width="48%" />
  </picture>
</div>
 <!-- -->

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./dist/github-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./dist/github-snake.svg" />
    <img src="./dist/github-snake.svg" alt="Contribution Snake" width="100%" />
  </picture>
</div>
