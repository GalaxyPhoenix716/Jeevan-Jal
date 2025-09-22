import React from "react";
import { ArrowLeft, TestTube, Droplets, Camera, MapPin, Beaker, CheckCircle, Loader2, Brain, AlertTriangle, Megaphone } from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { toast } from "sonner@2.0.3";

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
    testParameters: "Water Test Parameters",
    dissolvedOxygen: "Dissolved Oxygen (mg/L)",
    ph: "pH Level",
    temperature: "Temperature (°C)",
    nitrate: "Nitrate (mg/L)",
    aiAnalysis: "AI Analysis Results",
    fecalColiform: "Fecal Coliform Prediction",
    totalColiform: "Total Coliform Prediction",
    riskLevel: "Contamination Risk Level",
    analyzingWater: "Analyzing water parameters with AI...",
    reportToOfficials: "Report to Health Officials",
    reportingToOfficials: "Reporting to Health Department...",
    reportSuccess: "✅ Alert Sent to Health Department!",
    reportSuccessMessage: "High-risk water contamination has been reported to local health authorities. They will take immediate action.",
    criticalAlert: "Critical Contamination Alert",
    immediateAction: "This water source requires immediate attention from health authorities.",
    photo: "Photo Evidence",
    takePhoto: "Take Photo",
    location: "Test Location",
    gpsDetected: "GPS Location Detected",
    submit: "Submit Test Data",
    submitting: "Submitting...",
    success: "✅ Water Test Data Submitted!",
    successMessage: "Water quality test results have been recorded and uploaded to the system.",
    positive: "Positive",
    negative: "Negative",
    pending: "Pending",
    selectSource: "Select water source...",
    selectResult: "Select result...",
    enterUnit: "Enter",
    safe: "Safe",
    warning: "Warning", 
    danger: "Danger",
    lowRisk: "Low Risk",
    mediumRisk: "Medium Risk",
    highRisk: "High Risk"
  },
  hi: {
    title: "पानी गुणवत्ता डेटा प्रविष्टि",
    waterSource: "पानी का स्रोत",
    handpump: "हैंडपंप",
    well: "कुआं",
    tap: "नल का पानी",
    river: "नदी/धारा",
    testParameters: "पानी परीक्षण पैरामीटर",
    dissolvedOxygen: "घुलित ऑक्सीजन (mg/L)",
    ph: "pH स्तर",
    temperature: "तापमान (°C)",
    nitrate: "नाइट्रेट (mg/L)",
    aiAnalysis: "AI विश्लेषण परिणाम",
    fecalColiform: "फीकल कॉलिफॉर्म पूर्वानुमान",
    totalColiform: "कुल कॉलिफॉर्म पूर्वानुमान",
    riskLevel: "संदूषण जोखिम स्तर",
    analyzingWater: "AI के साथ पानी के पैरामीटर का विश्लेषण...",
    reportToOfficials: "स्वास्थ्य अधिकारियों को रिपोर्ट करें",
    reportingToOfficials: "स्वास्थ्य विभाग को रिपोर्ट की जा रही है...",
    reportSuccess: "✅ स्वास्थ्य विभाग को अलर्ट भेजा गया!",
    reportSuccessMessage: "उच्च जोखिम वाला पानी संदूषण स्थानीय स्वास्थ्य अधिकारियों को रिपोर्ट कर दिया गया है। वे तत्काल कार्रवाई करेंगे।",
    criticalAlert: "गंभीर संदूषण चेतावनी",
    immediateAction: "इस पानी के स्रोत पर स्वास्थ्य अधिकारियों का तत्काल ध्यान आवश्यक है।",
    photo: "फोटो प्रमाण",
    takePhoto: "फोटो लें",
    location: "परीक्षण स्थान",
    gpsDetected: "GPS स्थान मिल गया",
    submit: "परीक्षण डेटा भेजें",
    submitting: "भेजा जा रहा है...",
    success: "✅ पानी परीक्षण डेटा भेजा गया!",
    successMessage: "पानी गुणवत्ता परीक्षण परिणाम रिकॉर्ड होकर सिस्टम में अपलोड हो गए।",
    positive: "सकारात्मक",
    negative: "नकारात्मक", 
    pending: "लंबित",
    selectSource: "पानी का स्रोत चुनें...",
    selectResult: "परिणाम चुनें...",
    enterUnit: "दर्ज करें",
    safe: "सुरक्षित",
    warning: "चेतावनी",
    danger: "खतरा",
    lowRisk: "कम जोखिम",
    mediumRisk: "मध्यम जोखिम",
    highRisk: "उच्च जोखिम"
  },
  as: {
    title: "পানী গুণগত মান তথ্য প্ৰৱিষ্টি",
    waterSource: "পানীৰ উৎস",
    handpump: "হেণ্ডপাম্প",
    well: "কুঁৱা",
    tap: "টেপৰ পানী",
    river: "নদী/সোঁত",
    testParameters: "পানী পৰীক্ষাৰ পেৰামিটাৰ",
    dissolvedOxygen: "দ্ৰৱীভূত অক্সিজেন (mg/L)",
    ph: "pH স্তৰ",
    temperature: "উষ্ণতা (°C)",
    nitrate: "নাইট্ৰেট (mg/L)",
    aiAnalysis: "AI বিশ্লেষণৰ ফলাফল",
    fecalColiform: "ফিকেল কলিফৰ্ম পূৰ্বানুমান",
    totalColiform: "মুঠ কলিফৰ্ম পূৰ্বানুমান",
    riskLevel: "প্ৰদূষণ বিপদাশংকা স্তৰ",
    analyzingWater: "AI ৰ সৈতে পানীৰ পেৰামিটাৰ বিশ্লেষণ কৰা হৈছে...",
    reportToOfficials: "স্বাস্থ্য বিষয়াসকলক ৰিপৰ্ট কৰক",
    reportingToOfficials: "স্বাস্থ্য বিভাগক ৰিপৰ্ট কৰা হৈছে...",
    reportSuccess: "✅ স্বাস্থ্য বিভাগলৈ সতৰ্কবাণী পঠোৱা হ'ল!",
    reportSuccessMessage: "উচ্চ বিপদাশংকাৰ পানীৰ প্ৰদূষণ স্থানীয় স্বাস্থ্য বিষয়াসকলক ৰিপৰ্ট কৰা হৈছে। তেওঁলোকে তৎক্ষণাৎ ব্যৱস্থা ল'ব।",
    criticalAlert: "গুৰুতৰ প্ৰদূষণ সতৰ্কবাণী",
    immediateAction: "এই পানীৰ উৎসৰ ওপৰত স্বাস্থ্য বিষয়াসকলৰ তৎক্ষণাৎ মনোযোগৰ প্ৰয়োজন।",
    photo: "ফটো প্ৰমাণ",
    takePhoto: "ফটো লওক",
    location: "পৰীক্ষাৰ স্থান",
    gpsDetected: "GPS অৱস্থান পোৱা গৈছে",
    submit: "পৰীক্ষাৰ তথ্য জমা দিয়ক",
    submitting: "জমা দিয়া হৈছে...",
    success: "✅ পানী পৰীক্ষাৰ তথ্য জমা দিয়া হ'ল!",
    successMessage: "পানীৰ গুণগত মান পৰীক্ষাৰ ফলাফল ৰেকৰ্ড হৈ ছিষ্টেমত আপলোড হৈছে।",
    positive: "ইতিবাচক",
    negative: "নেতিবাচক",
    pending: "বিচাৰাধীন",
    selectSource: "পানীৰ উৎস বাছনি কৰক...",
    selectResult: "ফলাফল বাছনি কৰক...",
    enterUnit: "দিয়ক",
    safe: "নিৰাপদ",
    warning: "সতৰ্কতা",
    danger: "বিপদ",
    lowRisk: "কম বিপদাশংকা",
    mediumRisk: "মধ্যম বিপদাশংকা",
    highRisk: "উচ্চ বিপদাশংকা"
  },
  lus: {
    title: "Tui tha dan data ziak dan",
    waterSource: "Tui lak hmun",
    handpump: "Kut pump",
    well: "Tuikhur",
    tap: "Tap tui",
    river: "Lui/Luipui",
    testParameters: "Tui enchhin parameters",
    dissolvedOxygen: "Dissolved oxygen (mg/L)",
    ph: "pH level",
    temperature: "Lumna (°C)",
    nitrate: "Nitrate (mg/L)",
    aiAnalysis: "AI thlirna result",
    fecalColiform: "Fecal coliform hrilhfiah",
    totalColiform: "Total coliform hrilhfiah",
    riskLevel: "Bawlhhlawh hlauhawm level",
    analyzingWater: "AI hmang tui parameters enchhin mek...",
    reportToOfficials: "Hriselna upa te hnenah report rawh",
    reportingToOfficials: "Hriselna department ah report mek...",
    reportSuccess: "✅ Hriselna department ah alert thawn a ni!",
    reportSuccessMessage: "Tui bawlhhlawh sang tak local hriselna upa te hnenah report a ni tawh. An rang takin hmalakna an siam ang.",
    criticalAlert: "Tui bawlhhlawh hlauhawm alert",
    immediateAction: "He tui hi hriselna upa te rang takin en ngai a ni.",
    photo: "Photo finfiahna",
    takePhoto: "Photo la rawh",
    location: "Enchhin hmun",
    gpsDetected: "GPS hmun hmuh",
    submit: "Enchhin data thawn rawh",
    submitting: "Thawn mek...",
    success: "✅ Tui enchhin data thawn a ni!",
    successMessage: "Tui tha dan enchhin result record leh system-ah upload a ni.",
    positive: "Positive",
    negative: "Negative",
    pending: "Nghak mek",
    selectSource: "Tui lak hmun thlang rawh...",
    selectResult: "Result thlang rawh...",
    enterUnit: "Ziak rawh",
    safe: "Him",
    warning: "Vaukhanna",
    danger: "Hlauhawm",
    lowRisk: "Hlauhawm tlem",
    mediumRisk: "Hlauhawm karlai",
    highRisk: "Hlauhawm nasa"
  }
};

export default function WaterQualityEntry({ onBack, language, onLanguageChange }: WaterQualityEntryProps) {
  const t = translations[language as keyof typeof translations] || translations.en;
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [showAIResults, setShowAIResults] = React.useState(false);
  const [isReportingToOfficials, setIsReportingToOfficials] = React.useState(false);
  const [hasReportedToOfficials, setHasReportedToOfficials] = React.useState(false);
  
  // Water parameters
  const [dissolvedOxygen, setDissolvedOxygen] = React.useState("");
  const [pH, setPH] = React.useState("");
  const [temperature, setTemperature] = React.useState("");
  const [nitrate, setNitrate] = React.useState("");
  
  // AI Analysis Results
  const [aiResults, setAIResults] = React.useState({
    fecalColiform: "",
    totalColiform: "",
    riskLevel: "",
    severity: ""
  });

  const analyzeWithAI = async () => {
    if (!dissolvedOxygen || !pH || !temperature || !nitrate) {
      toast.error("Please fill in all water parameters first");
      return;
    }

    setIsAnalyzing(true);
    setHasReportedToOfficials(false); // Reset reporting state for new analysis
    
    try {
      // Simulate AI model prediction based on parameters
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock AI analysis based on parameter ranges
      const phVal = parseFloat(pH);
      const tempVal = parseFloat(temperature);
      const doVal = parseFloat(dissolvedOxygen);
      const nitrateVal = parseFloat(nitrate);
      
      let riskScore = 0;
      let severity = "Low";
      
      // Risk calculation logic (simplified)
      if (phVal < 6.5 || phVal > 8.5) riskScore += 2;
      if (tempVal > 25) riskScore += 1;
      if (doVal < 5) riskScore += 3;
      if (nitrateVal > 10) riskScore += 2;
      
      // Determine severity and predictions
      if (riskScore >= 5) {
        severity = "High";
        setAIResults({
          fecalColiform: "240-450 CFU/100ml",
          totalColiform: "1800-2500 CFU/100ml",
          riskLevel: "High Risk",
          severity: "High"
        });
      } else if (riskScore >= 3) {
        severity = "Medium";
        setAIResults({
          fecalColiform: "50-150 CFU/100ml",
          totalColiform: "500-1200 CFU/100ml",
          riskLevel: "Medium Risk",
          severity: "Medium"
        });
      } else {
        severity = "Low";
        setAIResults({
          fecalColiform: "0-10 CFU/100ml",
          totalColiform: "0-50 CFU/100ml",
          riskLevel: "Low Risk",
          severity: "Low"
        });
      }
      
      setShowAIResults(true);
      toast.success("AI Analysis Complete!", {
        description: `Contamination risk: ${severity}`,
        duration: 4000,
      });
      
    } catch (error) {
      toast.error("AI Analysis Failed", {
        description: "Please try again later",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reportToHealthOfficials = async () => {
    setIsReportingToOfficials(true);
    
    try {
      // Simulate API call to health department
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      setHasReportedToOfficials(true);
      
      toast.success(t.reportSuccess, {
        description: t.reportSuccessMessage,
        duration: 5000,
      });
      
    } catch (error) {
      toast.error("Failed to Report", {
        description: "Please try again or contact health officials directly",
      });
    } finally {
      setIsReportingToOfficials(false);
    }
  };

  const handleSubmit = async () => {
    if (!showAIResults) {
      toast.error("Please run AI analysis first");
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call with all data including AI results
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
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-emerald-50 flex items-center justify-center p-4">
        <Card className="p-8 text-center max-w-md w-full">
          <div className="mb-6">
            <div className="w-20 h-20 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-12 w-12 text-cyan-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">{t.success}</h2>
            <p className="text-gray-600">{t.successMessage}</p>
          </div>
          <Button 
            onClick={onBack}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600"
          >
            Continue
          </Button>
        </Card>
      </div>
    );
  }

  const waterSources = [
    { value: 'handpump', label: t.handpump, icon: '🚰' },
    { value: 'well', label: t.well, icon: '🕳️' },
    { value: 'tap', label: t.tap, icon: '🚿' },
    { value: 'river', label: t.river, icon: '🌊' }
  ];

  const testParameters = [
    { 
      id: 'dissolvedOxygen', 
      label: t.dissolvedOxygen, 
      unit: 'mg/L', 
      color: 'text-blue-600',
      value: dissolvedOxygen,
      onChange: setDissolvedOxygen 
    },
    { 
      id: 'ph', 
      label: t.ph, 
      unit: 'pH', 
      color: 'text-green-600',
      value: pH,
      onChange: setPH 
    },
    { 
      id: 'temperature', 
      label: t.temperature, 
      unit: '°C', 
      color: 'text-orange-600',
      value: temperature,
      onChange: setTemperature 
    },
    { 
      id: 'nitrate', 
      label: t.nitrate, 
      unit: 'mg/L', 
      color: 'text-purple-600',
      value: nitrate,
      onChange: setNitrate 
    }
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
                </div>
                <Input 
                  id={param.id}
                  type="number"
                  step="0.1"
                  value={param.value}
                  onChange={(e) => param.onChange(e.target.value)}
                  placeholder={`${t.enterUnit} ${param.unit}`}
                  className="bg-gray-50 border-gray-200"
                />
              </div>
            ))}

            {/* AI Analysis Button */}
            <div className="pt-4 border-t border-gray-200">
              <Button 
                onClick={analyzeWithAI}
                disabled={isAnalyzing || !dissolvedOxygen || !pH || !temperature || !nitrate}
                className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white"
              >
                {isAnalyzing ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t.analyzingWater}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Brain className="h-4 w-4" />
                    Run AI Analysis
                  </div>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* AI Analysis Results */}
        {showAIResults && (
          <Card className="p-6 bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="h-5 w-5 text-purple-600" />
              <h2 className="font-semibold text-gray-800">{t.aiAnalysis}</h2>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="flex justify-between items-center p-3 bg-white/70 rounded-lg">
                  <span className="font-medium text-gray-700">{t.fecalColiform}</span>
                  <Badge 
                    variant={aiResults.severity === "High" ? "destructive" : 
                           aiResults.severity === "Medium" ? "secondary" : "outline"}
                    className="font-medium"
                  >
                    {aiResults.fecalColiform}
                  </Badge>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-white/70 rounded-lg">
                  <span className="font-medium text-gray-700">{t.totalColiform}</span>
                  <Badge 
                    variant={aiResults.severity === "High" ? "destructive" : 
                           aiResults.severity === "Medium" ? "secondary" : "outline"}
                    className="font-medium"
                  >
                    {aiResults.totalColiform}
                  </Badge>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-white/70 rounded-lg">
                  <span className="font-medium text-gray-700">{t.riskLevel}</span>
                  <div className="flex items-center gap-2">
                    {aiResults.severity === "High" && <AlertTriangle className="h-4 w-4 text-red-500" />}
                    <Badge 
                      variant={aiResults.severity === "High" ? "destructive" : 
                             aiResults.severity === "Medium" ? "secondary" : "outline"}
                      className="font-medium"
                    >
                      {aiResults.riskLevel}
                    </Badge>
                  </div>
                </div>
              </div>
              
              {aiResults.severity === "High" && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-2 text-red-800 mb-2">
                    <AlertTriangle className="h-5 w-5" />
                    <span className="font-medium">{t.criticalAlert}</span>
                  </div>
                  <p className="text-sm text-red-700 mb-3">
                    {t.immediateAction}
                  </p>
                  <Button 
                    onClick={reportToHealthOfficials}
                    disabled={isReportingToOfficials || hasReportedToOfficials}
                    className={`w-full h-12 font-semibold text-white ${
                      hasReportedToOfficials 
                        ? 'bg-green-600 hover:bg-green-700' 
                        : 'bg-red-600 hover:bg-red-700'
                    }`}
                  >
                    {isReportingToOfficials ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {t.reportingToOfficials}
                      </div>
                    ) : hasReportedToOfficials ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" />
                        Alert Sent to Health Dept
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Megaphone className="h-4 w-4" />
                        {t.reportToOfficials}
                      </div>
                    )}
                  </Button>
                </div>
              )}
            </div>
          </Card>
        )}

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