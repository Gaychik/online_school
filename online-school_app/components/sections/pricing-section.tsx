"use client"

import { Button } from "@/components/ui/button"
import { Check, Info } from "lucide-react"
import { cn } from "@/lib/utils"

interface PricingSectionProps {
  onOpenForm: () => void
}

const features = [
  "2 онлайн-урока в неделю с преподавателем",
  "Личный куратор — отвечает на вопросы 7/0",
  "Домашние задания после каждого занятия",
  "Входное и итоговое тестирование",
  "Все учебные материалы + конспекты",
  "Достижения и уровни на платформе",
  "Личный кабинет родителя с графиками прогресса",
  "Родительские собрания 1 раз в месяц",
]

const bonuses = [
  "Помощь со школьной домашней работой",
  "Доп. подготовка к школьным контрольным, ВПР и экзаменам с куратором",
  "Курс: «Линейные уравнения»",
]

const plans = [
  {
    name: "«Старт»",
    subtitle: "2 месяца занятий",
    description: "Чтобы ребёнок понял математику и почувствовал уверенность",
    oldPrice: "15 980",
    newPrice: "9 900",
    perMonth: "4 950",
    discount: "38%",
    variant: "default" as const,
  },
  {
    name: "«Триместр»",
    subtitle: "3 месяца занятий",
    description: "Поможет спокойно пройти программу 7 класса без стресса",
    oldPrice: "23 970",
    newPrice: "14 800",
    perMonth: "4 933",
    discount: "38%",
    variant: "featured" as const,
  },
  {
    name: "«Переход в новый класс»",
    subtitle: "3 месяца сейчас + 2 месяца летом + весь учебный год 26/27",
    description: "Освоим 7 и 8 класс, заложим прочную базу перед экзаменами",
    oldPrice: "95 880",
    newPrice: "52 400",
    perMonth: "3 743",
    discount: "45%",
    variant: "premium" as const,
  },
]

export function PricingSection({ onOpenForm }: PricingSectionProps) {
  return (
    <section id="prices" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Тарифы
        </h2>
        
        <div className="grid lg:grid-cols-[1fr_2fr] gap-8">
          {/* Features list */}
          <div className="bg-background rounded-3xl p-6 md:p-8 border border-border/50">
            <h3 className="text-xl font-semibold mb-6">Что входит в курс:</h3>
            
            <ul className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 text-sm">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            
            <div className="relative pt-6 border-t border-border">
              <span className="absolute -top-3 left-4 bg-secondary text-secondary-foreground text-xs px-3 py-1 rounded-full font-medium">
                Бонусы:
              </span>
              
              <ul className="space-y-3 mt-2">
                {bonuses.map((bonus, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>{bonus}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Pricing cards */}
          <div className="grid sm:grid-cols-3 gap-4">
            {plans.map((plan) => (
              <div 
                key={plan.name}
                className={cn(
                  "relative rounded-3xl p-6 flex flex-col",
                  plan.variant === "default" && "bg-background border border-border/50",
                  plan.variant === "featured" && "bg-secondary text-secondary-foreground",
                  plan.variant === "premium" && "bg-primary text-primary-foreground"
                )}
              >
                {/* Discount badge */}
                <div className={cn(
                  "absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded-full",
                  plan.variant === "default" && "bg-primary/10 text-primary",
                  plan.variant === "featured" && "bg-white/20 text-white",
                  plan.variant === "premium" && "bg-white/20 text-white"
                )}>
                  -{plan.discount}
                </div>
                
                {/* Header */}
                <div className="mb-4">
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  <p className={cn(
                    "text-sm",
                    plan.variant === "default" ? "text-muted-foreground" : "opacity-80"
                  )}>
                    {plan.subtitle}
                  </p>
                </div>
                
                {/* Description */}
                <p className={cn(
                  "text-sm mb-4",
                  plan.variant === "default" ? "text-muted-foreground" : "opacity-90"
                )}>
                  {plan.description}
                </p>
                
                {/* Price */}
                <div className="mt-auto space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className={cn(
                      "text-sm line-through",
                      plan.variant === "default" ? "text-muted-foreground" : "opacity-60"
                    )}>
                      {plan.oldPrice} &#8381;
                    </span>
                  </div>
                  <div className="text-3xl font-bold">
                    {plan.newPrice} &#8381;
                  </div>
                  <div className={cn(
                    "text-sm",
                    plan.variant === "default" ? "text-muted-foreground" : "opacity-80"
                  )}>
                    {plan.perMonth} &#8381;/мес
                  </div>
                  
                  <Button 
                    onClick={onOpenForm}
                    className={cn(
                      "w-full mt-4",
                      plan.variant === "default" && "bg-primary text-primary-foreground hover:bg-primary/90",
                      plan.variant === "featured" && "bg-white text-secondary hover:bg-white/90",
                      plan.variant === "premium" && "bg-white text-primary hover:bg-white/90"
                    )}
                  >
                    Выбрать
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
