import { AlertTriangle, CheckCircle, Shield, Droplets, Heart, Menu, Bell, Phone, UserCheck, Map, User } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import LanguageToggle from "./LanguageToggle";
import CommunityHealthMap from "./CommunityHealthMap";

interface CommunityViewProps {
  language: string;
  onLanguageChange: (language: string) => void;
  alertStatus: 'safe' | 'outbreak';
  hamburgerMenu?: React.ReactNode;
  onNavigate?: (screen: string) => void;
}

const translations = {
  en: {
    title: "Community Health Portal",
    welcome: "Stay Informed, Stay Safe",
    alertSafe: "Your Community is Safe",
    alertOutbreak: "⚠️ Health Alert in Your Area",
    outbreakDesc: "Take preventive measures immediately",
    safeDesc: "Continue following good hygiene practices",
    healthTips: "Health Tips for You",
    notifications: "Latest Updates",
    emergency: "Emergency?",
    emergencyDesc: "For serious health concerns",
    callEmergency: "Call 108 - Emergency",
    callAsha: "Call ASHA Worker",
    ashaAvailable: "Available 24/7 for health guidance",
    contactAsha: "Contact Your ASHA Worker",
    healthMap: "Health Risk Map",
    viewMap: "View Area Health Map",
    waterQualityAlert: "Water Quality Alert",
    waterAlertDesc: "Boil water before drinking. Use ORS if diarrhea occurs.",
    hoursAgo: "2 hours ago",
    handwashing: {
      title: "Wash Your Hands",
      tip: "Use soap and water for 20 seconds"
    },
    water: {
      title: "Drink Safe Water", 
      tip: "Boil water if you're unsure about quality"
    },
    ors: {
      title: "Know About ORS",
      tip: "Keep ORS packets ready for diarrhea treatment"
    },
    food: {
      title: "Eat Safe Food",
      tip: "Cook food well and eat while hot"
    }
  },
  hi: {
    title: "सामुदायिक स्वास्थ्य पोर्टल",
    welcome: "जानकार रहें, सुरक्षित रहें",
    alertSafe: "आपका समुदाय सुरक्षित है",
    alertOutbreak: "⚠️ आपके क्षेत्र में स्वास्थ्य अलर्ट",
    outbreakDesc: "तुरंत बचाव के उपाय करें",
    safeDesc: "अच्छी स्वच्छता की आदतों को जारी रखें",
    healthTips: "आपके लिए स्वास्थ्य सुझाव",
    notifications: "ताजा अपडेट",
    emergency: "आपातकाल?",
    emergencyDesc: "गंभीर स्वास्थ्य समस्याओं के लिए",
    callEmergency: "108 पर कॉल करें - आपातकाल",
    callAsha: "आशा कार्यकर्ता को कॉल करें",
    ashaAvailable: "स्वास्थ्य मार्गदर्शन के लिए 24/7 उपलब्ध",
    contactAsha: "अपने आशा कार्यकर्ता से संपर्क करें",
    healthMap: "स्वास्थ्य जोखिम मानचित्र",
    viewMap: "क्षेत्र स्वास्थ्य मानचित्र देखें",
    waterQualityAlert: "पानी गुणवत्ता अलर्ट",
    waterAlertDesc: "पीने से पहले पानी उबालें। दस्त होने पर ORS का उपयोग करें।",
    hoursAgo: "2 घंटे पहले",
    handwashing: {
      title: "अपने हाथ धोएं",
      tip: "20 सेकंड तक साबुन और पानी का उपयोग करें"
    },
    water: {
      title: "सुरक्षित पानी पिएं",
      tip: "गुणवत्ता के बारे में संदेह हो तो पानी उबालें"
    },
    ors: {
      title: "ORS के बारे में जानें",
      tip: "दस्त के इलाज के लिए ORS पैकेट तैयार रखें"
    },
    food: {
      title: "सुरक्षित भोजन करें",
      tip: "खाना अच्छी तरह पकाएं और गर्म खाएं"
    }
  },
  as: {
    title: "সামাজিক স্বাস্থ্য পৰ্টেল",
    welcome: "জানিব আৰু নিৰাপদ হৈ থাকক",
    alertSafe: "আপোনাৰ সমাজ নিৰাপদ",
    alertOutbreak: "⚠️ আপোনাৰ এলেকাত স্বাস্থ্য সতৰ্কবাণী",
    outbreakDesc: "তৎক্ষণাৎ প্ৰতিৰোধী ব্যৱস্থা লওক",
    safeDesc: "ভাল স্বচ্ছতাৰ অভ্যাস অব্যাহত ৰাখক",
    healthTips: "আপোনাৰ বাবে স্বাস্থ্য পৰামৰ্শ",
    notifications: "শেহতীয়া আপডেট",
    emergency: "জৰুৰীকালীন?",
    emergencyDesc: "গুৰুতৰ স্বাস্থ্য সমস্যাৰ বাবে",
    callEmergency: "108 ফোন কৰক - জৰুৰী",
    callAsha: "আশা কৰ্মীক ফোন কৰক",
    ashaAvailable: "স্বাস্থ্য নিৰ্দেশনাৰ বাবে ২৪/৭ উপলব্ধ",
    contactAsha: "আপোনাৰ আশা কৰ্মীৰ সৈতে যোগাযোগ কৰক",
    healthMap: "স্বাস্থ্য আশংকা মানচিত্ৰ",
    viewMap: "অঞ্চল স্বাস্থ্য মানচিত্ৰ চাওক",
    waterQualityAlert: "পানীৰ গুণগত মান সতৰ্কবাণী",
    waterAlertDesc: "খোৱাৰ আগতে পানী উতলাওক। ডায়ৰিয়া হ'লে ORS ব্যৱহাৰ কৰক।",
    hoursAgo: "২ ঘণ্টা আগত",
    handwashing: {
      title: "হাত ধুব",
      tip: "20 ছেকেণ্ড চাবোন আৰু পানী ব্যৱহাৰ কৰক"
    },
    water: {
      title: "নিৰাপদ পানী খাওক",
      tip: "গুণগত মানৰ বিষয়ে সন্দেহ হ'লে পানী উতলাওক"
    },
    ors: {
      title: "ORS ৰ বিষয়ে জানক",
      tip: "ডায়ৰিয়াৰ চিকিৎসাৰ বাবে ORS পেকেট প্ৰস্তুত ৰাখক"
    },
    food: {
      title: "নিৰাপদ খাদ্য খাওক",
      tip: "খাদ্য ভালদৰে ৰান্ধক আৰু গৰম অৱস্থাত খাওক"
    }
  },
  lus: {
    title: "Khawtlang hriselna portal",
    welcome: "Hriat la, him takin awm rawh",
    alertSafe: "I khawtlang hi him a ni",
    alertOutbreak: "⚠️ I kawngah hriselna alert a awm",
    outbreakDesc: "Rang takin hmalakna siam rawh",
    safeDesc: "Thianghlimna thil tha bol chhunzawm rawh",
    healthTips: "I tan hriselna thurawn",
    notifications: "Thuthar",
    emergency: "Emergency a nih em?",
    emergencyDesc: "Hriselna harsa tak tan",
    callEmergency: "108 ka rawh - Emergency",
    callAsha: "ASHA hna thawk tu ka rawh",
    ashaAvailable: "Hriselna thurawn atana darkar 24/7 awm",
    contactAsha: "I ASHA hna thawk tu hnena biak rawh",
    healthMap: "Hriselna hlauhawm damdawi",
    viewMap: "Hmun hriselna damdawi en rawh",
    waterQualityAlert: "Tui tha dan alert",
    waterAlertDesc: "In hmain tui luah rawh. Ek a lo lang chuan ORS hmang rawh.",
    hoursAgo: "darkar 2 hmaa",
    handwashing: {
      title: "Kut sil rawh",
      tip: "Second 20 sung sabun leh tui hmang rawh"
    },
    water: {
      title: "Tui him in rawh",
      tip: "Tui tha dan ringlo chuan luah rawh"
    },
    ors: {
      title: "ORS chungchang hriat rawh",
      tip: "Ek damna atana ORS packet inpeih rawh"
    },
    food: {
      title: "Ei tur him in rawh",
      tip: "Ei tur tha takin vawk la lum lai in rawh"
    }
  }
};

export default function CommunityView({ language, onLanguageChange, alertStatus, hamburgerMenu, onNavigate }: CommunityViewProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

  const healthTips = [
    {
      id: 'handwashing',
      title: t.handwashing.title,
      tip: t.handwashing.tip,
      icon: Shield,
      color: 'from-emerald-500 to-green-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200'
    },
    {
      id: 'water',
      title: t.water.title,
      tip: t.water.tip,
      icon: Droplets,
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'bg-cyan-50',
      borderColor: 'border-cyan-200'
    },
    {
      id: 'ors',
      title: t.ors.title,
      tip: t.ors.tip,
      icon: Heart,
      color: 'from-red-500 to-pink-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    },
    {
      id: 'food',
      title: t.food.title,
      tip: t.food.tip,
      icon: Shield,
      color: 'from-orange-500 to-amber-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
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
            <p className="text-xs text-gray-600">Community Portal</p>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="relative text-gray-600 hover:text-cyan-600"
              onClick={() => onNavigate?.('notifications')}
            >
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 min-w-[1.25rem] h-5">
                1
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
              onClick={() => onNavigate?.('profile')}
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Welcome */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-gray-800">{t.title}</h2>
          <p className="text-gray-600">{t.welcome}</p>
        </div>

        {/* Alert Status */}
        <Card className={`p-4 border-l-4 ${
          alertStatus === 'safe' 
            ? 'border-l-emerald-500 bg-emerald-50' 
            : 'border-l-red-500 bg-red-50'
        }`}>
          <div className="flex items-center gap-3">
            {alertStatus === 'safe' ? (
              <CheckCircle className="h-8 w-8 text-emerald-600" />
            ) : (
              <AlertTriangle className="h-8 w-8 text-red-600" />
            )}
            <div>
              <h3 className={`font-bold text-lg ${
                alertStatus === 'safe' ? 'text-emerald-800' : 'text-red-800'
              }`}>
                {alertStatus === 'safe' ? t.alertSafe : t.alertOutbreak}
              </h3>
              <p className={`text-sm ${
                alertStatus === 'safe' ? 'text-emerald-700' : 'text-red-700'
              }`}>
                {alertStatus === 'safe' ? t.safeDesc : t.outbreakDesc}
              </p>
            </div>
          </div>
        </Card>

        {/* Health Risk Map Section */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Map className="h-6 w-6 text-cyan-600" />
            {t.healthMap}
          </h3>
          
          <CommunityHealthMap language={language} />
        </div>

        {/* Health Tips Section */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Shield className="h-6 w-6 text-emerald-600" />
            {t.healthTips}
          </h3>
          
          <div className="grid grid-cols-1 gap-4">
            {healthTips.map((tip) => {
              const IconComponent = tip.icon;
              return (
                <Card 
                  key={tip.id}
                  className={`p-4 border-2 ${tip.borderColor} ${tip.bgColor} hover:scale-[1.02] transition-transform`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${tip.color} text-white flex-shrink-0`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800 mb-1">
                        {tip.title}
                      </h4>
                      <p className="text-sm text-gray-700">
                        {tip.tip}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* ASHA Worker Contact */}
        <Card className="p-6 bg-gradient-to-r from-emerald-500 to-cyan-600 text-white text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <UserCheck className="h-8 w-8" />
            <h3 className="font-bold text-lg">{t.contactAsha}</h3>
          </div>
          <p className="text-emerald-100 mb-4 text-sm">
            {t.ashaAvailable}
          </p>
          <Button 
            className="bg-white text-emerald-600 hover:bg-emerald-50 font-semibold gap-2"
            onClick={() => window.location.href = 'tel:+919876543210'}
          >
            <Phone className="h-4 w-4" />
            {t.callAsha}
          </Button>
        </Card>

        {/* Emergency Contact */}
        <Card className="p-6 bg-gradient-to-r from-red-500 to-orange-600 text-white text-center">
          <h3 className="font-bold text-lg mb-2">{t.emergency}</h3>
          <p className="text-red-100 mb-4 text-sm">
            {t.emergencyDesc}
          </p>
          <Button 
            className="bg-white text-red-600 hover:bg-red-50 font-semibold gap-2"
            onClick={() => window.location.href = 'tel:108'}
          >
            <Phone className="h-4 w-4" />
            {t.callEmergency}
          </Button>
        </Card>

        {/* Recent Notifications */}
        <Card className="p-4">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Bell className="h-5 w-5 text-gray-600" />
            {t.notifications}
          </h3>
          <div className="space-y-3">
            <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-orange-800">
                    {t.waterQualityAlert}
                  </p>
                  <p className="text-xs text-orange-700 mt-1">
                    {t.waterAlertDesc}
                  </p>
                  <p className="text-xs text-orange-600 mt-2">{t.hoursAgo}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}