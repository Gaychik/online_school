"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

interface AuthorSectionProps {
  onOpenForm: () => void
}

const achievements = [
  "13 лет — преподавательский стаж",
  "Объясняет всё на простых примерах",
  "Против зубрёжки: важно, чтобы ученик получал удовольствие от процесса обучения и видел свой прогресс",
  "С 2016 года прорешал все школьные учебники по алгебре, геометрии, статистике — и записал видео по каждому номеру",
]

export function AuthorSection({ onOpenForm }: AuthorSectionProps) {
  return (
    <section id="teacher" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Автор курса
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 order-2 lg:order-1">
            <h3 className="text-2xl md:text-3xl font-semibold text-foreground text-balance">
              Михаил — преподаватель, который умеет объяснить даже сложные темы просто
            </h3>
            
            <ul className="space-y-4">
              {achievements.map((item, index) => (
                <li key={index} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
            
            <Button 
              size="lg" 
              onClick={onOpenForm}
              className="mt-4"
            >
              ЗАПИСАТЬСЯ НА ПРОБНЫЙ УРОК
            </Button>
          </div>
          
          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden bg-gradient-to-br from-muted to-muted/50">
              {/* Teacher placeholder */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />
              <svg className="w-full h-full text-muted-foreground/20" viewBox="0 0 400 500" fill="currentColor">
                <ellipse cx="200" cy="120" rx="60" ry="70"/>
                <path d="M100 500 C100 300 300 300 300 500"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
