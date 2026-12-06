/**
 * `title` is the title `/autoname` last produced, if any; `pending` is a
 * title not yet applied, waiting for the session to be idle; `turnOpen` is
 * whether a main-loop turn is under way, kept for a module reloaded mid-turn.
 */
export type TitleState = { title?: string; pending?: string; turnOpen?: boolean }

declare module 'claude-code' {
  interface PluginState {
    'session-management': { sessionTitle: TitleState }
  }
}
