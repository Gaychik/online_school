"use client"

import { useEffect } from "react"
import { X } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { cn } from "@/lib/utils"

interface FormModalProps {
  isOpen: boolean
  onClose: () => void
}

export function FormModal({ isOpen, onClose }: FormModalProps) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])
  
  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    
    if (isOpen) {
      window.addEventListener("keydown", handleEscape)
    }
    return () => window.removeEventListener("keydown", handleEscape)
  }, [isOpen, onClose])
  
  if (!isOpen) return null
  
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Modal */}
      <div className={cn(
        "relative w-full max-w-md bg-background rounded-3xl shadow-2xl overflow-hidden",
        "animate-in zoom-in-95 slide-in-from-bottom-4 duration-300"
      )}>
        {/* Background decoration */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-primary/10 to-secondary/10" />
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-muted/80 flex items-center justify-center hover:bg-muted transition-colors"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>
        
        {/* Content */}
        <div className="relative p-6 pt-12">
          <h2 className="text-2xl font-bold text-center mb-6">
            Заполните форму, чтобы узнать подробности подготовки со скидкой
          </h2>
          
          <ContactForm variant="modal" onSuccess={onClose} />
        </div>
      </div>
    </div>
  )
}
