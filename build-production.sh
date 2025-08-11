#!/bin/bash

# 🚀 GateExpress Production Build Script
# Run this script to prepare for production deployment

echo "🚀 Starting GateExpress Production Build..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm first."
    exit 1
fi

print_status "Node.js version: $(node --version)"
print_status "npm version: $(npm --version)"

# Install dependencies
print_status "Installing dependencies..."
if npm install; then
    print_success "Dependencies installed successfully"
else
    print_error "Failed to install dependencies"
    exit 1
fi

# Check for environment file
if [ ! -f ".env.local" ]; then
    print_warning ".env.local file not found. Creating template..."
    cat > .env.local << EOL
# Production Environment Variables
# Fill in your production values

# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Database
DATABASE_URL=postgresql://postgres:password@db.your-project.supabase.co:5432/postgres

# Security
JWT_SECRET=$(openssl rand -base64 32)
NEXTAUTH_SECRET=$(openssl rand -base64 32)

# App Configuration
NEXT_PUBLIC_APP_URL=https://your-domain.com
NODE_ENV=production

# Email Configuration
EMAIL_USER=noreply@your-domain.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=GateExpress <noreply@your-domain.com>

# Production Settings
NEXT_PUBLIC_HIDE_ERRORS=true
HIDE_SQL_ERRORS=true
LOG_LEVEL=error
EOL
    print_warning "Please update .env.local with your production values before deploying!"
fi

# Run type checking
print_status "Running TypeScript type check..."
if npx tsc --noEmit; then
    print_success "TypeScript check passed"
else
    print_warning "TypeScript check failed - please fix type errors"
fi

# Run linting
print_status "Running ESLint..."
if npm run lint --if-present; then
    print_success "Linting passed"
else
    print_warning "Linting failed - please fix lint errors"
fi

# Build the application
print_status "Building application for production..."
if npm run build; then
    print_success "Build completed successfully"
else
    print_error "Build failed"
    exit 1
fi

# Create deployment package
print_status "Creating deployment package..."
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
PACKAGE_NAME="gatexpress-production-${TIMESTAMP}.tar.gz"

tar -czf "$PACKAGE_NAME" \
    .next \
    public \
    package.json \
    package-lock.json \
    next.config.mjs \
    --exclude=node_modules \
    --exclude=.git \
    --exclude=.env.local

if [ -f "$PACKAGE_NAME" ]; then
    print_success "Deployment package created: $PACKAGE_NAME"
else
    print_error "Failed to create deployment package"
    exit 1
fi

# Create deployment instructions
cat > DEPLOYMENT_INSTRUCTIONS.md << EOL
# 🚀 Deployment Instructions

## Package Created
- **File**: $PACKAGE_NAME
- **Date**: $(date)
- **Size**: $(du -h "$PACKAGE_NAME" | cut -f1)

## Server Deployment Steps

1. **Upload package to server**:
   \`\`\`bash
   scp $PACKAGE_NAME user@your-server:/var/www/
   \`\`\`

2. **Extract and deploy**:
   \`\`\`bash
   cd /var/www/
   tar -xzf $PACKAGE_NAME
   npm install --production
   \`\`\`

3. **Set up environment**:
   \`\`\`bash
   cp .env.example .env.local
   # Edit .env.local with production values
   \`\`\`

4. **Start application**:
   \`\`\`bash
   pm2 start npm --name "gatexpress" -- start
   pm2 save
   pm2 startup
   \`\`\`

## Vercel Deployment
1. Connect repository to Vercel
2. Add environment variables
3. Deploy automatically

## Health Check
- URL: https://your-domain.com/api/health
- Expected: {"status":"healthy"}

## Monitoring
- Check logs: \`pm2 logs gatexpress\`
- Monitor status: \`pm2 status\`
- Restart: \`pm2 restart gatexpress\`
EOL

print_success "Deployment instructions created: DEPLOYMENT_INSTRUCTIONS.md"

# Summary
echo ""
echo "=========================================="
print_success "🎉 PRODUCTION BUILD COMPLETE!"
echo "=========================================="
echo ""
print_status "Files created:"
echo "  📦 $PACKAGE_NAME (deployment package)"
echo "  📋 DEPLOYMENT_INSTRUCTIONS.md"
echo "  📋 PRODUCTION_GUIDE.md"
echo ""
print_status "Next steps:"
echo "  1. Update .env.local with production values"
echo "  2. Test the build locally: npm start"
echo "  3. Deploy to your hosting platform"
echo "  4. Set up monitoring and backups"
echo ""
print_warning "Important: Don't forget to update your Supabase configuration!"
echo ""
EOL
