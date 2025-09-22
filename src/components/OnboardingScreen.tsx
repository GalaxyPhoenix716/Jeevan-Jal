import React from "react";
import { ChevronLeft, ChevronRight, Droplets, Users, Shield, Smartphone, Check, Brain, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import LanguageToggle from "./LanguageToggle";

interface OnboardingScreenProps {
  onComplete: () => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    skip: "Skip",
    next: "Next",
    getStarted: "Get Started",
    slide1: {
      title: "Welcome to Jeevan Jal",
      subtitle: "AI-Powered Health Protection",
      description: "Advanced AI technology predicts waterborne diseases before they spread. Get immediate responses and automatic alerts to protect your community.",
      features: ["Smart Disease Forecasting", "Real-Time Alerts & Action", "Outbreak Prevention & Control"]
    },
    slide2: {
      title: "Three User Roles",
      subtitle: "Everyone Has a Role to Play",
      description: "ASHA Workers record health data, Community Members stay informed, and Water Rangers ensure safe water quality.",
      roles: {
        asha: "ASHA Workers",
        community: "Community Members", 
        ranger: "Water Rangers"
      }
    },
    slide3: {
      title: "Ready to Begin?",
      subtitle: "Works Offline • Your Language",
      description: "Record data without internet, use in 4 languages (English, Hindi, Assamese, Mizo), and keep your community healthy.",
      features: ["Works offline", "4 languages supported", "Secure & reliable"]
    }
  },
  hi: {
    skip: "छोड़ें",
    next: "आगे",
    getStarted: "शुरू करें",
    slide1: {
      title: "जीवन जल में आपका स्वागत है",
      subtitle: "AI-संचालित स्वास्थ्य सुरक्षा",
      description: "उन्नत AI तकनीक पानी से होने वाली बीमारियों का पूर्वानुमान लगाती है। तत्काल प्रतिक्रिया और स्वचालित अलर्ट पाएं।",
      features: ["स्मार्ट रोग पूर्वानुमान", "रियल-टाइम अलर्ट और कार्रवाई", "बीमारी फैलाव रोकथाम और नियंत्रण"]
    },
    slide2: {
      title: "तीन उपयोगकर्ता भूमिकाएं",
      subtitle: "हर किसी की एक भूमिका है",
      description: "आशा कार्यकर्ता स्वास्थ्य डेटा रिकॉर्ड करते हैं, समुदायिक सदस्य जानकार रहते हैं, और पानी रेंजर सुरक्षित पानी सुनिश्चित करते हैं।",
      roles: {
        asha: "आशा कार्यकर्ता",
        community: "समुदायिक सदस्य",
        ranger: "पानी रेंजर"
      }
    },
    slide3: {
      title: "शुरू करने के लिए तैयार?",
      subtitle: "ऑफलाइन काम करता है • आपकी भाषा",
      description: "बिना इंटरनेट के डेटा रिकॉर्ड करें, 4 भाषाओं में उपयोग करें (अंग्रेजी, हिंदी, असमिया, मिज़ो), और अपने समुदाय को स्वस्थ रखें।",
      features: ["ऑफलाइन काम करता है", "4 भाषाओं का समर्थन", "सुरक्षित और विश्वसनीय"]
    }
  },
  as: {
    skip: "এৰি যাওক",
    next: "আগলৈ",
    getStarted: "আৰম্ভ কৰক",
    slide1: {
      title: "জীৱন জলত আপোনাক স্বাগতম",
      subtitle: "AI-চালিত স্বাস্থ্য সুৰক্ষা",
      description: "উন্নত AI প্ৰযুক্তিয়ে পানীজনিত ৰোগৰ পূৰ্বানুমান কৰে। তৎক্ষণাৎ প্ৰতিক্ৰিয়া আৰু স্বয়ংক্ৰিয় সতৰ্কতা পাওক।",
      features: ["স্মাৰ্ট ৰোগ পূৰ্বানুমান", "ৰিয়েল-টাইম সতৰ্কতা আৰু কাৰ্যব্যৱস্থা", "ৰোগ বিস্তাৰ প্ৰতিৰোধ আৰু নিয়ন্ত্ৰণ"]
    },
    slide2: {
      title: "তিনিটা ব্যৱহাৰকাৰীৰ ভূমিকা",
      subtitle: "প্ৰতিজনৰে এটা ভূমিকা আছে",
      description: "আশা কৰ্মীয়ে স্বাস্থ্য তথ্য ৰেকৰ্ড কৰে, সামাজিক সদস্যসকলে অৱগত থাকে, আৰু পানী ৰেঞ্জাৰে নিৰাপদ পানী নিশ্চিত কৰে।",
      roles: {
        asha: "আশা কৰ্মী",
        community: "সামাজিক সদস্য",
        ranger: "পানী ৰেঞ্জাৰ"
      }
    },
    slide3: {
      title: "আৰম্ভ কৰিবলৈ সাজু?",
      subtitle: "অফলাইনে কাম কৰে • আপোনাৰ ভাষা",
      description: "ইণ্টাৰনেট নোহোৱাকৈ তথ্য ৰেকৰ্ড কৰক, ৪টা ভাষাত ব্যৱহাৰ কৰক (ইংৰাজী, হিন্দী, অসমীয়া, মিজো), আৰু আপোনাৰ সমাজক সুস্থ ৰাখক।",
      features: ["অফলাইনে কাম কৰে", "৪টা ভাষাৰ সমৰ্থন", "সুৰক্ষিত আৰু বিশ্বাসযোগ্য"]
    }
  },
  lus: {
    skip: "Kal rawh",
    next: "Lo kal rawh",
    getStarted: "Tan rawh",
    slide1: {
      title: "Jeevan Jal-ah lo lawm rawh",
      subtitle: "AI hmanga hriselna humhim",
      description: "AI technology thianghlim tak hmanga tui natna lo awm tur a hmu hmasa thin. Rang taka chhanna leh automatic hriattirna dawn rawh.",
      features: ["Smart Natna hmu hmasa", "Real-Time hriattirna leh thiltih", "Natna darh veng leh control"]
    },
    slide2: {
      title: "Hna thawk dan pathum",
      subtitle: "Mi tin hna nei vek",
      description: "ASHA hna thawk te hriselna data an record, khawtlang mite hriat reng, Water Ranger te tui him neih an enkawl.",
      roles: {
        asha: "ASHA hna thawk tu",
        community: "Khawtlang mite",
        ranger: "Tui enkawl tu"
      }
    },
    slide3: {
      title: "Tan turin inpeih tawh em?",
      subtitle: "Online tel lo pawhin thawk • I tawng",
      description: "Internet tel lo mah se data record, tawng 4-ah hman (English, Hindi, Assamese, Mizo), leh i khawtlang hriselna him rawh.",
      features: ["Online tel lo pawhin thawk", "Tawng 4 support", "Him leh rintlak"]
    }
  }
};

export default function OnboardingScreen({ onComplete, language, onLanguageChange }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const t = translations[language as keyof typeof translations] || translations.en;

  const slides = [
    {
      id: 1,
      icon: Brain,
      color: "from-purple-500 to-cyan-600",
      bgColor: "bg-purple-50",
      content: t.slide1
    },
    {
      id: 2,
      icon: Users,
      color: "from-emerald-500 to-green-600", 
      bgColor: "bg-emerald-50",
      content: t.slide2
    },
    {
      id: 3,
      icon: Check,
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-50",
      content: t.slide3
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const currentSlideData = slides[currentSlide];
  const IconComponent = currentSlideData.icon;

  return (
    <div className={`min-h-screen ${currentSlideData.bgColor} transition-colors duration-500`}>
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {currentSlide > 0 && (
              <Button variant="ghost" size="sm" onClick={prevSlide}>
                <ChevronLeft className="h-5 w-5" />
              </Button>
            )}
            <h1 className="font-bold text-gray-800">Jeevan Jal</h1>
          </div>
          <div className="flex items-center gap-3">
            <LanguageToggle 
              currentLanguage={language} 
              onLanguageChange={onLanguageChange} 
            />
            <Button variant="ghost" size="sm" onClick={onComplete} className="text-gray-600">
              {t.skip}
            </Button>
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="p-4">
        <div className="flex gap-2 justify-center">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'w-8 bg-gradient-to-r from-cyan-500 to-blue-600' 
                  : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 flex items-center justify-center">
        <Card className="p-8 text-center max-w-sm w-full bg-white/90 backdrop-blur-sm">
          {/* Icon */}
          <div className={`w-24 h-24 rounded-full bg-gradient-to-r ${currentSlideData.color} flex items-center justify-center mx-auto mb-6`}>
            <IconComponent className="h-12 w-12 text-white" />
          </div>

          {/* Title & Content */}
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            {currentSlideData.content.title}
          </h2>
          
          <h3 className="text-lg font-semibold text-cyan-600 mb-4">
            {currentSlideData.content.subtitle}
          </h3>
          
          <p className="text-gray-600 leading-relaxed mb-6">
            {currentSlideData.content.description}
          </p>

          {/* Special content for slide 1 (AI features) */}
          {currentSlide === 0 && currentSlideData.content.features && (
            <div className="grid grid-cols-1 gap-2 mb-6">
              {currentSlideData.content.features.map((feature: string, index: number) => {
                const icons = [Brain, Zap, Shield];
                const colors = ["purple", "orange", "emerald"];
                const IconComponent = icons[index];
                const color = colors[index];
                
                return (
                  <div key={index} className={`flex items-center gap-3 p-3 bg-${color}-50 rounded-lg border border-${color}-200`}>
                    <div className={`w-6 h-6 bg-${color}-500 rounded-full flex items-center justify-center`}>
                      <IconComponent className="h-3 w-3 text-white" />
                    </div>
                    <span className={`text-sm font-medium text-${color}-800`}>
                      {feature}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Special content for slide 2 (roles) */}
          {currentSlide === 1 && (
            <div className="grid grid-cols-1 gap-3 mb-6">
              <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                  <Shield className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-medium text-emerald-800">
                  {t.slide2.roles.asha}
                </span>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-cyan-50 rounded-lg border border-cyan-200">
                <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-medium text-cyan-800">
                  {t.slide2.roles.community}
                </span>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <Droplets className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-medium text-blue-800">
                  {t.slide2.roles.ranger}
                </span>
              </div>
            </div>
          )}

          {/* Special content for slide 3 (final features) */}
          {currentSlide === 2 && currentSlideData.content.features && (
            <div className="grid grid-cols-1 gap-2 mb-6">
              {currentSlideData.content.features.map((feature: string, index: number) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="h-3 w-3 text-white" />
                  </div>
                  <span className="text-sm font-medium text-green-800">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Navigation Button */}
          <Button 
            onClick={nextSlide}
            className={`w-full h-12 bg-gradient-to-r ${currentSlideData.color} hover:opacity-90 text-white font-semibold`}
            size="lg"
          >
            <div className="flex items-center justify-center gap-2">
              {currentSlide === slides.length - 1 ? t.getStarted : t.next}
              {currentSlide < slides.length - 1 && <ChevronRight className="h-5 w-5" />}
            </div>
          </Button>
        </Card>
      </div>
    </div>
  );
}