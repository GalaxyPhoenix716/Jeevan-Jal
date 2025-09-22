import { Stethoscope, TestTube, Megaphone, AlertTriangle, CheckCircle, Menu, Bell, User } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import LanguageToggle from "./LanguageToggle";

interface HomeDashboardProps {
  onNavigate: (screen: string) => void;
  language: string;
  onLanguageChange: (language: string) => void;
  alertStatus: 'safe' | 'outbreak';
  hamburgerMenu?: React.ReactNode;
}

const translations = {
  en: {
    welcome: "Welcome back, ASHA Worker",
    goodMorning: "Good morning! Ready to serve your community?",
    alertSafe: "Community Status: Safe",
    alertOutbreak: "⚠️ Outbreak Risk Detected",
    reportSymptoms: "Report Patient Symptoms",
    waterTest: "Enter Water Test Data", 
    communityReport: "Community Report",
    notifications: "3 new notifications",
    lastSync: "Last sync: 2 hours ago",
    alertSafeDesc: "Continue monitoring community health",
    alertOutbreakDesc: "Take immediate preventive measures",
    recordHealth: "Record patient health data",
    logWater: "Log water quality results",
    viewInsights: "View community insights",
    online: "Online"
  },
  hi: {
    welcome: "वापसी पर स्वागत है, आशा कार्यकर्ता",
    goodMorning: "सुप्रभात! अपने समुदाय की सेवा के लिए तैयार हैं?",
    alertSafe: "समुदाय की स्थिति: सुरक्षित",
    alertOutbreak: "⚠️ प्रकोप का खतरा मिला",
    reportSymptoms: "रोगी के लक्षण दर्ज करें",
    waterTest: "पानी परीक्षण डेटा दर्ज करें",
    communityReport: "समुदायिक रिपोर्ट",
    notifications: "3 नई सूचनाएं",
    lastSync: "अंतिम सिंक: 2 घंटे पहले",
    alertSafeDesc: "समुदायिक स्वास्थ्य की निगरानी जारी रखें",
    alertOutbreakDesc: "तुरंत बचाव के उपाय करें",
    recordHealth: "रोगी स्वास्थ्य डेटा रिकॉर्ड करें",
    logWater: "पानी गुणवत्ता परिणाम लॉग करें",
    viewInsights: "समुदायिक अंतर्दृष्टि देखें",
    online: "ऑनलाइन"
  },
  as: {
    welcome: "পুনৰ স্বাগতম, আশা কৰ্মী",
    goodMorning: "শুভ প্ৰভাত! আপোনাৰ সমাজৰ সেৱা কৰিবলৈ সাজু নেকি?",
    alertSafe: "সমাজৰ অৱস্থা: নিৰাপদ",
    alertOutbreak: "⚠️ প্ৰকোপৰ আশংকা পোৱা গৈছে",
    reportSymptoms: "ৰোগীৰ লক্ষণ সংগ্ৰহ কৰক",
    waterTest: "পানী পৰীক্ষাৰ তথ্য দিয়ক",
    communityReport: "সামাজিক প্ৰতিবেদন",
    notifications: "৩টা নতুন জাননী",
    lastSync: "শেষ সিংক: ২ ঘণ্টা আগত",
    alertSafeDesc: "সমাজৰ স্বাস্থ্য নিৰীক্ষণ অব্যাহত ৰাখক",
    alertOutbreakDesc: "তৎক্ষণাৎ প্ৰতিৰোধী ব্যৱস্থা লওক",
    recordHealth: "ৰোগীৰ স্বাস্থ্য তথ্য ৰেকৰ্ড কৰক",
    logWater: "পানীৰ গুণগত মান ফলাফল লগ কৰক",
    viewInsights: "সামাজিক অন্তৰ্দৃষ্টি চাওক",
    online: "অনলাইন"
  },
  lus: {
    welcome: "Lo lut leh rawh, ASHA hna thawk tu",
    goodMorning: "Zing mat! I khawtlang rawngbawl turin i inpeih em?",
    alertSafe: "Khawtlang dinhmun: Him",
    alertOutbreak: "⚠️ Natna darh hlauhawm a awm",
    reportSymptoms: "Damilotu natna tilang ziak rawh",
    waterTest: "Tui enchhin data ziak rawh",
    communityReport: "Khawtlang report",
    notifications: "Thuthang thar 3",
    lastSync: "A hnuhnung ber sync: darkar 2 hmaa",
    alertSafeDesc: "Khawtlang hriselna enfiah chhunzawm rawh",
    alertOutbreakDesc: "Rang takin hmalakna siam rawh",
    recordHealth: "Damilotu hriselna data record rawh",
    logWater: "Tui tha dan result log rawh",
    viewInsights: "Khawtlang hriatthiamna en rawh",
    online: "Online"
  }
};

export default function HomeDashboard({ onNavigate, language, onLanguageChange, alertStatus, hamburgerMenu }: HomeDashboardProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

  const mainActions = [
    {
      id: 'symptoms',
      title: t.reportSymptoms,
      icon: Stethoscope,
      color: 'bg-gradient-to-r from-emerald-500 to-emerald-600',
      description: t.recordHealth
    },
    {
      id: 'water',
      title: t.waterTest,
      icon: TestTube,
      color: 'bg-gradient-to-r from-cyan-500 to-cyan-600',
      description: t.logWater
    },
    {
      id: 'alerts',
      title: t.communityReport,
      icon: Megaphone,
      color: 'bg-gradient-to-r from-orange-500 to-orange-600',
      description: t.viewInsights
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-emerald-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex justify-between items-center p-4">
          {hamburgerMenu || (
            <Button variant="ghost" size="sm" className="text-gray-600">
              <Menu className="h-5 w-5" />
            </Button>
          )}
          <div className="text-center">
            <h1 className="font-bold text-gray-800">Jeevan Jal</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="relative text-gray-600 hover:text-cyan-600"
              onClick={() => onNavigate('notifications')}
            >
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 min-w-[1.25rem] h-5">
                3
              </Badge>
            </Button>
            <LanguageToggle 
              currentLanguage={language} 
              onLanguageChange={onLanguageChange} 
            />
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-600 hover:text-cyan-600"
              onClick={() => onNavigate('profile')}
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Alert Banner */}
        <Card className={`p-4 border-l-4 ${
          alertStatus === 'safe' 
            ? 'border-l-emerald-500 bg-emerald-50' 
            : 'border-l-red-500 bg-red-50'
        }`}>
          <div className="flex items-center gap-3">
            {alertStatus === 'safe' ? (
              <CheckCircle className="h-6 w-6 text-emerald-600" />
            ) : (
              <AlertTriangle className="h-6 w-6 text-red-600" />
            )}
            <div>
              <p className={`font-semibold ${
                alertStatus === 'safe' ? 'text-emerald-800' : 'text-red-800'
              }`}>
                {alertStatus === 'safe' ? t.alertSafe : t.alertOutbreak}
              </p>
              {alertStatus === 'outbreak' && (
                <p className="text-red-700 text-sm mt-1">
                  {t.alertOutbreakDesc}
                </p>
              )}
              {alertStatus === 'safe' && (
                <p className="text-emerald-700 text-sm mt-1">
                  {t.alertSafeDesc}
                </p>
              )}
            </div>
          </div>
        </Card>

        {/* Welcome Section */}
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-gray-800">{t.welcome}</h2>
          <p className="text-gray-600">{t.goodMorning}</p>
        </div>

        {/* Main Actions */}
        <div className="space-y-4">
          {mainActions.map((action) => {
            const IconComponent = action.icon;
            return (
              <Card 
                key={action.id}
                className="p-0 overflow-hidden border-2 border-gray-200 hover:border-cyan-300 transition-all cursor-pointer hover:scale-[1.02]"
                onClick={() => onNavigate(action.id)}
              >
                <Button 
                  className={`w-full h-24 ${action.color} text-white border-0 rounded-lg flex items-center gap-6 text-left justify-start px-6`}
                  size="lg"
                >
                  <div className="bg-white/20 p-3 rounded-xl">
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">{action.title}</div>
                    <div className="text-sm text-white/80">{action.description}</div>
                  </div>
                </Button>
              </Card>
            );
          })}
        </div>

        {/* Status Footer */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">{t.notifications}</span>
            <Badge variant="outline" className="text-cyan-600 border-cyan-600">
              {t.online}
            </Badge>
          </div>
          <p className="text-xs text-gray-500">{t.lastSync}</p>
        </div>
      </div>
    </div>
  );
}