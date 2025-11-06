import type { Campaign, CreateCampaignInput } from "./types"

const STORAGE_KEY = "campaigns"

// Mock data
const mockCampaigns: Campaign[] = [
  {
    id: "1",
    name: "Q4 Product Launch",
    type: "email",
    description: "Campaign to promote new product features",
    status: "active",
    sent: 5240,
    replies: 342,
    createdAt: "2025-10-15",
  },
  {
    id: "2",
    name: "Customer Feedback Survey",
    type: "whatsapp",
    description: "Collect feedback from existing customers",
    status: "active",
    sent: 1840,
    replies: 128,
    createdAt: "2025-11-01",
  },
  {
    id: "3",
    name: "Holiday Promotion",
    type: "email",
    description: "Special holiday offers and discounts",
    status: "draft",
    sent: 0,
    replies: 0,
    createdAt: "2025-11-05",
  },
  {
    id: "4",
    name: "Webinar Invitation",
    type: "email",
    description: "Invite users to upcoming webinar",
    status: "completed",
    sent: 3100,
    replies: 289,
    createdAt: "2025-09-20",
  },
]

export const campaignService = {
  getAllCampaigns: async (): Promise<Campaign[]> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300))
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
    const campaigns = mockCampaigns
    localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns))
    return campaigns
  },

  createCampaign: async (input: CreateCampaignInput): Promise<Campaign> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const campaigns = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]") as Campaign[]
    const newCampaign: Campaign = {
      id: Date.now().toString(),
      ...input,
      status: "draft",
      sent: 0,
      replies: 0,
      createdAt: new Date().toISOString().split("T")[0],
    }
    campaigns.push(newCampaign)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns))
    return newCampaign
  },

  getCampaignById: async (id: string): Promise<Campaign | null> => {
    const campaigns = await campaignService.getAllCampaigns()
    return campaigns.find((c) => c.id === id) || null
  },
}
