import type { Campaign } from "./types"

const CAMPAIGNS_KEY = "campaigns_db"

const initialCampaigns: Campaign[] = [
  {
    id: "1",
    name: "Q4 Product Launch",
    type: "email",
    description: "Outreach campaign for new product features",
    status: "active",
    sent: 1250,
    replies: 342,
    createdAt: "2024-11-01",
  },
  {
    id: "2",
    name: "Customer Feedback Survey",
    type: "whatsapp",
    description: "Gathering user feedback on recent updates",
    status: "active",
    sent: 890,
    replies: 267,
    createdAt: "2024-10-28",
  },
  {
    id: "3",
    name: "Holiday Promotion",
    type: "email",
    description: "Special offers for the holiday season",
    status: "draft",
    sent: 0,
    replies: 0,
    createdAt: "2024-11-05",
  },
]

export const storageService = {
  getCampaigns: (): Campaign[] => {
    if (typeof window === "undefined") return initialCampaigns
    const stored = localStorage.getItem(CAMPAIGNS_KEY)
    return stored ? JSON.parse(stored) : initialCampaigns
  },

  saveCampaigns: (campaigns: Campaign[]): void => {
    if (typeof window === "undefined") return
    localStorage.setItem(CAMPAIGNS_KEY, JSON.stringify(campaigns))
  },

  addCampaign: (campaign: Campaign): Campaign => {
    const campaigns = storageService.getCampaigns()
    campaigns.push(campaign)
    storageService.saveCampaigns(campaigns)
    return campaign
  },

  getCampaignById: (id: string): Campaign | undefined => {
    const campaigns = storageService.getCampaigns()
    return campaigns.find((c) => c.id === id)
  },
}
