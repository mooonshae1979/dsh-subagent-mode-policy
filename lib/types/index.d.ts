/**
 * dsh-subagent-mode-policy — DeepSeek 子 agent 模式偏好策略（独立插件）。
 *
 * 管理「非 agent-teams 场景」的 DeepSeek 子 agent（`subagent` /
 * `subagent_fork` / `workflow` 成员）的模式偏好：DeepSeek 系列模型
 * （Flash/Pro）一律优先 Anchored Standard（继承 captain 预设、不裁剪工具）。
 *
 * 与 dsh-agent-teams 的关系：两者是并列的两个独立插件，职责互不包含——
 * - dsh-agent-teams：管理 agent-teams 内部成员的派遣模型偏好与模式偏好；
 * - dsh-subagent-mode-policy：管理 agent-teams 之外的 DeepSeek 子 agent
 *   模式偏好（本插件）。
 *
 * 设计要点：
 * - 独立插件（独立 name/apply/包），只注入一条 systemPrompt section，
 *   无 UI、无工具、无客户端；
 * - 规则与 AGENTS.md / DISPATCH-SPEC / skill 保持一致，作为权威细则。
 *
 * 规则摘要：
 * - 使用 DeepSeek 系列模型（Flash/Pro）的子 agent 一律优先 Anchored Standard
 *   （继承 captain 预设，不裁剪工具），覆盖 subagent / subagent_fork /
 *   workflow 成员；
 * - 非 DeepSeek 模型（如视觉任务用 Doubao）仍按形态选极简/PTC/标准；
 * - Anchored Standard 全面优于极简模式，DeepSeek 子 agent 不使用 toolFilter
 *   极简派发（会裁掉晋升后的 resident catalog / 全量工具，破坏锚定→晋升）。
 *
 * @module dsh-subagent-mode-policy
 */
import type { Context } from '@deepseek-ai/cordis';
import z from '@deepseek-ai/schemastery';
/** Stable cordis plugin name. */
export declare const name = "dsh-subagent-mode-policy";
/** Services required before this plugin can mount. */
export declare const inject: string[];
/** Plugin configuration. */
export interface Config {
    /**
     * Prompt-section order. Default 118 — just after dsh-agent-teams' usage
     * section (117) — so the two policy blocks render adjacently. This is a
     * deliberate ordering preference, not a dependency: the plugin stays fully
     * independent and works even if dsh-agent-teams is absent.
     */
    promptSectionOrder?: number;
}
export declare const Config: z<Config>;
/** The model-facing mode-policy section text (non-AgentTeams DeepSeek subagents). */
export declare function modePolicySectionText(): string;
export declare function apply(ctx: Context, config: Config): void;
