import React from "react";
import { ArrowLeft, MapPin, User, Calendar, ThermometerSun, Droplets as DropletsIcon, XCircle, AlertCircle, FileText, CheckCircle, Loader2, Zap, Brain, Shield, Home, Clock, Plane } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import LanguageToggle from "./LanguageToggle";
import { toast } from "sonner@2.0.3";

interface ReportSymptomsProps {
  onBack: () => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    title: "Report Patient Symptoms",
    patientInfo: "Patient Information",
    age: "Age",
    gender: "Gender",
    male: "Male",
    female: "Female",
    other: "Other",
    symptoms: "Symptoms Checklist",
    diarrhea: "Diarrhea",
    typhoidFever: "Typhoid Fever",
    headacheMalaise: "Headache and Malaise",
    muscleAchesFatigue: "Muscle Aches and Fatigue",
    hepatitisA: "Hepatitis A",
    nauseaVomiting: "Nausea and Vomiting",
    otherSymptoms: "Other Symptoms",
    otherSymptomsPlaceholder: "Please describe other symptoms...",
    severity: "Severity",
    mild: "Mild",
    moderate: "Moderate",
    severe: "Severe",
    selectSeverity: "Select severity...",
    waterSource: "Water Source Information",
    primaryWaterSource: "Primary Water Source",
    waterStorageMethod: "Water Storage Method",
    wellWater: "Well Water",
    pondWater: "Pond Water",
    riverWater: "River Water",
    tubewellWater: "Tubewell Water",
    tapWater: "Tap Water",
    rainwaterHarvesting: "Rainwater Harvesting",
    plasticContainer: "Plastic Container",
    clayPot: "Clay Pot",
    metalContainer: "Metal Container",
    openTank: "Open Tank",
    closedTank: "Closed Tank",
    recentHealthEvents: "Recent Health Events",
    priorWaterborneDisease: "Any waterborne disease in household (past 2 weeks)?",
    recentTravel: "Any recent travel outside village?",
    yes: "Yes",
    no: "No",
    notes: "Additional Notes",
    location: "Location",
    gpsDetected: "GPS Location Detected",
    submit: "Submit Report",
    submitting: "Submitting...",
    success: "✅ Report Submitted Successfully!",
    successMessage: "Patient symptoms have been recorded and reported to the health system.",
    notesPlaceholder: "Any additional symptoms or observations...",
    selectGender: "Select gender...",
    selectWaterSource: "Select water source...",
    selectStorageMethod: "Select storage method..."
  },
  hi: {
    title: "रोगी के लक्षण दर्ज करें",
    patientInfo: "रोगी की जानकारी",
    age: "उम्र",
    gender: "लिंग",
    male: "पुरुष",
    female: "महिला",
    other: "अन्य",
    symptoms: "लक्षणों की जाँच सूची",
    diarrhea: "दस्त",
    typhoidFever: "टायफाइड बुखार",
    headacheMalaise: "सिरदर्द और बेचैनी",
    muscleAchesFatigue: "मांसपेशियों में दर्द और थकान",
    hepatitisA: "हेपेटाइटिस A",
    nauseaVomiting: "मतली और उल्टी",
    otherSymptoms: "अन्य लक्षण",
    otherSymptomsPlaceholder: "कृपया अन्य लक्षणों का वर्णन करें...",
    severity: "गंभीरता",
    mild: "हल्का",
    moderate: "मध्यम",
    severe: "गंभीर",
    selectSeverity: "गंभीरता चुनें...",
    waterSource: "पानी के स्रोत की जानकारी",
    primaryWaterSource: "मुख्य पानी का स्रोत",
    waterStorageMethod: "पानी भंडारण का तरीका",
    wellWater: "कुआं",
    pondWater: "तालाब का पानी",
    riverWater: "नदी का पानी",
    tubewellWater: "ट्यूबवेल",
    tapWater: "नल का पानी",
    rainwaterHarvesting: "बारिश का पानी",
    plasticContainer: "प्लास्टिक कंटेनर",
    clayPot: "मिट्टी का बर्तन",
    metalContainer: "धातु का कंटेनर",
    openTank: "खुला टैंक",
    closedTank: "बंद टैंक",
    recentHealthEvents: "हाल की स्वास्थ्य घटनाएं",
    priorWaterborneDisease: "घर में कोई पानी से होने वाली बीमारी (पिछले 2 सप्ताह में)?",
    recentTravel: "हाल में गांव के बाहर कोई यात्रा?",
    yes: "हां",
    no: "नहीं",
    notes: "अतिरिक्त नोट्स",
    location: "स्थान",
    gpsDetected: "GPS स्थान मिल गया",
    submit: "रिपोर्ट भेजें",
    submitting: "भेजा जा रहा है...",
    success: "✅ रिपोर्ट सफलतापूर्वक भेजी गई!",
    successMessage: "रोगी के लक्षण दर्ज कर स्वास्थ्य प्रणाली में भेज दिए गए हैं।",
    notesPlaceholder: "कोई अतिरिक्त लक्षण या टिप्पणी...",
    selectGender: "लिंग चुनें...",
    selectWaterSource: "पानी का स्रोत चुनें...",
    selectStorageMethod: "भंडारण का तरीका चुनें..."
  },
  as: {
    title: "ৰোগীৰ লক্ষণ সংগ্ৰহ কৰক",
    patientInfo: "ৰোগীৰ তথ্য",
    age: "বয়স",
    gender: "লিঙ্গ",
    male: "পুৰুষ",
    female: "মহিলা",
    other: "অন্যান্য",
    symptoms: "লক্ষণৰ পৰীক্ষা তালিকা",
    diarrhea: "ডায়ৰিয়া",
    typhoidFever: "টাইফয়েড জ্বৰ",
    headacheMalaise: "মূৰৰ বিষ আৰু অস্বস্তি",
    muscleAchesFatigue: "পেশীৰ বিষ আৰু ক্লান্তি",
    hepatitisA: "হেপাটাইটিস এ",
    nauseaVomiting: "বমি বমি ভাব আৰু বমি",
    otherSymptoms: "অন্যান্য লক্ষণ",
    otherSymptomsPlaceholder: "অন্যান্য লক্ষণৰ বৰ্ণনা দিয়ক...",
    severity: "গুৰুত্ব",
    mild: "লঘু",
    moderate: "মধ্যম",
    severe: "গুৰুতৰ",
    selectSeverity: "গুৰুত্ব বাছনি কৰক...",
    waterSource: "পানীৰ উৎসৰ তথ্য",
    primaryWaterSource: "মুখ্য পানীৰ উৎস",
    waterStorageMethod: "পানী সংৰক্ষণৰ পদ্ধতি",
    wellWater: "নলীনাদৰ পানী",
    pondWater: "পুখুৰীৰ পানী",
    riverWater: "নদীৰ পানী",
    tubewellWater: "নলকূপৰ পানী",
    tapWater: "টেপৰ পানী",
    rainwaterHarvesting: "বৰষুণৰ পানী সংগ্ৰহ",
    plasticContainer: "প্লাষ্টিকৰ পাত্ৰ",
    clayPot: "মাটিৰ পাত্ৰ",
    metalContainer: "ধাতুৰ পাত্ৰ",
    openTank: "খোলা টেংক",
    closedTank: "বন্ধ টেংক",
    recentHealthEvents: "শেহতীয়া স্বাস্থ্য ঘটনা",
    priorWaterborneDisease: "ঘৰত কোনো পানীজনিত ৰোগ (যোৱা ২ সপ্তাহত)?",
    recentTravel: "গাঁৱৰ বাহিৰে শেহতীয়া যাত্ৰা?",
    yes: "হয়",
    no: "নহয়",
    notes: "অতিৰিক্ত টোকা",
    location: "স্থান",
    gpsDetected: "GPS অৱস্থান পোৱা গৈছে",
    submit: "প্ৰতিবেদন জমা দিয়ক",
    submitting: "জমা দিয়া হৈছে...",
    success: "✅ প্ৰতিবেদন সফলভাৱে জমা দিয়া হ'ল!",
    successMessage: "ৰোগীৰ লক্ষণ ৰেকৰ্ড কৰি স্বাস্থ্য ব্যৱস্থাত পঠোৱা হৈছে।",
    notesPlaceholder: "কোনো অতিৰিক্ত লক্ষণ বা পৰ্যবেক্ষণ...",
    selectGender: "লিঙ্গ বাছনি কৰক...",
    selectWaterSource: "পানীৰ উৎস বাছনি কৰক...",
    selectStorageMethod: "সংৰক্ষণ পদ্ধতি বাছনি কৰক..."
  },
  lus: {
    title: "Damilotu natna tilang ziak rawh",
    patientInfo: "Damilotu chanchin",
    age: "Kum",
    gender: "Hmeichhia/Pasaltha",
    male: "Pasaltha",
    female: "Hmeichhia",
    other: "A dang",
    symptoms: "Natna tilang enfiah dan",
    diarrhea: "Ek",
    typhoidFever: "Typhoid khuang",
    headacheMalaise: "Lu na leh hahna",
    muscleAchesFatigue: "Taksa na leh hahna",
    hepatitisA: "Hepatitis A",
    nauseaVomiting: "Luat duh leh luat",
    otherSymptoms: "Natna dang",
    otherSymptomsPlaceholder: "Natna dang sawi rawh...",
    severity: "Nasa zawng",
    mild: "Tlem",
    moderate: "Karlaiah",
    severe: "Nasa hle",
    selectSeverity: "Nasa zawng thlang rawh...",
    waterSource: "Tui hmun chanchin",
    primaryWaterSource: "Tui hmun ber",
    waterStorageMethod: "Tui dahkhawm dan",
    wellWater: "Tuikul tui",
    pondWater: "Tuihnai tui",
    riverWater: "Tuipui tui",
    tubewellWater: "Tubewell tui",
    tapWater: "Tap tui",
    rainwaterHarvesting: "Ruahtui dahkhawm",
    plasticContainer: "Plastic thil dahkhawm",
    clayPot: "Leitha bel",
    metalContainer: "Metal thil dahkhawm",
    openTank: "Tank inhawng",
    closedTank: "Tank khar",
    recentHealthEvents: "Tun lai hriselna thil thleng",
    priorWaterborneDisease: "In chhunga tui natna awm em (vawikhat 2 chhung)?",
    recentTravel: "Khua pawn kalsan awm em?",
    yes: "Awm",
    no: "Awm lo",
    notes: "Thuziak belh",
    location: "Hmun",
    gpsDetected: "GPS hmun hmuh",
    submit: "Report thawn rawh",
    submitting: "Thawn mek...",
    success: "✅ Report hlawhtling takin thawn a ni!",
    successMessage: "Damilotu natna tilang record leh hriselna system-ah thawn a ni.",
    notesPlaceholder: "Natna tilang emaw, en chian emaw dang...",
    selectGender: "Hmeichhia/Pasaltha thlang rawh...",
    selectWaterSource: "Tui hmun thlang rawh...",
    selectStorageMethod: "Dahkhawm dan thlang rawh..."
  }
};

export default function ReportSymptoms({ onBack, language, onLanguageChange }: ReportSymptomsProps) {
  const t = translations[language as keyof typeof translations] || translations.en;
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [selectedSymptoms, setSelectedSymptoms] = React.useState<string[]>([]);
  const [otherSymptomsText, setOtherSymptomsText] = React.useState("");
  const [symptomSeverities, setSymptomSeverities] = React.useState<Record<string, string>>({});
  const [primaryWaterSource, setPrimaryWaterSource] = React.useState("");
  const [waterStorageMethod, setWaterStorageMethod] = React.useState("");
  const [priorWaterborneDisease, setPriorWaterborneDisease] = React.useState("");
  const [recentTravel, setRecentTravel] = React.useState("");

  const handleSubmit = async () => {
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

  // Show success screen if submitted
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-cyan-50 flex items-center justify-center p-4">
        <Card className="p-8 text-center max-w-md w-full">
          <div className="mb-6">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-12 w-12 text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">{t.success}</h2>
            <p className="text-gray-600">{t.successMessage}</p>
          </div>
          <Button 
            onClick={onBack}
            className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600"
          >
            Continue
          </Button>
        </Card>
      </div>
    );
  }

  const symptoms = [
    { id: 'diarrhea', label: t.diarrhea, icon: DropletsIcon, color: 'text-blue-600' },
    { id: 'typhoidFever', label: t.typhoidFever, icon: ThermometerSun, color: 'text-red-600' },
    { id: 'headacheMalaise', label: t.headacheMalaise, icon: Brain, color: 'text-purple-600' },
    { id: 'muscleAchesFatigue', label: t.muscleAchesFatigue, icon: Zap, color: 'text-orange-600' },
    { id: 'hepatitisA', label: t.hepatitisA, icon: AlertCircle, color: 'text-yellow-600' },
    { id: 'nauseaVomiting', label: t.nauseaVomiting, icon: XCircle, color: 'text-green-600' },
    { id: 'otherSymptoms', label: t.otherSymptoms, icon: FileText, color: 'text-gray-600' }
  ];

  const handleSymptomChange = (symptomId: string, checked: boolean) => {
    if (checked) {
      setSelectedSymptoms(prev => [...prev, symptomId]);
    } else {
      setSelectedSymptoms(prev => prev.filter(id => id !== symptomId));
      // Clear other symptoms text and severity if symptom is unchecked
      if (symptomId === 'otherSymptoms') {
        setOtherSymptomsText("");
      }
      // Remove severity for unchecked symptom
      setSymptomSeverities(prev => {
        const newSeverities = { ...prev };
        delete newSeverities[symptomId];
        return newSeverities;
      });
    }
  };

  const handleSeverityChange = (symptomId: string, severity: string) => {
    setSymptomSeverities(prev => ({
      ...prev,
      [symptomId]: severity
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-emerald-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="font-bold text-lg text-gray-800">{t.title}</h1>
          </div>
          <LanguageToggle 
            currentLanguage={language} 
            onLanguageChange={onLanguageChange} 
          />
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Patient Information */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <User className="h-5 w-5 text-emerald-600" />
            <h2 className="font-semibold text-gray-800">{t.patientInfo}</h2>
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
        </Card>

        {/* Symptoms */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="h-5 w-5 text-orange-600" />
            <h2 className="font-semibold text-gray-800">{t.symptoms}</h2>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {symptoms.map((symptom) => {
              const IconComponent = symptom.icon;
              const isChecked = selectedSymptoms.includes(symptom.id);
              return (
                <div key={symptom.id} className="space-y-3">
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                    <Checkbox 
                      id={symptom.id} 
                      checked={isChecked}
                      onCheckedChange={(checked) => handleSymptomChange(symptom.id, checked as boolean)}
                      className="data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500" 
                    />
                    <div className="flex items-center gap-3 flex-1">
                      <IconComponent className={`h-6 w-6 ${symptom.color}`} />
                      <Label htmlFor={symptom.id} className="font-medium text-gray-700 cursor-pointer">
                        {symptom.label}
                      </Label>
                    </div>
                  </div>
                  
                  {/* Show severity selector when symptom is selected */}
                  {isChecked && (
                    <div className="ml-4 pl-4 border-l-2 border-emerald-300">
                      <Label className="text-sm font-medium text-gray-700 mb-2 block">{t.severity}</Label>
                      <Select onValueChange={(value) => handleSeverityChange(symptom.id, value)}>
                        <SelectTrigger className="bg-white border-gray-300 text-sm">
                          <SelectValue placeholder={t.selectSeverity} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mild">{t.mild}</SelectItem>
                          <SelectItem value="moderate">{t.moderate}</SelectItem>
                          <SelectItem value="severe">{t.severe}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                  
                  {/* Show text area for "Other symptoms" when selected */}
                  {symptom.id === 'otherSymptoms' && isChecked && (
                    <div className="ml-4 pl-4 border-l-2 border-gray-300 mt-3">
                      <Textarea 
                        placeholder={t.otherSymptomsPlaceholder}
                        value={otherSymptomsText}
                        onChange={(e) => setOtherSymptomsText(e.target.value)}
                        className="bg-white border-gray-300 min-h-[80px] text-sm"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Water Source Information */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <DropletsIcon className="h-5 w-5 text-cyan-600" />
            <h2 className="font-semibold text-gray-800">{t.waterSource}</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="primaryWaterSource" className="text-gray-700">{t.primaryWaterSource}</Label>
              <Select onValueChange={setPrimaryWaterSource}>
                <SelectTrigger className="mt-2 bg-gray-50 border-gray-200">
                  <SelectValue placeholder={t.selectWaterSource} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="well">{t.wellWater}</SelectItem>
                  <SelectItem value="pond">{t.pondWater}</SelectItem>
                  <SelectItem value="river">{t.riverWater}</SelectItem>
                  <SelectItem value="tubewell">{t.tubewellWater}</SelectItem>
                  <SelectItem value="tap">{t.tapWater}</SelectItem>
                  <SelectItem value="rainwater">{t.rainwaterHarvesting}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="waterStorageMethod" className="text-gray-700">{t.waterStorageMethod}</Label>
              <Select onValueChange={setWaterStorageMethod}>
                <SelectTrigger className="mt-2 bg-gray-50 border-gray-200">
                  <SelectValue placeholder={t.selectStorageMethod} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="plastic">{t.plasticContainer}</SelectItem>
                  <SelectItem value="clay">{t.clayPot}</SelectItem>
                  <SelectItem value="metal">{t.metalContainer}</SelectItem>
                  <SelectItem value="openTank">{t.openTank}</SelectItem>
                  <SelectItem value="closedTank">{t.closedTank}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Recent Health Events */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-orange-600" />
            <h2 className="font-semibold text-gray-800">{t.recentHealthEvents}</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <Label className="text-gray-700 block mb-3">{t.priorWaterborneDisease}</Label>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="priorDisease-yes"
                    checked={priorWaterborneDisease === "yes"}
                    onCheckedChange={(checked) => setPriorWaterborneDisease(checked ? "yes" : "")}
                    className="data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                  />
                  <Label htmlFor="priorDisease-yes" className="text-gray-700 cursor-pointer">{t.yes}</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="priorDisease-no"
                    checked={priorWaterborneDisease === "no"}
                    onCheckedChange={(checked) => setPriorWaterborneDisease(checked ? "no" : "")}
                    className="data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                  />
                  <Label htmlFor="priorDisease-no" className="text-gray-700 cursor-pointer">{t.no}</Label>
                </div>
              </div>
            </div>
            
            <div>
              <Label className="text-gray-700 block mb-3">{t.recentTravel}</Label>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="recentTravel-yes"
                    checked={recentTravel === "yes"}
                    onCheckedChange={(checked) => setRecentTravel(checked ? "yes" : "")}
                    className="data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                  />
                  <Label htmlFor="recentTravel-yes" className="text-gray-700 cursor-pointer">{t.yes}</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="recentTravel-no"
                    checked={recentTravel === "no"}
                    onCheckedChange={(checked) => setRecentTravel(checked ? "no" : "")}
                    className="data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                  />
                  <Label htmlFor="recentTravel-no" className="text-gray-700 cursor-pointer">{t.no}</Label>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Location */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="h-5 w-5 text-cyan-600" />
            <h2 className="font-semibold text-gray-800">{t.location}</h2>
          </div>
          
          <div className="flex items-center gap-2 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
            <MapPin className="h-5 w-5 text-emerald-600" />
            <div>
              <Badge variant="outline" className="text-emerald-700 border-emerald-300">
                {t.gpsDetected}
              </Badge>
              <p className="text-sm text-emerald-700 mt-1">
                Lat: 25.6751, Long: 91.8933
              </p>
            </div>
          </div>
        </Card>

        {/* Notes */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="h-5 w-5 text-gray-600" />
            <h2 className="font-semibold text-gray-800">{t.notes}</h2>
          </div>
          
          <Textarea 
            placeholder={t.notesPlaceholder}
            className="bg-gray-50 border-gray-200 min-h-[100px]"
          />
        </Card>

        {/* Submit Button */}
        <Button 
          className="w-full h-14 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold text-lg"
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
            t.submit
          )}
        </Button>
      </div>
    </div>
  );
}