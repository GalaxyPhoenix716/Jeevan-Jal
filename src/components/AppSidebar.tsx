import { LogOut, Home, Stethoscope, TestTube, Megaphone, Users, Shield, Bell, Settings, User, Info } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "./ui/sidebar";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface AppSidebarProps {
  userRole: 'asha' | 'community';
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
    notifications: "Notifications",
    version: "Version 1.0",
    safeWater: "Safe Water, Healthy Community"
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
    notifications: "सूचनाएं",
    version: "संस्करण 1.0",
    safeWater: "सुरक्षित पानी, स्वस्थ समुदाय"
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
    notifications: "জাননী",
    version: "সংস্কৰণ ১.০",
    safeWater: "নিৰাপদ পানী, সুস্থ সমাজ"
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
    notifications: "Thuthang",
    version: "Version 1.0",
    safeWater: "Tui him, khawtlang hrisel"
  }
};

export default function AppSidebar({ userRole, language, onNavigate, onLogout, currentScreen }: AppSidebarProps) {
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

  const menuItems = userRole === 'asha' ? ashaMenuItems : communityMenuItems;

  return (
    <Sidebar className="border-r border-gray-200">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </div>
          </div>
          <div>
            <h2 className="font-bold text-gray-800 text-sm">Jeevan Jal</h2>
            <p className="text-xs text-gray-600">{t.safeWater}</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {/* User Role Badge */}
        <SidebarGroup>
          <div className="px-3 py-2">
            <Badge 
              variant="outline" 
              className={`w-full justify-center ${
                userRole === 'asha' 
                  ? 'border-emerald-200 text-emerald-700 bg-emerald-50' 
                  : 'border-orange-200 text-orange-700 bg-orange-50'
              }`}
            >
              {userRole === 'asha' ? t.ashaWorker : t.communityMember}
            </Badge>
          </div>
        </SidebarGroup>

        <SidebarSeparator />

        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-gray-600 text-xs font-medium px-3">
            {t.navigation}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = currentScreen === item.screen;
                
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton 
                      onClick={() => onNavigate(item.screen)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all hover:bg-gray-100 ${
                        isActive 
                          ? 'bg-cyan-50 text-cyan-700 border-l-4 border-cyan-500' 
                          : 'text-gray-700 hover:text-gray-900'
                      }`}
                    >
                      <IconComponent className={`h-5 w-5 ${isActive ? 'text-cyan-600' : 'text-gray-500'}`} />
                      <span className="flex-1 text-sm font-medium">{item.title}</span>
                      {item.badge && (
                        <Badge className="bg-red-500 text-white text-xs px-1.5 py-0.5 min-w-[1.25rem] h-5">
                          {item.badge}
                        </Badge>
                      )}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        {/* Secondary Navigation */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {secondaryMenuItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = currentScreen === item.screen;
                
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton 
                      onClick={() => onNavigate(item.screen)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all hover:bg-gray-100 ${
                        isActive 
                          ? 'bg-cyan-50 text-cyan-700' 
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <IconComponent className={`h-4 w-4 ${isActive ? 'text-cyan-600' : 'text-gray-500'}`} />
                      <span className="flex-1 text-sm">{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        {/* Logout Button */}
        <Button 
          onClick={onLogout}
          variant="outline"
          className="w-full justify-start gap-3 text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
        >
          <LogOut className="h-4 w-4" />
          {t.logout}
        </Button>
        
        {/* App Version */}
        <div className="text-center pt-2">
          <p className="text-xs text-gray-500">{t.version}</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}