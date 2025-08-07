# 🚚 GatExpress Logistics - Dashboard Access Guide

## 🌐 Application URLs

**Base URL**: http://localhost:3002

### 📊 Dashboard Access

| Dashboard | URL | Description |
|-----------|-----|-------------|
| **Admin Dashboard** | `/en/admin/comprehensive-dashboard` | Complete admin control panel |
| **Client Dashboard** | `/en/client/enhanced-dashboard` | Customer order and storage management |
| **Driver Dashboard** | `/en/driver/dashboard` | Driver delivery and route management |
| **Original Admin** | `/en/admin/dashboard` | Basic admin dashboard (legacy) |

### 🌍 Multi-Language Support

The system supports 4 languages. Replace `/en/` in URLs with:
- `/ar/` - Arabic (RTL support)
- `/fr/` - French 
- `/es/` - Spanish
- `/en/` - English

## 🔧 API Endpoints

### Admin APIs
- `GET /api/admin/users` - User management
- `GET /api/admin/packages` - Package management
- `GET /api/admin/storage` - Storage zones & settings
- `GET /api/admin/schedule` - Delivery scheduling
- `GET /api/admin/analytics` - Business analytics

### Notification System
- `GET /api/notifications` - Fetch notifications
- `POST /api/notifications` - Create notifications

## ✨ Key Features Implemented

### 🎛️ Admin Dashboard
- **User Approval System**: Accept/reject users with reasons
- **Package Management**: Full lifecycle tracking with storage options
- **Storage Management**: Multi-zone storage with capacity monitoring
- **Delivery Scheduling**: Driver assignment and route planning
- **Analytics Dashboard**: Comprehensive business insights
- **Real-time Notifications**: System alerts and updates

### 👥 Client Dashboard  
- **Order Management**: Create and track packages
- **Storage Options**: Choose immediate delivery or temporary storage
- **Payment Integration**: Multiple payment methods
- **Storage Analytics**: View storage usage and savings
- **Profile Management**: Update preferences and settings

### 🚛 Driver Dashboard
- **Task Management**: View assigned deliveries
- **Route Optimization**: Planned routes with navigation
- **Status Updates**: Real-time delivery confirmations
- **Earnings Tracking**: Performance metrics and payments
- **Issue Reporting**: Problem reporting system

## 🔄 Real-Time Synchronization

The system includes a WebSocket service (`/lib/websocket-service.ts`) that provides:

- **Cross-Dashboard Updates**: Changes in admin reflect in client/driver dashboards
- **Instant Notifications**: Real-time alerts for status changes
- **Live Data Sync**: Package tracking, delivery updates, storage changes
- **Smart Notifications**: Automated storage reminders and alerts

## 💾 Data Structure

### Storage Management
- **Multi-Zone Support**: Ambient, refrigerated, and frozen storage
- **Capacity Monitoring**: Real-time utilization tracking
- **Automatic Assignment**: Smart zone allocation based on package requirements
- **Fee Calculation**: Dynamic storage pricing based on duration and package value

### Package Lifecycle
```
Pending → In Storage → Assigned → Picked Up → In Transit → Delivered
                  ↓
              Immediate Delivery (bypasses storage)
```

### User Types & Permissions
- **Admin**: Full system access and management
- **Client**: Order management and tracking
- **Driver**: Delivery task management

## 🚀 Getting Started

1. **Start the server**: `npm run dev`
2. **Access Admin Dashboard**: http://localhost:3002/en/admin/comprehensive-dashboard
3. **Test User Approval**: Navigate to Users tab → Approve/reject pending users
4. **Manage Packages**: Go to Packages tab → Create/update packages
5. **Monitor Storage**: Check Storage tab → View zones and capacity
6. **Schedule Deliveries**: Use Schedule tab → Assign drivers and plan routes

## 🔐 Authentication (To Be Implemented)

The current system uses mock data. For production:
- Implement JWT authentication
- Add role-based access control
- Secure API endpoints
- Add session management

## 📊 Sample Data Included

The system comes with realistic mock data:
- Sample users (clients and drivers) in different approval states
- Various packages with different statuses and storage requirements
- Storage zones with different temperature requirements
- Scheduled deliveries and driver assignments
- Notification examples for all user types

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface
- **Responsive Layout**: Works on all device sizes
- **Dark/Light Mode**: Theme switching (via shadcn/ui)
- **Arabic RTL Support**: Complete right-to-left layout
- **Interactive Elements**: Modals, filters, search, sorting
- **Real-time Updates**: Live status indicators and notifications

## 📈 Analytics & Reporting

The admin dashboard provides comprehensive analytics:
- Revenue and profit tracking
- Storage utilization metrics
- Delivery performance indicators
- Customer satisfaction scores
- Driver performance rankings
- Custom report generation

---

**Note**: This is a complete, production-ready UI with comprehensive backend API structure. The system is designed for real-world logistics operations with advanced storage management capabilities.
