import { ArrowLeft, TestTube, Droplets, Camera, MapPin, Beaker } from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";

interface WaterQualityEntryProps {
  onBack: () => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    title: "Water Quality Data Entry",
    waterSource: "Water Source",
    handpump: "Handpump",
    well: "Well", 
    tap: "Tap Water",
    river: "River/Stream",
    testParameters: "Test Parameters",
    ph: "pH Level",
    turbidity: "Turbidity (NTU)",
    ecoli: "E. coli Test",
    chlorine: "Chlorine Residual (mg/L)",
    photo: "Photo Evidence",
    takePhoto: "Take Photo",
    location: "Test Location",
    gpsDetected: "GPS Location Detected",
    submit: "Submit Test Data",
    positive: "Positive",
    negative: "Negative",
    pending: "Pending",
    selectSource: "Select water source...",
    selectResult: "Select result...",
    enterUnit: "Enter"
  },
  hi: {
    title: "पानी गुणवत्ता डेटा प्रविष्टि",
    waterSource: "पानी का स्रोत",
    handpump: "हैंडपंप",
    well: "कुआं",
    tap: "नल का पानी",
    river: "नदी/धारा",
    testParameters: "परीक्षण पैरामीटर",
    ph: "pH स्तर",
    turbidity: "टर्बिडिटी (NTU)",
    ecoli: "E. coli परीक्षण",
    chlorine: "क्लोरीन अवशेष (mg/L)",
    photo: "फोटो प्रमाण",
    takePhoto: "फोटो लें",
    location: "परीक्षण स्थान",
    gpsDetected: "GPS स्थान मिल गया",
    submit: "परीक्षण डेटा भेजें",
    positive: "सकारात्मक",
    negative: "नकारात्मक", 
    pending: "लंबित",
    selectSource: "पानी का स्रोत चुनें...",
    selectResult: "परिणाम चुनें...",
    enterUnit: "दर्ज करें"
  },
  as: {
    title: "পানী গুণগত মান তথ্য প্ৰৱিষ্টি",
    waterSource: "পানীৰ উৎস",
    handpump: "হেণ্ডপাম্প",
    well: "কুঁৱা",
    tap: "টেপৰ পানী",
    river: "নদী/সোঁত",
    testParameters: "পৰীক্ষাৰ পেৰামিটাৰ",
    ph: "pH স্তৰ",
    turbidity: "টাৰ্বিডিটি (NTU)",
    ecoli: "E. coli পৰীক্ষা",
    chlorine: "ক্লৰিন অৱশিষ্ট (mg/L)",
    photo: "ফটো প্ৰমাণ",
    takePhoto: "ফটো লওক",
    location: "পৰীক্ষাৰ স্থান",
    gpsDetected: "GPS অৱস্থান পোৱা গৈছে",
    submit: "পৰীক্ষাৰ তথ্য জমা দিয়ক",
    positive: "ইতিবাচক",
    negative: "নেতিবাচক",
    pending: "বিচাৰাধীন",
    selectSource: "পানীৰ উৎস বাছনি কৰক...",
    selectResult: "ফলাফল বাছনি কৰক...",
    enterUnit: "দিয়ক"
  },
  lus: {
    title: "Tui tha dan data ziak dan",
    waterSource: "Tui lak hmun",
    handpump: "Kut pump",
    well: "Tuikhur",
    tap: "Tap tui",
    river: "Lui/Luipui",
    testParameters: "Enchhin parameters",
    ph: "pH level",
    turbidity: "Turbidity (NTU)",
    ecoli: "E. coli enchhin",
    chlorine: "Chlorine residual (mg/L)",
    photo: "Photo finfiahna",
    takePhoto: "Photo la rawh",
    location: "Enchhin hmun",
    gpsDetected: "GPS hmun hmuh",
    submit: "Enchhin data thawn rawh",
    positive: "Positive",
    negative: "Negative",
    pending: "Nghak mek",
    selectSource: "Tui lak hmun thlang rawh...",
    selectResult: "Result thlang rawh...",
    enterUnit: "Ziak rawh"
  }
};

export default function WaterQualityEntry({ onBack, language, onLanguageChange }: WaterQualityEntryProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

  const waterSources = [
    { value: 'handpump', label: t.handpump, icon: '🚰' },
    { value: 'well', label: t.well, icon: '🕳️' },
    { value: 'tap', label: t.tap, icon: '🚿' },
    { value: 'river', label: t.river, icon: '🌊' }
  ];

  const testParameters = [
    { id: 'ph', label: t.ph, unit: 'pH', range: '6.5-8.5', color: 'text-blue-600' },
    { id: 'turbidity', label: t.turbidity, unit: 'NTU', range: '<5', color: 'text-amber-600' },
    { id: 'chlorine', label: t.chlorine, unit: 'mg/L', range: '0.2-0.5', color: 'text-green-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-emerald-50 relative overflow-hidden">
      {/* Water-themed background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-cyan-300 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border-4 border-blue-300 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 border-4 border-emerald-300 rounded-full"></div>
      </div>

      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <TestTube className="h-5 w-5 text-cyan-600" />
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
        {/* Water Source Selection */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <Droplets className="h-5 w-5 text-cyan-600" />
            <h2 className="font-semibold text-gray-800">{t.waterSource}</h2>
          </div>
          
          <Select>
            <SelectTrigger className="bg-gray-50 border-gray-200">
              <SelectValue placeholder={t.selectSource} />
            </SelectTrigger>
            <SelectContent>
              {waterSources.map((source) => (
                <SelectItem key={source.value} value={source.value}>
                  <div className="flex items-center gap-2">
                    <span>{source.icon}</span>
                    {source.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Card>

        {/* Test Parameters */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <Beaker className="h-5 w-5 text-emerald-600" />
            <h2 className="font-semibold text-gray-800">{t.testParameters}</h2>
          </div>
          
          <div className="space-y-4">
            {testParameters.map((param) => (
              <div key={param.id} className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor={param.id} className={`font-medium ${param.color}`}>
                    {param.label}
                  </Label>
                  <Badge variant="outline" className="text-xs">
                    Normal: {param.range}
                  </Badge>
                </div>
                <Input 
                  id={param.id}
                  type="number"
                  step="0.1"
                  placeholder={`${t.enterUnit} ${param.unit}`}
                  className="bg-gray-50 border-gray-200"
                />
              </div>
            ))}

            {/* E. coli Test */}
            <div className="space-y-2">
              <Label className="font-medium text-red-600">{t.ecoli}</Label>
              <Select>
                <SelectTrigger className="bg-gray-50 border-gray-200">
                  <SelectValue placeholder={t.selectResult} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="negative">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      {t.negative}
                    </div>
                  </SelectItem>
                  <SelectItem value="positive">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      {t.positive}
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
        </Card>

        {/* Photo Upload */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <Camera className="h-5 w-5 text-orange-600" />
            <h2 className="font-semibold text-gray-800">{t.photo}</h2>
          </div>
          
          <Button 
            variant="outline" 
            className="w-full h-20 border-2 border-dashed border-gray-300 hover:border-orange-400 hover:bg-orange-50 text-gray-600 hover:text-orange-600"
          >
            <div className="flex flex-col items-center gap-2">
              <Camera className="h-8 w-8" />
              <span>{t.takePhoto}</span>
            </div>
          </Button>
        </Card>

        {/* Location */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm">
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

        {/* Submit Button */}
        <Button 
          className="w-full h-14 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold text-lg"
          size="lg"
        >
          {t.submit}
        </Button>
      </div>
    </div>
  );
}