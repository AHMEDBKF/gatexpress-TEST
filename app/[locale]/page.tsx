"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Truck, Package, MapPin, Users, Star, TrendingUp, Shield, BarChart3, Phone, MessageCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { TrackingSection } from "@/components/tracking-section"
import { ServicesSection } from "@/components/services-section"
import { QuoteSection } from "@/components/quote-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

// Import all dictionaries
import arDict from "./dictionaries/ar.json"
import enDict from "./dictionaries/en.json"
import frDict from "./dictionaries/fr.json"
import esDict from "./dictionaries/es.json"

const dictionaries = {
  ar: arDict,
  en: enDict,
  fr: frDict,
  es: esDict
}

interface HomePageProps {
  params: { locale: string }
}

export default function HomePage({ params }: HomePageProps) {
  // Use a flexible type for dictionaries to accommodate different shapes
  const [dict, setDict] = useState<any>(dictionaries.en as any)
  const [locale, setLocale] = useState('en')
  const [isRTL, setIsRTL] = useState(false)

  useEffect(() => {
    const paramLocale = params?.locale
    setLocale(paramLocale)
    setIsRTL(paramLocale === 'ar')
    const selectedDict = (dictionaries as any)[paramLocale] || dictionaries.en
    setDict(selectedDict as any)
  }, [params])

  const stats = [
    { icon: <Package className="h-8 w-8" />, value: "2,500+", label: dict?.stats?.packagesDelivered || "Packages Delivered" },
    { icon: <Users className="h-8 w-8" />, value: "100+", label: dict?.stats?.happyClients || "Happy Clients" },
    { icon: <Truck className="h-8 w-8" />, value: "3+", label: dict?.stats?.vehicles || "Vehicles" },
    { icon: <MapPin className="h-8 w-8" />, value: "15+", label: dict?.stats?.citiesCovered || "Cities Covered" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <Header dict={dict} locale={locale} isRTL={isRTL} />

      {/* Hero Section */}
      <section id="home" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-red-100 text-red-800 hover:bg-red-200">
                  <Star className="h-4 w-4 mr-2" />
                  {dict?.hero?.badge || "Fast & Reliable"}
                </Badge>
                <h2 className="text-5xl font-bold text-gray-900 leading-tight">
                  {dict?.hero?.title || "Professional Transport"}
                  {dict?.hero?.titleHighlight && <span className="text-red-600"> {dict?.hero?.titleHighlight}</span>}
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">{dict?.hero?.description || "Professional logistics services"}</p>
              </div>
              <div className={`flex flex-wrap gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                <Link href="#quote">
                  <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-md text-lg font-medium transition-colors flex items-center">
                    <Package className="h-5 w-5 mr-2" />
                    {dict?.hero?.bookNow || "Book Now"}
                  </button>
                </Link>
                <Link href="tel:+212635239195">
                  <button className="border-red-600 text-red-600 hover:bg-red-50 px-8 py-3 rounded-md text-lg font-medium transition-colors bg-transparent border flex items-center">
                    <Phone className="h-5 w-5 mr-2" />
                    {dict?.hero?.callUs || "Call Us"}
                  </button>
                </Link>
                <Link href={`/${locale}/admin/login`}>
                  <button className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-md text-lg font-medium transition-colors flex items-center shadow-lg">
                    <Shield className="h-5 w-5 mr-2" />
                    Admin
                  </button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-red-100 to-yellow-100 rounded-3xl p-8">
                <Image
                  src="/placeholder.svg?height=400&width=500"
                  alt="Transport Services"
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-red-600">{stat.icon}</div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package Tracking */}
      <TrackingSection dict={dict?.tracking} isRTL={isRTL} />

      {/* Services */}
      <ServicesSection dict={dict?.services} isRTL={isRTL} />

      {/* Quote Request */}
      <QuoteSection dict={dict?.quote} isRTL={isRTL} />

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-gray-900">{dict?.about?.title || "About Us"}</h2>
                <p className="text-lg text-gray-600 leading-relaxed">{dict?.about?.description || "Leading logistics company"}</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className={`flex items-center ${isRTL ? "flex-row-reverse" : ""}`}>
                    <TrendingUp className="h-5 w-5 text-red-600 mr-2" />
                    <span className="font-semibold">{dict?.about?.continuousGrowth || "Continuous Growth"}</span>
                  </div>
                  <p className="text-sm text-gray-600">{dict?.about?.growthRate || "25% annually"}</p>
                </div>
                <div className="space-y-2">
                  <div className={`flex items-center ${isRTL ? "flex-row-reverse" : ""}`}>
                    <Shield className="h-5 w-5 text-red-600 mr-2" />
                    <span className="font-semibold">{dict?.about?.guaranteedSecurity || "Guaranteed Security"}</span>
                  </div>
                  <p className="text-sm text-gray-600">{dict?.about?.insurance || "Full insurance coverage"}</p>
                </div>
              </div>

              <div className={`flex flex-wrap gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md font-medium transition-colors flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  {dict?.about?.joinClients || "Join Our Clients"}
                </button>
                <button className="border-red-600 text-red-600 hover:bg-red-50 bg-transparent border px-6 py-2 rounded-md font-medium transition-colors flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  {dict?.about?.performanceReport || "Performance Report"}
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-100 to-red-100 rounded-3xl p-8">
                <Image
                  src="/placeholder.svg?height=400&width=500"
                  alt="Team"
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <QuoteSection dict={dict?.quote} isRTL={isRTL} />

      {/* Contact Section */}
      <ContactSection dict={dict?.contact} isRTL={isRTL} />

      {/* Footer */}
      <Footer dict={dict} isRTL={isRTL} />

      {/* WhatsApp Float Button */}
      <Link
        href="https://wa.me/212635239195"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 z-50"
      >
        <MessageCircle className="h-6 w-6" />
      </Link>
    </div>
  )
}
