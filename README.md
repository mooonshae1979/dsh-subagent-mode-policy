# dsh-subagent-mode-policy

DeepSeek 子 agent 模式偏好策略（独立插件，非 agent-teams 场景）。

## 职责

管理「非 AgentTeams 场景」的 DeepSeek 子 agent（`subagent` / `subagent_fork` / `workflow` 成员）的模式偏好：

- **DeepSeek 系列模型（Flash/Pro）一律优先 Anchored Standard**：子 agent 继承 captain 预设（先用 Minimal 双工具锚定，再晋升为全量/resident 工具集）；**不要用 toolFilter 或强制极简工具集**（会裁掉晋升后的 resident catalog / 全量工具，破坏锚定→晋升轨迹）。
- **非 DeepSeek 模型**（如视觉任务用 Doubao）：按形态映射——生成型→极简（双工具）、批处理型→PTC（`run_code`）、探索型→标准。
- **Anchored Standard 全面优于极简模式**：DeepSeek 子 agent 不使用 toolFilter 极简派发。

## 与 dsh-agent-teams 的关系

两者是**并列的两个独立插件**，职责互不包含：

| 插件 | 管理范围 |
|---|---|
| `dsh-agent-teams` | agent-teams 内部成员的派遣**模型偏好 + 模式偏好**（DeepSeek 用 Anchored Standard、`mode: standard`） |
| `dsh-subagent-mode-policy`（本插件） | agent-teams **之外**的 DeepSeek 子 agent 模式偏好（`subagent` / `subagent_fork` / `workflow`） |

默认 section order 为 118（紧邻 agent-teams 的 117），使两条策略块在系统提示词中相邻渲染；但本插件**不依赖** agent-teams，可独立加载。

## 安装

```sh
dsh plugin --profile <name> add <此包路径>
```

## 配置

在 profile 的 `cordis.patch.yml` 中覆盖：

```yaml
- id: subagent-mode-policy
  config:
    promptSectionOrder: 118   # section order，默认 118
```

## 实现

- 纯 node 插件：只注入一条 `systemPrompt` section（`name: subagent-mode-policy`），无 UI、无工具、无客户端。
- 零运行时依赖；仅 peer 依赖 `@deepseek-ai/cordis` 与 `@deepseek-ai/dsh-system-prompt`。
