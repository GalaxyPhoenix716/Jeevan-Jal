import React from "react";
import { ArrowLeft, Phone, User, MapPin, Shield, Users, Droplets, Building2, Eye, EyeOff, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import LanguageToggle from "./LanguageToggle";

interface RegistrationScreenProps {
  onBack: () => void;
  onRegister: (role: string, phone: string, name: string) => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    title: "Create Your Account",
    subtitle: "Join Jeevan Jal Community",
    phoneNumber: "Phone Number",
    phonePlaceholder: "+91 XXXXX XXXXX",
    fullName: "Full Name",
    namePlaceholder: "Enter your full name",
    userRole: "Your Role",
    selectRole: "Select your role...",
    location: "Location",
    locationPlaceholder: "Village/Area name",
    pin: "Create PIN",
    pinPlaceholder: "4-digit PIN",
    confirmPin: "Confirm PIN",
    confirmPinPlaceholder: "Re-enter PIN",
    register: "Create Account",
    alreadyHave: "Already have an account?",
    signIn: "Sign In",
    roles: {
      asha: "ASHA Worker",
      community: "Community Member",
      ranger: "Water Ranger",
      clinic: "Health Clinic"
    },
    roleDescriptions: {
      asha: "Record patient symptoms and health data",
      community: "Stay informed about community health",
      ranger: "Monitor and test water quality",
      clinic: "Upload medical data and contact ASHA workers"
    },
    phoneHelp: "We'll send a verification code to this number",
    pinHelp: "Choose a 4-digit PIN to secure your account",
    required: "This field is required"
  },
  hi: {
    title: "अपना खाता बनाएं",
    subtitle: "जीवन जल समुदाय में शामिल हों",
    phoneNumber: "फोन नंबर",
    phonePlaceholder: "+91 XXXXX XXXXX",
    fullName: "पूरा नाम",
    namePlaceholder: "अपना पूरा नाम दर्ज करें",
    userRole: "आपकी भूमिका",
    selectRole: "अपनी भूमिका चुनें...",
    location: "स्थान",
    locationPlaceholder: "गाँव/क्षेत्र का नाम",
    pin: "PIN बनाएं",
    pinPlaceholder: "4-अंकीय PIN",
    confirmPin: "PIN की पुष्टि करें",
    confirmPinPlaceholder: "PIN फिर से दर्ज करें",
    register: "खाता बनाएं",
    alreadyHave: "पहले से खाता है?",
    signIn: "साइन इन करें",
    roles: {
      asha: "आशा कार्यकर्ता",
      community: "समुदायिक सदस्य",
      ranger: "पानी रेंजर",
      clinic: "स्वास्थ्य क्लिनिक"
    },
    roleDescriptions: {
      asha: "रोगी के लक्षण और स्वास्थ्य डेटा रिकॉर्ड करें",
      community: "सामुदायिक स्वास्थ्य के बारे में जानकार रहें",
      ranger: "पानी की गुणवत्ता की निगरानी और परीक्षण करें",
      clinic: "चिकित्सा डेटा अपलोड करें और आशा कार्यकर्ताओं से संपर्क करें"
    },
    phoneHelp: "हम इस नंबर पर सत्यापन कोड भेजेंगे",
    pinHelp: "अपने खाते को सुरक्षित करने के लिए 4-अंकीय PIN चुनें",
    required: "यह फील्ड आवश्यक है"
  },
  as: {
    title: "আপোনাৰ একাউণ্ট সৃষ্টি কৰক",
    subtitle: "জীৱন জল সমাজত যোগদান কৰক",
    phoneNumber: "ফোন নম্বৰ",
    phonePlaceholder: "+91 XXXXX XXXXX",
    fullName: "সম্পূৰ্ণ নাম",
    namePlaceholder: "আপোনাৰ সম্পূৰ্ণ নাম দিয়ক",
    userRole: "আপোনাৰ ভূমিকা",
    selectRole: "আপোনাৰ ভূমিকা বাছনি কৰক...",
    location: "স্থান",
    locationPlaceholder: "গাঁও/অঞ্চলৰ নাম",
    pin: "PIN সৃষ্টি কৰক",
    pinPlaceholder: "৪-অংকৰ PIN",
    confirmPin: "PIN নিশ্চিত কৰক",
    confirmPinPlaceholder: "PIN পুনৰ দিয়ক",
    register: "একাউণ্ট সৃষ্টি কৰক",
    alreadyHave: "ইতিমধ্যে একাউণ্ট আছে?",
    signIn: "ছাইন ইন কৰক",
    roles: {
      asha: "আশা কৰ্মী",
      community: "সামাজিক সদস্য",
      ranger: "পানী ৰেঞ্জাৰ",
      clinic: "স্বাস্থ্য ক্লিনিক"
    },
    roleDescriptions: {
      asha: "ৰোগীৰ লক্ষণ আৰু স্বাস্থ্য তথ্য ৰেকৰ্ড কৰক",
      community: "সামাজিক স্বাস্থ্যৰ বিষয়ে অৱগত থাকক",
      ranger: "পানীৰ গুণগত মান নিৰীক্ষণ আৰু পৰীক্ষা কৰক",
      clinic: "চিকিৎসা তথ্য আপল'ড কৰক আৰু আশা কৰ্মীৰ সৈতে যোগাযোগ কৰক"
    },
    phoneHelp: "আমি এই নম্বৰত সত্যাপন কোড পঠাম",
    pinHelp: "আপোনাৰ একাউণ্ট সুৰক্ষিত কৰিবলৈ ৪-অংকৰ PIN বাছনি কৰক",
    required: "এই ক্ষেত্ৰটো আৱশ্যকীয়"
  },
  lus: {
    title: "I account siam rawh",
    subtitle: "Jeevan Jal khawtlangah tel rawh",
    phoneNumber: "Phone number",
    phonePlaceholder: "+91 XXXXX XXXXX",
    fullName: "Hming kim",
    namePlaceholder: "I hming kim ziak rawh",
    userRole: "I hna",
    selectRole: "I hna thlang rawh...",
    location: "Hmun",
    locationPlaceholder: "Khawtlang/kawng hming",
    pin: "PIN siam rawh",
    pinPlaceholder: "Digit 4 PIN",
    confirmPin: "PIN tihchian rawh",
    confirmPinPlaceholder: "PIN nawn ziak rawh",
    register: "Account siam rawh",
    alreadyHave: "Account nei tawh em?",
    signIn: "Sign in rawh",
    roles: {
      asha: "ASHA hna thawk tu",
      community: "Khawtlang mi",
      ranger: "Tui enkawl tu",
      clinic: "Hriselna clinic"
    },
    roleDescriptions: {
      asha: "Damilotu natna tilang leh hriselna data record rawh",
      community: "Khawtlang hriselna chungchang hriat reng rawh",
      ranger: "Tui tha dan enfiah leh enchhin rawh",
      clinic: "Medical data upload leh ASHA-te nena inbiak theih rawh"
    },
    phoneHelp: "He number-ah finfiahna code kan thawn ang",
    pinHelp: "I account him nan digit 4 PIN thlang rawh",
    required: "He field hi a tul a ni"
  }
};

export default function RegistrationScreen({ onBack, onRegister, language, onLanguageChange }: RegistrationScreenProps) {
  const t = translations[language as keyof typeof translations] || translations.en;
  const [formData, setFormData] = React.useState({
    phone: "",
    name: "",
    role: "",
    location: "",
    pin: "",
    confirmPin: ""
  });
  const [showPin, setShowPin] = React.useState(false);
  const [showConfirmPin, setShowConfirmPin] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.phone.trim()) newErrors.phone = t.required;
    if (!formData.name.trim()) newErrors.name = t.required;
    if (!formData.role) newErrors.role = t.required;
    if (!formData.location.trim()) newErrors.location = t.required;
    if (!formData.pin || formData.pin.length !== 4) newErrors.pin = "PIN must be 4 digits";
    if (formData.pin !== formData.confirmPin) newErrors.confirmPin = "PINs do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onRegister(formData.role, formData.phone, formData.name);
    }
  };

  const roles = [
    {
      value: "asha",
      label: t.roles.asha,
      description: t.roleDescriptions.asha,
      icon: Shield,
      color: "text-emerald-600"
    },
    {
      value: "community", 
      label: t.roles.community,
      description: t.roleDescriptions.community,
      icon: Users,
      color: "text-cyan-600"
    },
    {
      value: "ranger",
      label: t.roles.ranger,
      description: t.roleDescriptions.ranger,
      icon: Droplets,
      color: "text-blue-600"
    },
    {
      value: "clinic",
      label: t.roles.clinic,
      description: t.roleDescriptions.clinic,
      icon: Building2,
      color: "text-purple-600"
    }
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
            <div>
              <h1 className="font-bold text-gray-800">{t.title}</h1>
              <p className="text-sm text-gray-600">{t.subtitle}</p>
            </div>
          </div>
          <LanguageToggle 
            currentLanguage={language} 
            onLanguageChange={onLanguageChange} 
          />
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Form Card */}
        <Card className="p-6">
          <div className="space-y-6">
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
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className={`bg-gray-50 ${errors.phone ? 'border-red-500' : ''}`}
              />
              <p className="text-xs text-gray-500">{t.phoneHelp}</p>
              {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
            </div>

            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="h-4 w-4 text-emerald-600" />
                {t.fullName}
              </Label>
              <Input
                id="name"
                placeholder={t.namePlaceholder}
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className={`bg-gray-50 ${errors.name ? 'border-red-500' : ''}`}
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>

            {/* User Role */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-purple-600" />
                {t.userRole}
              </Label>
              <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)}>
                <SelectTrigger className={`bg-gray-50 ${errors.role ? 'border-red-500' : ''}`}>
                  <SelectValue placeholder={t.selectRole} />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => {
                    const IconComponent = role.icon;
                    return (
                      <SelectItem key={role.value} value={role.value}>
                        <div className="flex items-center gap-3 py-2">
                          <IconComponent className={`h-5 w-5 ${role.color}`} />
                          <div>
                            <div className="font-medium">{role.label}</div>
                            <div className="text-sm text-gray-500">{role.description}</div>
                          </div>
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
              {errors.role && <p className="text-xs text-red-500">{errors.role}</p>}
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location" className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange-600" />
                {t.location}
              </Label>
              <Input
                id="location"
                placeholder={t.locationPlaceholder}
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                className={`bg-gray-50 ${errors.location ? 'border-red-500' : ''}`}
              />
              {errors.location && <p className="text-xs text-red-500">{errors.location}</p>}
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
                  value={formData.pin}
                  onChange={(e) => handleInputChange("pin", e.target.value.replace(/\D/g, ''))}
                  className={`bg-gray-50 pr-10 ${errors.pin ? 'border-red-500' : ''}`}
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
              <p className="text-xs text-gray-500">{t.pinHelp}</p>
              {errors.pin && <p className="text-xs text-red-500">{errors.pin}</p>}
            </div>

            {/* Confirm PIN */}
            <div className="space-y-2">
              <Label htmlFor="confirmPin">{t.confirmPin}</Label>
              <div className="relative">
                <Input
                  id="confirmPin"
                  type={showConfirmPin ? "text" : "password"}
                  placeholder={t.confirmPinPlaceholder}
                  maxLength={4}
                  value={formData.confirmPin}
                  onChange={(e) => handleInputChange("confirmPin", e.target.value.replace(/\D/g, ''))}
                  className={`bg-gray-50 pr-10 ${errors.confirmPin ? 'border-red-500' : ''}`}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => setShowConfirmPin(!showConfirmPin)}
                >
                  {showConfirmPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              {formData.pin && formData.confirmPin && formData.pin === formData.confirmPin && (
                <div className="flex items-center gap-1 text-xs text-green-600">
                  <CheckCircle className="h-3 w-3" />
                  PINs match
                </div>
              )}
              {errors.confirmPin && <p className="text-xs text-red-500">{errors.confirmPin}</p>}
            </div>
          </div>
        </Card>

        {/* Submit Button */}
        <Button 
          onClick={handleSubmit}
          className="w-full h-12 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold"
          size="lg"
        >
          {t.register}
        </Button>

        {/* Sign In Link */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            {t.alreadyHave}{" "}
            <Button variant="link" className="p-0 h-auto text-cyan-600" onClick={onBack}>
              {t.signIn}
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
}