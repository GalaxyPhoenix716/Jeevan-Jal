import { LogOut, Home, Stethoscope, TestTube, Megaphone, Users, Shield, Bell, Settings, User, Info, Menu, Building2, Upload, UserCheck } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";

interface HamburgerMenuProps {
  userRole: 'asha' | 'community' | 'ranger' | 'clinic';
  language: string;
  onNavigate: (screen: string) => void;
  onLogout: () => void;
  currentScreen: string;
}

const translations = {
  en: {
    navigation: "Navigation",
    dashboard: "Dashboard",
    reportSymptoms: "Report Symptoms",
    waterTesting: "Water Testing",
    alertsNews: "Alerts & News",
    communityHealth: "Community Health",
    settings: "Settings",
    profile: "Profile",
    about: "About",
    logout: "Logout",
    ashaWorker: "ASHA Worker",
    communityMember: "Community Member",
    ranger: "Water Ranger",
    clinic: "Health Clinic",
    uploadMedicalData: "Upload Medical Data",
    contactASHA: "Contact ASHA",
    notifications: "Notifications",
    version: "Version 1.0",
    safeWater: "Safe Water, Healthy Community",
    taskDashboard: "Task Dashboard",
    taskHistory: "Task History"
  },
  hi: {
    navigation: "नेविगेशन",
    dashboard: "डैशबोर्ड",
    reportSymptoms: "लक्षण रिपोर्ट करें",
    waterTesting: "पानी परीक्षण",
    alertsNews: "अलर्ट और समाचार",
    communityHealth: "सामुदायिक स्वास्थ्य",
    settings: "सेटिंग्स",
    profile: "प्रोफ़ाइल",
    about: "के बारे में",
    logout: "लॉग आउट",
    ashaWorker: "आशा कार्यकर्ता",
    communityMember: "समुदायिक सदस्य",
    ranger: "जल रेंजर",
    clinic: "स्वास्थ्य क्लिनिक",
    uploadMedicalData: "चिकित्सा डेटा अपलोड करें",
    contactASHA: "आशा से संपर्क करें",
    notifications: "सूचनाएं",
    version: "संस्करण 1.0",
    safeWater: "सुरक्षित पानी, स्वस्थ समुदाय",
    taskDashboard: "कार्य डैशबोर्ड",
    taskHistory: "कार्य इतिहास"
  },
  as: {
    navigation: "নেভিগেশ্যন",
    dashboard: "ডেশ্যবৰ্ড",
    reportSymptoms: "লক্ষণ ৰিপৰ্ট কৰক",
    waterTesting: "পানী পৰীক্ষা",
    alertsNews: "সতৰ্কতা আৰু বাতৰি",
    communityHealth: "সামাজিক স্বাস্থ্য",
    settings: "ছেটিংছ",
    profile: "প্ৰফাইল",
    about: "বিষয়ে",
    logout: "লগ আউট",
    ashaWorker: "আশা কৰ্মী",
    communityMember: "সমাজৰ সদস্য",
    ranger: "পানী ৰেঞ্জাৰ",
    clinic: "স্বাস্থ্য ক্লিনিক",
    uploadMedicalData: "চিকিৎসা ডেটা আপলোড কৰক",
    contactASHA: "আশা কৰ্মীৰ সৈতে যোগাযোগ",
    notifications: "জাননী",
    version: "সংস্কৰণ ১.০",
    safeWater: "নিৰাপদ পানী, সুস্থ সমাজ",
    taskDashboard: "কাম ডেশ্যবৰ্ড",
    taskHistory: "কামৰ ইতিহাস"
  },
  lus: {
    navigation: "Kawngzawh dan",
    dashboard: "Dashboard",
    reportSymptoms: "Natna tilang report",
    waterTesting: "Tui enchhin",
    alertsNews: "Alert leh thuthang",
    communityHealth: "Khawtlang hriselna",
    settings: "Settings",
    profile: "Profile",
    about: "Chungchang",
    logout: "Chhuah",
    ashaWorker: "ASHA hna thawk tu",
    communityMember: "Khawtlang mi",
    ranger: "Tui Ranger",
    clinic: "Hriselna In",
    uploadMedicalData: "Damilotu data upload",
    contactASHA: "ASHA thawkte biakna",
    notifications: "Thuthang",
    version: "Version 1.0",
    safeWater: "Tui him, khawtlang hrisel",
    taskDashboard: "Hna dashboard",
    taskHistory: "Hna chanchin"
  }
};

export default function HamburgerMenu({ 
  userRole, 
  language, 
  onNavigate, 
  onLogout, 
  currentScreen
}: HamburgerMenuProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

  const ashaMenuItems = [
    {
      id: 'home',
      title: t.dashboard,
      icon: Home,
      screen: 'home'
    },
    {
      id: 'symptoms',
      title: t.reportSymptoms,
      icon: Stethoscope,
      screen: 'symptoms'
    },
    {
      id: 'water',
      title: t.waterTesting,
      icon: TestTube,
      screen: 'water'
    },
    {
      id: 'alerts',
      title: t.alertsNews,
      icon: Megaphone,
      screen: 'alerts'
    }
  ];

  const communityMenuItems = [
    {
      id: 'community',
      title: t.communityHealth,
      icon: Shield,
      screen: 'community'
    },
    {
      id: 'notifications',
      title: t.notifications,
      icon: Bell,
      screen: 'notifications',
      badge: '3'
    }
  ];

  const rangerMenuItems = [
    {
      id: 'ranger-dashboard',
      title: t.taskDashboard,
      icon: Home,
      screen: 'ranger-dashboard'
    },
    {
      id: 'task-history',
      title: t.taskHistory,
      icon: Bell,
      screen: 'task-history'
    }
  ];

  const clinicMenuItems = [
    {
      id: 'clinic-dashboard',
      title: t.dashboard,
      icon: Home,
      screen: 'clinic-dashboard'
    },
    {
      id: 'medical-upload',
      title: t.uploadMedicalData,
      icon: Upload,
      screen: 'medical-upload'
    },
    {
      id: 'contact-asha',
      title: t.contactASHA,
      icon: UserCheck,
      screen: 'contact-asha'
    }
  ];

  const secondaryMenuItems = [
    {
      id: 'profile',
      title: t.profile,
      icon: User,
      screen: 'profile'
    },
    {
      id: 'settings',
      title: t.settings,
      icon: Settings,
      screen: 'settings'
    },
    {
      id: 'about',
      title: t.about,
      icon: Info,
      screen: 'about'
    }
  ];

  const menuItems = userRole === 'asha' ? ashaMenuItems : 
                   userRole === 'community' ? communityMenuItems : 
                   userRole === 'ranger' ? rangerMenuItems :
                   clinicMenuItems;

  const handleMenuItemClick = (screen: string) => {
    onNavigate(screen);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="text-gray-600">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80 p-0">
        <div className="flex flex-col h-full">
          {/* Header */}
          <SheetHeader className="p-6 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <SheetTitle className="text-white text-left">Jeevan Jal</SheetTitle>
                <SheetDescription className="text-sm text-white/80">{t.safeWater}</SheetDescription>
              </div>
            </div>
            
            {/* User Role Badge */}
            <Badge 
              variant="secondary"
              className="w-fit bg-white/20 text-white border-white/20 hover:bg-white/30"
            >
              {userRole === 'asha' ? t.ashaWorker : 
               userRole === 'community' ? t.communityMember : 
               userRole === 'ranger' ? t.ranger :
               t.clinic}
            </Badge>
          </SheetHeader>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Main Navigation */}
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
                {t.navigation}
              </h3>
              <div className="space-y-2">
                {menuItems.map((item) => {
                  const IconComponent = item.icon;
                  const isActive = currentScreen === item.screen;
                  
                  return (
                    <Button
                      key={item.id}
                      variant="ghost"
                      onClick={() => handleMenuItemClick(item.screen)}
                      className={`w-full justify-start gap-3 h-12 ${
                        isActive 
                          ? 'bg-cyan-50 text-cyan-700 border-l-4 border-cyan-500 rounded-l-none' 
                          : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      <IconComponent className={`h-5 w-5 ${isActive ? 'text-cyan-600' : 'text-gray-500'}`} />
                      <span className="flex-1 text-left">{item.title}</span>
                      {item.badge && (
                        <Badge className="bg-red-500 text-white text-xs px-2 py-0.5">
                          {item.badge}
                        </Badge>
                      )}
                    </Button>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Secondary Navigation */}
            <div className="p-4">
              <div className="space-y-2">
                {secondaryMenuItems.map((item) => {
                  const IconComponent = item.icon;
                  const isActive = currentScreen === item.screen;
                  
                  return (
                    <Button
                      key={item.id}
                      variant="ghost"
                      onClick={() => handleMenuItemClick(item.screen)}
                      className={`w-full justify-start gap-3 h-11 ${
                        isActive 
                          ? 'bg-cyan-50 text-cyan-700' 
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      <IconComponent className={`h-4 w-4 ${isActive ? 'text-cyan-600' : 'text-gray-500'}`} />
                      <span className="flex-1 text-left">{item.title}</span>
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            {/* Logout Button */}
            <Button 
              onClick={onLogout}
              variant="outline"
              className="w-full justify-start gap-3 h-11 text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 mb-3"
            >
              <LogOut className="h-4 w-4" />
              {t.logout}
            </Button>
            
            {/* App Version */}
            <div className="text-center">
              <p className="text-xs text-gray-500">{t.version}</p>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}