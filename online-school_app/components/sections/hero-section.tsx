"use client"

import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

interface HeroSectionProps {
  onOpenForm: () => void
}

export function HeroSection({ onOpenForm }: HeroSectionProps) {
  return (
    <section id="about" className="relative py-8 md:py-16 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Tags */}
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 bg-muted px-4 py-2 rounded-full text-sm font-medium">
                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-primary">
                    <path d="M15 10l-4 4l-2-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </span>
                Онлайн-уроки
              </span>
              <span className="inline-flex items-center gap-2 bg-muted px-4 py-2 rounded-full text-sm font-medium">
                <span className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-secondary">
                    <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" fill="currentColor"/>
                  </svg>
                </span>
                Индивидуальный подход
              </span>
            </div>
            
            {/* Main Title */}
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Курс по математике
                <span className="block text-primary relative">
                  за 7 класс
                  <svg className="absolute -bottom-2 left-0 w-48 md:w-64" viewBox="0 0 248 8" fill="none">
                    <path d="M0.999828 6.39991C60.6271 2.76434 193.222 -2.68788 246.582 4.58782" stroke="currentColor" strokeOpacity="0.31" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </span>
              </h1>
            </div>
            
            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-md text-pretty">
              За 3 месяца вернём ребёнку интерес к математике и поможем повысить успеваемость до 4-5 в четверти
            </p>
            
            {/* CTA Button */}
            <Button 
              size="lg" 
              onClick={onOpenForm}
              className="text-lg px-8 py-6 rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
            >
              Узнать подробнее
            </Button>
            
            {/* Rating Tags */}
            <div className="flex flex-wrap gap-4 pt-4">
              {[
                { name: "Яндекс", rating: "5/5" },
                { name: "Т-Банк", rating: "4.9/5" },
                { name: "Tutortop", rating: "4.7/5" },
              ].map((item) => (
                <div key={item.name} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Star className="w-4 h-4 fill-muted-foreground/50 text-muted-foreground/50" />
                  <span>{item.name} {item.rating}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Column - Teacher Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl" />
              
              {/* Teacher placeholder */}
              <div className="relative h-full rounded-3xl overflow-hidden bg-gradient-to-br from-muted to-muted/50 flex items-end justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />
                
                {/* Teacher silhouette placeholder */}
                <svg className="w-full h-full text-muted-foreground/20" viewBox="0 0 400 500" fill="currentColor">
                  <ellipse cx="200" cy="120" rx="60" ry="70"/>
                  <path d="M100 500 C100 300 300 300 300 500"/>
                </svg>
              </div>
              
              {/* Info card */}
              <div className="absolute bottom-6 left-6 right-6 bg-background/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-border/50">
                <p className="font-semibold text-foreground">Ушаков Михаил Сергеевич</p>
                <p className="text-sm text-muted-foreground">13 лет преподавательского опыта</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
