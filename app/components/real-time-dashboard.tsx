'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase-browser'

type Stats = {
  usersCount: number
  packagesCount: number
  invoicesCount: number
  paymentsCount: number
  notificationsCount: number
  revenue: number
}

const Dashboard = () => {
  const [statistics, setStatistics] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null)

  const fetchStatistics = async () => {
    try {
      setLoading(true)
      const sb = typeof document !== 'undefined'
        ? (document.cookie.match(/(?:^|; )sb-access-token=([^;]+)/)?.[1] || '')
        : ''
      const legacy = typeof document !== 'undefined'
        ? (document.cookie.match(/(?:^|; )auth-token=([^;]+)/)?.[1] || '')
        : ''
      const token = sb || legacy

      const res = await fetch('/api/statistics', {
        method: 'GET',
        headers: token ? { Authorization: `Bearer ${decodeURIComponent(token)}` } : {},
        credentials: 'include',
        cache: 'no-store',
      })

      const data = await res.json()
      if (!res.ok || !data.success) {
        setError(data.error || 'فشل في جلب البيانات')
        return
      }
      setStatistics(data.data as Stats)
      setError(null)
      setLastRefresh(new Date())
    } catch {
      setError('خطأ في الاتصال بالخادم')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStatistics()
    const channel = supabase
      .channel('dashboard')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'packages' }, fetchStatistics)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'invoices' }, fetchStatistics)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'payments' }, fetchStatistics)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notifications' }, fetchStatistics)
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [])

  if (loading && !statistics) return <div>Loading...</div>
  if (error) return <div className="text-red-600">{error}</div>

  return (
    <div>
      <h1>Dashboard</h1>
      {lastRefresh && <p>Last refreshed: {lastRefresh.toLocaleString()}</p>}
      <pre>{JSON.stringify(statistics, null, 2)}</pre>
    </div>
  )
}

export default Dashboard