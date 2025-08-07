# Production Deployment Guide - GateExpress Logistics

## 1. Environment Setup

### Production Environment Variables
```env
# .env.production
NODE_ENV=production
NEXT_PUBLIC_BASE_URL=https://gatexpress.ma

# Database
DATABASE_URL=postgresql://username:password@host:5432/gatexpress_production
DB_SSL=true
DB_POOL_SIZE=20

# Authentication & Security
JWT_SECRET=super-secure-production-secret-key-32-chars-min
JWT_EXPIRE_TIME=7d
BCRYPT_ROUNDS=12
SESSION_TIMEOUT=3600000

# External Services
GOOGLE_MAPS_API_KEY=your-production-maps-key
SMS_API_KEY=your-production-sms-key
SMTP_HOST=smtp.your-domain.com
SMTP_USER=noreply@gatexpress.ma
SMTP_PASSWORD=your-production-email-password

# Payment
PAYMENT_PROVIDER=stripe
STRIPE_PUBLIC_KEY=pk_live_your-production-key
STRIPE_SECRET_KEY=sk_live_your-production-key
STRIPE_WEBHOOK_SECRET=whsec_production_webhook_secret

# File Storage
UPLOAD_DIR=/var/www/uploads
S3_BUCKET=gatexpress-production
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
AWS_REGION=eu-west-1

# Monitoring & Logging
SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id
LOG_LEVEL=error
ANALYTICS_ID=GA-XXXXX-X

# Performance
REDIS_URL=redis://localhost:6379
CACHE_TTL=3600
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=100

# Security
CORS_ORIGIN=https://gatexpress.ma
TRUSTED_PROXIES=127.0.0.1,10.0.0.0/8
HELMET_ENABLED=true
```

### Docker Configuration
```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
RUN \
  if [ -f yarn.lock ]; then yarn --frozen-lockfile; \
  elif [ -f package-lock.json ]; then npm ci; \
  elif [ -f pnpm-lock.yaml ]; then yarn global add pnpm && pnpm i --frozen-lockfile; \
  else echo "Lockfile not found." && exit 1; \
  fi

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Next.js collects completely anonymous telemetry data about general usage.
ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### Docker Compose for Full Stack
```yaml
# docker-compose.prod.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://postgres:password@db:5432/gatexpress
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis
    restart: unless-stopped
    networks:
      - app-network

  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: gatexpress
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./init.sql:/docker-entrypoint-initdb.d/init.sql
    restart: unless-stopped
    networks:
      - app-network

  redis:
    image: redis:7-alpine
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data
    restart: unless-stopped
    networks:
      - app-network

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
      - /var/www/uploads:/var/www/uploads
    depends_on:
      - app
    restart: unless-stopped
    networks:
      - app-network

volumes:
  postgres_data:
  redis_data:

networks:
  app-network:
    driver: bridge
```

## 2. Nginx Configuration

### SSL & Load Balancing
```nginx
# nginx.conf
events {
    worker_connections 1024;
}

http {
    upstream app {
        server app:3000;
        # Add more app instances for load balancing
        # server app2:3000;
        # server app3:3000;
    }

    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
    limit_req_zone $binary_remote_addr zone=login:10m rate=1r/s;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    # Security headers
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains";

    server {
        listen 80;
        server_name gatexpress.ma www.gatexpress.ma;
        return 301 https://$server_name$request_uri;
    }

    server {
        listen 443 ssl http2;
        server_name gatexpress.ma www.gatexpress.ma;

        ssl_certificate /etc/nginx/ssl/gatexpress.ma.crt;
        ssl_certificate_key /etc/nginx/ssl/gatexpress.ma.key;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers ECDHE-RSA-AES128-GCM-SHA256:ECDHE-RSA-AES256-GCM-SHA384;

        # File upload size
        client_max_body_size 10M;

        # Static files
        location /uploads/ {
            alias /var/www/uploads/;
            expires 1y;
            add_header Cache-Control "public, immutable";
        }

        # API rate limiting
        location /api/ {
            limit_req zone=api burst=20 nodelay;
            proxy_pass http://app;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Login rate limiting
        location /api/auth/login {
            limit_req zone=login burst=5 nodelay;
            proxy_pass http://app;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Main application
        location / {
            proxy_pass http://app;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            
            # WebSocket support
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection "upgrade";
        }
    }
}
```

## 3. Database Migration & Optimization

### Production Database Setup
```sql
-- init.sql
-- Database optimization for production
CREATE DATABASE gatexpress;

-- Create user with limited permissions
CREATE USER gatexpress_app WITH PASSWORD 'secure_password';
GRANT CONNECT ON DATABASE gatexpress TO gatexpress_app;

\c gatexpress;

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Performance indexes
CREATE INDEX CONCURRENTLY idx_packages_status ON packages(status);
CREATE INDEX CONCURRENTLY idx_packages_client_id ON packages(client_id);
CREATE INDEX CONCURRENTLY idx_packages_created_at ON packages(created_at);
CREATE INDEX CONCURRENTLY idx_users_email ON users(email);
CREATE INDEX CONCURRENTLY idx_users_status ON users(status);
CREATE INDEX CONCURRENTLY idx_deliveries_driver_id ON deliveries(driver_id);
CREATE INDEX CONCURRENTLY idx_deliveries_scheduled_date ON deliveries(scheduled_date);

-- Full-text search indexes
CREATE INDEX CONCURRENTLY idx_packages_search ON packages USING gin(to_tsvector('arabic', from_address || ' ' || to_address));
CREATE INDEX CONCURRENTLY idx_users_search ON users USING gin(to_tsvector('arabic', full_name || ' ' || email));

-- Grant permissions
GRANT USAGE ON SCHEMA public TO gatexpress_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO gatexpress_app;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO gatexpress_app;

-- Connection pooling settings
ALTER SYSTEM SET max_connections = 200;
ALTER SYSTEM SET shared_buffers = '256MB';
ALTER SYSTEM SET effective_cache_size = '1GB';
ALTER SYSTEM SET work_mem = '4MB';
ALTER SYSTEM SET maintenance_work_mem = '64MB';

SELECT pg_reload_conf();
```

## 4. Monitoring & Logging

### Logging Configuration
```typescript
// lib/logger.ts
import winston from 'winston'
import DailyRotateFile from 'winston-daily-rotate-file'

const logFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json()
)

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: logFormat,
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    }),
    new DailyRotateFile({
      filename: 'logs/application-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      maxSize: '20m',
      maxFiles: '14d'
    }),
    new DailyRotateFile({
      filename: 'logs/error-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      level: 'error',
      maxSize: '20m',
      maxFiles: '30d'
    })
  ]
})

// Structured logging for different events
export const logEvents = {
  userLogin: (userId: string, ip: string) => {
    logger.info('User login', { userId, ip, event: 'user_login' })
  },
  packageCreated: (packageId: string, userId: string) => {
    logger.info('Package created', { packageId, userId, event: 'package_created' })
  },
  paymentProcessed: (paymentId: string, amount: number, status: string) => {
    logger.info('Payment processed', { paymentId, amount, status, event: 'payment_processed' })
  },
  errorOccurred: (error: Error, context: string) => {
    logger.error('Application error', { error: error.message, stack: error.stack, context })
  }
}
```

### Health Check Endpoint
```typescript
// app/api/health/route.ts
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  const healthCheck = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: process.env.npm_package_version || '1.0.0',
    services: {}
  }

  try {
    // Test database connection
    await prisma.$queryRaw`SELECT 1`
    healthCheck.services.database = 'healthy'
  } catch (error) {
    healthCheck.services.database = 'unhealthy'
    healthCheck.status = 'degraded'
  }

  try {
    // Test Redis connection
    const redis = new Redis(process.env.REDIS_URL)
    await redis.ping()
    healthCheck.services.redis = 'healthy'
    redis.disconnect()
  } catch (error) {
    healthCheck.services.redis = 'unhealthy'
    healthCheck.status = 'degraded'
  }

  const statusCode = healthCheck.status === 'ok' ? 200 : 503
  return NextResponse.json(healthCheck, { status: statusCode })
}
```

## 5. Performance Optimization

### Caching Strategy
```typescript
// lib/cache.ts
import Redis from 'ioredis'

class CacheService {
  private redis: Redis

  constructor() {
    this.redis = new Redis(process.env.REDIS_URL)
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const value = await this.redis.get(key)
      return value ? JSON.parse(value) : null
    } catch (error) {
      console.error('Cache get error:', error)
      return null
    }
  }

  async set(key: string, value: any, ttl: number = 3600): Promise<void> {
    try {
      await this.redis.setex(key, ttl, JSON.stringify(value))
    } catch (error) {
      console.error('Cache set error:', error)
    }
  }

  async del(key: string): Promise<void> {
    try {
      await this.redis.del(key)
    } catch (error) {
      console.error('Cache delete error:', error)
    }
  }

  async flushPattern(pattern: string): Promise<void> {
    try {
      const keys = await this.redis.keys(pattern)
      if (keys.length > 0) {
        await this.redis.del(...keys)
      }
    } catch (error) {
      console.error('Cache flush pattern error:', error)
    }
  }
}

export const cache = new CacheService()

// Cache decorator for API routes
export function withCache(ttl: number = 3600) {
  return function(target: any, propertyName: string, descriptor: PropertyDescriptor) {
    const method = descriptor.value

    descriptor.value = async function(...args: any[]) {
      const cacheKey = `api:${propertyName}:${JSON.stringify(args)}`
      
      // Try to get from cache
      const cached = await cache.get(cacheKey)
      if (cached) {
        return cached
      }

      // Execute original method
      const result = await method.apply(this, args)
      
      // Cache the result
      await cache.set(cacheKey, result, ttl)
      
      return result
    }
  }
}
```

## 6. Security Hardening

### Security Middleware
```typescript
// middleware/security.ts
import { NextRequest, NextResponse } from 'next/server'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'

// Rate limiting per IP
const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP',
  standardHeaders: true,
  legacyHeaders: false,
})

export function securityMiddleware(req: NextRequest) {
  const response = NextResponse.next()

  // Security headers
  response.headers.set('X-DNS-Prefetch-Control', 'off')
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin')
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')

  // CSP Header
  const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline' maps.googleapis.com;
    style-src 'self' 'unsafe-inline' fonts.googleapis.com;
    img-src 'self' blob: data: maps.gstatic.com *.googleapis.com;
    font-src 'self' fonts.gstatic.com;
    connect-src 'self' *.googleapis.com;
    frame-src 'none';
  `.replace(/\s{2,}/g, ' ').trim()

  response.headers.set('Content-Security-Policy', cspHeader)

  return response
}
```

## 7. Backup & Recovery

### Automated Backup Script
```bash
#!/bin/bash
# backup.sh

# Configuration
DB_HOST="localhost"
DB_NAME="gatexpress"
DB_USER="postgres"
BACKUP_DIR="/var/backups/gatexpress"
DATE=$(date +%Y%m%d_%H%M%S)

# Create backup directory
mkdir -p $BACKUP_DIR

# Database backup
pg_dump -h $DB_HOST -U $DB_USER -d $DB_NAME | gzip > $BACKUP_DIR/db_backup_$DATE.sql.gz

# Files backup
tar -czf $BACKUP_DIR/files_backup_$DATE.tar.gz /var/www/uploads

# Upload to S3 (optional)
aws s3 cp $BACKUP_DIR/db_backup_$DATE.sql.gz s3://gatexpress-backups/
aws s3 cp $BACKUP_DIR/files_backup_$DATE.tar.gz s3://gatexpress-backups/

# Cleanup old backups (keep 30 days)
find $BACKUP_DIR -name "*.gz" -mtime +30 -delete

echo "Backup completed: $DATE"
```

## 8. Deployment Scripts

### CI/CD Pipeline (GitHub Actions)
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to server
        uses: appleboy/ssh-action@v0.1.5
        with:
          host: ${{ secrets.HOST }}
          username: ${{ secrets.USERNAME }}
          key: ${{ secrets.SSH_KEY }}
          script: |
            cd /var/www/gatexpress
            git pull origin main
            docker-compose -f docker-compose.prod.yml down
            docker-compose -f docker-compose.prod.yml build
            docker-compose -f docker-compose.prod.yml up -d
            
      - name: Health check
        run: |
          sleep 30
          curl -f https://gatexpress.ma/api/health || exit 1
```

### Zero-downtime Deployment
```bash
#!/bin/bash
# deploy.sh

# Blue-Green deployment script
CURRENT_COLOR=$(docker ps --format "table {{.Names}}" | grep app | head -1 | cut -d'-' -f2)
NEW_COLOR="blue"

if [ "$CURRENT_COLOR" = "blue" ]; then
    NEW_COLOR="green"
fi

echo "Current: $CURRENT_COLOR, Deploying: $NEW_COLOR"

# Build new version
docker-compose -f docker-compose.$NEW_COLOR.yml build

# Start new version
docker-compose -f docker-compose.$NEW_COLOR.yml up -d

# Health check
sleep 30
if curl -f http://localhost:3001/api/health; then
    # Update nginx to point to new version
    sed -i "s/app-$CURRENT_COLOR:3000/app-$NEW_COLOR:3000/g" nginx.conf
    nginx -s reload
    
    # Stop old version
    docker-compose -f docker-compose.$CURRENT_COLOR.yml down
    
    echo "Deployment successful: $NEW_COLOR"
else
    echo "Health check failed, rolling back"
    docker-compose -f docker-compose.$NEW_COLOR.yml down
    exit 1
fi
```

هذا الإعداد سيضمن نشر التطبيق بشكل آمن وفعال في بيئة الإنتاج مع أفضل ممارسات الأمان والأداء.
