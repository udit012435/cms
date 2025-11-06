"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { X, Mail, MessageSquare, AlertCircle, Loader2 } from "lucide-react"
import type { Campaign } from "@/lib/types"
import { showToast } from "./toast"

const createCampaignSchema = z.object({
  name: z.string().min(3, "Campaign name must be at least 3 characters"),
  type: z.enum(["email", "whatsapp"] as const, { message: "Please select a campaign type" }),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description cannot exceed 500 characters"),
})

type CreateCampaignFormData = z.infer<typeof createCampaignSchema>

interface CreateCampaignModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (campaign: Campaign) => void
}

export function CreateCampaignModal({ isOpen, onClose, onSubmit }: CreateCampaignModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<CreateCampaignFormData>({
    resolver: zodResolver(createCampaignSchema),
    defaultValues: {
      name: "",
      type: "email",
      description: "",
    },
  })

  const description = watch("description")
  const selectedType = watch("type")

  const onFormSubmit = async (data: CreateCampaignFormData) => {
    setIsSubmitting(true)
    try {
      const newCampaign: Campaign = {
        id: Date.now().toString(),
        name: data.name,
        type: data.type,
        description: data.description,
        status: "draft",
        sent: 0,
        replies: 0,
        createdAt: new Date().toISOString().split("T")[0],
      }

      onSubmit(newCampaign)
      showToast("Campaign created successfully!", "success")
      reset()
      onClose()
    } catch (error) {
      showToast("Failed to create campaign. Please try again.", "error")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Create New Campaign</h3>
            <p className="text-sm text-gray-600 mt-1">Fill in the details to launch your campaign</p>
          </div>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onFormSubmit)} className="p-6 space-y-6">
          {/* Campaign Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Campaign Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., Q4 Product Launch"
              disabled={isSubmitting}
              {...register("name")}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                errors.name ? "border-red-300 focus:ring-red-200 bg-red-50" : "border-gray-300 focus:ring-blue-200"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            />
            {errors.name && (
              <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                <AlertCircle className="w-4 h-4" />
                <span>{errors.name.message}</span>
              </div>
            )}
          </div>

          {/* Campaign Type */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Campaign Type <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {}}
                className={`flex items-center justify-center gap-3 px-6 py-4 rounded-lg border-2 transition-all ${
                  selectedType === "email"
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 hover:border-gray-300"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <input type="radio" value="email" {...register("type")} className="w-4 h-4" />
                <Mail className="w-5 h-5" />
                <span className="font-medium">Email</span>
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {}}
                className={`flex items-center justify-center gap-3 px-6 py-4 rounded-lg border-2 transition-all ${
                  selectedType === "whatsapp"
                    ? "border-green-500 bg-green-50 text-green-700"
                    : "border-gray-200 hover:border-gray-300"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <input type="radio" value="whatsapp" {...register("type")} className="w-4 h-4" />
                <MessageSquare className="w-5 h-5" />
                <span className="font-medium">WhatsApp</span>
              </button>
            </div>
            {errors.type && (
              <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                <AlertCircle className="w-4 h-4" />
                <span>{errors.type.message}</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              placeholder="Describe your campaign objectives and target audience..."
              disabled={isSubmitting}
              {...register("description")}
              rows={5}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors resize-none ${
                errors.description
                  ? "border-red-300 focus:ring-red-200 bg-red-50"
                  : "border-gray-300 focus:ring-blue-200"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            />
            <div className="flex items-center justify-between mt-2">
              <div>
                {errors.description && (
                  <div className="flex items-center gap-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.description.message}</span>
                  </div>
                )}
              </div>
              <span className={`text-sm ${description.length > 450 ? "text-orange-600" : "text-gray-500"}`}>
                {description.length}/500
              </span>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSubmitting ? "Creating..." : "Create Campaign"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
