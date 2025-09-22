import React from "react";
import { ArrowLeft, Upload, FileText, Camera, User, Calendar, Activity, TestTube, Heart, Thermometer, FileImage, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { toast } from "sonner@2.0.3";

interface MedicalDataUploadProps {
  onBack: () => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    title: "Upload Medical Data",
    patientInfo: "Patient Information",
    patientId: "Patient ID",
    patientName: "Patient Name",
    age: "Age",
    gender: "Gender",
    male: "Male",
    female: "Female",
    other: "Other",
    visitDate: "Visit Date",
    medicalDetails: "Medical Details",
    diagnosis: "Diagnosis",
    symptoms: "Symptoms",
    vitals: "Vital Signs",
    bloodPressure: "Blood Pressure (mmHg)",
    heartRate: "Heart Rate (bpm)",
    temperature: "Temperature (°C)",
    weight: "Weight (kg)",
    height: "Height (cm)",
    labResults: "Laboratory Results",
    testType: "Test Type",
    testResult: "Test Result",
    bloodTest: "Blood Test",
    urineTest: "Urine Test",
    stoolTest: "Stool Test",
    waterQualityTest: "Water Quality Test",
    xrayTest: "X-Ray",
    prescription: "Prescription & Treatment",
    medications: "Prescribed Medications",
    treatment: "Treatment Plan",
    followUp: "Follow-up Required",
    yes: "Yes",
    no: "No",
    followUpDate: "Follow-up Date",
    attachments: "Medical Attachments",
    uploadPrescription: "Upload Prescription",
    uploadLabReport: "Upload Lab Report",
    uploadXray: "Upload X-Ray",
    uploadPhoto: "Upload Photo",
    specialNotes: "Special Notes & Observations",
    notesPlaceholder: "Any special observations, allergies, or important notes...",
    ashaReferral: "ASHA Worker Referral",
    referToASHA: "Refer to ASHA Worker",
    referralReason: "Referral Reason",
    urgency: "Urgency Level",
    low: "Low",
    medium: "Medium",
    high: "High",
    critical: "Critical",
    submit: "Submit Medical Data",
    submitting: "Uploading...",
    success: "✅ Medical Data Uploaded Successfully!",
    successMessage: "Patient medical data has been uploaded and shared with the health system.",
    selectGender: "Select gender...",
    selectTest: "Select test type...",
    selectUrgency: "Select urgency level...",
    enterValue: "Enter value...",
    normal: "Normal",
    abnormal: "Abnormal",
    pending: "Pending"
  },
  hi: {
    title: "चिकित्सा डेटा अपलोड करें",
    patientInfo: "मरीज़ की जानकारी",
    patientId: "मरीज़ ID",
    patientName: "मरीज़ का नाम",
    age: "उम्र",
    gender: "लिंग",
    male: "पुरुष",
    female: "महिला",
    other: "अन्य",
    visitDate: "मुलाकात की तारीख",
    medicalDetails: "चिकित्सा विवरण",
    diagnosis: "निदान",
    symptoms: "लक्षण",
    vitals: "महत्वपूर्ण संकेत",
    bloodPressure: "रक्तचाप (mmHg)",
    heartRate: "दिल की दर (bpm)",
    temperature: "तापमान (°C)",
    weight: "वजन (kg)",
    height: "लंबाई (cm)",
    labResults: "प्रयोगशाला परिणाम",
    testType: "परीक्षण प्रकार",
    testResult: "परीक्षण परिणाम",
    bloodTest: "रक्त परीक्षण",
    urineTest: "मूत्र परीक्षण",
    stoolTest: "मल परीक्षण",
    waterQualityTest: "पानी गुणवत्ता परीक्षण",
    xrayTest: "एक्स-रे",
    prescription: "नुस्खा और उपचार",
    medications: "निर्धारित दवाएं",
    treatment: "उपचार योजना",
    followUp: "फॉलो-अप आवश्यक",
    yes: "हां",
    no: "नहीं",
    followUpDate: "फॉलो-अप तारीख",
    attachments: "चिकित्सा संलग्नक",
    uploadPrescription: "नुस्खा अपलोड करें",
    uploadLabReport: "प्रयोगशाला रिपोर्ट अपलोड करें",
    uploadXray: "एक्स-रे अपलोड करें",
    uploadPhoto: "फोटो अपलोड करें",
    specialNotes: "विशेष नोट्स और टिप्पणियां",
    notesPlaceholder: "कोई विशेष टिप्पणी, एलर्जी, या महत्वपूर्ण नोट्स...",
    ashaReferral: "आशा कार्यकर्ता रेफरल",
    referToASHA: "आशा कार्यकर्ता को भेजें",
    referralReason: "रेफरल कारण",
    urgency: "तात्कालिकता स्तर",
    low: "कम",
    medium: "मध्यम",
    high: "उच्च",
    critical: "गंभीर",
    submit: "चिकित्सा डेटा भेजें",
    submitting: "अपलोड हो रहा है...",
    success: "✅ चिकित्सा डेटा सफलतापूर्वक अपलोड!",
    successMessage: "मरीज़ का चिकित्सा डेटा अपलोड हो गया है और स्वास्थ्य प्रणाली के साथ साझा कर दिया गया है।",
    selectGender: "लिंग चुनें...",
    selectTest: "परीक्षण प्रकार चुनें...",
    selectUrgency: "तात्कालिकता स्तर चुनें...",
    enterValue: "मान दर्ज करें...",
    normal: "सामान्य",
    abnormal: "असामान्य",
    pending: "लंबित"
  },
  as: {
    title: "চিকিৎসা ডেটা আপলোড কৰক",
    patientInfo: "ৰোগীৰ তথ্য",
    patientId: "ৰোগী ID",
    patientName: "ৰোগীৰ নাম",
    age: "বয়স",
    gender: "ল��ঙ্গ",
    male: "পুৰুষ",
    female: "মহিলা",
    other: "অন্যান্য",
    visitDate: "সাক্ষাতৰ তাৰিখ",
    medicalDetails: "চিকিৎসা বিৱৰণ",
    diagnosis: "ৰোগ নিৰ্ণয়",
    symptoms: "লক্ষণ",
    vitals: "প্ৰাণ সংকেত",
    bloodPressure: "ৰক্তচাপ (mmHg)",
    heartRate: "হৃদস্পন্দনৰ হাৰ (bpm)",
    temperature: "উষ্ণতা (°C)",
    weight: "ওজন (kg)",
    height: "উচ্চতা (cm)",
    labResults: "পৰীক্ষাগাৰৰ ফলাফল",
    testType: "পৰীক্ষাৰ প্ৰকাৰ",
    testResult: "পৰীক্ষাৰ ফলাফল",
    bloodTest: "তেজৰ পৰীক্ষা",
    urineTest: "প্ৰস্ৰাৱৰ পৰীক্ষা",
    stoolTest: "মলৰ পৰীক্ষা",
    waterQualityTest: "পানীৰ গুণগত মান পৰীক্ষা",
    xrayTest: "এক্স-ৰে",
    prescription: "দৰব আৰু চিকিৎসা",
    medications: "নিৰ্ধাৰিত দৰব",
    treatment: "চিকিৎসা পৰিকল্পনা",
    followUp: "ফলো-আপ প্ৰয়োজন",
    yes: "হয়",
    no: "নহয়",
    followUpDate: "ফলো-আপৰ তাৰিখ",
    attachments: "চিকিৎসা সংযুক্তি",
    uploadPrescription: "দৰব আপলোড কৰক",
    uploadLabReport: "পৰীক্ষাগাৰৰ ৰিপোৰ্ট আপলোড কৰক",
    uploadXray: "এক্স-ৰে আপলোড কৰক",
    uploadPhoto: "ফটো আপলোড কৰক",
    specialNotes: "বিশেষ টোকা আৰু পৰ্যবেক্ষণ",
    notesPlaceholder: "কোনো বিশেষ পৰ্যবেক্ষণ, এলাৰ্জি, বা গুৰুত্বপূৰ্ণ টোকা...",
    ashaReferral: "আশা কৰ্মী ৰেফাৰেল",
    referToASHA: "আশা কৰ্মীৰ ওচৰত পঠিয়াওক",
    referralReason: "ৰেফাৰেলৰ কাৰণ",
    urgency: "জৰুৰীতাৰ স্তৰ",
    low: "কম",
    medium: "মধ্যম",
    high: "উচ্চ",
    critical: "গুৰুতৰ",
    submit: "চিকিৎসা ডেটা জমা দিয়ক",
    submitting: "আপলোড হৈছে...",
    success: "✅ চিকিৎসা ডেটা সফলভাৱে আপলোড!",
    successMessage: "ৰোগীৰ চিকিৎসা ডেটা আপলোড হৈছে আৰু স্বাস্থ্য ব্যৱস্থাৰ সৈতে ভাগ কৰা হৈছে।",
    selectGender: "লিঙ্গ বাছনি কৰক...",
    selectTest: "পৰীক্ষাৰ প্ৰকাৰ বাছনি কৰক...",
    selectUrgency: "জৰুৰীতাৰ স্তৰ বাছনি কৰক...",
    enterValue: "মান দিয়ক...",
    normal: "স্বাভাৱিক",
    abnormal: "অস্বাভাৱিক",
    pending: "বিচাৰাধীন"
  },
  lus: {
    title: "Damilotu data upload rawh",
    patientInfo: "Damilotu chanchin",
    patientId: "Damilotu ID",
    patientName: "Damilotu hming",
    age: "Kum",
    gender: "Hmeichhia/Pasaltha",
    male: "Pasaltha",
    female: "Hmeichhia",
    other: "Dang",
    visitDate: "Enkawl ni",
    medicalDetails: "Damilotu chanchin kimchang",
    diagnosis: "Natna hriat",
    symptoms: "Natna tilang",
    vitals: "Nunphung pawimawh",
    bloodPressure: "Thisen tipung (mmHg)",
    heartRate: "Thinlung tih (bpm)",
    temperature: "Lumna (°C)",
    weight: "Rit (kg)",
    height: "Sang (cm)",
    labResults: "Laboratory result",
    testType: "Enchhin chi",
    testResult: "Enchhin result",
    bloodTest: "Thisen enchhin",
    urineTest: "Tuifinriat enchhin",
    stoolTest: "Ek enchhin",
    waterQualityTest: "Tui tha enchhin",
    xrayTest: "X-Ray",
    prescription: "Damdawi leh enkawlna",
    medications: "Damdawi pe",
    treatment: "Enkawlna ruahmanna",
    followUp: "Zui leh enchhin ngai",
    yes: "Awm",
    no: "Awm lo",
    followUpDate: "Zui leh enchhin ni",
    attachments: "Damilotu thuziak dah tel",
    uploadPrescription: "Damdawi ziak upload rawh",
    uploadLabReport: "Laboratory report upload rawh",
    uploadXray: "X-Ray upload rawh",
    uploadPhoto: "Photo upload rawh",
    specialNotes: "Thuziak bik leh enchian",
    notesPlaceholder: "Enchian bik, allergy, a bikhawm thuziak...",
    ashaReferral: "ASHA thawkte thawn",
    referToASHA: "ASHA thawkte hnena thawn rawh",
    referralReason: "Thawn chhan",
    urgency: "Rang taka tih tur zawng",
    low: "Tlem",
    medium: "Karlai",
    high: "Sang",
    critical: "Hlauhawm hle",
    submit: "Damilotu data thawn rawh",
    submitting: "Upload mek...",
    success: "✅ Damilotu data hlawhtling takin upload!",
    successMessage: "Damilotu data upload leh hriselna system-ah share a ni.",
    selectGender: "Hmeichhia/Pasaltha thlang rawh...",
    selectTest: "Enchhin chi thlang rawh...",
    selectUrgency: "Rang taka tih tur zawng thlang rawh...",
    enterValue: "Chhui ziak rawh...",
    normal: "Uluk",
    abnormal: "Uluk lo",
    pending: "Nghak mek"
  }
};

export default function MedicalDataUpload({ onBack, language, onLanguageChange }: MedicalDataUploadProps) {
  const t = translations[language as keyof typeof translations] || translations.en;
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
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

  // Show success screen if submitted
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-emerald-50 flex items-center justify-center p-4">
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
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-600"
          >
            Continue
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-emerald-50 relative overflow-hidden">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-blue-600" />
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
        {/* Patient Information */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <User className="h-5 w-5 text-blue-600" />
            <h2 className="font-semibold text-gray-800">{t.patientInfo}</h2>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            <div>
              <Label htmlFor="patientId" className="text-gray-700">{t.patientId}</Label>
              <Input 
                id="patientId"
                placeholder="P001234"
                className="mt-2 bg-gray-50 border-gray-200"
              />
            </div>
            
            <div>
              <Label htmlFor="patientName" className="text-gray-700">{t.patientName}</Label>
              <Input 
                id="patientName"
                placeholder="Full name"
                className="mt-2 bg-gray-50 border-gray-200"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="age" className="text-gray-700">{t.age}</Label>
                <Input 
                  id="age"
                  type="number"
                  placeholder="25"
                  className="mt-2 bg-gray-50 border-gray-200"
                />
              </div>
              
              <div>
                <Label htmlFor="gender" className="text-gray-700">{t.gender}</Label>
                <Select>
                  <SelectTrigger className="mt-2 bg-gray-50 border-gray-200">
                    <SelectValue placeholder={t.selectGender} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">{t.male}</SelectItem>
                    <SelectItem value="female">{t.female}</SelectItem>
                    <SelectItem value="other">{t.other}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label htmlFor="visitDate" className="text-gray-700">{t.visitDate}</Label>
              <Input 
                id="visitDate"
                type="date"
                className="mt-2 bg-gray-50 border-gray-200"
              />
            </div>
          </div>
        </Card>

        {/* Medical Details */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <Heart className="h-5 w-5 text-red-600" />
            <h2 className="font-semibold text-gray-800">{t.medicalDetails}</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="diagnosis" className="text-gray-700">{t.diagnosis}</Label>
              <Input 
                id="diagnosis"
                placeholder="Primary diagnosis"
                className="mt-2 bg-gray-50 border-gray-200"
              />
            </div>
            
            <div>
              <Label htmlFor="symptoms" className="text-gray-700">{t.symptoms}</Label>
              <Textarea 
                id="symptoms"
                placeholder="Patient symptoms and complaints..."
                className="mt-2 bg-gray-50 border-gray-200 min-h-[80px]"
              />
            </div>
          </div>
        </Card>

        {/* Vital Signs */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-5 w-5 text-green-600" />
            <h2 className="font-semibold text-gray-800">{t.vitals}</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="bloodPressure" className="text-sm text-gray-700">{t.bloodPressure}</Label>
              <Input 
                id="bloodPressure"
                placeholder="120/80"
                className="mt-1 bg-gray-50 border-gray-200"
              />
            </div>
            
            <div>
              <Label htmlFor="heartRate" className="text-sm text-gray-700">{t.heartRate}</Label>
              <Input 
                id="heartRate"
                type="number"
                placeholder="72"
                className="mt-1 bg-gray-50 border-gray-200"
              />
            </div>
            
            <div>
              <Label htmlFor="temperature" className="text-sm text-gray-700">{t.temperature}</Label>
              <Input 
                id="temperature"
                type="number"
                step="0.1"
                placeholder="98.6"
                className="mt-1 bg-gray-50 border-gray-200"
              />
            </div>
            
            <div>
              <Label htmlFor="weight" className="text-sm text-gray-700">{t.weight}</Label>
              <Input 
                id="weight"
                type="number"
                placeholder="65"
                className="mt-1 bg-gray-50 border-gray-200"
              />
            </div>
          </div>
        </Card>

        {/* Laboratory Results */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <TestTube className="h-5 w-5 text-purple-600" />
            <h2 className="font-semibold text-gray-800">{t.labResults}</h2>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="testType" className="text-gray-700">{t.testType}</Label>
                <Select>
                  <SelectTrigger className="mt-2 bg-gray-50 border-gray-200">
                    <SelectValue placeholder={t.selectTest} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="blood">{t.bloodTest}</SelectItem>
                    <SelectItem value="urine">{t.urineTest}</SelectItem>
                    <SelectItem value="stool">{t.stoolTest}</SelectItem>
                    <SelectItem value="water">{t.waterQualityTest}</SelectItem>
                    <SelectItem value="xray">{t.xrayTest}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="testResult" className="text-gray-700">{t.testResult}</Label>
                <Select>
                  <SelectTrigger className="mt-2 bg-gray-50 border-gray-200">
                    <SelectValue placeholder="Result" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        {t.normal}
                      </div>
                    </SelectItem>
                    <SelectItem value="abnormal">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        {t.abnormal}
                      </div>
                    </SelectItem>
                    <SelectItem value="pending">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        {t.pending}
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </Card>

        {/* Medical Attachments */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <FileImage className="h-5 w-5 text-orange-600" />
            <h2 className="font-semibold text-gray-800">{t.attachments}</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-20 border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50">
              <div className="flex flex-col items-center gap-1">
                <FileText className="h-5 w-5 text-blue-600" />
                <span className="text-xs">{t.uploadPrescription}</span>
              </div>
            </Button>
            
            <Button variant="outline" className="h-20 border-2 border-dashed border-gray-300 hover:border-purple-400 hover:bg-purple-50">
              <div className="flex flex-col items-center gap-1">
                <TestTube className="h-5 w-5 text-purple-600" />
                <span className="text-xs">{t.uploadLabReport}</span>
              </div>
            </Button>
            
            <Button variant="outline" className="h-20 border-2 border-dashed border-gray-300 hover:border-green-400 hover:bg-green-50">
              <div className="flex flex-col items-center gap-1">
                <Activity className="h-5 w-5 text-green-600" />
                <span className="text-xs">{t.uploadXray}</span>
              </div>
            </Button>
            
            <Button variant="outline" className="h-20 border-2 border-dashed border-gray-300 hover:border-orange-400 hover:bg-orange-50">
              <div className="flex flex-col items-center gap-1">
                <Camera className="h-5 w-5 text-orange-600" />
                <span className="text-xs">{t.uploadPhoto}</span>
              </div>
            </Button>
          </div>
        </Card>

        {/* ASHA Referral */}
        <Card className="p-6 bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="h-5 w-5 text-emerald-600" />
            <h2 className="font-semibold text-gray-800">{t.ashaReferral}</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <input type="checkbox" id="referToASHA" className="rounded border-emerald-300" />
              <Label htmlFor="referToASHA" className="text-gray-700">{t.referToASHA}</Label>
            </div>
            
            <div>
              <Label htmlFor="referralReason" className="text-gray-700">{t.referralReason}</Label>
              <Textarea 
                id="referralReason"
                placeholder="Reason for ASHA worker referral..."
                className="mt-2 bg-white border-emerald-200 min-h-[60px]"
              />
            </div>
            
            <div>
              <Label htmlFor="urgency" className="text-gray-700">{t.urgency}</Label>
              <Select>
                <SelectTrigger className="mt-2 bg-white border-emerald-200">
                  <SelectValue placeholder={t.selectUrgency} />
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
        </Card>

        {/* Special Notes */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="h-5 w-5 text-gray-600" />
            <h2 className="font-semibold text-gray-800">{t.specialNotes}</h2>
          </div>
          
          <Textarea 
            placeholder={t.notesPlaceholder}
            className="bg-gray-50 border-gray-200 min-h-[100px]"
          />
        </Card>

        {/* Submit Button */}
        <Button 
          className="w-full h-14 bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white font-semibold text-lg"
          size="lg"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              {t.submitting}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              {t.submit}
            </div>
          )}
        </Button>
      </div>
    </div>
  );
}