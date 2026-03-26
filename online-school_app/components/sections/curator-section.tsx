"use client"

import { Heart } from "lucide-react"

const features = [
  {
    title: "На связи 7 дней в неделю",
    highlight: true,
  },
  {
    title: "Отвечает на все вопросы",
    description: "и объясняет столько раз, сколько нужно, чтобы ребёнок действительно понял",
  },
  {
    title: "Помогает с домашкой, в том числе школьной:",
    description: "учит не бояться ошибок и понимать, как устроена логика решения",
  },
  {
    title: "Следит за прогрессом и хвалит за старания:",
    description: "ребёнок чувствует поддержку и уверенность",
  },
  {
    title: "Ведёт общий семейный чат:",
    description: "родитель и ребёнок могут в любое время задать вопрос или обсудить тему",
  },
]

export function CuratorSection() {
  return (
    <section id="parents" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">
              Кто такой куратор?
            </h2>
            
            <h3 className="text-xl md:text-2xl text-muted-foreground text-balance">
              У каждого ребенка личный куратор, который:
            </h3>
            
            <ul className="space-y-4">
              {features.map((item, index) => (
                <li key={index} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center mt-0.5">
                    <Heart className="w-3.5 h-3.5 text-secondary fill-secondary" />
                  </span>
                  <span className="text-foreground">
                    <span className={item.highlight ? "font-semibold text-primary" : "font-semibold"}>
                      {item.title}
                    </span>
                    {item.description && (
                      <span className="text-muted-foreground"> {item.description}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            
            {/* Info card */}
            <div className="flex items-start gap-3 p-4 bg-secondary/10 rounded-2xl border border-secondary/20">
              <Heart className="w-6 h-6 text-secondary flex-shrink-0 fill-secondary" />
              <p className="text-foreground">
                Мы всегда на связи — чтобы поддержать, объяснить и помочь ребёнку поверить в свои силы
              </p>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden bg-gradient-to-br from-muted to-muted/50">
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />
              {/* Placeholder image */}
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Heart className="w-12 h-12 text-secondary fill-secondary/50" />
                  </div>
                  <p className="text-muted-foreground">Личный куратор</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
