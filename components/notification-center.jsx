"use client"

import { useState, useEffect } from "react"
import { Bell, X, CheckCircle, AlertCircle, Info, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import { mockNotifications } from "@/lib/notifications"
import Link from "next/link"

export function NotificationCenter() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [isOpen, setIsOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    const unread = notifications.filter((n) => !n.read).length
    setUnreadCount(unread)
  }, [notifications])

  const markAsRead = (id) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } )))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read)))
  }

  const deleteNotification = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const getNotificationIcon = (type) => {
    switch (type) {
      case "booking"="w-5 h-5 text-green-600" />
      case "bus_arrival"="w-5 h-5 text-blue-600" />
      case "schedule_change"="w-5 h-5 text-yellow-600" />
      case "maintenance"="w-5 h-5 text-orange-600" />
      case "alert"="w-5 h-5 text-red-600" />
      default="w-5 h-5 text-teal-600" />
    }
  }

  const getNotificationBgColor = (type) => {
    switch (type) {
      case "booking":
        return "bg-green-50 border-green-200"
      case "bus_arrival":
        return "bg-blue-50 border-blue-200"
      case "schedule_change":
        return "bg-yellow-50 border-yellow-200"
      case "maintenance":
        return "bg-orange-50 border-orange-200"
      case "alert":
        return "bg-red-50 border-red-200"
      default:
        return "bg-teal-50 border-teal-200"
    }
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return "Just now"
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="relative">
      {/* Notification Bell */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
      >
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-teal-200 z-50 max-h-96 overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-teal-200 p-4 flex items-center justify-between">
            <h3 className="font-bold text-teal-900">Notifications</h3>
            <div className="flex gap-2">
              {unreadCount > 0 && (
                <Button
                  onClick={markAllAsRead}
                  variant="outline"
                  size="sm"
                  className="text-xs border-teal-200 text-teal-600 hover:bg-teal-50 bg-transparent"
                >
                  Mark all read
                </Button>
              )}
              <button onClick={() => setIsOpen(false)} className="text-teal-600 hover:text-teal-700">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Notifications List */}
          {notifications.length > 0 ? (
            <div className="divide-y divide-teal-100">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-gray-50 transition-colors ${!notification.read ? "bg-teal-50" : ""}`}
                >
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <p className="font-semibold text-teal-900 text-sm">{notification.title}</p>
                          <p className="text-sm text-teal-700 mt-1 line-clamp-2">{notification.message}</p>
                          <p className="text-xs text-teal-600 mt-2">{formatTime(notification.timestamp)}</p>
                        </div>
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="text-teal-400 hover:text-teal-600 flex-shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      {notification.actionUrl && (
                        <Link href={notification.actionUrl}>
                          <Button
                            onClick={() => {
                              markAsRead(notification.id)
                              setIsOpen(false)
                            }}
                            size="sm"
                            className="mt-2 bg-teal-600 hover:bg-teal-700 text-xs"
                          >
                            View Details
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <Bell className="w-12 h-12 text-teal-200 mx-auto mb-3" />
              <p className="text-teal-700 font-medium">No notifications</p>
              <p className="text-sm text-teal-600">You're all caught up!</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
