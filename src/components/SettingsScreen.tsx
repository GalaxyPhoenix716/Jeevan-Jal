import { ArrowLeft, Settings, Globe, Bell, Shield, Moon, Wifi, Database, HelpCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import LanguageToggle from "./LanguageToggle";

interface SettingsScreenProps {
  onBack: () => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    title: "Settings",
    languageSettings: "Language & Region",
    currentLanguage: "Current Language",
    notifications: "Notifications",
    pushNotifications: "Push Notifications",
    emailAlerts: "Email Alerts",
    smsAlerts: "SMS Alerts",
    privacy: "Privacy & Security",
    dataSync: "Auto Data Sync",
    offlineMode: "Offline Mode",
    darkMode: "Dark Mode",
    storage: "Storage & Data",
    clearCache: "Clear Cache",
    exportData: "Export Data", 
    help: "Help & Support",
    contactSupport: "Contact Support",
    version: "App Version 1.0",
    enabled: "Enabled",
    disabled: "Disabled"
  },
  hi: {
    title: "सेटिंग्स",
    languageSettings: "भाषा और क्षेत्र",
    currentLanguage: "वर्तमान भाषा",
    notifications: "सूचनाएं",
    pushNotifications: "पुश सूचनाएं",
    emailAlerts: "ईमेल अलर्ट",
    smsAlerts: "SMS अलर्ट",
    privacy: "गोपनीयता और सुरक्षा",
    dataSync: "ऑटो डेटा सिंक",
    offlineMode: "ऑफलाइन मोड",
    darkMode: "डार्क मोड",
    storage: "स्टोरेज और डेटा",
    clearCache: "कैश साफ़ करें",
    exportData: "डेटा निर्यात करें",
    help: "सहायता और समर्थन",
    contactSupport: "समर्थन से संपर्क करें",
    version: "ऐप संस्करण 1.0",
    enabled: "सक्षम",
    disabled: "अक्षम"
  },
  as: {
    title: "ছেটিংছ",
    languageSettings: "ভাষা আৰু অঞ্চল",
    currentLanguage: "বৰ্তমানৰ ভাষা",
    notifications: "জাননী",
    pushNotifications: "পুশ্য জাননী",
    emailAlerts: "ইমেইল সতৰ্কতা",
    smsAlerts: "SMS সতৰ্কতা",
    privacy: "গোপনীয়তা আৰু সুৰক্ষা",
    dataSync: "স্বয়ংক্ৰিয় তথ্য সিংক",
    offlineMode: "অফলাইন মোড",
    darkMode: "গাঢ় মোড",
    storage: "সঞ্চয় আৰু তথ্য",
    clearCache: "কেশ্য পৰিষ্কাৰ কৰক",
    exportData: "তথ্য ৰপ্তানি কৰক",
    help: "সহায় আৰু সমৰ্থন",
    contactSupport: "সমৰ্থনৰ সৈতে যোগাযোগ কৰক",
    version: "এপ্প সংস্কৰণ ১.০",
    enabled: "সক্ষম",
    disabled: "নিষ্ক্ৰিয়"
  },
  lus: {
    title: "Settings",
    languageSettings: "Ţawng leh ram",
    currentLanguage: "Tuna ţawng",
    notifications: "Thuthang",
    pushNotifications: "Push thuthang",
    emailAlerts: "Email alert",
    smsAlerts: "SMS alert",
    privacy: "Thup leh himna",
    dataSync: "Auto data sync",
    offlineMode: "Offline mode",
    darkMode: "Eng mode",
    storage: "Dahkhawm leh data",
    clearCache: "Cache sil rawh",
    exportData: "Data chhuah rawh",
    help: "Tanpuina leh thlawp",
    contactSupport: "Support biakna siam rawh",
    version: "App version 1.0",
    enabled: "Tih theih",
    disabled: "Tih theih lo"
  }
};

export default function SettingsScreen({ onBack, language, onLanguageChange }: SettingsScreenProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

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
              <Settings className="h-5 w-5 text-cyan-600" />
              <h1 className="font-bold text-lg text-gray-800">{t.title}</h1>
            </div>
          </div>
          <LanguageToggle 
            currentLanguage={language} 
            onLanguageChange={onLanguageChange} 
          />
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Language Settings */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="h-5 w-5 text-cyan-600" />
            <h3 className="font-semibold text-gray-800">{t.languageSettings}</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-gray-700">{t.currentLanguage}</Label>
              <LanguageToggle 
                currentLanguage={language} 
                onLanguageChange={onLanguageChange} 
              />
            </div>
          </div>
        </Card>

        {/* Notifications */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="h-5 w-5 text-orange-600" />
            <h3 className="font-semibold text-gray-800">{t.notifications}</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-gray-700">{t.pushNotifications}</Label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-gray-700">{t.emailAlerts}</Label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-gray-700">{t.smsAlerts}</Label>
              <Switch />
            </div>
          </div>
        </Card>

        {/* Privacy & Security */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-5 w-5 text-emerald-600" />
            <h3 className="font-semibold text-gray-800">{t.privacy}</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-gray-700">{t.dataSync}</Label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-gray-700">{t.offlineMode}</Label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-gray-700">{t.darkMode}</Label>
              <Switch />
            </div>
          </div>
        </Card>

        {/* Storage & Data */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Database className="h-5 w-5 text-purple-600" />
            <h3 className="font-semibold text-gray-800">{t.storage}</h3>
          </div>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <Wifi className="h-4 w-4 mr-2" />
              {t.clearCache}
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Database className="h-4 w-4 mr-2" />
              {t.exportData}
            </Button>
          </div>
        </Card>

        {/* Help & Support */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="h-5 w-5 text-gray-600" />
            <h3 className="font-semibold text-gray-800">{t.help}</h3>
          </div>
          <Button variant="outline" className="w-full justify-start">
            <HelpCircle className="h-4 w-4 mr-2" />
            {t.contactSupport}
          </Button>
        </Card>

        {/* Version Info */}
        <div className="text-center">
          <p className="text-sm text-gray-500">{t.version}</p>
        </div>
      </div>
    </div>
  );
}