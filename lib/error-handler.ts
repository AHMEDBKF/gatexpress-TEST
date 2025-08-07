export interface ApiError {
  message: string;
  code?: string;
  status: number;
}

export class DatabaseError extends Error {
  constructor(message: string, public originalError?: Error) {
    super(message);
    this.name = 'DatabaseError';
  }
}

export function handleDatabaseError(error: unknown): ApiError {
  // Log the actual error for debugging (only in development/server logs)
  if (process.env.NODE_ENV !== 'production') {
    console.error('Database Error:', error);
  }

  // Check for common SQL error patterns
  const errorMessage = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();

  // Connection errors
  if (errorMessage.includes('connection') || errorMessage.includes('connect')) {
    return {
      message: 'Service temporarily unavailable. Please try again later.',
      code: 'CONNECTION_ERROR',
      status: 503
    };
  }

  // Syntax errors
  if (errorMessage.includes('syntax') || errorMessage.includes('malformed')) {
    return {
      message: 'Invalid request format.',
      code: 'INVALID_REQUEST',
      status: 400
    };
  }

  // Constraint violations (duplicate keys, foreign key violations)
  if (errorMessage.includes('unique') || errorMessage.includes('duplicate')) {
    return {
      message: 'This record already exists.',
      code: 'DUPLICATE_RECORD',
      status: 409
    };
  }

  if (errorMessage.includes('foreign key') || errorMessage.includes('constraint')) {
    return {
      message: 'Cannot perform this action due to data relationships.',
      code: 'CONSTRAINT_VIOLATION',
      status: 400
    };
  }

  // Permission errors
  if (errorMessage.includes('permission') || errorMessage.includes('access denied')) {
    return {
      message: 'Access denied.',
      code: 'ACCESS_DENIED',
      status: 403
    };
  }

  // Generic database error
  return {
    message: 'An error occurred while processing your request.',
    code: 'DATABASE_ERROR',
    status: 500
  };
}

export function createErrorResponse(error: ApiError) {
  return Response.json(
    {
      error: true,
      message: error.message,
      code: error.code
    },
    { status: error.status }
  );
}
