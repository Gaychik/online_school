"use client"

import Link from "next/link"
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NAV_LINKS } from "@/config/navigation"

interface FooterProps {
  onOpenForm: () => void
}

export function Footer({ onOpenForm }: FooterProps) {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Column 1 - Logo & Company Info */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <svg width="81" height="46" viewBox="0 0 81 46" fill="none" className="text-background">
                <path d="M5.48536 14.9556H32.9877L31.6638 22.1634H14.1484L13.4297 26.1949H30.4153L29.0535 33.6064H12.0678L11.3112 37.9636H29.0913L27.7672 45.253H0L5.48536 14.9556Z" fill="currentColor"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M71.191 20.9752C76.6078 20.9752 80.9991 16.2797 80.9991 10.4876C80.9991 4.69545 76.6078 0 71.191 0C65.774 0 61.3828 4.69545 61.3828 10.4876C61.3828 16.2797 65.774 20.9752 71.191 20.9752ZM73.6431 9.52962C74.9971 9.52962 76.095 8.35575 76.095 6.90773C76.095 5.45968 74.9971 4.28582 73.6431 4.28582C72.2888 4.28582 71.191 5.45968 71.191 6.90773C71.191 8.35575 72.2888 9.52962 73.6431 9.52962Z" fill="currentColor"/>
                <path d="M48.7506 14.9556H38.7715L33.2695 45.253H59.792L61.3478 36.7419H44.8423L48.7506 14.9556Z" fill="currentColor"/>
              </svg>
            </Link>
            
            <ul className="space-y-2 text-sm opacity-70">
              <li>ООО "ЕГЭЛЭНД"</li>
              <li>ОГРН 1203800015066</li>
              <li>ИНН 3808272113</li>
              <li>КПП 380801001</li>
            </ul>
            
            <Button 
              variant="outline"
              onClick={onOpenForm}
              className="border-background/30 text-background hover:bg-background/10"
            >
              Перезвоните мне
            </Button>
          </div>
          
          {/* Column 2 - Contacts */}
          <div className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 opacity-60 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm opacity-60">Телефон</p>
                  <a href="tel:+79010785279" className="hover:opacity-80 transition-opacity">
                    +7 (901) 078-52-79
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 opacity-60 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm opacity-60">Почта</p>
                  <a href="mailto:egeland_office@mail.ru" className="hover:opacity-80 transition-opacity">
                    egeland_office@mail.ru
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 opacity-60 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm opacity-60">Адрес</p>
                  <p className="text-sm">
                    ул. 5-й Армии, 2/1, Иркутск, Иркутская обл., 664025, этаж 8, офис 802
                  </p>
                </div>
              </div>
              
              {/* Social links */}
              <div className="flex items-start gap-3">
                <span className="text-sm opacity-60">Соц. сети</span>
                <div className="flex gap-2">
                  <a 
                    href="https://api.whatsapp.com/send/?phone=79223946846"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://t.me/EgelandELSchool_bot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                  >
                    <Send className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Column 3 - Navigation */}
          <div className="lg:col-span-2">
            <nav>
              <ul className="grid grid-cols-2 gap-3">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link 
                      href={item.href}
                      className="text-sm hover:opacity-80 transition-opacity"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="border-t border-background/10 pt-6">
          <ul className="flex flex-wrap gap-4 text-sm opacity-60">
            <li>
              <Link href="#" className="hover:opacity-100 transition-opacity">
                Образовательная лицензия
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:opacity-100 transition-opacity">
                Политика конфиденциальности
              </Link>
            </li>
            <li className="ml-auto">
              &copy; 2026 EГЭLand | Все права защищены
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
