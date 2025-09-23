import { Droplets, Plus, UserCheck, Building2, Users, Shield, Phone, Eye, EyeOff } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import LanguageToggle from "./LanguageToggle";
import React from "react";

interface LoginScreenProps {
  onLogin: (role: string) => void;
  onRegister: () => void;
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
    healthClinic: "Health Clinic",
    continue: "Continue",
    chooseHint: "Choose your role to access relevant features",
    signIn: "Sign In",
    phoneNumber: "Phone Number",
    phonePlaceholder: "+91 XXXXX XXXXX",
    pin: "PIN",
    pinPlaceholder: "Enter your 4-digit PIN",
    signInButton: "Sign In",
    noAccount: "Don't have an account?",
    createAccount: "Create Account",
    forgotPin: "Forgot PIN?",
    quickAccess: "Quick Access (Demo)",
    or: "OR"
  },
  hi: {
    title: "जीवन जल में आपका स्वागत है",
    subtitle: "स्मार्ट स्वास्थ्य, सुरक्षित पानी",
    selectRole: "अपनी भूमिका चुनें",
    ashaWorker: "आशा कार्यकर्ता",
    communityMember: "समुदायिक सदस्य",
    ranger: "जल रेंजर",
    healthClinic: "स्वास्थ्य क्लिनिक",
    continue: "जारी रखें",
    chooseHint: "प्रासंगिक सुविधाओं तक पहुँचने के लिए अपनी भूमिका चुनें",
    signIn: "साइन इन करें",
    phoneNumber: "फोन नंबर",
    phonePlaceholder: "+91 XXXXX XXXXX",
    pin: "PIN",
    pinPlaceholder: "अपना 4-अंकीय PIN दर्ज करें",
    signInButton: "साइन इन करें",
    noAccount: "खाता नहीं है?",
    createAccount: "खाता बनाएं",
    forgotPin: "PIN भूल गए?",
    quickAccess: "त्वरित पहुंच (डेमो)",
    or: "या"
  },
  as: {
    title: "জীৱন জলত স্বাগতম",
    subtitle: "স্মাৰ্ট স্বাস্থ্য, নিৰাপদ পানী",
    selectRole: "আপোনাৰ ভূমিকা বাছনি কৰক",
    ashaWorker: "আশা কৰ্মী",
    communityMember: "সমাজৰ সদস্য",
    ranger: "পানী ৰেঞ্জাৰ",
    healthClinic: "স্বাস্থ্য ক্লিনিক",
    continue: "অব্যাহত ৰাখক",
    chooseHint: "প্ৰাসংগিক সুবিধাসমূহ ব্যৱহাৰৰ বাবে আপোনাৰ ভূমিকা বাছনি কৰক",
    signIn: "ছাইন ইন কৰক",
    phoneNumber: "ফোন নম্বৰ",
    phonePlaceholder: "+91 XXXXX XXXXX",
    pin: "PIN",
    pinPlaceholder: "আপোনাৰ ৪-অংকৰ PIN দিয়ক",
    signInButton: "ছাইন ইন কৰক",
    noAccount: "একাউণ্ট নাই?",
    createAccount: "একাউণ্ট সৃষ্টি কৰক",
    forgotPin: "PIN পাহৰিছে?",
    quickAccess: "দ্ৰুত প্ৰৱেশ (ডেমো)",
    or: "বা"
  },
  lus: {
    title: "Jeevan Jal-ah lawm u che",
    subtitle: "Fing hriat, Tui him",
    selectRole: "I mawhphurhna thlang rawh",
    ashaWorker: "ASHA hna thawk tu",
    communityMember: "Khawtlang mi",
    ranger: "Tui Ranger",
    healthClinic: "Hriselna Clinic",
    continue: "Chhunzawm rawh",
    chooseHint: "A kaihhnawih hman theihna atana i mawhphurhna thlang rawh",
    signIn: "Sign in rawh",
    phoneNumber: "Phone number",
    phonePlaceholder: "+91 XXXXX XXXXX",
    pin: "PIN",
    pinPlaceholder: "I digit 4 PIN ziak rawh",
    signInButton: "Sign in rawh",
    noAccount: "Account nei lo em?",
    createAccount: "Account siam rawh",
    forgotPin: "PIN i theihnghilh em?",
    quickAccess: "Rang takin lut theih (Demo)",
    or: "Emaw"
  }
};

export default function LoginScreen({ onLogin, onRegister, language, onLanguageChange }: LoginScreenProps) {
  const t = translations[language as keyof typeof translations] || translations.en;
  const [showSignIn, setShowSignIn] = React.useState(false);
  const [phoneNumber, setPhoneNumber] = React.useState("");
  const [pin, setPin] = React.useState("");
  const [showPin, setShowPin] = React.useState(false);
  
  const roleDescriptions = {
    en: { asha: 'Field health worker', community: 'Village resident', ranger: 'Water safety officer', clinic: 'Medical facility' },
    hi: { asha: 'क्षेत्रीय स्वास्थ्य कार्यकर्ता', community: 'गाँव का निवासी', ranger: 'जल सुरक्षा अधिकारी', clinic: 'चिकित्सा सुविधा' },
    as: { asha: 'ক্ষেত্ৰৰ স্বাস্থ্য কৰ্মী', community: 'গাঁৱৰ বাসিন্দা', ranger: 'পানী নিৰাপত্তা বিষয়া', clinic: 'চিকিৎসা সুবিধা' },
    lus: { asha: 'Ramchhung hriselna hnathawk tu', community: 'Khawtlang khawpui mi', ranger: 'Tui himna enkawl tu', clinic: 'Hriselna hmun' }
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
    },
    { 
      id: 'clinic',
      name: t.healthClinic,
      icon: Building2,
      description: currentDescriptions.clinic,
      color: 'bg-purple-500 hover:bg-purple-600'
    }
  ];

  const handleSignIn = () => {
    // Demo: Accept any phone/PIN combination for ASHA role
    if (phoneNumber && pin.length === 4) {
      onLogin('asha'); // Default to ASHA for authenticated users
    }
  };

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
        {!showSignIn && <p className="text-lg text-gray-600 mb-8">{t.selectRole}</p>}
      </div>

      {/* Conditional Content */}
      {showSignIn ? (
        /* Sign In Form */
        <div className="max-w-sm mx-auto space-y-6">
          <Card className="p-6">
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-gray-800">{t.signIn}</h3>
            </div>
            
            <div className="space-y-4">
              {/* Phone Number */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-cyan-600" />
                  {t.phoneNumber}
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder={t.phonePlaceholder}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="bg-gray-50"
                />
              </div>

              {/* PIN */}
              <div className="space-y-2">
                <Label htmlFor="pin">{t.pin}</Label>
                <div className="relative">
                  <Input
                    id="pin"
                    type={showPin ? "text" : "password"}
                    placeholder={t.pinPlaceholder}
                    maxLength={4}
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                    className="bg-gray-50 pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowPin(!showPin)}
                  >
                    {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {/* Sign In Button */}
              <Button 
                onClick={handleSignIn}
                disabled={!phoneNumber || pin.length !== 4}
                className="w-full h-12 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold"
                size="lg"
              >
                {t.signInButton}
              </Button>

              {/* Forgot PIN */}
              <div className="text-center">
                <Button variant="link" className="text-cyan-600 p-0 h-auto text-sm">
                  {t.forgotPin}
                </Button>
              </div>
            </div>
          </Card>

          {/* Create Account */}
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">
              {t.noAccount}
            </p>
            <Button 
              variant="outline" 
              onClick={onRegister}
              className="w-full border-cyan-300 text-cyan-600 hover:bg-cyan-50"
            >
              {t.createAccount}
            </Button>
          </div>

          {/* Back to Role Selection */}
          <div className="text-center">
            <Button 
              variant="link" 
              onClick={() => setShowSignIn(false)}
              className="text-gray-500 p-0 h-auto text-sm"
            >
              ← {t.quickAccess}
            </Button>
          </div>
        </div>
      ) : (
        /* Role Selection */
        <div className="space-y-6 max-w-sm mx-auto">
          {/* Sign In Button */}
          <Card className="p-4">
            <Button 
              onClick={() => setShowSignIn(true)}
              className="w-full h-12 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold"
              size="lg"
            >
              {t.signIn}
            </Button>
            <div className="text-center mt-3">
              <p className="text-sm text-gray-600">
                {t.noAccount}{" "}
                <Button variant="link" className="p-0 h-auto text-cyan-600" onClick={onRegister}>
                  {t.createAccount}
                </Button>
              </p>
            </div>
          </Card>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="text-sm text-gray-500 bg-white px-3">{t.or}</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {/* Quick Access (Demo) */}
          <div>
            <h3 className="text-center text-sm font-medium text-gray-700 mb-4">{t.quickAccess}</h3>
            <div className="space-y-3">
              {roles.map((role) => {
                const IconComponent = role.icon;
                return (
                  <Card 
                    key={role.id}
                    className="p-0 overflow-hidden border-2 border-gray-200 hover:border-cyan-300 transition-all cursor-pointer"
                    onClick={() => onLogin(role.id)}
                  >
                    <Button 
                      className={`w-full h-16 ${role.color} text-white border-0 rounded-lg flex items-center gap-4 text-left justify-start px-4 hover:scale-[1.02] transition-transform`}
                      size="lg"
                    >
                      <IconComponent className="h-6 w-6" />
                      <div>
                        <div className="font-semibold">{role.name}</div>
                        <div className="text-xs text-white/80">{role.description}</div>
                      </div>
                    </Button>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Bottom hint */}
          <div className="text-center text-gray-500">
            <p className="text-xs">{t.chooseHint}</p>
          </div>
        </div>
      )}
    </div>
  );
}