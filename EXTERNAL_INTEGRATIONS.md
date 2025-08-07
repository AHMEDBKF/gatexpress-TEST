# External Integrations - GateExpress Logistics

## 1. 🗺️ Google Maps Integration

### Setup Google Maps API
```bash
# تثبيت Google Maps libraries
npm install @googlemaps/google-maps-services-js
npm install @google/maps
```

### Google Maps Configuration
```typescript
// lib/google-maps.ts
import { Client } from '@googlemaps/google-maps-services-js'

const googleMapsClient = new Client({})

export class GoogleMapsService {
  private apiKey: string

  constructor() {
    this.apiKey = process.env.GOOGLE_MAPS_API_KEY || ''
  }

  // حساب المسافة والوقت بين نقطتين
  async calculateDistance(origin: string, destination: string) {
    try {
      const response = await googleMapsClient.distancematrix({
        params: {
          origins: [origin],
          destinations: [destination],
          units: 'metric',
          key: this.apiKey,
          language: 'ar'
        }
      })

      const element = response.data.rows[0].elements[0]
      if (element.status === 'OK') {
        return {
          distance: element.distance,
          duration: element.duration,
          status: 'success'
        }
      }
      return { status: 'error', message: 'Unable to calculate distance' }
    } catch (error) {
      console.error('Google Maps Distance Matrix error:', error)
      return { status: 'error', message: 'API request failed' }
    }
  }

  // تحسين المسار للعديد من النقاط
  async optimizeRoute(waypoints: string[], depot: string) {
    try {
      const response = await googleMapsClient.directions({
        params: {
          origin: depot,
          destination: depot,
          waypoints: waypoints.map(wp => ({ location: wp, stopover: true })),
          optimize: true,
          key: this.apiKey,
          language: 'ar'
        }
      })

      if (response.data.status === 'OK') {
        return {
          optimizedOrder: response.data.routes[0].waypoint_order,
          totalDistance: response.data.routes[0].legs.reduce((sum, leg) => sum + leg.distance.value, 0),
          totalDuration: response.data.routes[0].legs.reduce((sum, leg) => sum + leg.duration.value, 0),
          status: 'success'
        }
      }
      return { status: 'error', message: 'Route optimization failed' }
    } catch (error) {
      console.error('Google Maps Directions error:', error)
      return { status: 'error', message: 'API request failed' }
    }
  }

  // التحقق من صحة العنوان
  async validateAddress(address: string) {
    try {
      const response = await googleMapsClient.geocode({
        params: {
          address: address,
          key: this.apiKey,
          language: 'ar',
          region: 'ma' // Morocco
        }
      })

      if (response.data.status === 'OK' && response.data.results.length > 0) {
        const result = response.data.results[0]
        return {
          isValid: true,
          formattedAddress: result.formatted_address,
          coordinates: result.geometry.location,
          addressComponents: result.address_components,
          status: 'success'
        }
      }
      return { isValid: false, status: 'error', message: 'Address not found' }
    } catch (error) {
      console.error('Google Maps Geocoding error:', error)
      return { isValid: false, status: 'error', message: 'API request failed' }
    }
  }

  // تحديد الموقع الحالي بناءً على GPS
  async reverseGeocode(lat: number, lng: number) {
    try {
      const response = await googleMapsClient.reverseGeocode({
        params: {
          latlng: { lat, lng },
          key: this.apiKey,
          language: 'ar'
        }
      })

      if (response.data.status === 'OK' && response.data.results.length > 0) {
        return {
          address: response.data.results[0].formatted_address,
          components: response.data.results[0].address_components,
          status: 'success'
        }
      }
      return { status: 'error', message: 'Location not found' }
    } catch (error) {
      console.error('Google Maps Reverse Geocoding error:', error)
      return { status: 'error', message: 'API request failed' }
    }
  }
}

export const googleMapsService = new GoogleMapsService()
```

### Frontend Maps Component
```typescript
// components/maps/MapComponent.tsx
'use client'
import { useEffect, useRef, useState } from 'react'

interface MapComponentProps {
  center: { lat: number; lng: number }
  markers?: Array<{
    position: { lat: number; lng: number }
    title: string
    info?: string
  }>
  onLocationSelect?: (location: { lat: number; lng: number }) => void
}

export function MapComponent({ center, markers = [], onLocationSelect }: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<google.maps.Map | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // تحميل Google Maps script
    if (!window.google) {
      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places&language=ar`
      script.async = true
      script.onload = () => setIsLoaded(true)
      document.head.appendChild(script)
    } else {
      setIsLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (isLoaded && mapRef.current && !map) {
      const googleMap = new google.maps.Map(mapRef.current, {
        center,
        zoom: 13,
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        streetViewControl: false,
        mapTypeControl: true,
        fullscreenControl: true
      })

      // إضافة النقرات على الخريطة
      if (onLocationSelect) {
        googleMap.addListener('click', (event: google.maps.MapMouseEvent) => {
          if (event.latLng) {
            onLocationSelect({
              lat: event.latLng.lat(),
              lng: event.latLng.lng()
            })
          }
        })
      }

      setMap(googleMap)
    }
  }, [isLoaded, center, onLocationSelect])

  useEffect(() => {
    if (map && markers.length > 0) {
      // إزالة العلامات السابقة
      markers.forEach(markerData => {
        const marker = new google.maps.Marker({
          position: markerData.position,
          map: map,
          title: markerData.title
        })

        if (markerData.info) {
          const infoWindow = new google.maps.InfoWindow({
            content: markerData.info
          })

          marker.addListener('click', () => {
            infoWindow.open(map, marker)
          })
        }
      })
    }
  }, [map, markers])

  return (
    <div 
      ref={mapRef} 
      className="w-full h-96 rounded-lg border"
      style={{ minHeight: '400px' }}
    />
  )
}
```

## 2. 📱 SMS Integration

### SMS Service Implementation
```typescript
// lib/sms-service.ts
interface SMSConfig {
  provider: 'twilio' | 'vonage' | 'local'
  apiKey: string
  apiSecret: string
  from: string
}

export class SMSService {
  private config: SMSConfig

  constructor() {
    this.config = {
      provider: (process.env.SMS_PROVIDER as any) || 'local',
      apiKey: process.env.SMS_API_KEY || '',
      apiSecret: process.env.SMS_API_SECRET || '',
      from: process.env.SMS_FROM_NUMBER || '+212600000000'
    }
  }

  async sendSMS(to: string, message: string): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
      switch (this.config.provider) {
        case 'twilio':
          return await this.sendViaTwilio(to, message)
        case 'vonage':
          return await this.sendViaVonage(to, message)
        default:
          return await this.sendViaLocal(to, message)
      }
    } catch (error) {
      console.error('SMS sending failed:', error)
      return { success: false, error: 'Failed to send SMS' }
    }
  }

  private async sendViaTwilio(to: string, message: string) {
    const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${this.config.apiKey}/Messages.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Basic ${Buffer.from(`${this.config.apiKey}:${this.config.apiSecret}`).toString('base64')}`
      },
      body: new URLSearchParams({
        From: this.config.from,
        To: to,
        Body: message
      })
    })

    if (response.ok) {
      const data = await response.json()
      return { success: true, messageId: data.sid }
    }
    return { success: false, error: 'Twilio SMS failed' }
  }

  private async sendViaVonage(to: string, message: string) {
    const response = await fetch('https://rest.nexmo.com/sms/json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: this.config.from,
        to: to,
        text: message,
        api_key: this.config.apiKey,
        api_secret: this.config.apiSecret
      })
    })

    if (response.ok) {
      const data = await response.json()
      return { 
        success: data.messages[0].status === '0',
        messageId: data.messages[0]['message-id']
      }
    }
    return { success: false, error: 'Vonage SMS failed' }
  }

  private async sendViaLocal(to: string, message: string) {
    // محاكاة محلية للإرسال
    console.log(`SMS to ${to}: ${message}`)
    return { 
      success: true, 
      messageId: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` 
    }
  }

  // إرسال إشعارات محددة
  async sendPackageNotification(phone: string, packageId: string, status: string) {
    const messages = {
      'pending': `تم استلام طردك #${packageId} وهو قيد المعالجة. سيتم التواصل معك قريباً.`,
      'in_storage': `تم وضع طردك #${packageId} في المخزن. سعر التخزين: 5 درهم/ساعة.`,
      'assigned': `تم تكليف سائق بتسليم طردك #${packageId}. سيتم التواصل معك قريباً.`,
      'picked_up': `تم استلام طردك #${packageId} من المخزن وهو في طريقه إليك.`,
      'in_transit': `طردك #${packageId} في الطريق إليك. تتبع الطرد على موقعنا.`,
      'delivered': `تم تسليم طردك #${packageId} بنجاح. شكراً لاختيارك GateExpress!`
    }

    const message = messages[status as keyof typeof messages] || `تحديث طردك #${packageId}: ${status}`
    return await this.sendSMS(phone, message)
  }

  async sendDriverNotification(phone: string, type: 'assignment' | 'reminder', details: any) {
    let message = ''
    
    switch (type) {
      case 'assignment':
        message = `مهمة جديدة! تم تكليفك بتسليم ${details.packageCount} طرد(ة). تحقق من التطبيق للتفاصيل.`
        break
      case 'reminder':
        message = `تذكير: لديك ${details.pendingDeliveries} تسليم معلق. يرجى إنجازها في الوقت المحدد.`
        break
    }

    return await this.sendSMS(phone, message)
  }
}

export const smsService = new SMSService()
```

## 3. 📧 Email Service

### Email Service Implementation
```typescript
// lib/email-service.ts
import nodemailer from 'nodemailer'

export class EmailService {
  private transporter: nodemailer.Transporter

  constructor() {
    this.transporter = nodemailer.createTransporter({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER || '',
        pass: process.env.SMTP_PASSWORD || ''
      }
    })
  }

  async sendEmail(to: string, subject: string, html: string): Promise<boolean> {
    try {
      await this.transporter.sendMail({
        from: `"GateExpress Logistics" <${process.env.SMTP_FROM || 'noreply@gatexpress.ma'}>`,
        to,
        subject,
        html
      })
      return true
    } catch (error) {
      console.error('Email sending failed:', error)
      return false
    }
  }

  async sendWelcomeEmail(email: string, name: string, userType: string) {
    const subject = 'مرحباً بك في GateExpress Logistics'
    const html = `
      <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #e53935;">مرحباً ${name}!</h1>
        <p>نحن سعداء بانضمامك إلى GateExpress Logistics كـ${userType === 'client' ? 'عميل' : 'سائق'}.</p>
        <p>سيتم مراجعة طلبك والموافقة عليه خلال 24 ساعة.</p>
        <p>في حالة الموافقة، ستتمكن من:</p>
        <ul>
          ${userType === 'client' ? `
            <li>إرسال الطرود</li>
            <li>تتبع الشحنات</li>
            <li>إدارة التخزين</li>
          ` : `
            <li>استقبال مهام التسليم</li>
            <li>تتبع الأرباح</li>
            <li>إدارة الجدولة</li>
          `}
        </ul>
        <p>شكراً لاختيارك GateExpress!</p>
      </div>
    `
    return await this.sendEmail(email, subject, html)
  }

  async sendApprovalEmail(email: string, name: string, isApproved: boolean, rejectionReason?: string) {
    const subject = isApproved ? 'تم قبول طلبك!' : 'تم رفض طلبك'
    let html = `
      <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: ${isApproved ? '#4caf50' : '#e53935'};">
          ${isApproved ? 'تم قبول طلبك!' : 'تم رفض طلبك'}
        </h1>
        <p>عزيزي ${name},</p>
    `

    if (isApproved) {
      html += `
        <p>تم قبول طلب التسجيل الخاص بك في GateExpress Logistics.</p>
        <p>يمكنك الآن تسجيل الدخول والبدء في استخدام خدماتنا.</p>
        <a href="${process.env.NEXT_PUBLIC_BASE_URL}/signin" 
           style="background: #e53935; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
          تسجيل الدخول
        </a>
      `
    } else {
      html += `
        <p>نأسف لإبلاغك أنه تم رفض طلب التسجيل الخاص بك.</p>
        <p><strong>سبب الرفض:</strong> ${rejectionReason}</p>
        <p>يمكنك التقديم مرة أخرى بعد معالجة الأسباب المذكورة.</p>
      `
    }

    html += `
        <p>شكراً لاهتمامك بـ GateExpress Logistics.</p>
      </div>
    `

    return await this.sendEmail(email, subject, html)
  }

  async sendPackageStatusEmail(email: string, packageId: string, status: string, trackingUrl: string) {
    const statusNames = {
      'pending': 'قيد المعالجة',
      'in_storage': 'في المخزن',
      'assigned': 'تم تكليف السائق',
      'picked_up': 'تم الاستلام',
      'in_transit': 'في الطريق',
      'delivered': 'تم التسليم'
    }

    const subject = `تحديث طردك #${packageId}`
    const html = `
      <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #e53935;">تحديث حالة الطرد</h1>
        <p>تم تحديث حالة طردك <strong>#${packageId}</strong> إلى:</p>
        <h2 style="color: #4caf50;">${statusNames[status as keyof typeof statusNames]}</h2>
        <p>لمتابعة تفاصيل أكثر، يمكنك تتبع طردك من خلال الرابط التالي:</p>
        <a href="${trackingUrl}" 
           style="background: #e53935; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
          تتبع الطرد
        </a>
        <p>شكراً لاختيارك GateExpress Logistics!</p>
      </div>
    `

    return await this.sendEmail(email, subject, html)
  }
}

export const emailService = new EmailService()
```

## 4. 💳 Payment Integration

### Payment Service (Stripe/PayPal)
```typescript
// lib/payment-service.ts
interface PaymentConfig {
  provider: 'stripe' | 'paypal' | 'cmi'
  publicKey: string
  secretKey: string
  webhook: string
}

export class PaymentService {
  private config: PaymentConfig

  constructor() {
    this.config = {
      provider: (process.env.PAYMENT_PROVIDER as any) || 'stripe',
      publicKey: process.env.PAYMENT_PUBLIC_KEY || '',
      secretKey: process.env.PAYMENT_SECRET_KEY || '',
      webhook: process.env.PAYMENT_WEBHOOK_SECRET || ''
    }
  }

  async createPaymentIntent(amount: number, currency: string = 'MAD', metadata: any = {}) {
    switch (this.config.provider) {
      case 'stripe':
        return await this.createStripePayment(amount, currency, metadata)
      case 'paypal':
        return await this.createPayPalPayment(amount, currency, metadata)
      default:
        return { error: 'Payment provider not configured' }
    }
  }

  private async createStripePayment(amount: number, currency: string, metadata: any) {
    try {
      const response = await fetch('https://api.stripe.com/v1/payment_intents', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.config.secretKey}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          amount: (amount * 100).toString(), // Stripe uses cents
          currency: currency.toLowerCase(),
          'metadata[packageId]': metadata.packageId || '',
          'metadata[userId]': metadata.userId || ''
        })
      })

      if (response.ok) {
        const paymentIntent = await response.json()
        return {
          success: true,
          clientSecret: paymentIntent.client_secret,
          paymentIntentId: paymentIntent.id
        }
      }
      return { success: false, error: 'Stripe payment creation failed' }
    } catch (error) {
      console.error('Stripe payment error:', error)
      return { success: false, error: 'Payment processing failed' }
    }
  }

  async confirmPayment(paymentIntentId: string, packageId: string) {
    // تحديث حالة الدفع في قاعدة البيانات
    // إرسال إشعار للعميل
    // تحديث حالة الطرد
    return { success: true }
  }

  async refundPayment(paymentIntentId: string, amount?: number) {
    // معالجة استرداد الأموال
    return { success: true, refundId: 'refund_' + Date.now() }
  }
}

export const paymentService = new PaymentService()
```

## 5. Environment Variables

```env
# Google Maps
GOOGLE_MAPS_API_KEY="your-google-maps-api-key"
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your-google-maps-api-key"

# SMS Configuration
SMS_PROVIDER="twilio" # twilio, vonage, local
SMS_API_KEY="your-sms-api-key"
SMS_API_SECRET="your-sms-api-secret"
SMS_FROM_NUMBER="+212600000000"

# Email Configuration
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-app-password"
SMTP_FROM="noreply@gatexpress.ma"

# Payment Configuration
PAYMENT_PROVIDER="stripe" # stripe, paypal, cmi
PAYMENT_PUBLIC_KEY="pk_test_your-stripe-public-key"
PAYMENT_SECRET_KEY="sk_test_your-stripe-secret-key"
PAYMENT_WEBHOOK_SECRET="whsec_your-webhook-secret"

# External APIs
TRACKING_API_URL="https://api.tracking-service.com"
WEATHER_API_KEY="your-weather-api-key"
```

## 6. API Integration Endpoints

```typescript
// app/api/integrations/maps/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { googleMapsService } from '@/lib/google-maps'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, ...params } = body

    let result
    switch (action) {
      case 'calculate_distance':
        result = await googleMapsService.calculateDistance(params.origin, params.destination)
        break
      case 'optimize_route':
        result = await googleMapsService.optimizeRoute(params.waypoints, params.depot)
        break
      case 'validate_address':
        result = await googleMapsService.validateAddress(params.address)
        break
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }

    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Integration failed' }, { status: 500 })
  }
}
```

هذه التكاملات ستجعل النظام أكثر احترافية وفعالية في التعامل مع العمليات اليومية.
