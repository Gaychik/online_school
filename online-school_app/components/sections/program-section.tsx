"use client"

import { useState } from "react"
import { ChevronDown, BookOpen, Clock, Calendar } from "lucide-react"
import { cn } from "@/lib/utils"

const months = [
  {
    name: "Ноябрь",
    topics: 5,
    content: {
      algebra: [
        "Функции и их графики",
        "Линейная функция и ее график",
        "Степень с натуральным показателем, ее свойства",
      ],
      geometry: [
        "Первый признак равенства треугольников, свойства равнобедренного треугольника",
        "Второй и третий признаки равенства треугольников",
      ],
    },
  },
  {
    name: "Декабрь",
    topics: 7,
    content: {
      algebra: [
        "Одночлен и его стандартный вид",
        "Операции с одночленами",
        "Функции вида y=x² и y=x³",
      ],
      geometry: [
        "Понятие окружности",
        "Задачи на построение",
      ],
      probability: [
        "Представление данных",
        "Статистические характеристики",
      ],
      extra: "Подготовка к ВПР",
    },
  },
  {
    name: "Январь",
    topics: 6,
    content: {
      algebra: [
        "Многочлены. Сумма и разность",
        "Произведение одночлена и многочлена",
        "Произведение многочленов, разложение на множители",
      ],
      geometry: [
        "Параллельные прямые: определение, признаки и свойства",
        "Аксиома параллельных прямых",
        "Углы с соответственно параллельными или перпендикулярными сторонами",
      ],
    },
  },
  {
    name: "Февраль",
    topics: 5,
    content: {
      algebra: [
        "Произведение многочленов, разложение на множители",
        "Формулы сокращенного умножения",
      ],
      geometry: [
        "Сумма углов треугольника",
        "Соотношение между сторонами и углами треугольника",
      ],
      probability: ["Графы"],
    },
  },
  {
    name: "Март",
    topics: 5,
    content: {
      algebra: [
        "Преобразование целых выражений",
        "Итоговое занятие по теме \"Многочлены\"",
      ],
      geometry: [
        "Прямоугольные треугольники",
        "Расстояние от точки до прямой. Построение треугольника по трём элементам",
      ],
      extra: "Подготовка к ВПР",
    },
  },
]

export function ProgramSection() {
  const [openIndex, setOpenIndex] = useState(0)
  
  return (
    <section id="program" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Программа курса
          </h2>
          
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 bg-muted px-4 py-2 rounded-full text-sm">
              <BookOpen className="w-4 h-4 text-primary" />
              54 урока
            </span>
            <span className="inline-flex items-center gap-2 bg-muted px-4 py-2 rounded-full text-sm">
              <Calendar className="w-4 h-4 text-secondary" />
              Уроки проходят вт/пт в 15:30
            </span>
            <span className="inline-flex items-center gap-2 bg-muted px-4 py-2 rounded-full text-sm">
              <Clock className="w-4 h-4 text-primary" />
              Урок до 60 минут
            </span>
          </div>
        </div>
        
        {/* Accordion */}
        <div className="space-y-3">
          {months.map((month, index) => (
            <div 
              key={month.name}
              className="border border-border/50 rounded-2xl overflow-hidden bg-background"
            >
              {/* Header */}
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg font-semibold">{month.name}</span>
                  <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                    {month.topics} тем
                  </span>
                </div>
                <ChevronDown 
                  className={cn(
                    "w-5 h-5 text-muted-foreground transition-transform duration-300",
                    openIndex === index && "rotate-180"
                  )}
                />
              </button>
              
              {/* Content */}
              <div 
                className={cn(
                  "grid transition-all duration-300",
                  openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <div className="p-5 md:p-6 pt-0 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Algebra */}
                    {month.content.algebra && (
                      <div>
                        <h4 className="font-semibold text-primary mb-2">Алгебра:</h4>
                        <ul className="space-y-1.5">
                          {month.content.algebra.map((topic, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex gap-2">
                              <span className="text-primary">•</span>
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {/* Geometry */}
                    {month.content.geometry && (
                      <div>
                        <h4 className="font-semibold text-secondary mb-2">Геометрия:</h4>
                        <ul className="space-y-1.5">
                          {month.content.geometry.map((topic, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex gap-2">
                              <span className="text-secondary">•</span>
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {/* Probability */}
                    {month.content.probability && (
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Вероятность и статистика:</h4>
                        <ul className="space-y-1.5">
                          {month.content.probability.map((topic, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex gap-2">
                              <span>•</span>
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {/* Extra */}
                    {month.content.extra && (
                      <div className="sm:col-span-2 lg:col-span-1">
                        <span className="inline-block bg-secondary/10 text-secondary px-3 py-1.5 rounded-lg text-sm font-medium">
                          {month.content.extra}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
