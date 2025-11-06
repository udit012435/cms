"use client"

import { useState, useEffect } from "react"
import { Check, AlertCircle } from "lucide-react"

interface Toast {
  id: string
  message: string
  type: "success" | "error"
}

let toastId = 0
const toastListeners: Set<(toast: Toast) => void> = new Set()

export const showToast = (message: string, type: "success" | "error" = "success") => {
  const id = `${Date.now()}-${toastId++}`
  const toast: Toast = { id, message, type }
  toastListeners.forEach((listener) => listener(toast))
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    const handleToast = (toast: Toast) => {
      setToasts((prev) => [...prev, toast])
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id))
      }, 3000)
    }

    toastListeners.add(handleToast)
    return () => toastListeners.delete(handleToast)
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-50 space-y-3 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg animate-slide-up pointer-events-auto ${
            toast.type === "success" ? "bg-green-600 text-white" : "bg-red-600 text-white"
          }`}
        >
          {toast.type === "success" ? (
            <Check className="w-5 h-5 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
          )}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      ))}
    </div>
  )
}
