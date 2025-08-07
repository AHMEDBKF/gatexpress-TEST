"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Phone, Mail, MapPin } from "lucide-react"

interface ContactSectionProps {
  dict: any
  isRTL: boolean
}

export function ContactSection({ dict, isRTL }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    subject: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    alert(dict.successMessage || "Message envoyé avec succès!")
    setFormData({ fullName: "", phone: "", email: "", subject: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {dict?.title || "اتصل بنا"}
          </h2>
          <p className="text-xl text-gray-600">
            {dict?.description || "تواصل معنا لأي استفسار أو دعم"}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="shadow-2xl border-0">
              <CardHeader>
                <CardTitle className="text-2xl">
                  {dict?.sendMessage || "أرسل رسالة"}
                </CardTitle>
                <CardDescription>
                  {dict?.replyPromise || "سنرد عليك في أقرب وقت"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input placeholder={dict?.fullName || "الاسم الكامل"} className={isRTL ? "text-right" : "text-left"} />
                  <Input placeholder={dict?.phone || "الهاتف"} type="tel" className={isRTL ? "text-right" : "text-left"} />
                </div>
                <Input placeholder={dict?.email || "البريد الإلكتروني"} type="email" className={isRTL ? "text-right" : "text-left"} />
                <Input placeholder={dict?.subject || "الموضوع"} className={isRTL ? "text-right" : "text-left"} />
                <textarea
                  placeholder={dict?.message || "رسالتك"}
                  className={`w-full p-3 border border-gray-300 rounded-md min-h-[120px] ${isRTL ? "text-right" : "text-left"}`}
                />
                <Button className="w-full bg-red-600 hover:bg-red-700 text-lg py-3">
                  <Mail className="h-5 w-5 mr-2" />
                  {dict?.sendButton || "إرسال الرسالة"}
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <div className={`flex items-center mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <Phone className="h-6 w-6 text-red-600 mr-3" />
                  <h3 className="text-lg font-semibold">{dict?.callUs || "اتصل بنا"}</h3>
                </div>
                <p className="text-gray-600 mb-2" dir="ltr">
                  <a href="tel:+212635239195" className="hover:text-red-600 transition-colors">
                    +212 635 23 91 95
                  </a>
                </p>
                <p className="text-gray-600" dir="ltr">
                  <a href="tel:+212635239195" className="hover:text-red-600 transition-colors">
                    +212 635239195
                  </a>
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-6">
                <div className={`flex items-center mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <Mail className="h-6 w-6 text-red-600 mr-3" />
                  <h3 className="text-lg font-semibold">{dict?.emailUs || "راسلنا"}</h3>
                </div>
                <p className="text-gray-600 mb-2">
                  <a href="mailto:info@gatexpress.ma" className="hover:text-red-600 transition-colors">
                    info@gatexpress.ma
                  </a>
                </p>
                <p className="text-gray-600">
                  <a href="mailto:support@gatexpress.ma" className="hover:text-red-600 transition-colors">
                    support@gatexpress.ma
                  </a>
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-6">
                <div className={`flex items-center mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <MapPin className="h-6 w-6 text-red-600 mr-3" />
                  <h3 className="text-lg font-semibold">{dict?.address || "العنوان"}</h3>
                </div>
                <p className="text-gray-600 whitespace-pre-line">{dict?.addressText || "العنوان الكامل هنا"}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function RegisterChoice({ params }: { params: any }) {
  const locale = params.locale // هذا غير صحيح في النسخة الجديدة
  // ...
}
