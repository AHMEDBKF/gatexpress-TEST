import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Truck, Package, Shield, CheckCircle } from "lucide-react"

interface ServicesSectionProps {
  dict: any
  isRTL: boolean
}

const defaultServices = [
	{
		icon: <Truck className="h-10 w-10 text-red-600" />,
		title: "النقل الطرقي",
		description: "خدمة نقل سريعة وآمنة بين المدن.",
		features: [
			"تتبع مباشر",
			"تأمين شامل",
			"تسليم في الوقت المحدد",
		],
	},
	{
		icon: <Package className="h-10 w-10 text-yellow-500" />,
		title: "الشحن السريع",
		description: "شحن الطرود والوثائق في أقل وقت.",
		features: [
			"تسليم في نفس اليوم",
			"تتبع فوري",
			"دعم العملاء",
		],
	},
	{
		icon: <Shield className="h-10 w-10 text-green-600" />,
		title: "التخزين الآمن",
		description: "تخزين احترافي للسلع والبضائع.",
		features: [
			"مراقبة 24/7",
			"حماية ضد السرقة",
			"إدارة المخزون",
		],
	},
]

export function ServicesSection({ dict, isRTL }: ServicesSectionProps) {
    // تأكد أن services دائما مصفوفة
    const services =
        Array.isArray(dict?.servicesList) && dict.servicesList.length > 0
            ? dict.servicesList
            : defaultServices

    return (
        <section id="services" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        {dict?.title || "خدماتنا"}
                    </h2>
                    <p className="text-xl text-gray-600">
                        {dict?.description || "حلول لوجستية شاملة لجميع احتياجاتك"}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Card
                            key={index}
                            className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg"
                        >
                            <CardHeader className="text-center pb-4">
                                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                                    {service.icon}
                                </div>
                                <CardTitle className="text-xl text-gray-900">
                                    {service.title || "خدمة"}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-gray-600 text-center">
                                    {service.description || "وصف الخدمة"}
                                </p>
                                <div className="space-y-2">
                                    {(service.features || []).map(
                                        (feature: string, idx: number) => (
                                            <div
                                                key={idx}
                                                className={`flex items-center text-sm text-gray-700 ${
                                                    isRTL ? "flex-row-reverse" : ""
                                                }`}
                                            >
                                                <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                                                <span>{feature}</span>
                                            </div>
                                        ),
                                    )}
                                </div>
                                <Button className="w-full bg-red-600 hover:bg-red-700 mt-4">
                                    {dict?.requestService || "طلب الخدمة"}
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
