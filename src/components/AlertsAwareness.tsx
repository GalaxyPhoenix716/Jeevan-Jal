import React from "react";
import { ArrowLeft, AlertTriangle, Megaphone, Play, Droplets, Heart, Shield, Utensils, MapPin, Users } from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import CommunityHealthMap from "./CommunityHealthMap";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface AlertsAwarenessProps {
  onBack: () => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    title: "Alerts & Awareness",
    outbreakAlert: "⚠️ Outbreak Risk Detected in Your Area",
    alertDescription: "Increased cases of diarrhea reported. Take immediate preventive measures.",
    educationTitle: "Health Education",
    playAudio: "Play Audio",
    emergencyContacts: "Emergency Contacts",
    reportSevere: "Report severe cases immediately",
    callCHC: "Call CHC",
    call108: "Call 108",
    highPriority: "High Priority",
    communityWide: "Community Wide",
    communityMap: "Community Health Map",
    communityMembers: "Community Members",
    viewMap: "View Map",
    hideMap: "Hide Map",
    mapDescription: "Monitor community health status and high-risk areas in your coverage zone",
    handwashing: {
      title: "Proper Handwashing",
      description: "Wash hands with soap for 20 seconds before eating and after using toilet",
      steps: "6 steps demonstrated"
    },
    ors: {
      title: "ORS Preparation", 
      description: "Mix 1 packet ORS in 1 liter clean water. Give small frequent sips",
      steps: "Complete guide"
    },
    storage: {
      title: "Safe Water Storage",
      description: "Store treated water in clean, covered containers. Boil if unsure",
      steps: "Best practices"
    },
    boiling: {
      title: "Water Boiling Guide",
      description: "Boil water for 1-3 minutes. Let it cool before drinking",
      steps: "Safety tips"
    }
  },
  hi: {
    title: "अलर्ट और जागरूकता",
    outbreakAlert: "⚠️ आपके क्षेत्र में प्रकोप का खतरा मिला",
    alertDescription: "दस्त के मामलों में वृद्धि दर्ज की गई है। तुरंत बचाव के उपाय करें।",
    educationTitle: "स्वास्थ्य शिक्षा",
    playAudio: "ऑडियो चलाएं",
    emergencyContacts: "आपातकालीन संपर्क",
    reportSevere: "गंभीर मामलों की तुरंत रिपोर्ट करें",
    callCHC: "CHC को कॉल करें",
    call108: "108 पर कॉल करें",
    highPriority: "उच्च प्राथमिकता",
    communityWide: "समुदाय व्यापी",
    communityMap: "सामुदायिक स्वास्थ्य मानचित्र",
    communityMembers: "समुदाय के सदस्य",
    viewMap: "मानचित्र देखें",
    hideMap: "मानचित्र छुपाएं",
    mapDescription: "अपने कवरेज क्षेत्र में समुदायिक स्वास्थ्य स्थिति और उच्च जोखिम वाले क्षेत्रों की निगरानी करें",
    handwashing: {
      title: "सही तरीके से हाथ धोना",
      description: "खाने से पहले और शौचालय के बाद 20 सेकंड तक साबुन से हाथ धोएं",
      steps: "6 चरण दिखाए गए"
    },
    ors: {
      title: "ORS तैयार करना",
      description: "1 लीटर साफ पानी में 1 पैकेट ORS मिलाएं। थोड़ा-थोड़ा करके पिलाएं",
      steps: "पूरी गाइड"
    },
    storage: {
      title: "सुरक्षित पानी भंडारण",
      description: "साफ पानी को ढके हुए साफ बर्तनों में रखें। संदेह हो तो उबालें",
      steps: "बेस्ट प्रैक्टिस"
    },
    boiling: {
      title: "पानी उबालने की गाइड",
      description: "पानी को 1-3 मिनट तक उबालें। ठंडा होने दें फिर पिएं",
      steps: "सुरक्षा टिप्स"
    }
  },
  as: {
    title: "সতৰ্কতা আৰু সজাগতা",
    outbreakAlert: "⚠️ আপোনাৰ এলেকাত প্ৰকোপৰ আশংকা পোৱা গৈছে",
    alertDescription: "ডায়ৰিয়াৰ ক্ষেত্ৰ বৃদ্ধি পাইছে। তৎক্ষণাৎ প্ৰতিৰোধী ব্যৱস্থা লওক।",
    educationTitle: "স্বাস্থ্য শিক্ষা",
    playAudio: "অডিঅ' চলাওক",
    emergencyContacts: "জৰুৰী যোগাযোগ",
    reportSevere: "গুৰুতৰ ক্ষেত্ৰবোৰ তৎক্ষণাৎ জনাওক",
    callCHC: "CHC ফোন কৰক",
    call108: "108 ফোন কৰক",
    highPriority: "উচ্চ অগ্ৰাধিকাৰ",
    communityWide: "সমাজ ব্যাপী",
    communityMap: "সামাজিক স্বাস্থ্য মানচিত্ৰ",
    communityMembers: "সমাজৰ সদস্যসকল",
    viewMap: "মানচিত্ৰ চাওক",
    hideMap: "মানচিত্ৰ লুকুৱাওক",
    mapDescription: "আপোনাৰ কভাৰেজ এলেকাত সামাজিক স্বাস্থ্যৰ অৱস্থা আৰু উচ্চ আশংকাৰ ক্ষেত্ৰসমূহ নিৰীক্ষণ কৰক",
    handwashing: {
      title: "সঠিক হাত ধোৱা",
      description: "খোৱাৰ আগত আৰু শৌচালয় ব্যৱহাৰৰ পিছত 20 ছেকেণ্ড চাবোনেৰে হাত ধুব",
      steps: "6টা পদক্ষেপ দেখুওৱা হৈছে"
    },
    ors: {
      title: "ORS তৈয়াৰ কৰা",
      description: "1 লিটাৰ চাফা পানীত 1 পেকেট ORS মিহলাওক। অলপ অলপকৈ খুৱাওক",
      steps: "সম্পূৰ্ণ গাইড"
    },
    storage: {
      title: "নিৰাপদ পানী সংৰক্ষণ",
      description: "চিকিৎসিত পানী পৰিষ্কাৰ, ঢাকি থোৱা পাত্ৰত ৰাখক। সন্দেহ হ'লে উতলাওক",
      steps: "উত্তম পদ্ধতি"
    },
    boiling: {
      title: "পানী উতলোৱাৰ গাইড",
      description: "পানী 1-3 মিনিট উতলাওক। ঠাণ্ডা হ'বলৈ দিয়ক তাৰ পিছত খাওক",
      steps: "সুৰক্ষা টিপছ"
    }
  },
  lus: {
    title: "Alert leh hriatthiamna",
    outbreakAlert: "⚠️ I kawngah natna darh hlauhawm a awm",
    alertDescription: "Ek natna tam deuh a lo lang. Rang takin hmalakna siam rawh.",
    educationTitle: "Hriselna zirna",
    playAudio: "Audio tih rawh",
    emergencyContacts: "Emergency biakna",
    reportSevere: "Natna nasa tak chu rang takin report rawh",
    callCHC: "CHC hnena ka rawh",
    call108: "108 ka rawh",
    highPriority: "Pawimawh ber",
    communityWide: "Khawtlang zau",
    communityMap: "Khawtlang hriselna damdawi",
    communityMembers: "Khawtlang mipui",
    viewMap: "Damdawi en rawh",
    hideMap: "Damdawi thup rawh",
    mapDescription: "I kawng chhungah khawtlang hriselna dinhmun leh hlauhawm hmun te enfiah rawh",
    handwashing: {
      title: "Kut duh dan dik",
      description: "Ei hmain leh inhmun hmang hnua kut chu sabun hmangin second 20 sung duh rawh",
      steps: "Hmalakna 6 entir"
    },
    ors: {
      title: "ORS siam dan",
      description: "Tui thianghlim liter 1-ah ORS packet 1 mix rawh. Te te in pe rawh",
      steps: "Guide kimchang"
    },
    storage: {
      title: "Tui him dah dan",
      description: "Enkawl tui chu bawm thianghlim, khuh tawhah dah rawh. Ring lova a nih chuan luah rawh",
      steps: "Dan tha ber"
    },
    boiling: {
      title: "Tui luah dan guide",
      description: "Tui chu minute 1-3 sung luah rawh. Vawh sak la in rawh",
      steps: "Himna tips"
    }
  }
};

export default function AlertsAwareness({ onBack, language, onLanguageChange }: AlertsAwarenessProps) {
  const t = translations[language as keyof typeof translations] || translations.en;
  const [showMap, setShowMap] = React.useState(false);

  const educationCards = [
    {
      id: 'handwashing',
      title: t.handwashing.title,
      description: t.handwashing.description,
      steps: t.handwashing.steps,
      icon: Shield,
      color: 'from-emerald-500 to-green-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200'
    },
    {
      id: 'ors',
      title: t.ors.title,
      description: t.ors.description,
      steps: t.ors.steps,
      icon: Heart,
      color: 'from-red-500 to-pink-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    },
    {
      id: 'storage',
      title: t.storage.title,
      description: t.storage.description,
      steps: t.storage.steps,
      icon: Droplets,
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'bg-cyan-50',
      borderColor: 'border-cyan-200'
    },
    {
      id: 'boiling',
      title: t.boiling.title,
      description: t.boiling.description,
      steps: t.boiling.steps,
      icon: Utensils,
      color: 'from-orange-500 to-amber-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-orange-600" />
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
        {/* Alert Banner */}
        <Card className="p-6 border-l-4 border-l-red-500 bg-red-50 border border-red-200">
          <div className="flex items-start gap-4">
            <AlertTriangle className="h-8 w-8 text-red-600 mt-1 flex-shrink-0" />
            <div className="flex-1">
              <h2 className="font-bold text-red-800 text-lg mb-2">
                {t.outbreakAlert}
              </h2>
              <p className="text-red-700 mb-4">
                {t.alertDescription}
              </p>
              <div className="flex gap-2 flex-wrap">
                <Badge className="bg-red-600 text-white">
                  {t.highPriority}
                </Badge>
                <Badge variant="outline" className="text-red-700 border-red-300">
                  {t.communityWide}
                </Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Community Members Map Section */}
        <Card className="p-6 bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex-shrink-0">
              <Users className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg text-gray-800 mb-2">
                {t.communityMembers}
              </h3>
              <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                {t.mapDescription}
              </p>
              <Button 
                onClick={() => setShowMap(!showMap)}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:opacity-90"
              >
                <MapPin className="h-4 w-4 mr-2" />
                {showMap ? t.hideMap : t.viewMap}
              </Button>
            </div>
          </div>
        </Card>

        {/* Community Health Map */}
        {showMap && (
          <div className="space-y-4">
            <CommunityHealthMap language={language} />
          </div>
        )}

        {/* Education Title */}
        <div className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-emerald-600" />
          <h2 className="text-xl font-bold text-gray-800">{t.educationTitle}</h2>
        </div>

        {/* Education Cards */}
        <div className="space-y-4">
          {educationCards.map((card) => {
            const IconComponent = card.icon;
            return (
              <Card 
                key={card.id}
                className={`p-0 overflow-hidden border-2 ${card.borderColor} ${card.bgColor} hover:scale-[1.02] transition-transform cursor-pointer`}
              >
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${card.color} text-white flex-shrink-0`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-800 mb-2">
                        {card.title}
                      </h3>
                      <p className="text-gray-700 mb-3 text-sm leading-relaxed">
                        {card.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-gray-600">
                          {card.steps}
                        </Badge>
                        <Button 
                          size="sm" 
                          className={`bg-gradient-to-r ${card.color} text-white hover:opacity-90`}
                        >
                          <Play className="h-4 w-4 mr-1" />
                          {t.playAudio}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card className="p-6 bg-gradient-to-r from-emerald-500 to-cyan-600 text-white">
          <div className="text-center">
            <h3 className="font-bold text-lg mb-2">{t.emergencyContacts}</h3>
            <p className="text-emerald-100 mb-4">
              {t.reportSevere}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Button className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                {t.callCHC}
              </Button>
              <Button className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                {t.call108}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}