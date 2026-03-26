"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const reviews = [
  {
    type: "parent",
    name: "Ольга",
    text: "Михаил, здравствуйте! Хочу поделиться нашими успехами. Сегодня Тема принес пятерку за контрольную по геометрии. Это первая за год именно по кр. Раньше прям тяжеловато шла геометрия, выше 3 не получали, радуемся всей семьей! Спасибо за результат) Так глядишь когда-нибудь в четверти и 5 выйдет (сейчас ср.балл 4.1, а был 2,7)",
  },
  {
    type: "student",
    name: "Маша",
    text: "Добрый день, Михаил Сергеевич, у меня 5 за вкр у единственной в классе, представляете?? Не зря мы с вами на той неделе со степенями мучались, у меня многие задания очень похожие были с теми, как мы с вами делали! Спасибо Вам большое, вы экстрасенс какой-то, честне слово",
  },
  {
    type: "parent",
    name: "Екатерина",
    text: "Здравствуйте! Я вот с родительского собрания возвращаюсь, думаю, дай похвастаюсь успехами Тимофея. Через 2 недели будут закрывать четверть и впервые нам не надо подтягивать хвосты. Даже, говорят, на хиленькую четверку в четверти претендует! Никогда ранее даже намека на подобное не было у нас.",
  },
  {
    type: "student",
    name: "Соня",
    text: "Михаил Сергеевич, представляете, сегодня математичка к доске вызвала 3 человек разом и я среди них, мы уравнения решали на перегонки. Я все 4 раза подряд выиграла и мне две пятерки поставили! А мы же помните как раз позавчера с вами это прошли на занятии. Я так счастлива!",
  },
  {
    type: "parent",
    name: "Олег",
    text: "Доброго времени суток, Михаил. Спасибо, что интересуетесь ее успехами. Все замечательно. Вышли на твердую 4 пока. Нас все устраивает. Дальше — больше.",
  },
  {
    type: "parent",
    name: "Валентина",
    text: "Михаил Сергеевич, здравствуйте)) Пишу вам, не дожидаясь вечера. У Алины была олимпиада по математике в школе, и она прошла на муниципальный этап! Это просто крейзи бум какой-то. Год назад о каких олимпиадах могла идти речь, если даже за контрольные тройки были.",
  },
  {
    type: "parent",
    name: "Константин",
    text: "Здравствуйте, да у нас очевидно есть прогресс. Сын, кстати, сегодня сам, без напоминаний, сел делать домашку по алгебре. Для нас это фантастика. Я спрашиваю \"чего это тебя\", а он говорит \"а мне Михаил Сергеевич так интересно про графики функций рассказал, я теперь сам хочу понять\".",
  },
  {
    type: "parent",
    name: "Елена",
    text: "Дак у нас они в 8 классе уже пробники огэ пишут. У Маши он на 5 написан, кстати говоря. Учительница сказала, что это один из лучших результатов в классе. Мы с дочкой в шоке в хорошем смысле. Спасибо вам за такой фундаментальный подход и поддержку!",
  },
]

export function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [slidesPerView, setSlidesPerView] = useState(3)
  const containerRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const updateSlidesPerView = () => {
      if (window.innerWidth < 640) {
        setSlidesPerView(1)
      } else if (window.innerWidth < 1024) {
        setSlidesPerView(2)
      } else {
        setSlidesPerView(3)
      }
    }
    
    updateSlidesPerView()
    window.addEventListener("resize", updateSlidesPerView)
    return () => window.removeEventListener("resize", updateSlidesPerView)
  }, [])
  
  const maxIndex = Math.max(0, reviews.length - slidesPerView)
  
  const next = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }
  
  const prev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }
  
  return (
    <section id="reviews" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">
            Вот что говорят родители и выпускники
          </h2>
          
          {/* Navigation */}
          <div className="flex gap-2">
            <button
              onClick={prev}
              disabled={currentIndex === 0}
              className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
              aria-label="Предыдущий отзыв"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              disabled={currentIndex >= maxIndex}
              className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
              aria-label="Следующий отзыв"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Slider */}
        <div className="overflow-hidden" ref={containerRef}>
          <div 
            className="flex gap-4 md:gap-6 transition-transform duration-500 ease-out"
            style={{ 
              transform: `translateX(-${currentIndex * (100 / slidesPerView)}%)`,
            }}
          >
            {reviews.map((review, index) => (
              <div 
                key={index}
                className={cn(
                  "flex-shrink-0 bg-background rounded-2xl p-6 border border-border/50",
                  slidesPerView === 1 ? "w-full" : slidesPerView === 2 ? "w-[calc(50%-8px)]" : "w-[calc(33.333%-16px)]"
                )}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold",
                    review.type === "parent" ? "bg-primary" : "bg-secondary"
                  )}>
                    {review.name[0]}
                  </div>
                  <div>
                    <span className={cn(
                      "text-xs px-2 py-1 rounded-full",
                      review.type === "parent" 
                        ? "bg-primary/10 text-primary" 
                        : "bg-secondary/10 text-secondary"
                    )}>
                      {review.type === "parent" ? "Отзыв родителя" : "Отзыв ученика"}
                    </span>
                    <p className="font-semibold mt-1">{review.name}</p>
                  </div>
                </div>
                
                {/* Text */}
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {review.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
