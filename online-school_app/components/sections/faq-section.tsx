"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "Мой ребенок плохо разбирается в математике, подойдет ли ему курс?",
    answer: "Да, на наших курсах нет требований к начальному уровню подготовки. Преподаватели помогут ребёнку разобраться в сложных темах и заложить прочный фундамент для старших классов.",
  },
  {
    question: "Какое оборудование и интернет нужны для комфортного обучения?",
    answer: "Для занятий подойдёт практически любое устройство – компьютер, ноутбук, планшет или смартфон. Главное – стабильное подключение к сети интернет, которое обеспечит просмотр видео без задержек.",
  },
  {
    question: "Кто такой куратор и чем они помогают?",
    answer: "Куратор помогает ребенку усваивать материал. Куратор - профессиональный преподаватель по математике, он проверит домашнюю работу, разберет вместе с ребенком ошибки, поможет их исправить и всегда будет на связи.",
  },
  {
    question: "Можно оплачивать обучение материнским капиталом?",
    answer: "Да, Вы можете оплатить обучение материнским капиталом, а также получить налоговый вычет. Поможем с оформлением документов и подачей заявлений.",
  },
  {
    question: "Можно ли вернуть деньги?",
    answer: "Да, 100% в первые 14 дней, после чего вы можете вернуть средства в любой момент за все неиспользованные оплаченные занятия. Если вы приняли решение прекратить обучение, просто свяжитесь с нами.",
  },
  {
    question: "В чем отличие онлайн-курса от репетитора?",
    answer: "У репетитора вы платите за каждый час — в среднем от 1 500 руб. На нашем курсе за месяц от 5 000 ₽ входит два онлайн-урока в неделю, домашки, тесты и доступ к записям. В итоге вы платите в 2–3 раза меньше, а ребёнок получает в несколько раз больше практики.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  
  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }
  
  // Split into two columns
  const firstColumn = faqs.slice(0, 3)
  const secondColumn = faqs.slice(3)
  
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Частые вопросы
        </h2>
        
        <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
          {/* First Column */}
          <div className="space-y-4">
            {firstColumn.map((faq, index) => (
              <FAQItem 
                key={index} 
                faq={faq} 
                isOpen={openIndex === index}
                onToggle={() => toggle(index)}
              />
            ))}
          </div>
          
          {/* Second Column */}
          <div className="space-y-4">
            {secondColumn.map((faq, index) => (
              <FAQItem 
                key={index + 3} 
                faq={faq} 
                isOpen={openIndex === index + 3}
                onToggle={() => toggle(index + 3)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQItem({ 
  faq, 
  isOpen, 
  onToggle 
}: { 
  faq: { question: string; answer: string }
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="bg-background rounded-2xl border border-border/50 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-start gap-4 p-5 text-left hover:bg-muted/30 transition-colors"
      >
        <span className="flex-1 font-medium text-foreground pr-4">
          {faq.question}
        </span>
        <span className={cn(
          "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors",
          isOpen ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
        )}>
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </span>
      </button>
      
      <div className={cn(
        "grid transition-all duration-300",
        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      )}>
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-muted-foreground">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  )
}
