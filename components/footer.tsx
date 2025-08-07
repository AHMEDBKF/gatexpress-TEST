import { Truck, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react"
import Link from "next/link"

interface FooterProps {
  dict: any
  isRTL: boolean
}

export function Footer({ dict, isRTL }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""}`}>
              <div className="bg-red-600 p-2 rounded-full">
                <Truck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">GatExpress</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {dict?.footer?.tagline || "Gateway Africa Transport Express"}
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">{dict?.footer?.services || "Services"}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#services" className="text-gray-300 hover:text-red-600 transition-colors">
                  {dict?.footer?.roadTransport || "Road Transport"}
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-300 hover:text-red-600 transition-colors">
                  {dict?.footer?.expressShipping || "Express Shipping"}
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-300 hover:text-red-600 transition-colors">
                  {dict?.footer?.secureStorage || "Secure Storage"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Important Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">{dict?.footer?.importantLinks || "Important Links"}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-gray-300 hover:text-red-600 transition-colors">
                  {dict?.footer?.privacyPolicy || "Privacy Policy"}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-red-600 transition-colors">
                  {dict?.footer?.termsOfUse || "Terms of Use"}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-red-600 transition-colors">
                  {dict?.footer?.faq || "FAQ"}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-red-600 transition-colors">
                  {dict?.footer?.customerSupport || "Customer Support"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">{dict?.contact?.title || "Contact Us"}</h4>
            <div className="space-y-3">
              <div className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""}`}>
                <Phone className="h-4 w-4 text-red-600" />
                <a href="tel:+212635239195" className="text-gray-300 hover:text-red-600 transition-colors" dir="ltr">
                  +212 635 23 91 95
                </a>
              </div>
              <div className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""}`}>
                <Mail className="h-4 w-4 text-red-600" />
                <a href="mailto:info@gatexpress.ma" className="text-gray-300 hover:text-red-600 transition-colors">
                  info@gatexpress.ma
                </a>
              </div>
              <div className={`flex items-start space-x-3 ${isRTL ? "space-x-reverse" : ""}`}>
                <MapPin className="h-4 w-4 text-red-600 mt-1" />
                <span className="text-gray-300">
                  Echemaia, Youssoufia, Maroc
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2025 GatExpress. {dict?.footer?.copyright || "All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  )
}
