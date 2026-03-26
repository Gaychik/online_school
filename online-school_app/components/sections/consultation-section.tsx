"use client"

import { Button } from "@/components/ui/button"
import { Gift } from "lucide-react"

interface ConsultationSectionProps {
  onOpenForm: () => void
}

export function ConsultationSection({ onOpenForm }: ConsultationSectionProps) {
  return (
    <section id="trial" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/80 p-8 md:p-12 lg:p-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div className="space-y-6 text-primary-foreground">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2 text-balance">
                  Нужна консультация?
                </h2>
                <svg className="w-48 md:w-60" viewBox="0 0 236 8" fill="none">
                  <path d="M0.999828 6.47194C57.7014 2.8103 183.789 -2.6999 234.526 4.55242" stroke="currentColor" strokeOpacity="0.31" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              
              <p className="text-lg opacity-90">
                Задавайте любые вопросы, мы рады ответить вам
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg"
                  variant="secondary"
                  onClick={onOpenForm}
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Получить консультацию!
                </Button>
                
                <span className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm">
                  <Gift className="w-4 h-4" />
                  Бесплатно
                </span>
              </div>
              
              {/* Gift card */}
              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 mt-6">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                  <Gift className="w-6 h-6 text-secondary-foreground" />
                </div>
                <p className="text-sm">
                  В подарок отдадим 1 пробный урок «Раскрытие скобок»
                </p>
              </div>
            </div>
            
            {/* Decorative */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-64 h-64">
                <div className="absolute inset-0 bg-white/10 rounded-full animate-pulse" />
                <div className="absolute inset-8 bg-white/20 rounded-full" />
                <div className="absolute inset-16 bg-white/30 rounded-full flex items-center justify-center">
                  <span className="text-5xl font-bold">?</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/20 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  )
}
