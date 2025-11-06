export type CampaignType = "email" | "whatsapp"

export interface Campaign {
  id: string
  name: string
  type: CampaignType
  description: string
  status: "draft" | "active" | "completed"
  sent: number
  replies: number
  createdAt: string
}

export interface CreateCampaignInput {
  name: string
  type: CampaignType
  description: string
}

export interface FormData {
  name: string
  type: CampaignType
  description: string
}

export interface FormErrors {
  name?: string
  type?: string
  description?: string
}
