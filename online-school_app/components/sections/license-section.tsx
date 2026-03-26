"use client"

import { Award } from "lucide-react"

export function LicenseSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">
              Мы обучаем официально — у нас есть государственная лицензия
            </h2>
            
            <p className="text-lg text-muted-foreground text-pretty">
              Это значит, что вы сможете оплатить курс маткапиталом или получить{" "}
              <span className="text-primary font-semibold">налоговый вычет 13%</span> от стоимости обучения
            </p>
            
            <div className="flex items-center gap-3 bg-background rounded-2xl p-4 border border-border/50 w-fit">
              <Award className="w-8 h-8 text-primary" />
              <span className="font-medium">
                № лицензии Л035-01220-38/00575933
              </span>
            </div>
          </div>
          
          {/* Image placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border/50 flex items-center justify-center">
              <div className="text-center p-8">
                <Award className="w-24 h-24 mx-auto text-primary/30 mb-4" />
                <p className="text-muted-foreground">Образовательная лицензия</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
