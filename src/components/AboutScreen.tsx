import { ArrowLeft, Info, Shield, Heart, Users, Droplets, Mail, Phone, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import LanguageToggle from "./LanguageToggle";

interface AboutScreenProps {
  onBack: () => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    title: "About Jeevan Jal",
    appDescription: "Smart Health, Safe Water",
    mission: "Our Mission",
    missionText: "Jeevan Jal empowers rural communities with tools for water quality monitoring and health management, bridging the gap between technology and grassroots healthcare.",
    features: "Key Features",
    waterTesting: "Water Quality Testing",
    healthReporting: "Health Symptom Reporting",
    communityAlerts: "Community Health Alerts",
    multiLanguage: "Multi-language Support",
    offlineSupport: "Offline Data Collection",
    contact: "Contact Information",
    email: "support@jeevan-jal.gov.in",
    phone: "1800-XXX-XXXX (Toll Free)",
    website: "www.jeevan-jal.gov.in",
    version: "Version 1.0.0",
    buildDate: "Build: January 2024",
    developer: "Developed by Ministry of Health & Family Welfare",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    acknowledgments: "Acknowledgments"
  },
  hi: {
    title: "जीवन जल के बारे में",
    appDescription: "स्मार्ट स्वास्थ्य, सुरक्षित पानी",
    mission: "हमारा मिशन",
    missionText: "जीवन जल ग्रामीण समुदायों को पानी की गुणवत्ता निगरानी और स्वास्थ्य प्रबंधन के साधन प्रदान करता है, प्रौद्योगिकी और जमीनी स्तर की स्वास्थ्य सेवा के बीच पुल का काम करता है।",
    features: "मुख्य विशेषताएं",
    waterTesting: "पानी गुणवत्ता परीक्षण",
    healthReporting: "स्वास्थ्य लक्षण रिपोर्टिंग",
    communityAlerts: "सामुदायिक स्वास्थ्य अलर्ट",
    multiLanguage: "बहु-भाषा समर्थन",
    offlineSupport: "ऑफलाइन डेटा संग्रह",
    contact: "संपर्क जानकारी",
    email: "support@jeevan-jal.gov.in",
    phone: "1800-XXX-XXXX (टोल फ्री)",
    website: "www.jeevan-jal.gov.in",
    version: "संस्करण 1.0.0",
    buildDate: "बिल्ड: जनवरी 2024",
    developer: "स्वास्थ्य और परिवार कल्याण मंत्रालय द्वारा विकसित",
    privacy: "गोपनीयता नीति",
    terms: "सेवा की शर्तें",
    acknowledgments: "स्वीकृति"
  },
  as: {
    title: "জীৱন জলৰ বিষয়ে",
    appDescription: "স্মাৰ্ট স্বাস্থ্য, নিৰাপদ পানী",
    mission: "আমাৰ মিছন",
    missionText: "জীৱন জলে গ্ৰাম্য সমাজক পানীৰ গুণগত মান নিৰীক্ষণ আৰু স্বাস্থ্য ব্যৱস্থাপনাৰ সঁজুলি প্ৰদান কৰে, প্ৰযুক্তি আৰু তৃণমূল স্বাস্থ্যসেৱাৰ মাজত সেতুবন্ধনৰ কাম কৰে।",
    features: "মুখ্য বিশেষত্ব",
    waterTesting: "পানীৰ গুণগত মান পৰীক্ষা",
    healthReporting: "স্বাস্থ্য লক্ষণ ৰিপৰ্টিং",
    communityAlerts: "সামাজিক স্বাস্থ্য সতৰ্কবাণী",
    multiLanguage: "বহু-ভাষা সমৰ্থন",
    offlineSupport: "অফলাইন তথ্য সংগ্ৰহ",
    contact: "যোগাযোগৰ তথ্য",
    email: "support@jeevan-jal.gov.in",
    phone: "1800-XXX-XXXX (টোল ফ্ৰী)",
    website: "www.jeevan-jal.gov.in",
    version: "সংস্কৰণ ১.০.০",
    buildDate: "নিৰ্মাণ: জানুৱাৰী ২০২৪",
    developer: "স্বাস্থ্য আৰু পৰিয়াল কল্যাণ মন্ত্ৰালয়ৰ দ্বাৰা উন্নত",
    privacy: "গোপনীয়তা নীতি",
    terms: "সেৱাৰ চৰ্ত",
    acknowledgments: "স্বীকৃতি"
  },
  lus: {
    title: "Jeevan Jal chungchang",
    appDescription: "Fing hriat, Tui him",
    mission: "Kan thil tum",
    missionText: "Jeevan Jal hian ramchhung khawtlang te chu tui tha dan enfiah leh hriselna enkawlna hmanraw a pe a, technology leh ramchhung hriselna service inkara zuarrawp tura a thawk a ni.",
    features: "Thil pawimawh tak takte",
    waterTesting: "Tui tha dan enchhin",
    healthReporting: "Hriselna natna tilang report",
    communityAlerts: "Khawtlang hriselna alert",
    multiLanguage: "Ţawng hrang hrang thlawp",
    offlineSupport: "Offline data khawlkhawm",
    contact: "Biakna chanchin",
    email: "support@jeevan-jal.gov.in",
    phone: "1800-XXX-XXXX (Toll Free)",
    website: "www.jeevan-jal.gov.in",
    version: "Version 1.0.0",
    buildDate: "Siam: January 2024",
    developer: "Health leh Family Welfare Ministry-in a siam",
    privacy: "Thupna dan",
    terms: "Service dan",
    acknowledgments: "Lawmthu"
  }
};

export default function AboutScreen({ onBack, language, onLanguageChange }: AboutScreenProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

  const features = [
    { icon: Droplets, title: t.waterTesting, color: "text-cyan-600" },
    { icon: Heart, title: t.healthReporting, color: "text-red-600" },
    { icon: Shield, title: t.communityAlerts, color: "text-orange-600" },
    { icon: Users, title: t.multiLanguage, color: "text-emerald-600" },
    { icon: Phone, title: t.offlineSupport, color: "text-purple-600" }
  ];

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
              <Info className="h-5 w-5 text-cyan-600" />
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
        {/* App Header */}
        <Card className="p-6 text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <Droplets className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Jeevan Jal</h2>
          <p className="text-gray-600 mb-4">{t.appDescription}</p>
          <div className="flex justify-center gap-2">
            <Badge variant="outline" className="text-cyan-700 border-cyan-300">
              {t.version}
            </Badge>
            <Badge variant="outline" className="text-emerald-700 border-emerald-300">
              {t.buildDate}
            </Badge>
          </div>
        </Card>

        {/* Mission */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Shield className="h-5 w-5 text-emerald-600" />
            {t.mission}
          </h3>
          <p className="text-gray-700 leading-relaxed">{t.missionText}</p>
        </Card>

        {/* Features */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-800 mb-4">{t.features}</h3>
          <div className="grid grid-cols-1 gap-3">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <IconComponent className={`h-5 w-5 ${feature.color}`} />
                  <span className="text-gray-700">{feature.title}</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Contact Information */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Mail className="h-5 w-5 text-cyan-600" />
            {t.contact}
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-gray-500" />
              <span className="text-gray-700 text-sm">{t.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-gray-500" />
              <span className="text-gray-700 text-sm">{t.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <ExternalLink className="h-4 w-4 text-gray-500" />
              <span className="text-gray-700 text-sm">{t.website}</span>
            </div>
          </div>
        </Card>

        {/* Legal Links */}
        <Card className="p-6">
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <Shield className="h-4 w-4 mr-2" />
              {t.privacy}
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Info className="h-4 w-4 mr-2" />
              {t.terms}
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Heart className="h-4 w-4 mr-2" />
              {t.acknowledgments}
            </Button>
          </div>
        </Card>

        {/* Developer Info */}
        <div className="text-center">
          <p className="text-xs text-gray-500">{t.developer}</p>
        </div>
      </div>
    </div>
  );
}