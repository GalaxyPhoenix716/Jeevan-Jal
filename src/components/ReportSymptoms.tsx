import { ArrowLeft, MapPin, User, Calendar, ThermometerSun, Droplets as DropletsIcon, XCircle, AlertCircle, FileText } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import LanguageToggle from "./LanguageToggle";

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
    fever: "Fever",
    vomiting: "Vomiting", 
    jaundice: "Jaundice",
    otherSymptom: "Other Symptoms",
    notes: "Additional Notes",
    location: "Location",
    gpsDetected: "GPS Location Detected",
    submit: "Submit Report",
    notesPlaceholder: "Any additional symptoms or observations...",
    selectGender: "Select gender..."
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
    fever: "बुखार",
    vomiting: "उल्टी",
    jaundice: "पीलिया",
    otherSymptom: "अन्य लक्षण",
    notes: "अतिरिक्त नोट्स",
    location: "स्थान",
    gpsDetected: "GPS स्थान मिल गया",
    submit: "रिपोर्ट भेजें",
    notesPlaceholder: "कोई अतिरिक्त लक्षण या टिप्पणी...",
    selectGender: "लिंग चुनें..."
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
    fever: "জ্বৰ",
    vomiting: "বমি",
    jaundice: "জণ্ডিচ",
    otherSymptom: "অন্যান্য লক্ষণ",
    notes: "অতিৰিক্ত টোকা",
    location: "স্থান",
    gpsDetected: "GPS অৱস্থান পোৱা গৈছে",
    submit: "প্ৰতিবেদন জমা দিয়ক",
    notesPlaceholder: "কোনো অতিৰিক্ত লক্ষণ বা পৰ্যবেক্ষণ...",
    selectGender: "লিঙ্গ বাছনি কৰক..."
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
    fever: "Khuang",
    vomiting: "Luat",
    jaundice: "Hnasen",
    otherSymptom: "Natna dang",
    notes: "Thuziak belh",
    location: "Hmun",
    gpsDetected: "GPS hmun hmuh",
    submit: "Report thawn rawh",
    notesPlaceholder: "Natna tilang emaw, en chian emaw dang...",
    selectGender: "Hmeichhia/Pasaltha thlang rawh..."
  }
};

export default function ReportSymptoms({ onBack, language, onLanguageChange }: ReportSymptomsProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

  const symptoms = [
    { id: 'diarrhea', label: t.diarrhea, icon: DropletsIcon, color: 'text-blue-600' },
    { id: 'fever', label: t.fever, icon: ThermometerSun, color: 'text-red-600' },
    { id: 'vomiting', label: t.vomiting, icon: XCircle, color: 'text-orange-600' },
    { id: 'jaundice', label: t.jaundice, icon: AlertCircle, color: 'text-yellow-600' },
    { id: 'other', label: t.otherSymptom, icon: FileText, color: 'text-gray-600' }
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
              return (
                <div key={symptom.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                  <Checkbox id={symptom.id} className="data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500" />
                  <div className="flex items-center gap-3 flex-1">
                    <IconComponent className={`h-6 w-6 ${symptom.color}`} />
                    <Label htmlFor={symptom.id} className="font-medium text-gray-700 cursor-pointer">
                      {symptom.label}
                    </Label>
                  </div>
                </div>
              );
            })}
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
        >
          {t.submit}
        </Button>
      </div>
    </div>
  );
}