'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import Link from 'next/link'
import { 
  Package,
  ArrowLeft,
  Search,
  Filter,
  MapPin,
  Clock,
  Phone,
  Navigation,
  CheckCircle,
  XCircle,
  AlertCircle,
  Calendar,
  DollarSign,
  User,
  Truck,
  Timer,
  Star
} from 'lucide-react'

// Import all dictionaries
import arDict from "../../dictionaries/ar.json"
import enDict from "../../dictionaries/en.json"
import frDict from "../../dictionaries/fr.json"
import esDict from "../../dictionaries/es.json"

const dictionaries = {
  ar: arDict,
  en: enDict,
  fr: frDict,
  es: esDict
}

interface LivreurOrdersPageProps {
  params: Promise<{
    locale: string
  }>
}

export default function LivreurOrdersPage({ params }: LivreurOrdersPageProps) {
  const { toast } = useToast()
  const [dict, setDict] = useState(dictionaries.en)
  const [locale, setLocale] = useState('en')
  const [isRTL, setIsRTL] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  // Get translations based on locale
  const getTranslations = (currentLocale: string) => {
    const translations = {
      fr: {
        title: "Mes Commandes",
        newOrder: "Nouvelle",
        inProgress: "En cours",
        delivered: "Livrée",
        cancelled: "Annulée",
        searchPlaceholder: "Rechercher par nom ou ID",
        filterAll: "Toutes",
        viewRoute: "Voir l'itinéraire",
        acceptOrder: "Accepter",
        contactCustomer: "Contacter",
        markDelivered: "Marquer livrée",
        orderAccepted: "Commande acceptée",
        orderDelivered: "Commande livrée", 
        customerContacted: "Client contacté",
        darkMode: "Mode sombre",
        back: "Retour"
      },
      ar: {
        title: "طلباتي",
        newOrder: "جديدة",
        inProgress: "قيد التوصيل", 
        delivered: "تم التسليم",
        cancelled: "ملغاة",
        searchPlaceholder: "البحث بالاسم أو الرقم",
        filterAll: "جميع",
        viewRoute: "عرض أفضل الطرق",
        acceptOrder: "قبول",
        contactCustomer: "اتصال",
        markDelivered: "تسليم",
        orderAccepted: "تم قبول الطلب",
        orderDelivered: "تم تسليم الطلب",
        customerContacted: "تم الاتصال بالعميل", 
        darkMode: "داكن",
        back: "رجوع"
      }
    }
    return translations[currentLocale as keyof typeof translations] || {
      title: "My Orders",
      newOrder: "New",
      inProgress: "In Progress",
      delivered: "Delivered", 
      cancelled: "Cancelled",
      searchPlaceholder: "Search by name or ID",
      filterAll: "All",
      viewRoute: "View Route",
      acceptOrder: "Accept",
      contactCustomer: "Contact",
      markDelivered: "Mark Delivered",
      orderAccepted: "Order accepted",
      orderDelivered: "Order delivered",
      customerContacted: "Customer contacted",
      darkMode: "Dark Mode",
      back: "Back"
    }
  }

  // Sample orders data
  const getSampleOrders = (currentLocale: string) => {
    if (currentLocale === 'fr') {
      return [
        {
          id: 'ORD-2024-001',
          customerName: 'Sophie Dubois',
          customerPhone: '+212 600 789 123',
          customerRating: 4.8,
          pickupAddress: 'Morocco Mall, Casablanca',
          deliveryAddress: 'Hay Nahda, Salé',
          status: 'Livrée',
          amount: 45,
          tip: 10,
          distance: 18.5,
          duration: 45,
          package: {
            type: 'Nourriture',
            description: 'Repas chaud'
          }
        },
        {
          id: 'ORD-2024-002', 
          customerName: 'Ahmed Benali',
          customerPhone: '+212 600 456 789',
          customerRating: 4.5,
          pickupAddress: 'Avenue Mohammed V, Rabat',
          deliveryAddress: 'Ocean, Rabat',
          status: 'En cours',
          amount: 35,
          tip: 0,
          distance: 12.3,
          duration: 30,
          package: {
            type: 'Électronique',
            description: 'Smartphone'
          }
        },
        {
          id: 'ORD-2024-003',
          customerName: 'Fatima El Mahdi', 
          customerPhone: '+212 600 321 654',
          customerRating: 4.9,
          pickupAddress: 'Marché Maarif, Casablanca',
          deliveryAddress: 'Centre Temara, Temara', 
          status: 'Nouvelle',
          amount: 28,
          tip: 0,
          distance: 25.1,
          duration: 40,
          package: {
            type: 'Vêtements',
            description: 'Robe enfant'
          }
        }
      ]
    }
    
    return [
      {
        id: 'ORD-2024-001',
        customerName: 'Sophie Dubois',
        customerPhone: '+212 600 789 123',
        customerRating: 4.8,
        pickupAddress: 'Morocco Mall, Casablanca',
        deliveryAddress: 'Hay Nahda, Salé',
        status: 'Delivered',
        amount: 45,
        tip: 10,
        distance: 18.5,
        duration: 45,
        package: {
          type: 'Food',
          description: 'Hot meal'
        }
      },
      {
        id: 'ORD-2024-002',
        customerName: 'Ahmed Benali',
        customerPhone: '+212 600 456 789', 
        customerRating: 4.5,
        pickupAddress: 'Avenue Mohammed V, Rabat',
        deliveryAddress: 'Ocean, Rabat',
        status: 'In Progress',
        amount: 35,
        tip: 0,
        distance: 12.3,
        duration: 30,
        package: {
          type: 'Electronics',
          description: 'Smartphone'
        }
      },
      {
        id: 'ORD-2024-003',
        customerName: 'Fatima El Mahdi',
        customerPhone: '+212 600 321 654',
        customerRating: 4.9,
        pickupAddress: 'Maarif Market, Casablanca',
        deliveryAddress: 'Temara Center, Temara',
        status: 'New',
        amount: 28,
        tip: 0,
        distance: 25.1,
        duration: 40,
        package: {
          type: 'Clothing',
          description: 'Children dress'
        }
      }
    ]
  }

  const [orders, setOrders] = useState(getSampleOrders('en'))
  const [translations, setTranslations] = useState(getTranslations('en'))

  useEffect(() => {
    const resolveParams = async () => {
      const resolvedParams = await params
      setLocale(resolvedParams.locale)
      setIsRTL(resolvedParams.locale === 'ar')
      const selectedDict = dictionaries[resolvedParams.locale as keyof typeof dictionaries] || dictionaries.en
      setDict(selectedDict)
      setOrders(getSampleOrders(resolvedParams.locale))
      setTranslations(getTranslations(resolvedParams.locale))
    }
    resolveParams()
  }, [params])

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    if (status.includes('Nouvelle') || status.includes('New') || status.includes('جديد')) {
      return 'bg-blue-100 text-blue-800'
    }
    if (status.includes('En cours') || status.includes('Progress') || status.includes('قيد')) {
      return 'bg-yellow-100 text-yellow-800'
    }
    if (status.includes('Livrée') || status.includes('Delivered') || status.includes('تم')) {
      return 'bg-green-100 text-green-800'
    }
    return 'bg-red-100 text-red-800'
  }

  const getStatusIcon = (status: string) => {
    if (status.includes('Nouvelle') || status.includes('New') || status.includes('جديد')) {
      return <Package className="h-4 w-4" />
    }
    if (status.includes('En cours') || status.includes('Progress') || status.includes('قيد')) {
      return <Truck className="h-4 w-4" />
    }
    if (status.includes('Livrée') || status.includes('Delivered') || status.includes('تم')) {
      return <CheckCircle className="h-4 w-4" />
    }
    return <XCircle className="h-4 w-4" />
  }

  const handleAcceptOrder = (orderId: string) => {
    toast({
      title: translations.orderAccepted,
      description: `${translations.orderAccepted} ${orderId}`,
    })
  }

  const handleCompleteOrder = (orderId: string) => {
    toast({
      title: translations.orderDelivered,
      description: `${translations.orderDelivered} ${orderId}`,
    })
  }

  const handleCallCustomer = (phone: string) => {
    window.open(`tel:${phone}`)
    toast({
      title: translations.customerContacted,
      description: translations.customerContacted,
    })
  }

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto p-6 max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Link href={`/${locale}/livreur/dashboard`}>
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {translations.back}
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{translations.title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-center font-medium">{translations.darkMode}</p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder={translations.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder={translations.filterAll} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{translations.filterAll}</SelectItem>
              <SelectItem value={translations.newOrder}>{translations.newOrder}</SelectItem>
              <SelectItem value={translations.inProgress}>{translations.inProgress}</SelectItem>
              <SelectItem value={translations.delivered}>{translations.delivered}</SelectItem>
              <SelectItem value={translations.cancelled}>{translations.cancelled}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Orders Grid */}
        <div className="grid gap-6">
          {filteredOrders.map((order) => (
            <Card key={order.id} className="shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{order.id}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <User className="h-4 w-4" />
                      {order.customerName}
                      <span className="flex items-center gap-1 ml-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        {order.customerRating}
                      </span>
                    </CardDescription>
                  </div>
                  <Badge className={getStatusColor(order.status)} variant="secondary">
                    {getStatusIcon(order.status)}
                    <span className="ml-1">{order.status}</span>
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Addresses */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-green-700">
                      <MapPin className="h-4 w-4" />
                      Pickup
                    </div>
                    <p className="text-sm text-gray-600 pl-6">{order.pickupAddress}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
                      <MapPin className="h-4 w-4" />
                      Delivery
                    </div>
                    <p className="text-sm text-gray-600 pl-6">{order.deliveryAddress}</p>
                  </div>
                </div>

                <Separator />

                {/* Package Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">Package</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p><span className="font-medium">Type:</span> {order.package.type}</p>
                      <p><span className="font-medium">Description:</span> {order.package.description}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">Details</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-green-600" />
                        <span>{order.amount + order.tip} MAD</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Navigation className="h-4 w-4 text-blue-600" />
                        <span>{order.distance} km</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Timer className="h-4 w-4 text-orange-600" />
                        <span>{order.duration} min</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Actions */}
                <div className="flex flex-wrap gap-2 pt-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleCallCustomer(order.customerPhone)}
                    className="flex-1 sm:flex-none"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    {translations.contactCustomer}
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="flex-1 sm:flex-none"
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    {translations.viewRoute}
                  </Button>
                  
                  {order.status === translations.newOrder && (
                    <Button 
                      size="sm"
                      onClick={() => handleAcceptOrder(order.id)}
                      className="flex-1 sm:flex-none"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      {translations.acceptOrder}
                    </Button>
                  )}
                  
                  {order.status === translations.inProgress && (
                    <Button 
                      size="sm"
                      onClick={() => handleCompleteOrder(order.id)}
                      className="flex-1 sm:flex-none"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      {translations.markDelivered}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
      <Toaster />
    </div>
  )
}
