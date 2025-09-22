import React from "react";
import { ArrowLeft, Bell, AlertTriangle, Info, CheckCircle, Clock, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import LanguageToggle from "./LanguageToggle";

interface NotificationsScreenProps {
  onBack: () => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    title: "Notifications",
    markAllRead: "Mark All as Read",
    clearAll: "Clear All",
    noNotifications: "No new notifications",
    healthAlert: "Health Alert",
    waterAlert: "Water Quality Alert",
    systemUpdate: "System Update",
    reminder: "Reminder",
    hoursAgo: "hours ago",
    daysAgo: "days ago",
    minutesAgo: "minutes ago",
    justNow: "Just now"
  },
  hi: {
    title: "सूचनाएं",
    markAllRead: "सभी को पढ़ा हुआ चिह्नित करें",
    clearAll: "सभी साफ़ करें",
    noNotifications: "कोई नई सूचना नहीं",
    healthAlert: "स्वास्थ्य अलर्ट",
    waterAlert: "पानी गुणवत्ता अलर्ट",
    systemUpdate: "सिस्टम अपडेट",
    reminder: "रिमाइंडर",
    hoursAgo: "घंटे पहले",
    daysAgo: "दिन पहले",
    minutesAgo: "मिनट पहले",
    justNow: "अभी अभी"
  },
  as: {
    title: "জাননী",
    markAllRead: "সকলো পঢ়া বুলি চিহ্নিত কৰক",
    clearAll: "সকলো পৰিষ্কাৰ কৰক",
    noNotifications: "কোনো নতুন জাননী নাই",
    healthAlert: "স্বাস্থ্য সতৰ্কবাণী",
    waterAlert: "পানীৰ গুণগত মান সতৰ্কবাণী",
    systemUpdate: "ছিষ্টেম আপডেট",
    reminder: "স্মাৰক",
    hoursAgo: "ঘণ্টা আগত",
    daysAgo: "দিন আগত",
    minutesAgo: "মিনিট আগত",
    justNow: "মাত্ৰ"
  },
  lus: {
    title: "Thuthang",
    markAllRead: "A zawng chhiar tawh anga siam rawh",
    clearAll: "A zawng sil rawh",
    noNotifications: "Thuthang thar a awm lo",
    healthAlert: "Hriselna alert",
    waterAlert: "Tui tha dan alert",
    systemUpdate: "System update",
    reminder: "Hriattir",
    hoursAgo: "darkar hmaa",
    daysAgo: "ni hmaa",
    minutesAgo: "minit hmaa",
    justNow: "Tunah chauh"
  }
};

export default function NotificationsScreen({ onBack, language, onLanguageChange }: NotificationsScreenProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

  const [notificationsList, setNotificationsList] = React.useState([
    {
      id: 1,
      type: 'alert',
      icon: AlertTriangle,
      title: t.healthAlert,
      message: '⚠️ Increased diarrhea cases reported in your area. Take preventive measures immediately.',
      time: '2 ' + t.hoursAgo,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      unread: true
    },
    {
      id: 2,
      type: 'water',
      icon: Info,
      title: t.waterAlert,
      message: 'Water quality test results available. Check the latest reports in your area.',
      time: '4 ' + t.hoursAgo,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50',
      borderColor: 'border-cyan-200',
      unread: true
    },
    {
      id: 3,
      type: 'system',
      icon: CheckCircle,
      title: t.systemUpdate,
      message: 'App updated successfully. New features for offline data sync are now available.',
      time: '1 ' + t.daysAgo,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      unread: false
    },
    {
      id: 4,
      type: 'reminder',
      icon: Clock,
      title: t.reminder,
      message: 'Time to submit your weekly water quality report. Don\'t forget to include test results.',
      time: '2 ' + t.daysAgo,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      unread: false
    },
    {
      id: 5,
      type: 'health',
      icon: CheckCircle,
      title: t.healthAlert,
      message: 'Community health status updated. Current risk level: Safe. Continue preventive measures.',
      time: '3 ' + t.daysAgo,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      unread: false
    }
  ]);

  const unreadCount = notificationsList.filter(n => n.unread).length;

  const markAllAsRead = () => {
    setNotificationsList(notificationsList.map(n => ({ ...n, unread: false })));
  };

  const clearAllNotifications = () => {
    setNotificationsList([]);
  };

  const deleteNotification = (id: number) => {
    setNotificationsList(notificationsList.filter(n => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-emerald-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-cyan-600" />
              <h1 className="font-bold text-lg text-gray-800">{t.title}</h1>
              {unreadCount > 0 && (
                <Badge className="bg-red-500 text-white text-xs px-2 py-1">
                  {unreadCount}
                </Badge>
              )}
            </div>
          </div>
          <LanguageToggle 
            currentLanguage={language} 
            onLanguageChange={onLanguageChange} 
          />
        </div>
      </div>

      <div className="p-4">
        {/* Action Buttons */}
        {notificationsList.length > 0 && (
          <div className="flex gap-2 mb-6">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1"
              onClick={markAllAsRead}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              {t.markAllRead}
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
              onClick={clearAllNotifications}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              {t.clearAll}
            </Button>
          </div>
        )}

        {/* Notifications List */}
        <div className="space-y-4">
          {notificationsList.length === 0 ? (
            <Card className="p-8 text-center">
              <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">{t.noNotifications}</p>
            </Card>
          ) : (
            notificationsList.map((notification) => {
              const IconComponent = notification.icon;
              return (
                <Card 
                  key={notification.id}
                  className={`p-4 border-l-4 ${notification.borderColor} ${notification.bgColor} ${
                    notification.unread ? 'border-2 border-gray-300' : 'border border-gray-200'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-full ${notification.bgColor}`}>
                      <IconComponent className={`h-5 w-5 ${notification.color}`} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-semibold ${notification.color}`}>
                          {notification.title}
                        </h4>
                        {notification.unread && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                      
                      <p className="text-gray-700 text-sm leading-relaxed mb-2">
                        {notification.message}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{notification.time}</span>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-gray-400 hover:text-red-600"
                          onClick={() => deleteNotification(notification.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}