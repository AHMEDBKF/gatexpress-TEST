import { NextRequest, NextResponse } from 'next/server'

// Advanced user analytics and reporting endpoint
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const reportType = searchParams.get('type') || 'overview'
    const period = searchParams.get('period') || 'month' // week, month, quarter, year
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    // Mock user data for analytics (in real app, fetch from database)
    const mockUserData = await fetchUserAnalyticsData(period, startDate, endDate)

    let reportData

    switch (reportType) {
      case 'overview':
        reportData = generateOverviewReport(mockUserData)
        break
      case 'registration_trends':
        reportData = generateRegistrationTrendsReport(mockUserData)
        break
      case 'user_activity':
        reportData = generateUserActivityReport(mockUserData)
        break
      case 'approval_metrics':
        reportData = generateApprovalMetricsReport(mockUserData)
        break
      case 'geographic_distribution':
        reportData = generateGeographicReport(mockUserData)
        break
      default:
        reportData = generateOverviewReport(mockUserData)
    }

    return NextResponse.json({
      success: true,
      reportType,
      period,
      data: reportData,
      generatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error generating user report:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to generate user report' },
      { status: 500 }
    )
  }
}

// Mock function to fetch user analytics data
async function fetchUserAnalyticsData(period: string, startDate: string | null, endDate: string | null) {
  // In real app, this would query the database with date filters
  return {
    totalUsers: 156,
    activeUsers: 134,
    pendingUsers: 12,
    rejectedUsers: 8,
    suspendedUsers: 2,
    clientUsers: 98,
    driverUsers: 58,
    registrationsByDay: [
      { date: '2025-01-16', count: 5, clients: 3, drivers: 2 },
      { date: '2025-01-17', count: 8, clients: 5, drivers: 3 },
      { date: '2025-01-18', count: 3, clients: 2, drivers: 1 },
      { date: '2025-01-19', count: 12, clients: 8, drivers: 4 },
      { date: '2025-01-20', count: 7, clients: 4, drivers: 3 },
      { date: '2025-01-21', count: 9, clients: 6, drivers: 3 },
      { date: '2025-01-22', count: 15, clients: 10, drivers: 5 }
    ],
    approvalMetrics: {
      averageApprovalTime: 2.4, // hours
      approvalRate: 89.5, // percentage
      rejectionReasons: [
        { reason: 'أوراق ناقصة', count: 15 },
        { reason: 'معلومات غير صحيحة', count: 8 },
        { reason: 'رخصة قيادة منتهية الصلاحية', count: 5 },
        { reason: 'عدم استيفاء المتطلبات', count: 3 }
      ]
    },
    geographicDistribution: [
      { city: 'الدار البيضاء', count: 45, percentage: 28.8 },
      { city: 'الرباط', count: 32, percentage: 20.5 },
      { city: 'فاس', count: 25, percentage: 16.0 },
      { city: 'مراكش', count: 22, percentage: 14.1 },
      { city: 'طنجة', count: 18, percentage: 11.5 },
      { city: 'أخرى', count: 14, percentage: 9.0 }
    ],
    userActivity: {
      dailyActiveUsers: 89,
      weeklyActiveUsers: 124,
      monthlyActiveUsers: 134,
      averageSessionDuration: 15.5, // minutes
      mostActiveHours: [
        { hour: 9, activity: 45 },
        { hour: 14, activity: 52 },
        { hour: 16, activity: 38 },
        { hour: 20, activity: 41 }
      ]
    }
  }
}

function generateOverviewReport(data: any) {
  return {
    summary: {
      totalUsers: data.totalUsers,
      activeUsers: data.activeUsers,
      growthRate: calculateGrowthRate(data.registrationsByDay),
      approvalRate: data.approvalMetrics.approvalRate,
      averageApprovalTime: data.approvalMetrics.averageApprovalTime
    },
    userDistribution: {
      clients: data.clientUsers,
      drivers: data.driverUsers,
      clientPercentage: Math.round((data.clientUsers / data.totalUsers) * 100),
      driverPercentage: Math.round((data.driverUsers / data.totalUsers) * 100)
    },
    statusBreakdown: {
      active: data.activeUsers,
      pending: data.pendingUsers,
      rejected: data.rejectedUsers,
      suspended: data.suspendedUsers
    },
    topCities: data.geographicDistribution.slice(0, 5),
    recommendations: [
      'زيادة حملات التسويق في المدن ذات النشاط المنخفض',
      'تحسين عملية الموافقة لتقليل وقت الانتظار',
      'تطوير برنامج إحالة لزيادة عدد السائقين المسجلين'
    ]
  }
}

function generateRegistrationTrendsReport(data: any) {
  return {
    dailyRegistrations: data.registrationsByDay,
    totalThisWeek: data.registrationsByDay.reduce((sum: number, day: any) => sum + day.count, 0),
    averagePerDay: Math.round(data.registrationsByDay.reduce((sum: number, day: any) => sum + day.count, 0) / data.registrationsByDay.length),
    peakDay: data.registrationsByDay.reduce((max: any, day: any) => day.count > max.count ? day : max),
    userTypeBreakdown: {
      clients: data.registrationsByDay.reduce((sum: number, day: any) => sum + day.clients, 0),
      drivers: data.registrationsByDay.reduce((sum: number, day: any) => sum + day.drivers, 0)
    },
    growthTrend: calculateGrowthTrend(data.registrationsByDay),
    forecast: generateRegistrationForecast(data.registrationsByDay)
  }
}

function generateUserActivityReport(data: any) {
  return {
    activityMetrics: data.userActivity,
    engagementScore: calculateEngagementScore(data.userActivity),
    peakActivityHours: data.userActivity.mostActiveHours,
    retentionRate: 78.5, // Mock retention rate
    churnRate: 21.5, // Mock churn rate
    recommendations: [
      'إرسال إشعارات في ساعات الذروة لزيادة التفاعل',
      'تطوير ميزات جديدة لتحسين معدل الاستبقاء',
      'تحليل أسباب توقف المستخدمين عن استخدام التطبيق'
    ]
  }
}

function generateApprovalMetricsReport(data: any) {
  return {
    approvalMetrics: data.approvalMetrics,
    efficiency: {
      averageApprovalTime: data.approvalMetrics.averageApprovalTime,
      approvalRate: data.approvalMetrics.approvalRate,
      pendingBacklog: data.pendingUsers,
      processingCapacity: calculateProcessingCapacity()
    },
    rejectionAnalysis: data.approvalMetrics.rejectionReasons,
    improvements: [
      'تطوير نظام موافقة تلقائي للحالات البسيطة',
      'إنشاء قائمة مراجعة واضحة للمتطلبات',
      'تدريب فريق المراجعة على المعايير الجديدة'
    ]
  }
}

function generateGeographicReport(data: any) {
  return {
    distribution: data.geographicDistribution,
    topPerformingCities: data.geographicDistribution.slice(0, 3),
    underservedAreas: data.geographicDistribution.filter((city: any) => city.percentage < 10),
    expansionOpportunities: [
      'أكادير - سوق نامي للخدمات اللوجستية',
      'تطوان - قرب من الحدود الأوروبية',
      'الحسيمة - منطقة ساحلية واعدة'
    ],
    marketPenetration: calculateMarketPenetration(data.geographicDistribution)
  }
}

// Helper functions
function calculateGrowthRate(registrations: any[]): number {
  if (registrations.length < 2) return 0
  
  const recent = registrations.slice(-3).reduce((sum, day) => sum + day.count, 0)
  const previous = registrations.slice(-6, -3).reduce((sum, day) => sum + day.count, 0)
  
  return previous > 0 ? Math.round(((recent - previous) / previous) * 100) : 0
}

function calculateGrowthTrend(registrations: any[]): string {
  const growthRate = calculateGrowthRate(registrations)
  
  if (growthRate > 20) return 'نمو قوي'
  if (growthRate > 5) return 'نمو مستقر'
  if (growthRate > -5) return 'ثابت'
  return 'انخفاض'
}

function generateRegistrationForecast(registrations: any[]): any {
  const average = registrations.reduce((sum, day) => sum + day.count, 0) / registrations.length
  const trend = calculateGrowthRate(registrations) / 100
  
  return {
    nextWeek: Math.round(average * 7 * (1 + trend)),
    nextMonth: Math.round(average * 30 * (1 + trend)),
    confidence: trend > 0 ? 85 : 65
  }
}

function calculateEngagementScore(activity: any): number {
  // Mock engagement score calculation
  const dau = activity.dailyActiveUsers
  const mau = activity.monthlyActiveUsers
  const avgSession = activity.averageSessionDuration
  
  // Simple engagement formula
  const score = (dau / mau) * 100 + (avgSession / 30) * 10
  return Math.min(Math.round(score), 100)
}

function calculateProcessingCapacity(): number {
  // Mock calculation - in real app, based on admin team size and working hours
  return 50 // approvals per day
}

function calculateMarketPenetration(distribution: any[]): number {
  // Mock calculation based on population data
  const totalRegistrations = distribution.reduce((sum, city) => sum + city.count, 0)
  const estimatedMarketSize = 50000 // Mock total addressable market
  
  return Math.round((totalRegistrations / estimatedMarketSize) * 100 * 100) / 100
}
