"use client"

import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { StatCard } from "@/components/stat-card"
import type { Campaign } from "@/lib/types"
import { storageService } from "@/lib/storage"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Mail, MessageSquare, TrendingUp, Calendar } from "lucide-react"

export default function Dashboard() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setCampaigns(storageService.getCampaigns())
    setLoading(false)
  }, [])

  const stats = {
    active: campaigns.filter((c) => c.status === "active").length,
    totalSent: campaigns.reduce((sum, c) => sum + c.sent, 0),
    totalReplies: campaigns.reduce((sum, c) => sum + c.replies, 0),
    meetings: Math.floor(campaigns.reduce((sum, c) => sum + c.replies, 0) * 0.23),
  }

  const chartData = campaigns.map((c) => ({
    name: c.name.substring(0, 12),
    sent: c.sent,
    replies: c.replies,
  }))

  const performanceData = [
    { week: "Week 1", views: 400, conversions: 24 },
    { week: "Week 2", views: 520, conversions: 35 },
    { week: "Week 3", views: 680, conversions: 42 },
    { week: "Week 4", views: 820, conversions: 58 },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
            <p className="text-gray-600 mt-2">Welcome back! Here's your campaign overview.</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Active Campaigns"
              value={stats.active}
              icon={<TrendingUp className="w-6 h-6" />}
              color="blue"
            />
            <StatCard
              title="Emails Sent"
              value={stats.totalSent.toLocaleString()}
              icon={<Mail className="w-6 h-6" />}
              color="purple"
            />
            <StatCard
              title="Replies"
              value={stats.totalReplies.toLocaleString()}
              icon={<MessageSquare className="w-6 h-6" />}
              color="green"
            />
            <StatCard
              title="Meetings Booked"
              value={stats.meetings}
              icon={<Calendar className="w-6 h-6" />}
              color="orange"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Campaign Performance Chart */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Campaign Performance</h3>
              {chartData.length === 0 ? (
                <div className="h-72 flex items-center justify-center text-gray-500">
                  No campaigns yet. Create one to see performance data.
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: "12px" }} />
                    <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="sent" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="replies" fill="#10b981" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Weekly Performance Chart */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Weekly Performance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="week" stroke="#6b7280" style={{ fontSize: "12px" }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="views" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="conversions" stroke="#8b5cf6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
