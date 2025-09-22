import { Droplets, Plus, UserCheck, Building2, Users, Shield } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import LanguageToggle from "./LanguageToggle";

interface LoginScreenProps {
  onLogin: (role: string) => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    title: "Welcome to Jeevan Jal",
    subtitle: "Smart Health, Safe Water",
    selectRole: "Select Your Role",
    ashaWorker: "ASHA Worker",
    communityMember: "Community Member",
    ranger: "Water Ranger",
    continue: "Continue",
    chooseHint: "Choose your role to access relevant features"
  },
  hi: {
    title: "जीवन जल में आपका स्वागत है",
    subtitle: "स्मार्ट स्वास्थ्य, सुरक्षित पानी",
    selectRole: "अपनी भूमिका चुनें",
    ashaWorker: "आशा कार्यकर्ता",
    communityMember: "समुदायिक सदस्य",
    ranger: "जल रेंजर",
    continue: "जारी रखें",
    chooseHint: "प्रासंगिक सुविधाओं तक पहुँचने के लिए अपनी भूमिका चुनें"
  },
  as: {
    title: "জীৱন জলত স্বাগতম",
    subtitle: "স্মাৰ্ট স্বাস্থ্য, নিৰাপদ পানী",
    selectRole: "আপোনাৰ ভূমিকা বাছনি কৰক",
    ashaWorker: "আশা কৰ্মী",
    communityMember: "সমাজৰ সদস্য",
    ranger: "পানী ৰেঞ্জাৰ",
    continue: "অব্যাহত ৰাখক",
    chooseHint: "প্ৰাসংগিক সুবিধাসমূহ ব্যৱহাৰৰ বাবে আপোনাৰ ভূমিকা বাছনি কৰক"
  },
  lus: {
    title: "Jeevan Jal-ah lawm u che",
    subtitle: "Fing hriat, Tui him",
    selectRole: "I mawhphurhna thlang rawh",
    ashaWorker: "ASHA hna thawk tu",
    communityMember: "Khawtlang mi",
    ranger: "Tui Ranger",
    continue: "Chhunzawm rawh",
    chooseHint: "A kaihhnawih hman theihna atana i mawhphurhna thlang rawh"
  }
};

export default function LoginScreen({ onLogin, language, onLanguageChange }: LoginScreenProps) {
  const t = translations[language as keyof typeof translations] || translations.en;
  
  const roleDescriptions = {
    en: { asha: 'Field health worker', community: 'Village resident', ranger: 'Water safety officer' },
    hi: { asha: 'क्षेत्रीय स्वास्थ्य कार्यकर्ता', community: 'गाँव का निवासी', ranger: 'जल सुरक्षा अधिकारी' },
    as: { asha: 'ক্ষেত্ৰৰ স্বাস্থ্য কৰ্মী', community: 'গাঁৱৰ বাসিন্দা', ranger: 'পানী নিৰাপত্তা বিষয়া' },
    lus: { asha: 'Ramchhung hriselna hnathawk tu', community: 'Khawtlang khawpui mi', ranger: 'Tui himna enkawl tu' }
  };

  const currentDescriptions = roleDescriptions[language as keyof typeof roleDescriptions] || roleDescriptions.en;

  const roles = [
    { 
      id: 'asha',
      name: t.ashaWorker,
      icon: UserCheck,
      description: currentDescriptions.asha,
      color: 'bg-emerald-500 hover:bg-emerald-600'
    },
    { 
      id: 'community',
      name: t.communityMember,
      icon: Users,
      description: currentDescriptions.community,
      color: 'bg-orange-500 hover:bg-orange-600'
    },
    { 
      id: 'ranger',
      name: t.ranger,
      icon: Shield,
      description: currentDescriptions.ranger,
      color: 'bg-blue-500 hover:bg-blue-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-emerald-50 to-blue-50 p-4">
      {/* Header */}
      <div className="flex justify-between items-start mb-8 pt-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Droplets className="h-10 w-10 text-cyan-500" />
            <div className="absolute -top-1 -right-1 bg-emerald-500 rounded-full p-1">
              <Plus className="h-4 w-4 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Jeevan Jal</h1>
            <p className="text-sm text-gray-600">{t.subtitle}</p>
          </div>
        </div>
        <LanguageToggle 
          currentLanguage={language} 
          onLanguageChange={onLanguageChange} 
        />
      </div>

      {/* Welcome */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{t.title}</h2>
        <p className="text-lg text-gray-600 mb-8">{t.selectRole}</p>
      </div>

      {/* Role Selection */}
      <div className="space-y-4 max-w-sm mx-auto">
        {roles.map((role) => {
          const IconComponent = role.icon;
          return (
            <Card 
              key={role.id}
              className="p-0 overflow-hidden border-2 border-gray-200 hover:border-cyan-300 transition-all cursor-pointer"
              onClick={() => onLogin(role.id)}
            >
              <Button 
                className={`w-full h-20 ${role.color} text-white border-0 rounded-lg flex items-center gap-4 text-left justify-start px-6 hover:scale-[1.02] transition-transform`}
                size="lg"
              >
                <IconComponent className="h-8 w-8" />
                <div>
                  <div className="font-semibold text-lg">{role.name}</div>
                  <div className="text-sm text-white/80">{role.description}</div>
                </div>
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Bottom hint */}
      <div className="text-center mt-12 text-gray-500">
        <p className="text-sm">{t.chooseHint}</p>
      </div>
    </div>
  );
}