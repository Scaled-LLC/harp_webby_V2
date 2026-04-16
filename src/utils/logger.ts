type LogLevel = 'debug' | 'info' | 'warn' | 'error'

const LEVEL_PRIORITY: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
}

const debugOverride =
  typeof window !== 'undefined' && (new URLSearchParams(window.location.search).has('debug') || localStorage.getItem('harp_debug') === 'true')

const MIN_LEVEL: LogLevel = import.meta.env.DEV || debugOverride ? 'debug' : 'error'

function shouldLog(level: LogLevel): boolean {
  return LEVEL_PRIORITY[level] >= LEVEL_PRIORITY[MIN_LEVEL]
}

function formatMessage(namespace: string, message: string): string {
  return `[${namespace}] ${message}`
}

export function createLogger(namespace: string) {
  return {
    debug(message: string, data?: Record<string, unknown>) {
      if (!shouldLog('debug')) return
      console.debug(formatMessage(namespace, message), data ?? '')
    },
    info(message: string, data?: Record<string, unknown>) {
      if (!shouldLog('info')) return
      console.info(formatMessage(namespace, message), data ?? '')
    },
    warn(message: string, data?: Record<string, unknown>) {
      if (!shouldLog('warn')) return
      console.warn(formatMessage(namespace, message), data ?? '')
    },
    error(message: string, data?: Record<string, unknown>) {
      if (!shouldLog('error')) return
      console.error(formatMessage(namespace, message), data ?? '')
    },
  }
}
