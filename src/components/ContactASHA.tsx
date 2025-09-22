import React from "react";
import { ArrowLeft, Phone, MessageCircle, User, MapPin, Clock, AlertTriangle, UserCheck, Send, CheckCircle, Loader2, Heart, Users } from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { toast } from "sonner@2.0.3";

interface ContactASHAProps {
  onBack: () => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    title: "Contact ASHA Worker",
    nearbyASHA: "Nearby ASHA Workers",
    emergencyContact: "Emergency Contact",
    selectASHA: "Select ASHA Worker",
    contactMethod: "Contact Method",
    phoneCall: "Phone Call",
    textMessage: "Text Message",
    urgency: "Urgency Level",
    low: "Low",
    medium: "Medium",
    high: "High",
    critical: "Critical",
    message: "Message",
    messagePlaceholder: "Describe the medical situation or assistance needed...",
    patientDetails: "Patient Details (Optional)",
    patientId: "Patient ID",
    patientName: "Patient Name",
    condition: "Medical Condition",
    requestType: "Request Type",
    consultation: "Medical Consultation",
    homeVisit: "Home Visit Request",
    referral: "Patient Referral",
    emergency: "Emergency Assistance",
    supplies: "Medical Supplies",
    followUp: "Follow-up Care",
    sendRequest: "Send Request",
    callNow: "Call Now",
    sending: "Sending...",
    success: "✅ ASHA Worker Contacted Successfully!",
    successMessage: "Your request has been sent to the ASHA worker. They will respond soon.",
    online: "Online",
    offline: "Offline",
    available: "Available",
    busy: "Busy",
    distance: "km away",
    experience: "years experience",
    responseTime: "Avg response: ",
    minutes: "min",
    specialization: "Specialization",
    maternal: "Maternal Health",
    childCare: "Child Care",
    waterborne: "Waterborne Diseases",
    general: "General Health",
    emergency24: "24/7 Emergency Helpline",
    hotlineNumber: "+91-9876543210"
  },
  hi: {
    title: "आशा कार्यकर्ता से संपर्क करें",
    nearbyASHA: "नजदीकी आशा कार्यकर्ता",
    emergencyContact: "आपातकालीन संपर्क",
    selectASHA: "आशा कार्यकर्ता चुनें",
    contactMethod: "संपर्क का तरीका",
    phoneCall: "फोन कॉल",
    textMessage: "टेक्स्ट संदेश",
    urgency: "तात्कालिकता स्तर",
    low: "कम",
    medium: "मध्यम",
    high: "उच्च",
    critical: "गंभीर",
    message: "संदेश",
    messagePlaceholder: "चिकित्सा स्थिति या आवश्यक सहायता का वर्णन करें...",
    patientDetails: "मरीज़ का विवरण (वैकल्पिक)",
    patientId: "मरीज़ ID",
    patientName: "मरीज़ का नाम",
    condition: "चिकित्सा स्थिति",
    requestType: "अनुरोध प्रकार",
    consultation: "चिकित्सा परामर्श",
    homeVisit: "घर आने का अनुरोध",
    referral: "मरीज़ रेफरल",
    emergency: "आपातकालीन सहायता",
    supplies: "चिकित्सा सामग्री",
    followUp: "फॉलो-अप देखभाल",
    sendRequest: "अनुरोध भेजें",
    callNow: "अभी कॉल करें",
    sending: "भेजा जा रहा है...",
    success: "✅ आशा कार्यकर्ता से सफलतापूर्वक संपर्क!",
    successMessage: "आपका अनुरोध आशा कार्यकर्ता को भेज दिया गया है। वे जल्द ही जवाब देंगे।",
    online: "ऑनलाइन",
    offline: "ऑफलाइन",
    available: "उपलब्ध",
    busy: "व्यस्त",
    distance: "किमी दूर",
    experience: "साल का अनुभव",
    responseTime: "औसत जवाब: ",
    minutes: "मिनट",
    specialization: "विशेषज्ञता",
    maternal: "मातृ स्वास्थ्य",
    childCare: "बाल देखभाल",
    waterborne: "पानी से होने वाली बीमारी",
    general: "सामान्य स्वास्थ्य",
    emergency24: "24/7 आपातकालीन हेल्पलाइन",
    hotlineNumber: "+91-9876543210"
  },
  as: {
    title: "আশা কৰ্মীৰ সৈতে যোগাযোগ কৰক",
    nearbyASHA: "ওচৰৰ আশা কৰ্মী",
    emergencyContact: "জৰুৰীকালীন যোগাযোগ",
    selectASHA: "আশা কৰ্মী বাছনি কৰক",
    contactMethod: "যোগাযোগৰ পদ্ধতি",
    phoneCall: "ফোন কল",
    textMessage: "টেক্সট বাৰ্তা",
    urgency: "জৰুৰীতাৰ স্তৰ",
    low: "কম",
    medium: "মধ্যম",
    high: "উচ্চ",
    critical: "গুৰুতৰ",
    message: "বাৰ্তা",
    messagePlaceholder: "চিকিৎসা পৰিস্থিতি বা প্ৰয়োজনীয় সহায়তাৰ বৰ্ণনা দিয়ক...",
    patientDetails: "ৰোগীৰ বিৱৰণ (ঐচ্ছিক)",
    patientId: "ৰোগী ID",
    patientName: "ৰোগীৰ নাম",
    condition: "চিকিৎসা অৱস্থা",
    requestType: "অনুৰোধৰ প্ৰকাৰ",
    consultation: "চিকিৎসা পৰামৰ্শ",
    homeVisit: "ঘৰলৈ অহাৰ অনুৰোধ",
    referral: "ৰোগী ৰেফাৰেল",
    emergency: "জৰুৰীকালীন সহায়তা",
    supplies: "চিকিৎসা সামগ্ৰী",
    followUp: "ফলো-আপ যত্ন",
    sendRequest: "অনুৰোধ পঠিয়াওক",
    callNow: "এতিয়াই কল কৰক",
    sending: "পঠোৱা হৈছে...",
    success: "✅ আশা কৰ্মীৰ সৈতে সফলভাৱে যোগাযোগ!",
    successMessage: "আপোনাৰ অনুৰোধ আশা কৰ্মীলৈ পঠোৱা হৈছে। তেওঁলোকে শীঘ্ৰেই উত্তৰ দিব।",
    online: "অনলাইন",
    offline: "অফলাইন",
    available: "উপলব্ধ",
    busy: "ব্যস্ত",
    distance: "কিমি দূৰত",
    experience: "বছৰৰ অভিজ্ঞতা",
    responseTime: "গড় উত্তৰ: ",
    minutes: "মিনিট",
    specialization: "বিশেষত্ব",
    maternal: "মাতৃ স্বাস্থ্য",
    childCare: "শিশু যত্ন",
    waterborne: "পানীজনিত ৰোগ",
    general: "সাধাৰণ স্বাস্থ্য",
    emergency24: "24/7 জৰুৰীকালীন হেল্পলাইন",
    hotlineNumber: "+91-9876543210"
  },
  lus: {
    title: "ASHA thawkte biakna",
    nearbyASHA: "Hnaih lai ASHA thawkte",
    emergencyContact: "Emergency biakna",
    selectASHA: "ASHA thawkte thlang rawh",
    contactMethod: "Biakna dan",
    phoneCall: "Phone call",
    textMessage: "Text message",
    urgency: "Rang taka tih tur zawng",
    low: "Tlem",
    medium: "Karlai",
    high: "Sang",
    critical: "Hlauhawm hle",
    message: "Thuthawn",
    messagePlaceholder: "Damilotu dinhmun emaw, pui ngai dan emaw sawi rawh...",
    patientDetails: "Damilotu chanchin (duh chuan)",
    patientId: "Damilotu ID",
    patientName: "Damilotu hming",
    condition: "Damilotu dinhmun",
    requestType: "Dil chi",
    consultation: "Damilotu sawipui",
    homeVisit: "In tlawh dil",
    referral: "Damilotu thawn",
    emergency: "Emergency pui",
    supplies: "Damdawi",
    followUp: "Zui leh enkawl",
    sendRequest: "Dil thawn rawh",
    callNow: "Tunah call rawh",
    sending: "Thawn mek...",
    success: "✅ ASHA thawkte hnen hlawhtling takin biakna!",
    successMessage: "I dil ASHA thawkte hnenah thawn a ni. An chhang dawn che u.",
    online: "Online",
    offline: "Offline",
    available: "Awm",
    busy: "Tih tam",
    distance: "km hlat",
    experience: "kum thiamna nei",
    responseTime: "Tlem berah chhang: ",
    minutes: "minute",
    specialization: "Thiamna bik",
    maternal: "Nu hriselna",
    childCare: "Naupang enkawl",
    waterborne: "Tui natna",
    general: "Hriselna zawng zawng",
    emergency24: "24/7 Emergency helpline",
    hotlineNumber: "+91-9876543210"
  }
};

export default function ContactASHA({ onBack, language, onLanguageChange }: ContactASHAProps) {
  const t = translations[language as keyof typeof translations] || translations.en;
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [selectedASHA, setSelectedASHA] = React.useState<string | null>(null);

  const ashaWorkers = [
    {
      id: "asha1",
      name: "Priya Sharma",
      status: "online",
      availability: "available",
      distance: 1.2,
      experience: 5,
      responseTime: 15,
      specialization: t.maternal,
      phone: "+91-9876543211"
    },
    {
      id: "asha2", 
      name: "Meera Devi",
      status: "online",
      availability: "available", 
      distance: 2.8,
      experience: 8,
      responseTime: 12,
      specialization: t.waterborne,
      phone: "+91-9876543212"
    },
    {
      id: "asha3",
      name: "Kavita Singh",
      status: "online",
      availability: "busy",
      distance: 0.8,
      experience: 3,
      responseTime: 25,
      specialization: t.childCare,
      phone: "+91-9876543213"
    },
    {
      id: "asha4",
      name: "Sita Rani",
      status: "offline",
      availability: "offline",
      distance: 3.5,
      experience: 6,
      responseTime: 30,
      specialization: t.general,
      phone: "+91-9876543214"
    }
  ];

  const handleSubmit = async () => {
    if (!selectedASHA) {
      toast.error("Please select an ASHA worker first");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Show success toast
    toast.success(t.success, {
      description: t.successMessage,
      duration: 4000,
    });

    // Auto-navigate back after 3 seconds
    setTimeout(() => {
      onBack();
    }, 3000);
  };

  const handleCall = (phone: string) => {
    // In a real app, this would initiate a phone call
    toast.success("Calling ASHA Worker...", {
      description: `Dialing ${phone}`,
      duration: 3000,
    });
  };

  // Show success screen if submitted
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-cyan-50 flex items-center justify-center p-4">
        <Card className="p-8 text-center max-w-md w-full">
          <div className="mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">{t.success}</h2>
            <p className="text-gray-600">{t.successMessage}</p>
          </div>
          <Button 
            onClick={onBack}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600"
          >
            Continue
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-cyan-50 relative overflow-hidden">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-emerald-600" />
              <h1 className="font-bold text-lg text-gray-800">{t.title}</h1>
            </div>
          </div>
          <LanguageToggle 
            currentLanguage={language} 
            onLanguageChange={onLanguageChange} 
          />
        </div>
      </div>

      <div className="p-4 space-y-6 relative z-10">
        {/* Emergency Contact */}
        <Card className="p-4 bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-full">
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-red-800">{t.emergency24}</h4>
              <p className="text-sm text-red-700">{t.hotlineNumber}</p>
            </div>
            <Button 
              size="sm" 
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => handleCall(t.hotlineNumber)}
            >
              <Phone className="h-4 w-4 mr-1" />
              {t.callNow}
            </Button>
          </div>
        </Card>

        {/* Nearby ASHA Workers */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-5 w-5 text-emerald-600" />
            <h2 className="font-semibold text-gray-800">{t.nearbyASHA}</h2>
          </div>
          
          <div className="space-y-3">
            {ashaWorkers.map((asha) => (
              <div 
                key={asha.id}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedASHA === asha.id 
                    ? 'border-emerald-500 bg-emerald-50' 
                    : 'border-gray-200 bg-gray-50 hover:border-emerald-300'
                }`}
                onClick={() => setSelectedASHA(asha.id)}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-emerald-100 text-emerald-700">
                      {asha.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-gray-800">{asha.name}</h3>
                      <div className="flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${
                          asha.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                        }`}></div>
                        <Badge 
                          variant={
                            asha.availability === 'available' ? 'outline' : 
                            asha.availability === 'busy' ? 'secondary' : 
                            'destructive'
                          }
                          className="text-xs"
                        >
                          {asha.availability === 'available' ? t.available :
                           asha.availability === 'busy' ? t.busy : t.offline}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {asha.distance} {t.distance}
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="h-3 w-3" />
                        {asha.specialization}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs text-gray-600 mt-1">
                      <span>{asha.experience} {t.experience}</span>
                      <span>{t.responseTime}{asha.responseTime} {t.minutes}</span>
                    </div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="text-emerald-600 border-emerald-300 hover:bg-emerald-50"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCall(asha.phone);
                    }}
                  >
                    <Phone className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Contact Form */}
        {selectedASHA && (
          <Card className="p-6 bg-white/90 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle className="h-5 w-5 text-blue-600" />
              <h2 className="font-semibold text-gray-800">Contact Form</h2>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contactMethod" className="text-gray-700">{t.contactMethod}</Label>
                  <Select>
                    <SelectTrigger className="mt-2 bg-gray-50 border-gray-200">
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="call">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          {t.phoneCall}
                        </div>
                      </SelectItem>
                      <SelectItem value="message">
                        <div className="flex items-center gap-2">
                          <MessageCircle className="h-4 w-4" />
                          {t.textMessage}
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="urgency" className="text-gray-700">{t.urgency}</Label>
                  <Select>
                    <SelectTrigger className="mt-2 bg-gray-50 border-gray-200">
                      <SelectValue placeholder="Select urgency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">
                        <Badge variant="outline" className="text-green-700 border-green-300">
                          {t.low}
                        </Badge>
                      </SelectItem>
                      <SelectItem value="medium">
                        <Badge variant="outline" className="text-yellow-700 border-yellow-300">
                          {t.medium}
                        </Badge>
                      </SelectItem>
                      <SelectItem value="high">
                        <Badge variant="outline" className="text-orange-700 border-orange-300">
                          {t.high}
                        </Badge>
                      </SelectItem>
                      <SelectItem value="critical">
                        <Badge variant="destructive">
                          {t.critical}
                        </Badge>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="requestType" className="text-gray-700">{t.requestType}</Label>
                <Select>
                  <SelectTrigger className="mt-2 bg-gray-50 border-gray-200">
                    <SelectValue placeholder="Select request type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="consultation">{t.consultation}</SelectItem>
                    <SelectItem value="homeVisit">{t.homeVisit}</SelectItem>
                    <SelectItem value="referral">{t.referral}</SelectItem>
                    <SelectItem value="emergency">{t.emergency}</SelectItem>
                    <SelectItem value="supplies">{t.supplies}</SelectItem>
                    <SelectItem value="followUp">{t.followUp}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="message" className="text-gray-700">{t.message}</Label>
                <Textarea 
                  id="message"
                  placeholder={t.messagePlaceholder}
                  className="mt-2 bg-gray-50 border-gray-200 min-h-[100px]"
                />
              </div>
              
              {/* Patient Details */}
              <div className="border-t pt-4">
                <h3 className="font-medium text-gray-800 mb-3">{t.patientDetails}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="patientId" className="text-sm text-gray-700">{t.patientId}</Label>
                    <Input 
                      id="patientId"
                      placeholder="P001234"
                      className="mt-1 bg-gray-50 border-gray-200"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="patientName" className="text-sm text-gray-700">{t.patientName}</Label>
                    <Input 
                      id="patientName"
                      placeholder="Patient name"
                      className="mt-1 bg-gray-50 border-gray-200"
                    />
                  </div>
                </div>
                
                <div className="mt-3">
                  <Label htmlFor="condition" className="text-sm text-gray-700">{t.condition}</Label>
                  <Input 
                    id="condition"
                    placeholder="Brief description of medical condition"
                    className="mt-1 bg-gray-50 border-gray-200"
                  />
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Submit Button */}
        {selectedASHA && (
          <Button 
            className="w-full h-14 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold text-lg"
            size="lg"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                {t.sending}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Send className="h-5 w-5" />
                {t.sendRequest}
              </div>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}