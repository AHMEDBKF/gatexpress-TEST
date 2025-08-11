// Simple activity logger for production
export class ActivityLogger {
  static log(action: string, details?: any) {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[ACTIVITY] ${action}`, details)
    }
    // In production, you could send to a logging service
  }

  static error(message: string, error?: any) {
    console.error(`[ERROR] ${message}`, error)
    // In production, you could send to error tracking service
  }

  static warn(message: string, details?: any) {
    console.warn(`[WARNING] ${message}`, details)
  }
}
