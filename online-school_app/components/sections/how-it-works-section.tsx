"use client"

import { Video, FileCheck, MessageCircle, BarChart3, HelpCircle } from "lucide-react"

const features = [
  {
    id: 1,
    title: "Живые уроки — два раза в неделю",
    description: "Преподаватель объясняет темы онлайн. Можно задать вопрос на уроке или пересмотреть запись в любое время",
    icon: Video,
    tag: "Онлайн-уроки",
    className: "sm:col-span-2 lg:col-span-1 lg:row-span-2",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    id: 2,
    title: "Домашка, тесты и задания по уровню",
    description: "После каждого урока — задания разной сложности. Куратор проверяет работу и даёт подробную обратную связь",
    icon: FileCheck,
    tag: "Домашние задания",
    className: "sm:col-span-2 lg:col-span-1",
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
  },
  {
    id: 3,
    title: "Куратор 7/0 — всегда рядом",
    description: "У каждого ребёнка есть личный куратор, который помогает и ученику, и родителю",
    icon: MessageCircle,
    tag: "Поддержка ребёнка",
    className: "lg:col-span-1",
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
  },
  {
    id: 4,
    title: "Личный кабинет и прогресс",
    description: "В личном кабинете видно, какие темы ребёнок прошёл, где справился, а где нужна помощь",
    icon: BarChart3,
    tag: "Отслеживание прогресса",
    className: "lg:col-span-1",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    id: 5,
    title: "Помощь с домашкой и контрольными",
    description: "Если в школе задали сложную задачу или впереди контрольная — куратор поможет разобраться",
    icon: HelpCircle,
    tag: "Помощь",
    className: "sm:col-span-2 lg:col-span-1",
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">
          Как устроена учёба
        </h2>
        
        {/* Bento Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature) => (
            <div 
              key={feature.id}
              className={`group relative bg-background rounded-3xl p-6 md:p-8 border border-border/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300 ${feature.className}`}
            >
              {/* Tag */}
              <div className="flex items-center gap-2 mb-4">
                <div className={`w-8 h-8 rounded-lg ${feature.iconBg} flex items-center justify-center`}>
                  <feature.icon className={`w-4 h-4 ${feature.iconColor}`} />
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {feature.tag}
                </span>
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-semibold mb-3 text-foreground text-balance">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-pretty">
                {feature.description}
              </p>
              
              {/* Decorative gradient */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
