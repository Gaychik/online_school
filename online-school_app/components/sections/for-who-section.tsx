"use client"

const items = [
  {
    title: "Ребёнок стал чаще получать оценки ниже, чем раньше",
    icon: "📉",
  },
  {
    title: "Учёба даётся с трудом, и хочется вернуть интерес без давления",
    icon: "😔",
  },
  {
    title: "Хочется дать ребёнку уверенность и поддержку",
    icon: "💪",
  },
  {
    title: "Нужна помощь с контрольными и ВПР",
    icon: "📝",
  },
]

export function ForWhoSection() {
  return (
    <section id="for-who" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">
          Для кого этот курс:
        </h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <div 
              key={index}
              className="group bg-background rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-border/50"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4 text-3xl group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <p className="text-foreground font-medium text-pretty">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
