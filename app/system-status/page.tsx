'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';

interface SystemCheck {
  name: string;
  status: 'PASS' | 'FAIL';
  details: string;
  suggestion?: string;
}

interface SystemStatus {
  system: string;
  timestamp: string;
  overall_status: 'HEALTHY' | 'NEEDS_ATTENTION' | 'ERROR';
  health_percentage: number;
  summary: {
    total_checks: number;
    passed: number;
    failed: number;
  };
  checks: SystemCheck[];
  recommendations: string[];
  next_steps: string[];
}

export default function SystemStatusPage() {
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const checkSystemStatus = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/system-status');
      const data = await response.json();
      setStatus(data);
    } catch (err) {
      setError('فشل في جلب حالة النظام');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkSystemStatus();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>جاري فحص حالة النظام...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={checkSystemStatus}>المحاولة مرة أخرى</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!status) return null;

  const getStatusIcon = (checkStatus: string) => {
    return checkStatus === 'PASS' ? 
      <CheckCircle className="h-4 w-4 text-green-500" /> : 
      <XCircle className="h-4 w-4 text-red-500" />;
  };

  const getStatusColor = (overall: string) => {
    switch (overall) {
      case 'HEALTHY': return 'text-green-600 bg-green-50';
      case 'NEEDS_ATTENTION': return 'text-yellow-600 bg-yellow-50';
      default: return 'text-red-600 bg-red-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold mb-2">🚚 GateExpress Logistics</h1>
          <h2 className="text-xl text-gray-600">System Status Dashboard</h2>
        </div>

        {/* Overall Status */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>الحالة العامة للنظام</span>
              <Badge 
                variant="outline" 
                className={getStatusColor(status.overall_status)}
              >
                {status.overall_status === 'HEALTHY' ? '✅ صحي' : 
                 status.overall_status === 'NEEDS_ATTENTION' ? '⚠️ يحتاج انتباه' : '❌ خطأ'}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{status.summary.passed}</div>
                <div className="text-sm text-gray-600">نجح</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{status.summary.failed}</div>
                <div className="text-sm text-gray-600">فشل</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{status.health_percentage}%</div>
                <div className="text-sm text-gray-600">الصحة العامة</div>
              </div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${status.health_percentage >= 80 ? 'bg-green-500' : status.health_percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                style={{ width: `${status.health_percentage}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>

        {/* System Checks */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>فحوصات النظام التفصيلية</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {status.checks.map((check, index) => (
                <div key={index} className="flex items-start justify-between p-3 rounded-lg border">
                  <div className="flex items-start space-x-3 space-x-reverse">
                    {getStatusIcon(check.status)}
                    <div>
                      <div className="font-medium">{check.name}</div>
                      <div className="text-sm text-gray-600">{check.details}</div>
                      {check.suggestion && (
                        <div className="text-sm text-blue-600 mt-1">💡 {check.suggestion}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>التوصيات</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {status.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm">{rec}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>الخطوات التالية</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {status.next_steps.map((step, index) => (
                  <li key={index} className="text-sm">{step}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Refresh Button */}
        <div className="mt-6 text-center">
          <Button onClick={checkSystemStatus} disabled={loading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            إعادة فحص النظام
          </Button>
        </div>

        <div className="mt-4 text-center text-sm text-gray-500">
          آخر فحص: {new Date(status.timestamp).toLocaleString('ar-MA')}
        </div>
      </div>
    </div>
  );
}
