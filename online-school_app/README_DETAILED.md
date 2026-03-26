# 📚 ЕГЭLand — Платформа онлайн-школы математики

**Подробное руководство по проекту для разработчиков**

Этот проект — современный лендинг онлайн-школы ЕГЭLand, специализирующейся на подготовке учеников 7-11 классов по математике. Сайт создан с использованием новейших технологий React-экосистемы и демонстрирует все возможности платформы.

---

## 🎯 Оглавление

1. [Технологический стек](#технологический-стек)
2. [Структура проекта](#структура-проекта)
3. [Архитектура приложения](#архитектура-приложения)
4. [Детальный разбор компонентов](#детальный-разбор-компонентов)
5. [Стилизация и дизайн-система](#стилизация-и-дизайн-система)
6. [Хуки и утилиты](#хуки-и-утилиты)
7. [Как это работает вместе](#как-это-работает-вместе)
8. [Запуск и разработка](#запуск-и-разработка)
9. [Куда смотреть для доработок](#куда-смотреть-для-доработок)

---

## 🔧 Технологический стек

### Основной фреймворк
- **Next.js 16.2.0** — React-фреймворк с серверным рендерингом и маршрутизацией на основе файловой системы
- **React 19.2.4** — Последняя версия библиотеки для создания UI
- **TypeScript 5.7.3** — Типизация JavaScript

### UI компоненты
- **shadcn/ui** — Библиотека компонентов (Accordion, Button, Card, Dialog и т.д.)
- **Radix UI** — Примитивы для доступности (a11y)
- **Lucide React** — Иконки
- **Tailwind CSS 4.2.0** — Утилитарные CSS-классы

### Дополнительных библиотеки
- **next-themes** — Управление темами (светлая/тёмная)
- **react-hook-form** + **zod** — Формы и валидация
- **@vercel/analytics** — Аналитика посещаемости
- **class-variance-authority** — Варианты стилей для компонентов
- **clsx** + **tailwind-merge** — Умное объединение CSS-классов

---

## 📁 Структура проекта

```
online-school_app/
├── app/                          # Next.js App Router
│   ├── globals.css              # Глобальные стили и CSS-переменные
│   ├── layout.tsx               # Корневой макет приложения
│   └── page.tsx                 # Главная страница (лендинг)
│
├── components/                   # React-компоненты
│   ├── sections/                # Секции лендинга
│   │   ├── hero-section.tsx     # Главный экран
│   │   ├── for-who-section.tsx  # "Для кого этот курс"
│   │   ├── how-it-works-section.tsx
│   │   ├── author-section.tsx   # Преподаватель
│   │   ├── program-section.tsx  # Программа курса
│   │   ├── curator-section.tsx  # О кураторах
│   │   ├── reviews-section.tsx  # Отзывы
│   │   ├── pricing-section.tsx  # Тарифы
│   │   ├── consultation-section.tsx
│   │   ├── faq-section.tsx      # FAQ
│   │   ├── license-section.tsx  # Лицензия
│   │   └── free-lesson-section.tsx
│   │
│   ├── ui/                      # UI-компоненты от shadcn/ui
│   │   ├── button.tsx           # Кнопка
│   │   ├── input.tsx            # Поле ввода
│   │   ├── dialog.tsx           # Модальное окно
│   │   ├── accordion.tsx        # Аккордеон
│   │   ├── card.tsx             # Карточка
│   │   └── ... (ещё ~40 файлов)
│   │
│   ├── header.tsx               # Шапка сайта
│   ├── footer.tsx               # Подвал сайта
│   ├── form-modal.tsx           # Модальное окно формы
│   ├── contact-form.tsx         # Форма заявки
│   └── theme-provider.tsx       # Провайдер темы
│
├── hooks/                        # Кастомные React-хуки
│   ├── use-toast.ts             # Хук для уведомлений
│   └── use-mobile.ts            # Хук для мобильных устройств
│
├── lib/                          # Утилиты
│   └── utils.ts                 # Функция cn() для объединения классов
│
├── public/                       # Статические файлы
│   ├── *.png, *.svg, *.jpg      # Изображения и иконки
│   └── placeholder.svg          # Заглушки
│
├── package.json                  # Зависимости и скрипты
├── tsconfig.json                 # Настройки TypeScript
├── next.config.mjs               # Конфигурация Next.js
├── tailwind.config.*             # Настройки Tailwind
└── components.json               # Конфигурация shadcn/ui
```

---

## 🏗 Архитектура приложения

### Точка входа: `app/layout.tsx`

Это корневой макет, который оборачивает всё приложение:

```tsx
export default function RootLayout({ children }: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

**Что здесь происходит:**
- Устанавливается язык страницы (`lang="ru"`)
- Подключается шрифт Inter с поддержкой кириллицы
- Добавляется компонент аналитики Vercel
- Применяются глобальные классы Tailwind

### Главная страница: `app/page.tsx`

Основной компонент лендинга, который собирает все секции вместе:

```tsx
export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  
  const openForm = () => setIsFormOpen(true)
  const closeForm = () => setIsFormOpen(false)
  
  return (
    <>
      <Header onOpenForm={openForm} />
      
      <main className="min-h-screen pt-16 sm:pt-20">
        <HeroSection onOpenForm={openForm} />
        <ForWhoSection />
        <HowItWorksSection />
        <AuthorSection onOpenForm={openForm} />
        <ProgramSection />
        <CuratorSection />
        <ReviewsSection />
        <PricingSection onOpenForm={openForm} />
        <ConsultationSection onOpenForm={openForm} />
        <FAQSection />
        <LicenseSection />
        <FreeLessonSection />
      </main>
      
      <Footer onOpenForm={openForm} />
      
      <FormModal isOpen={isFormOpen} onClose={closeForm} />
    </>
  )
}
```

**Ключевые моменты:**
- Состояние `isFormOpen` управляет открытием модального окна формы
- Функция `openForm` передаётся вниз по компонентам через props
- Все секции идут друг за другом в определённом порядке
- `pt-16 sm:pt-20` — отступ сверху для фиксированной шапки

---

## 🧩 Детальный разбор компонентов

### 1. Header (`components/header.tsx`)

**Назначение:** Фиксированная шапка сайта с навигацией и мобильным меню.

**Основные фичи:**
- Адаптивная: на десктопе — полное меню, на мобильных — гамбургер
- Меняет фон при скролле (прозрачная → размытая)
- Плавные анимации появления/скрытия
- Блокировка прокрутки body при открытом меню

**Структура:**
```tsx
const navLinks = [
  { href: "/", label: "Главная" },
  { href: "/class-8", label: "8 класс" },
  { href: "#how", label: "Как устроена учёба" },
  // ... другие ссылки
]
```

**Состояния:**
- `isMenuOpen` — открыто ли мобильное меню
- `isScrolled` — проскроллили ли страницу (для изменения фона)

**Интересный код — Logo компонент:**
```tsx
function Logo() {
  return (
    <svg /* SVG с логотипом ЕГЭLand */ />
  )
}
```

**Как использует:**
```tsx
<Header onOpenForm={openForm} />
```

---

### 2. Footer (`components/footer.tsx`)

**Назначение:** Подвал сайта с контактной информацией и навигацией.

**Структура (4 колонки):**
1. Логотип + реквизиты компании
2. Контакты (телефон, почта, адрес, соцсети)
3. Навигация по сайту
4. Дополнительные ссылки

**Особенности:**
- Тёмная тема (инвертированные цвета)
- Кликабельные контакты (`tel:`, `mailto:`)
- Ссылки на WhatsApp и Telegram

---

### 3. FormModal (`components/form-modal.tsx`)

**Назначение:** Модальное окно для формы захвата.

**Что внутри:**
- Затемнение фона (backdrop)
- Анимация появления (zoom-in + slide-up)
- Кнопка закрытия (крестик)
- Закрытие по Escape
- Блокировка прокрутки body

**Пример использования:**
```tsx
<FormModal isOpen={isFormOpen} onClose={closeForm} />
```

**Варианты контента:**
```tsx
<ContactForm variant="modal" onSuccess={onClose} />
```

---

### 4. ContactForm (`components/contact-form.tsx`)

**Назначение:** Форма сбора заявок от пользователей.

**Поля формы:**
- Имя (text input)
- Класс (кастомный select: 7-11 класс)
- Телефон (маска +7 XXX XXX-XX-XX)
- Чекбокс согласия на обработку данных

**Состояния:**
```tsx
const [name, setName] = useState("")
const [phone, setPhone] = useState("")
const [selectedClass, setSelectedClass] = useState("")
const [isSelectOpen, setIsSelectOpen] = useState(false)
const [agreed, setAgreed] = useState(true)
const [isSubmitting, setIsSubmitting] = useState(false)
const [isSuccess, setIsSuccess] = useState(false)
```

**Форматирование телефона:**
```tsx
const formatPhone = (value: string) => {
  const digits = value.replace(/\D/g, "")
  if (digits.length === 0) return ""
  if (digits.length <= 1) return `+7`
  if (digits.length <= 4) return `+7 (${digits.slice(1)}`
  // ... форматирование
}
```

**Успешная отправка:**
- Показывает зелёную галочку
- Сообщение "Заявка отправлена!"
- Автоматически закрывается через 2 секунды

---

### 5. HeroSection (`components/sections/hero-section.tsx`)

**Назначение:** Главный экран лендинга (первый вид).

**Элементы:**
- Теги "Онлайн-уроки" и "Индивидуальный подход"
- Заголовок "Курс по математике за 7 класс"
- Описание преимуществ
- CTA-кнопка "Узнать подробнее"
- Рейтинг на Яндекс, Т-Банк, Tutortop
- Фото преподавателя с подписью

**Особенности дизайна:**
- Градиентные подложки
- Анимированное подчёркивание заголовка
- Карточка с именем учителя поверх фото

---

### 6. ProgramSection (`components/sections/program-section.tsx`)

**Назначение:** Подробная программа курса по месяцам.

**Структура данных:**
```tsx
const months = [
  {
    name: "Ноябрь",
    topics: 5,
    content: {
      algebra: ["Функции и их графики", ...],
      geometry: ["Первый признак равенства треугольников", ...],
      probability: [...],
      extra: "Подготовка к ВПР"
    }
  },
  // ... Декабрь, Январь, Февраль, Март
]
```

**Аккордеон:**
- Раскрывающиеся месяцы
- Разделение на предметы (Алгебра, Геометрия, Вероятность)
- Цветовое кодирование предметов
- Иконки с характеристиками курса (54 урока, вт/пт 15:30, 60 минут)

---

### 7. PricingSection (`components/sections/pricing-section.tsx`)

**Назначение:** Тарифные планы.

**Три тарифа:**
1. **«Старт»** — 2 месяца, 9 900₽
2. **«Триместр»** — 3 месяца, 14 800₽ (выделен цветом)
3. **«Переход в новый класс»** — годовой курс, 52 400₽

**Список возможностей:**
- 2 онлайн-урока в неделю
- Личный куратор 7/0
- Домашние задания
- Тестирования
- Материалы и конспекты
- Достижения и уровни
- Личный кабинет родителя
- Родительские собрания

**Бонусы:**
- Помощь с домашней работой
- Доп. подготовка к контрольным
- Курс "Линейные уравнения"

---

## 🎨 Стилизация и дизайн-система

### Глобальные стили (`app/globals.css`)

**CSS переменные (Design Tokens):**

```css
:root {
  /* Бренд-цвета ЕГЭLAND */
  --background: oklch(0.99 0 0);        /* Белый фон */
  --foreground: oklch(0.18 0.01 285);   /* Тёмно-серый текст */
  
  /* Primary - Синий акцент из логотипа */
  --primary: oklch(0.52 0.14 260);      /* Насыщенный синий */
  --primary-foreground: oklch(0.99 0 0);
  
  /* Secondary - Оранжевый акцент из логотипа */
  --secondary: oklch(0.72 0.17 38);     /* Тёплый оранжевый */
  --secondary-foreground: oklch(0.99 0 0);
  
  /* Другие токены */
  --muted: oklch(0.96 0.005 285);       /* Светло-серый фон */
  --border: oklch(0.92 0.005 285);      /* Цвет границ */
  --radius: 0.75rem;                    /* Радиус скругления */
}
```

**Тёмная тема:**
```css
.dark {
  --background: oklch(0.145 0 0);       /* Тёмный фон */
  --foreground: oklch(0.985 0 0);       /* Светлый текст */
  /* ... инвертированные цвета */
}
```

**OKLCH цветовое пространство:**
- Используется вместо RGB/HSL для лучшей воспринимаемости цветов
- Формат: `oklch(lightness chroma hue)`
- Пример: `oklch(0.52 0.14 260)` — синий цвет средней яркости

### Утилита `cn()` (`lib/utils.ts`)

**Для чего нужна:** Умное объединение CSS-классов с обработкой конфликтов Tailwind.

```tsx
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

**Пример использования:**
```tsx
<div className={cn(
  "bg-red-500 text-white p-4",
  isActive && "bg-green-500",  // Перезапишет bg-red-500
  className
)} />
```

**Без `twMerge`:** Было бы `bg-red-500 bg-green-500` (оба класса)  
**С `twMerge`:** Будет `bg-green-500` (конфликт разрешён)

---

## ⚙️ Хуки и утилиты

### useToast (`hooks/use-toast.ts`)

**Назначение:** Управление toast-уведомлениями (всплывающие сообщения).

**Как работает:**
```tsx
const { toast } = useToast()

// Показать уведомление
toast({
  title: "Успешно!",
  description: "Ваша заявка отправлена",
})
```

**Архитектура:**
- Использует reducer pattern (как Redux)
- Хранит состояние в memoryState
- Поддерживает очередь уведомлений
- Авто-скрытие по таймеру

**Типы действий:**
- `ADD_TOAST` — добавить уведомление
- `UPDATE_TOAST` — обновить существующее
- `DISMISS_TOAST` — скрыть
- `REMOVE_TOAST` — удалить из DOM

---

### ThemeProvider (`components/theme-provider.tsx`)

**Назначение:** Обёртка над `next-themes` для управления темой.

```tsx
'use client'

import * as React from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
```

**Использование:**
```tsx
// В layout.tsx или root component
<ThemeProvider attribute="class" defaultTheme="light" enableSystem>
  {children}
</ThemeProvider>
```

**Переключение темы:**
```tsx
const { theme, setTheme } = useTheme()

setTheme('dark')  // Включить тёмную
setTheme('light') // Включить светлую
setTheme('system')// Авто (по системе)
```

---

## 🔄 Как это работает вместе

### Поток данных в приложении

```
page.tsx (Home)
  │
  ├─> Header (кнопка → открыть форму)
  │     └─> onOpenForm() → обновляет isFormOpen
  │
  ├─> HeroSection (CTA кнопка → открыть форму)
  │     └─> onOpenForm()
  │
  ├─> PricingSection (кнопки тарифов → открыть форму)
  │     └─> onOpenForm()
  │
  └─> FormModal (показывается если isFormOpen = true)
        └─> ContactForm (отправка данных)
              └─> onSuccess() → closeForm()
```

### Компонентная иерархия

```
RootLayout
  └─> Page (Home)
       ├─> Header
       │    ├─> Logo (SVG)
       │    ├─> NavLinks (Link)
       │    └─> MobileMenu
       │
       ├─> HeroSection
       │    ├─> Tags
       │    ├─> Title
       │    ├─> Description
       │    ├─> CTA Button
       │    └─> TeacherImage
       │
       ├─> ForWhoSection
       │    └─> Cards[] (icon + title)
       │
       ├─> ProgramSection
       │    └─> Accordion (months[])
       │         └─> TopicsList (algebra, geometry...)
       │
       ├─> PricingSection
       │    ├─> FeaturesList
       │    └─> PricingCards[]
       │
       └─> Footer
            ├─> CompanyInfo
            ├─> Contacts
            └─> SocialLinks
```

### Жизненный цикл формы

1. Пользователь нажимает "Узнать подробнее" в Header
2. Вызывается `openForm()` → `setIsFormOpen(true)`
3. `FormModal` рендерится (условный рендеринг `if (!isOpen) return null`)
4. `ContactForm` внутри модального окна ждёт ввода данных
5. Пользователь заполняет поля → state обновляется
6. Отправка формы → `handleSubmit()`
7. Имитация API запроса (`setTimeout`)
8. Показ успеха → `setIsSuccess(true)`
9. Через 2 секунды → `onSuccess()` → `closeForm()`
10. Модалка закрывается

---

## 🚀 Запуск и разработка

### Установка зависимостей

```bash
npm install
# или
pnpm install
```

### Режим разработки

```bash
npm run dev
# Запустит сервер на http://localhost:3000
```

**Что происходит:**
- Next.js компилирует страницы
- Hot reload автоматически обновляет изменения
- Турбопак (Turbopack) ускоряет сборку

### Продакшен сборка

```bash
npm run build    # Создать оптимизированную версию
npm run start    # Запустить продакшен сервер
```

### Линтинг

```bash
npm run lint     # Проверка кода через ESLint
```

---

## 🛠 Куда смотреть для доработок

### Добавить новую секцию на лендинг

1. Создайте файл `components/sections/new-section.tsx`:

```tsx
"use client"

interface NewSectionProps {
  onOpenForm?: () => void
}

export function NewSection({ onOpenForm }: NewSectionProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Новая секция
        </h2>
        {/* Ваш контент */}
      </div>
    </section>
  )
}
```

2. Импортируйте в `app/page.tsx`:

```tsx
import { NewSection } from "@/components/sections/new-section"

export default function Home() {
  return (
    <>
      <Header onOpenForm={openForm} />
      <main>
        <HeroSection onOpenForm={openForm} />
        <NewSection onOpenForm={openForm} />  {/* ← Добавьте сюда */}
        <Footer onOpenForm={openForm} />
      </main>
    </>
  )
}
```

---

### Изменить цвета бренда

Откройте `app/globals.css` и измените CSS переменные:

```css
:root {
  --primary: oklch(0.60 0.20 280);  /* Новый фиолетовый */
  --secondary: oklch(0.75 0.15 50); /* Новый жёлтый */
}
```

**Генератор OKLCH цветов:** https://oklch.com/

---

### Добавить новую UI компоненту

Используйте shadcn/ui CLI:

```bash
npx shadcn-ui@latest add dropdown-menu
```

Это автоматически создаст файл `components/ui/dropdown-menu.tsx` с готовым кодом.

---

### Изменить структуру навигации

Откройте `components/header.tsx`:

```tsx
const navLinks = [
  { href: "/", label: "Главная" },
  { href: "/new-page", label: "Новая страница" },  // ← Добавьте здесь
  // ...
]
```

---

### Настроить форму заявки

`components/contact-form.tsx`:

**Добавить поле:**
```tsx
const [email, setEmail] = useState("")

// В JSX:
<Input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

**Изменить логику отправки:**
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  // Вместо заглушки — реальный API вызов:
  await fetch('/api/submit-form', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone, selectedClass })
  })
  
  setIsSuccess(true)
}
```

---

### Создать API endpoint для формы

Создайте файл `app/api/submit-form/route.ts`:

```tsx
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const data = await request.json()
  
  // Сохранить в базу данных или отправить на почту
  console.log('Новая заявка:', data)
  
  return NextResponse.json({ success: true })
}
```

---

### Добавить страницу для 8 класса

Создайте `app/class-8/page.tsx`:

```tsx
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Class8Page() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-16">
        <h1>Курс для 8 класса</h1>
        {/* Контент страницы */}
      </main>
      <Footer />
    </>
  )
}
```

---

## 📊 Основные паттерны в проекте

### 1. Передача функций через props

```tsx
// Родительский компонент
const [isFormOpen, setIsFormOpen] = useState(false)
const openForm = () => setIsFormOpen(true)

<DemoSection onOpenForm={openForm} />

// Дочерний компонент
interface DemoSectionProps {
  onOpenForm: () => void
}

export function DemoSection({ onOpenForm }: DemoSectionProps) {
  return <Button onClick={onOpenForm}>Открыть форму</Button>
}
```

---

### 2. Условный рендеринг

```tsx
// Показывать только если открыто
{isOpen && (
  <Modal>
    Контент
  </Modal>
)}

// Или так
if (!isOpen) return null
return <Modal>Контент</Modal>
```

---

### 3. Кастомные хуки для логики

```tsx
// hooks/use-form-state.ts
export function useFormState() {
  const [state, setState] = useState('idle')
  
  const submit = async () => {
    setState('loading')
    try {
      await api.submit()
      setState('success')
    } catch {
      setState('error')
    }
  }
  
  return { state, submit }
}
```

---

### 4. Компоненты с вариантами (variants)

```tsx
interface ButtonProps {
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({ variant = 'default', size = 'md' }: ButtonProps) {
  return (
    <button className={cn(
      variants[variant],
      sizes[size]
    )}>
      {children}
    </button>
  )
}
```

---

## 💡 Советы по улучшению

### 1. Добавить реальную отправку форм

Сейчас форма имитирует отправку. Подключите:
- Email рассылку (SendGrid, Resend)
- Telegram бота для уведомлений
- CRM систему

---

### 2. Оптимизировать изображения

Замените SVG заглушки на реальные фото:
```tsx
import Image from 'next/image'
<Image src="/teacher.jpg" alt="Преподаватель" fill />
```

---

### 3. Добавить мета-теги для SEO

В `app/layout.tsx`:
```tsx
export const metadata: Metadata = {
  title: 'ЕГЭLand — Курсы математики',
  description: 'Онлайн-школа...',
  openGraph: {
    title: 'ЕГЭLand',
    images: ['/og-image.jpg'],
  },
}
```

---

### 4. Тестирование

Добавьте тесты:
```bash
npm install -D @testing-library/react @testing-library/jest-dom
```

---

## 🎓 Что нужно знать для работы с проектом

### Обязательный минимум:
1. **React** — компоненты, props, state, hooks (useState, useEffect)
2. **TypeScript** — интерфейсы, типы, generics
3. **CSS** — Flexbox, Grid, позиционирование
4. **Tailwind** — утилитарные классы, адаптивность

### Полезно знать:
1. **Next.js** — App Router, серверные компоненты, маршрутизация
2. **shadcn/ui** — библиотека компонентов
3. **Radix UI** — примитивы для доступности
4. **Git** — система контроля версий

---

## 📞 Контакты для вопросов

Если что-то непонятно:
- Изучите код компонентов в папке `components/`
- Посмотрите документацию Next.js: https://nextjs.org/docs
- Документация shadcn/ui: https://ui.shadcn.com/docs

---

## ✨ Заключение

Этот проект — отличная основа для современной образовательной платформы. Он использует передовые технологии и следует лучшим практикам React-разработки.

**Главные преимущества:**
- ✅ Модульная архитектура
- ✅ Типизация TypeScript
- ✅ Адаптивный дизайн
- ✅ Доступность (a11y)
- ✅ Производительность (Next.js)
- ✅ Легкость расширения

**Для начала работы:**
1. Изучите структуру файлов
2. Запустите `npm run dev`
3. Попробуйте изменить текст в любой секции
4. Посмотрите, как изменения отражаются в браузере

Удачи в разработке! 🚀
