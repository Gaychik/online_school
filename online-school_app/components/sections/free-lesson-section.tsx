"use client"

import { ContactForm } from "@/components/contact-form"

const benefits = [
  {
    icon: "1",
    text: "Поймёте, как мы объясняем просто и по-человечески",
  },
  {
    icon: "2",
    text: "Увидите, как проходит обучение и реагирует ребёнок",
  },
  {
    icon: "3",
    text: "Разберёте одну из тем программы 7 или 8 класса",
  },
  {
    icon: "4",
    text: "Получите материалы и запись урока",
  },
]

export function FreeLessonSection() {
  return (
    <section id="free" className="py-16 md:py-24 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground overflow-hidden relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">
            Бесплатный урок по математике прямо сейчас
          </h2>
          
          <p className="text-lg opacity-90 max-w-2xl mx-auto text-pretty">
            Оставляйте заявку! наш менеджер свяжется с вами{" "}
            <span className="font-semibold">и предоставит бесплатный доступ к уроку</span>
          </p>
          
          {/* Benefits */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-left"
              >
                <div className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold mb-3">
                  {benefit.icon}
                </div>
                <p className="text-sm opacity-90">{benefit.text}</p>
              </div>
            ))}
          </div>
          
          {/* Form */}
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-xl mx-auto mt-8">
            <ContactForm variant="inline" />
          </div>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-8 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-bold">от 92% до 97%</div>
              <div className="text-sm opacity-80">Довольны качеством курса</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
    </section>
  )
}
