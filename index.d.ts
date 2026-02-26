import type { Plugin } from "@opencode-ai/plugin";

export interface TodoEnforcerOptions {
  enabled?: boolean;
  prompt?: string;
  stopCommand?: string;
  skipAgents?: string[];
  countdownMs?: number;
  countdownGraceMs?: number;
  continuationCooldownMs?: number;
  abortWindowMs?: number;
  failureResetWindowMs?: number;
  maxConsecutiveFailures?: number;
  sessionTtlMs?: number;
  sessionPruneIntervalMs?: number;
  debug?: boolean;
  guards?: {
    abortWindow?: boolean;
    backgroundTasks?: boolean;
    skippedAgents?: boolean;
    stopState?: boolean;
  };
  hasRunningBackgroundTasks?: (sessionID: string) => boolean;
  now?: () => number;
}

export declare const TodoEnforcerPlugin: Plugin;
export declare const createTodoEnforcerPlugin: (
  options?: TodoEnforcerOptions
) => Plugin;

export default TodoEnforcerPlugin;
