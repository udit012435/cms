"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"

export default function SettingsPage() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Settings</h2>
            <p className="text-gray-600 mt-2">Configure your campaign preferences.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Notifications Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Notifications</h3>
              <p className="text-sm text-gray-600 mb-4">Manage how you receive updates</p>
              <p className="text-sm text-gray-500">Notification settings coming soon...</p>
            </div>

            {/* Integrations Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Integrations</h3>
              <p className="text-sm text-gray-600 mb-4">Connect external services</p>
              <p className="text-sm text-gray-500">Integration settings coming soon...</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
