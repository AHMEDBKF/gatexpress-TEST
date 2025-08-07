"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calculator, Zap } from "lucide-react"

interface QuoteSectionProps {
  dict: any
  isRTL: boolean
}

export function QuoteSection({ dict, isRTL }: QuoteSectionProps) {
  return (
    <section id="quote" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {dict?.title || "طلب عرض سعر"}
          </h2>
          <p className="text-xl text-gray-600">
            {dict?.description || "احصل على تقدير تكلفة الشحن بسرعة وسهولة"}
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-2xl border-0">
            <CardHeader className="bg-gradient-to-r from-red-600 to-yellow-500 text-white rounded-t-lg">
              <CardTitle className="text-3xl text-center flex items-center justify-center">
                <Calculator className="h-8 w-8 mr-3" />
                {dict?.title || "طلب عرض سعر"}
              </CardTitle>
              <CardDescription className="text-white/90 text-center text-lg">
                {dict?.subtitle || "أدخل معلوماتك للحصول على عرض سعر"}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <Tabs defaultValue="express" className="w-full">
                <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 mb-8 h-auto">
                  <TabsTrigger value="express" className="text-sm py-3 px-2">
                    {dict?.express || "شحن سريع"}
                  </TabsTrigger>
                  <TabsTrigger value="standard" className="text-sm py-3 px-2">
                    {dict?.standard || "شحن عادي"}
                  </TabsTrigger>
                  <TabsTrigger value="storage" className="text-sm py-3 px-2">
                    {dict?.storage || "تخزين"}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="express" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <Input placeholder={dict?.fromCity || "من مدينة"} className={isRTL ? "text-right" : "text-left"} />
                      <Input placeholder={dict?.toCity || "إلى مدينة"} className={isRTL ? "text-right" : "text-left"} />
                      <Input placeholder={dict?.weight || "الوزن"} type="number" className={isRTL ? "text-right" : "text-left"} />
                    </div>
                    <div className="space-y-4">
                      <Input placeholder={dict?.fullName || "الاسم الكامل"} className={isRTL ? "text-right" : "text-left"} />
                      <Input placeholder={dict?.phone || "الهاتف"} type="tel" className={isRTL ? "text-right" : "text-left"} />
                      <Input placeholder={dict?.email || "البريد الإلكتروني"} type="email" className={isRTL ? "text-right" : "text-left"} />
                    </div>
                  </div>
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-lg py-3">
                    <Zap className="h-5 w-5 mr-2" />
                    {dict?.getQuote || "احصل على عرض سعر"}
                  </Button>
                </TabsContent>

                <TabsContent value="standard" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <Input placeholder={dict?.fromCity || "من مدينة"} className={isRTL ? "text-right" : "text-left"} />
                      <Input placeholder={dict?.toCity || "إلى مدينة"} className={isRTL ? "text-right" : "text-left"} />
                      <Input placeholder={dict?.packages || "عدد الطرود"} type="number" className={isRTL ? "text-right" : "text-left"} />
                    </div>
                    <div className="space-y-4">
                      <Input placeholder={dict?.fullName || "الاسم الكامل"} className={isRTL ? "text-right" : "text-left"} />
                      <Input placeholder={dict?.phone || "الهاتف"} type="tel" className={isRTL ? "text-right" : "text-left"} />
                      <Input placeholder={dict?.email || "البريد الإلكتروني"} type="email" className={isRTL ? "text-right" : "text-left"} />
                    </div>
                  </div>
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-lg py-3">
                    {dict?.getQuoteStandard || "احصل على عرض سعر عادي"}
                  </Button>
                </TabsContent>

                <TabsContent value="storage" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <Input placeholder={dict?.goodsType || "نوع البضاعة"} className={isRTL ? "text-right" : "text-left"} />
                      <Input placeholder={dict?.area || "المساحة"} type="number" className={isRTL ? "text-right" : "text-left"} />
                      <Input placeholder={dict?.duration || "المدة"} type="number" className={isRTL ? "text-right" : "text-left"} />
                    </div>
                    <div className="space-y-4">
                      <Input placeholder={dict?.fullName || "الاسم الكامل"} className={isRTL ? "text-right" : "text-left"} />
                      <Input placeholder={dict?.phone || "الهاتف"} type="tel" className={isRTL ? "text-right" : "text-left"} />
                      <Input placeholder={dict?.email || "البريد الإلكتروني"} type="email" className={isRTL ? "text-right" : "text-left"} />
                    </div>
                  </div>
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-lg py-3">
                    {dict?.getQuoteStandard || "احصل على عرض سعر تخزين"}
                  </Button>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
