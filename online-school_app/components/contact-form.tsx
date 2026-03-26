"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronDown, Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface ContactFormProps {
  variant?: "inline" | "modal"
  onSuccess?: () => void
}

const classOptions = [
  { value: "", label: "Выбери класс" },
  { value: "7", label: "7 класс" },
  { value: "8", label: "8 класс" },
  { value: "9", label: "9 класс" },
  { value: "10", label: "10 класс" },
  { value: "11", label: "11 класс" },
]

export function ContactForm({ variant = "modal", onSuccess }: ContactFormProps) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [selectedClass, setSelectedClass] = useState("")
  const [isSelectOpen, setIsSelectOpen] = useState(false)
  const [agreed, setAgreed] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !phone || !selectedClass || !agreed) return
    
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSuccess(true)
    
    setTimeout(() => {
      onSuccess?.()
    }, 2000)
  }
  
  const formatPhone = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, "")
    
    // Format as +7 (XXX) XXX-XX-XX
    if (digits.length === 0) return ""
    if (digits.length <= 1) return `+7`
    if (digits.length <= 4) return `+7 (${digits.slice(1)}`
    if (digits.length <= 7) return `+7 (${digits.slice(1, 4)}) ${digits.slice(4)}`
    if (digits.length <= 9) return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`
    return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`
  }
  
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value)
    setPhone(formatted)
  }
  
  if (isSuccess) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
          <Check className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Заявка отправлена!</h3>
        <p className="text-muted-foreground">Мы свяжемся с вами в течение 15 минут</p>
      </div>
    )
  }
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {variant === "modal" && (
        <p className="text-sm text-muted-foreground text-center mb-4">
          Оставь заявку и мы свяжемся с тобой в течение 15 минут
        </p>
      )}
      
      {/* Name */}
      <Input
        type="text"
        placeholder="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="h-12"
      />
      
      {/* Class select & Phone */}
      <div className={cn(
        "grid gap-4",
        variant === "inline" ? "sm:grid-cols-2" : ""
      )}>
        {/* Custom Select */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsSelectOpen(!isSelectOpen)}
            className={cn(
              "w-full h-12 px-4 flex items-center justify-between rounded-md border border-input bg-background text-sm",
              !selectedClass && "text-muted-foreground"
            )}
          >
            {selectedClass ? classOptions.find(o => o.value === selectedClass)?.label : "Выбери класс"}
            <ChevronDown className={cn(
              "w-4 h-4 transition-transform",
              isSelectOpen && "rotate-180"
            )} />
          </button>
          
          {isSelectOpen && (
            <div className="absolute z-50 w-full mt-1 bg-background border border-input rounded-md shadow-lg">
              {classOptions.slice(1).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setSelectedClass(option.value)
                    setIsSelectOpen(false)
                  }}
                  className={cn(
                    "w-full px-4 py-2 text-left text-sm hover:bg-muted transition-colors",
                    selectedClass === option.value && "bg-primary/10 text-primary"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
        
        {/* Phone */}
        <Input
          type="tel"
          placeholder="+7"
          value={phone}
          onChange={handlePhoneChange}
          required
          className="h-12"
        />
      </div>
      
      {/* Submit */}
      <Button 
        type="submit" 
        size="lg"
        disabled={isSubmitting || !name || !phone || !selectedClass || !agreed}
        className="w-full h-12"
      >
        {isSubmitting ? "Отправка..." : "Записаться"}
      </Button>
      
      {/* Agreement */}
      <label className="flex items-start gap-2 text-xs text-muted-foreground cursor-pointer">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-0.5"
        />
        <span>
          Я даю согласие на обработку моих персональных данных. 
          Подробнее об обработке данных в Политике конфиденциальности.
        </span>
      </label>
    </form>
  )
}
