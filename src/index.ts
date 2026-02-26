import type { Plugin } from "@opencode-ai/plugin";

import {
  createTodoEnforcerConfig,
  type TodoEnforcerOptions,
} from "./todo-enforcer/config";
import { todoEnforcerDebugPingTool } from "./todo-enforcer/debug-tool";
import { createTodoEnforcerOrchestrator } from "./todo-enforcer/orchestrator";
import { createStopStateStore } from "./todo-enforcer/stop-state";

export type { TodoEnforcerOptions } from "./todo-enforcer/config";

export const TodoEnforcerPlugin: Plugin = (input) => {
  const config = createTodoEnforcerConfig();
  const stopState = createStopStateStore();
  const orchestrator = createTodoEnforcerOrchestrator({
    ctx: input,
    config,
    stopState,
  });

  return Promise.resolve({
    tool: {
      todo_enforcer_debug_ping: todoEnforcerDebugPingTool,
    },
    event: orchestrator.onEvent,
    "chat.message": async (payload, output) => {
      await orchestrator.onChatMessage(payload, output);
    },
    "tool.execute.before": async (payload) => {
      await orchestrator.onToolExecuteBefore(payload);
    },
    "tool.execute.after": async (payload) => {
      await orchestrator.onToolExecuteAfter(payload);
    },
  });
};

export const createTodoEnforcerPlugin = (
  options?: TodoEnforcerOptions
): Plugin => {
  return (input) => {
    const config = createTodoEnforcerConfig(options);
    const stopState = createStopStateStore();
    const orchestrator = createTodoEnforcerOrchestrator({
      ctx: input,
      config,
      stopState,
    });

    return Promise.resolve({
      tool: {
        todo_enforcer_debug_ping: todoEnforcerDebugPingTool,
      },
      event: orchestrator.onEvent,
      "chat.message": async (payload, output) => {
        await orchestrator.onChatMessage(payload, output);
      },
      "tool.execute.before": async (payload) => {
        await orchestrator.onToolExecuteBefore(payload);
      },
      "tool.execute.after": async (payload) => {
        await orchestrator.onToolExecuteAfter(payload);
      },
    });
  };
};

export default TodoEnforcerPlugin;
