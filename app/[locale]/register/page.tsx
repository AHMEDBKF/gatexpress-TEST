"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Truck, User, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"

// Import all dictionaries
import arDict from "../dictionaries/ar.json"
import enDict from "../dictionaries/en.json"
import frDict from "../dictionaries/fr.json"

const dictionaries = {
  ar: arDict,
  en: enDict,
  fr: frDict
}

import React from "react"

interface RegisterChoiceProps {
  params: Promise<{ locale: string }>
}

function RegisterChoiceComponent({ locale }: { locale: string }) {

  const [dict, setDict] = useState<any>(dictionaries.en) // Add type annotation
  const isRTL = locale === 'ar'

  useEffect(() => {
    const selectedDict = dictionaries[locale as keyof typeof dictionaries] || dictionaries.en
    setDict(selectedDict)
  }, [locale])

  if (typeof window !== "undefined") {
    // كود الكلاينت فقط
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 to-yellow-500 flex items-center justify-center p-4" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="w-full max-w-4xl">
        <Card className="shadow-2xl">
          <CardHeader className="text-center space-y-4 pb-8">
            <div className="mx-auto bg-red-100 p-4 rounded-full w-fit">
              <Truck className="h-12 w-12 text-red-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900">
              {dict?.auth?.register?.title || "التسجيل"}
            </CardTitle>
            <CardDescription className="text-lg text-gray-600">
              {dict?.auth?.register?.subtitle || "اختر نوع الحساب للتسجيل"}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pb-8">
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              {/* Client Card */}
              <Link href={`/${locale}/register/client`}>
                <div className="group cursor-pointer">
                  <Card className="h-full border-2 border-gray-200 hover:border-red-400 hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                    <CardContent className="flex flex-col items-center text-center p-8 space-y-6">
                      <div className="bg-blue-100 p-6 rounded-full group-hover:bg-blue-200 transition-colors">
                        <User className="h-16 w-16 text-blue-600" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-2xl font-bold text-gray-900">
                          🧍‍♂️ {dict?.auth?.register?.client?.title || "عميل"}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {dict?.auth?.register?.client?.description || "سجل كعميل للاستفادة من خدماتنا"}
                        </p>
                      </div>
                      <div className={`flex items-center text-red-600 font-medium group-hover:text-red-700 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span>{dict?.auth?.register?.client?.button || "سجل كعميل"}</span>
                        <ArrowRight className={`h-5 w-5 ${isRTL ? 'ml-2 group-hover:-translate-x-1' : 'mr-2 group-hover:translate-x-1'} transition-transform`} />
                      </div>
                      <div className="text-sm text-gray-500 space-y-1">
                        {(dict?.auth?.register?.client?.features || []).map((feature: string, index: number) => (
                          <div key={index}>✅ {feature}</div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </Link>

              {/* Livreur Card */}
              <Link href={`/${locale}/register/livreur`}>
                <div className="group cursor-pointer">
                  <Card className="h-full border-2 border-gray-200 hover:border-red-400 hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                    <CardContent className="flex flex-col items-center text-center p-8 space-y-6">
                      <div className="bg-green-100 p-6 rounded-full group-hover:bg-green-200 transition-colors">
                        <Truck className="h-16 w-16 text-green-600" />
                      </div>
                      
                      <div className="space-y-3">
                        <h3 className="text-2xl font-bold text-gray-900">
                          🚚 {dict?.auth?.register?.driver?.title || "سائق"}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {dict?.auth?.register?.driver?.description || "سجل كسائق وكن جزءاً من فريقنا"}
                        </p>
                      </div>
                      
                      <div className={`flex items-center text-red-600 font-medium group-hover:text-red-700 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span>{dict?.auth?.register?.driver?.button || "سجل كسائق"}</span>
                        <ArrowRight className={`h-5 w-5 ${isRTL ? 'ml-2 group-hover:-translate-x-1' : 'mr-2 group-hover:translate-x-1'} transition-transform`} />
                      </div>
                      
                      <div className="text-sm text-gray-500 space-y-1">
                        {(dict?.auth?.register?.driver?.features || []).map((feature: string, index: number) => (
                          <div key={index}>✅ {feature}</div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </Link>
            </div>
            
            <div className="text-center mt-8 pt-6 border-t border-gray-200">
              <p className="text-gray-600">
                {dict?.auth?.register?.hasAccount || "هل لديك حساب؟"}{" "}
                <Link href={`/${locale}/signin`} className="text-red-600 hover:text-red-700 font-medium underline">
                  {dict?.auth?.register?.signInLink || "تسجيل الدخول"}
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default async function RegisterChoice({ params }: RegisterChoiceProps) {
  const { locale } = await params
  return <RegisterChoiceComponent locale={locale} />
}