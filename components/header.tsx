"use client"

import { useState } from "react"
import { Truck, Menu, X, LogIn, UserPlus } from "lucide-react"
import Link from "next/link"
import { LanguageSwitcher } from "@/components/language-switcher"

interface HeaderProps {
  dict: any
  locale: string
  isRTL: boolean
}

export function Header({ dict, locale, isRTL }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="bg-gradient-to-r from-red-600 to-yellow-500 text-white shadow-2xl">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className={`flex items-center space-x-4 ${isRTL ? "space-x-reverse" : ""}`}>
            <div className="bg-white/20 p-3 rounded-full">
              <Truck className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">GatExpress</h1>
              <p className="text-sm opacity-90">
                {isRTL ? "بوابة أفريقيا للنقل السريع" : "Gateway Africa Transport Express"}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className={`hidden md:flex items-center space-x-8 ${isRTL ? "space-x-reverse" : ""}`}>
            <nav className={`flex space-x-8 ${isRTL ? "space-x-reverse" : ""}`}>
              <Link href="#home" className="hover:text-yellow-200 transition-colors font-medium">
                {dict?.nav?.home || "Home"}
              </Link>
              <Link href="#services" className="hover:text-yellow-200 transition-colors font-medium">
                {dict?.nav?.services || "Services"}
              </Link>
              <Link href="#tracking" className="hover:text-yellow-200 transition-colors font-medium">
                {dict?.nav?.tracking || "Tracking"}
              </Link>
              <Link href="#about" className="hover:text-yellow-200 transition-colors font-medium">
                {dict?.nav?.about || "About"}
              </Link>
              <Link href="#contact" className="hover:text-yellow-200 transition-colors font-medium">
                {dict?.nav?.contact || "Contact"}
              </Link>
            </nav>
            
            {/* Auth Buttons */}
            <div className={`flex items-center space-x-4 ${isRTL ? "space-x-reverse" : ""}`}>
              <Link 
                href={`/${locale}/admin/login`} 
                className="hidden md:flex items-center space-x-1 text-xs bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-full transition-colors font-medium"
              >
                <span>🔐</span>
                <span>Admin</span>
              </Link>
              <Link 
                href={`/${locale}/signin`} 
                className="flex items-center space-x-2 text-white hover:text-yellow-200 transition-colors font-medium"
              >
                <LogIn className="h-4 w-4" />
                <span>{dict.nav?.signIn || "Sign In"}</span>
              </Link>
              <Link 
                href={`/${locale}/register`} 
                className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-md transition-colors font-medium"
              >
                <UserPlus className="h-4 w-4" />
                <span>{dict.nav?.register || "Register"}</span>
              </Link>
              <LanguageSwitcher currentLocale={locale} />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <LanguageSwitcher currentLocale={locale} />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-yellow-200 transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/20">
            <nav className="flex flex-col space-y-4 mt-4">
              <Link
                href="#home"
                className="hover:text-yellow-200 transition-colors font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {dict?.nav?.home || "Home"}
              </Link>
              <Link
                href="#services"
                className="hover:text-yellow-200 transition-colors font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {dict?.nav?.services || "Services"}
              </Link>
              <Link
                href="#tracking"
                className="hover:text-yellow-200 transition-colors font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {dict?.nav?.tracking || "Tracking"}
              </Link>
              <Link
                href="#quote"
                className="hover:text-yellow-200 transition-colors font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {dict?.nav?.quote || "Quote"}
              </Link>
              <Link
                href="#contact"
                className="hover:text-yellow-200 transition-colors font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {dict?.nav?.contact || "Contact"}
              </Link>
              
              {/* Mobile Auth Buttons */}
              <div className="border-t border-white/20 pt-4 mt-4 space-y-3">
                <Link
                  href={`/${locale}/admin/login`}
                  className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-md transition-colors font-medium text-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>🔐</span>
                  <span>Admin Login</span>
                </Link>
                <Link
                  href={`/${locale}/signin`}
                  className="flex items-center space-x-2 text-white hover:text-yellow-200 transition-colors font-medium py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <LogIn className="h-4 w-4" />
                  <span>{dict.nav?.signIn || "Sign In"}</span>
                </Link>
                <Link
                  href={`/${locale}/register`}
                  className="flex items-center justify-center space-x-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-md transition-colors font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <UserPlus className="h-4 w-4" />
                  <span>{dict.nav?.register || "Register"}</span>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
