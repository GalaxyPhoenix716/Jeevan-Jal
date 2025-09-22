import React from "react";
import { Building2, Upload, UserCheck, Bell, FileText, Users, Calendar, TrendingUp, Phone, Activity, Heart } from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface ClinicDashboardProps {
  onNavigate: (screen: string) => void;
  language: string;
  onLanguageChange: (language: string) => void;
  hamburgerMenu: React.ReactNode;
}

const translations = {
  en: {
    title: "Clinic Dashboard",
    welcome: "Welcome, Health Clinic",
    todayOverview: "Today's Overview",
    patients: "Patients",
    uploads: "Data Uploads",
    ashaContacts: "ASHA Contacts",
    alerts: "Active Alerts",
    quickActions: "Quick Actions",
    uploadMedicalData: "Upload Medical Data",
    contactASHA: "Contact ASHA Worker",
    viewReports: "View Reports",
    managePatients: "Manage Patients",
    recentActivity: "Recent Activity",
    patientRegistered: "New patient registered",
    dataUploaded: "Medical data uploaded",
    ashaContacted: "ASHA worker contacted",
    emergencyAlert: "Emergency case reported",
    viewAll: "View All",
    totalPatients: "Total Patients",
    pendingReports: "Pending Reports",
    criticalCases: "Critical Cases",
    onlineASHA: "Online ASHA Workers",
    healthStats: "Health Statistics",
    waterborne: "Waterborne Cases",
    respiratory: "Respiratory Cases",
    general: "General Checkups",
    urgent: "Urgent"
  },
  hi: {
    title: "क्लिनिक डैशबोर्ड",
    welcome: "स्वागत है, स्वास्थ्य क्लिनिक",
    todayOverview: "आज का अवलोकन",
    patients: "मरीज़",
    uploads: "डेटा अपलोड",
    ashaContacts: "आशा संपर्क",
    alerts: "सक्रिय अलर्ट",
    quickActions: "त्वरित कार्य",
    uploadMedicalData: "चिकित्सा डेटा अपलोड करें",
    contactASHA: "आशा कार्यकर्ता से संपर्क करें",
    viewReports: "रिपोर्ट देखें",
    managePatients: "मरीज़ प्रबंधन",
    recentActivity: "हाल की गतिविधि",
    patientRegistered: "नया मरीज़ पंजीकृत",
    dataUploaded: "चिकित्सा डेटा अपलोड",
    ashaContacted: "आशा कार्यकर्ता से संपर्क",
    emergencyAlert: "आपातकालीन मामला रिपोर्ट",
    viewAll: "सभी देखें",
    totalPatients: "कुल मरीज़",
    pendingReports: "लंबित रिपोर्ट",
    criticalCases: "गंभीर मामले",
    onlineASHA: "ऑनलाइन आशा कार्यकर्ता",
    healthStats: "स्वास्थ्य आंकड़े",
    waterborne: "पानी से होने वाली बीमारी",
    respiratory: "श्वसन संबंधी मामले",
    general: "सामान्य जांच",
    urgent: "अत्यावश्यक"
  },
  as: {
    title: "ক্লিনিক ডেছব'ৰ্ড",
    welcome: "স্বাগতম, স্বাস্থ্য ক্লিনিক",
    todayOverview: "আজিৰ অৱলোকন",
    patients: "ৰোগী",
    uploads: "ডেটা আপলোড",
    ashaContacts: "আশা সংযোগ",
    alerts: "সক্ৰিয় সতৰ্কতা",
    quickActions: "দ্ৰুত কাৰ্য",
    uploadMedicalData: "চিকিৎসা ডেটা আপলোড কৰক",
    contactASHA: "আশা কৰ্মীৰ সৈতে যোগাযোগ কৰক",
    viewReports: "প্ৰতিবেদন চাওক",
    managePatients: "ৰোগী ব্যৱস্থাপনা",
    recentActivity: "শেহতীয়া কাৰ্যকলাপ",
    patientRegistered: "নতুন ৰোগী পঞ্জীয়ন",
    dataUploaded: "চিকিৎসা ডেটা আপলোড",
    ashaContacted: "আশা কৰ্মীৰ সৈতে যোগাযোগ",
    emergencyAlert: "জৰুৰীকালীন ক্ষেত্ৰ ৰিপোৰ্ট",
    viewAll: "সকলো চাওক",
    totalPatients: "মুঠ ৰোগী",
    pendingReports: "বিচাৰাধীন প্ৰতিবেদন",
    criticalCases: "গুৰুতৰ ক্ষেত্ৰ",
    onlineASHA: "অনলাইন আশা কৰ্মী",
    healthStats: "স্বাস্থ্য পৰিসংখ্যা",
    waterborne: "পানীজনিত ৰোগ",
    respiratory: "শ্বাসযন্ত্ৰৰ ক্ষেত্ৰ",
    general: "সাধাৰণ পৰীক্ষা",
    urgent: "জৰুৰী"
  },
  lus: {
    title: "Clinic dashboard",
    welcome: "Kan lawm e, Health Clinic",
    todayOverview: "Tunhnaia overview",
    patients: "Damilotu",
    uploads: "Data upload",
    ashaContacts: "ASHA biakna",
    alerts: "Alert awm mek",
    quickActions: "Rang taka tih theih",
    uploadMedicalData: "Damilotu data upload rawh",
    contactASHA: "ASHA thawkte lo biak rawh",
    viewReports: "Report thlir rawh",
    managePatients: "Damilotu enkawl rawh",
    recentActivity: "Tun lai thiltih",
    patientRegistered: "Damilotu thar register",
    dataUploaded: "Damilotu data upload",
    ashaContacted: "ASHA thawkte biakna",
    emergencyAlert: "Emergency case report",
    viewAll: "A zawng thlir rawh",
    totalPatients: "Damilotu zawng",
    pendingReports: "Report nghak mek",
    criticalCases: "Thil hlauhawm",
    onlineASHA: "Online ASHA thawkte",
    healthStats: "Hriselna chhui",
    waterborne: "Tui natna",
    respiratory: "Thlaihna natna",
    general: "General enchhin",
    urgent: "Rang taka tih tur"
  }
};

export default function ClinicDashboard({ onNavigate, language, onLanguageChange, hamburgerMenu }: ClinicDashboardProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

  const quickActions = [
    {
      id: 'medical-upload',
      title: t.uploadMedicalData,
      description: "Upload patient medical records and test results",
      icon: Upload,
      color: 'bg-gradient-to-br from-blue-500 to-cyan-600',
      screen: 'medical-upload'
    },
    {
      id: 'contact-asha',
      title: t.contactASHA,
      description: "Get in touch with ASHA workers for patient support",
      icon: UserCheck,
      color: 'bg-gradient-to-br from-emerald-500 to-green-600',
      screen: 'contact-asha'
    },
    {
      id: 'reports',
      title: t.viewReports,
      description: "View and manage patient health reports",
      icon: FileText,
      color: 'bg-gradient-to-br from-purple-500 to-indigo-600',
      screen: 'reports'
    },
    {
      id: 'patients',
      title: t.managePatients,
      description: "Manage patient records and appointments",
      icon: Users,
      color: 'bg-gradient-to-br from-orange-500 to-red-600',
      screen: 'patients'
    }
  ];

  const stats = [
    { label: t.totalPatients, value: "247", icon: Users, color: "text-blue-600" },
    { label: t.pendingReports, value: "12", icon: FileText, color: "text-orange-600" },
    { label: t.criticalCases, value: "3", icon: Activity, color: "text-red-600" },
    { label: t.onlineASHA, value: "8", icon: UserCheck, color: "text-green-600" }
  ];

  const recentActivity = [
    { 
      title: t.patientRegistered,
      time: "5 min ago", 
      icon: Users, 
      color: "text-blue-600",
      urgency: ""
    },
    { 
      title: t.dataUploaded,
      time: "12 min ago", 
      icon: Upload, 
      color: "text-green-600",
      urgency: ""
    },
    { 
      title: t.ashaContacted,
      time: "25 min ago", 
      icon: Phone, 
      color: "text-purple-600",
      urgency: ""
    },
    { 
      title: t.emergencyAlert,
      time: "1 hour ago", 
      icon: Bell, 
      color: "text-red-600",
      urgency: t.urgent
    }
  ];

  const healthStats = [
    { label: t.waterborne, count: 45, color: "bg-cyan-500", percentage: 35 },
    { label: t.respiratory, count: 23, color: "bg-purple-500", percentage: 18 },
    { label: t.general, count: 89, color: "bg-green-500", percentage: 47 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-emerald-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-blue-300 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border-4 border-cyan-300 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 border-4 border-emerald-300 rounded-full"></div>
      </div>

      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {hamburgerMenu}
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-blue-600" />
              <h1 className="font-bold text-lg text-gray-800">{t.title}</h1>
            </div>
          </div>
          <LanguageToggle 
            currentLanguage={language} 
            onLanguageChange={onLanguageChange} 
          />
        </div>
      </div>

      <div className="p-4 space-y-6 relative z-10">
        {/* Welcome Section */}
        <div className="text-center py-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{t.welcome}</h2>
          <p className="text-gray-600">{t.todayOverview}</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="p-4 bg-white/90 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </Card>
          ))}
        </div>

        {/* Health Statistics */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            <h3 className="font-semibold text-gray-800">{t.healthStats}</h3>
          </div>
          <div className="space-y-4">
            {healthStats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">{stat.label}</span>
                  <span className="text-sm font-medium text-gray-800">{stat.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${stat.color}`}
                    style={{ width: `${stat.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <Heart className="h-5 w-5 text-red-600" />
            <h3 className="font-semibold text-gray-800">{t.quickActions}</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => (
              <Button
                key={action.id}
                onClick={() => onNavigate(action.screen)}
                className={`h-auto p-4 flex flex-col items-center gap-2 ${action.color} hover:scale-105 transition-transform text-white border-none`}
              >
                <action.icon className="h-6 w-6" />
                <span className="text-sm font-medium text-center">{action.title}</span>
              </Button>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-purple-600" />
              <h3 className="font-semibold text-gray-800">{t.recentActivity}</h3>
            </div>
            <Button variant="ghost" size="sm" className="text-blue-600">
              {t.viewAll}
            </Button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className={`p-2 rounded-full bg-gray-100`}>
                  <activity.icon className={`h-4 w-4 ${activity.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-gray-800">{activity.title}</p>
                    {activity.urgency && (
                      <Badge variant="destructive" className="text-xs">
                        {activity.urgency}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-gray-600">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Emergency Contact */}
        <Card className="p-4 bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-full">
              <Phone className="h-5 w-5 text-red-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-red-800">Emergency Support</h4>
              <p className="text-sm text-red-700">24/7 ASHA worker helpline: +91-9876543210</p>
            </div>
            <Button 
              size="sm" 
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => onNavigate('contact-asha')}
            >
              Call
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}