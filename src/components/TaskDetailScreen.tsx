import { ArrowLeft, MapPin, Clock, AlertCircle, CheckCircle, Camera, Play, Pause, RotateCcw } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import LanguageToggle from "./LanguageToggle";

interface TaskDetailScreenProps {
  taskId?: string;
  onBack: () => void;
  onNavigate: (screen: string, taskId?: string) => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    taskDetails: "Task Details",
    dueToday: "Due Today",
    overdue: "Overdue", 
    location: "Location",
    instructions: "Step-by-Step Instructions",
    materials: "Materials Needed",
    safetyNote: "Safety Note",
    startTask: "Start Task",
    markInProgress: "Mark In Progress",
    completeTask: "Complete Task",
    updateTask: "Update Progress",
    estimatedTime: "Estimated Time",
    priority: "Priority",
    urgent: "Urgent",
    high: "High",
    medium: "Medium",
    low: "Low",
    tasks: {
      "chlorinate-001": {
        title: "Chlorinate Village Well",
        description: "Add chlorine tablets to main water source to ensure safe drinking water for the community",
        location: "Riverside Village - Main Well (Near Community Center)",
        estimatedTime: "45 minutes",
        priority: "urgent",
        materials: [
          "Chlorine tablets (2-3 tablets)",
          "Water testing strips",
          "Protective gloves", 
          "Measuring cup",
          "Recording sheet"
        ],
        instructions: [
          "Put on protective gloves before handling chlorine",
          "Test current water quality using testing strips",
          "Calculate required chlorine based on well capacity",
          "Add chlorine tablets slowly to avoid splashing",
          "Stir water gently with clean stick for 2 minutes",
          "Wait 30 minutes for chlorine to dissolve completely",
          "Test water again to confirm proper chlorine levels",
          "Record all measurements and observations"
        ],
        safetyNote: "Always wear gloves when handling chlorine. Ensure proper ventilation around the well area."
      },
      "water-test-002": {
        title: "Test Handpump Water Quality",
        description: "Collect water samples and test for pH levels, chlorine content, and bacterial contamination",
        location: "Hill View Settlement - Community Handpump",
        estimatedTime: "30 minutes",
        priority: "high",
        materials: [
          "Water sample bottles (sterile)",
          "pH testing kit",
          "Chlorine testing strips",
          "Thermometer",
          "Labels and marker",
          "Data collection form"
        ],
        instructions: [
          "Clean handpump handle and spout with disinfectant",
          "Pump water for 2-3 minutes to flush old water",
          "Collect water sample in sterile bottle",
          "Test pH level using testing kit",
          "Check chlorine residual with test strips", 
          "Measure water temperature",
          "Label sample with location, date, and time",
          "Complete data collection form",
          "Store samples properly for transport"
        ],
        safetyNote: "Use only sterile containers for water samples. Wash hands thoroughly before and after testing."
      }
    }
  },
  hi: {
    taskDetails: "कार्य विवरण",
    dueToday: "आज तक",
    overdue: "समय सीमा समाप्त",
    location: "स्थान",
    instructions: "चरणबद्ध निर्देश",
    materials: "आवश्यक सामग्री",
    safetyNote: "सुरक्षा सूचना",
    startTask: "कार्य शुरू करें",
    markInProgress: "प्रगति में चिह्नित करें",
    completeTask: "कार्य पूरा करें",
    updateTask: "प्रगति अपडेट करें",
    estimatedTime: "अनुमानित समय",
    priority: "प्राथमिकता",
    urgent: "तत्काल",
    high: "उच्च",
    medium: "मध्यम",
    low: "कम",
    tasks: {
      "chlorinate-001": {
        title: "गाँव के कुएं में क्लोरीन डालें",
        description: "समुदाय के लिए सुरक्षित पेयजल सुनिश्चित करने हेतु मुख्य जल स्रोत में क्लोरीन टैबलेट डालें",
        location: "रिवरसाइड गांव - मुख्य कुआं (कम्युनिटी सेंटर के पास)",
        estimatedTime: "45 मिनट",
        priority: "urgent",
        materials: [
          "क्लोरीन टैबलेट (2-3 टैबलेट)",
          "पानी परीक्षण पट्टियां",
          "सुरक्षात्मक दस्ताने",
          "मापने का कप",
          "रिकॉर्डिंग शीट"
        ],
        instructions: [
          "क्लोरीन संभालने से पहले सुरक्षात्मक दस्ताने पहनें",
          "परीक्षण पट्टियों का उपयोग करके वर्तमान जल गुणवत्ता का परीक्षण करें",
          "कुएं की क्षमता के आधार पर आवश्यक क्लोरीन की गणना करें",
          "छींटे से बचने के लिए क्लोरीन टैबलेट धीरे-धीरे डालें",
          "साफ छड़ी से 2 मिनट तक पानी को धीरे से हिलाएं",
          "क्लोरीन के पूरी तरह घुलने के लिए 30 मिनट प्रतीक्षा करें",
          "उचित क्लोरीन स्तर की पुष्टि के लिए पानी का फिर से परीक्षण करें",
          "सभी माप और अवलोकन रिकॉर्ड करें"
        ],
        safetyNote: "क्लोरीन संभालते समय हमेशा दस्ताने पहनें। कुएं के क्षेत्र के चारों ओर उचित वेंटिलेशन सुनिश्चित करें।"
      }
    }
  },
  as: {
    taskDetails: "কামৰ বিৱৰণ",
    dueToday: "আজিলৈকে", 
    overdue: "সময় উকলি গৈছে",
    location: "স্থান",
    instructions: "খোজে খোজে নিৰ্দেশনা",
    materials: "প্ৰয়োজনীয় সামগ্ৰী",
    safetyNote: "সুৰক্ষা জাননী",
    startTask: "কাম আৰম্ভ কৰক",
    markInProgress: "চলি থকা বুলি চিহ্নিত কৰক",
    completeTask: "কাম সম্পূৰ্ণ কৰক",
    updateTask: "অগ্ৰগতি আপডেট কৰক",
    estimatedTime: "অনুমানিক সময়",
    priority: "অগ্ৰাধিকাৰ",
    urgent: "জৰুৰী",
    high: "উচ্চ",
    medium: "মধ্যম", 
    low: "কম"
  },
  lus: {
    taskDetails: "Hna chipchiarna",
    dueToday: "Nimin thleng",
    overdue: "Hun liam tawh", 
    location: "Hmun",
    instructions: "Engemtin tih dan tur",
    materials: "Mamawh thil",
    safetyNote: "Himna thurawn",
    startTask: "Hna tan rawh",
    markInProgress: "Tihchhun mek tih rawh",
    completeTask: "Hna tihfel rawh",
    updateTask: "Kalkawng thar rawh",
    estimatedTime: "Chhut dan hun",
    priority: "Paih pawimawh dan",
    urgent: "Rang tak",
    high: "Sang tak",
    medium: "Tlai lai",
    low: "Hniam tak"
  }
};

export default function TaskDetailScreen({ taskId, onBack, onNavigate, language, onLanguageChange }: TaskDetailScreenProps) {
  const t = translations[language as keyof typeof translations] || translations.en;
  
  // Mock task data - in real app this would be fetched based on taskId
  const task = {
    id: taskId || 'chlorinate-001',
    ...(t.tasks as any)[taskId || 'chlorinate-001'],
    status: 'pending',
    dueDate: 'Today, 10:00 AM'
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <Badge className="bg-red-100 text-red-800 border-red-300">{t.urgent}</Badge>;
      case 'high':
        return <Badge className="bg-orange-100 text-orange-800 border-orange-300">{t.high}</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">{t.medium}</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800 border-green-300">{t.low}</Badge>;
      default:
        return null;
    }
  };

  const handleStartTask = () => {
    // In real app, would update task status to 'inProgress'
    onNavigate('task-update', task.id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-emerald-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex justify-between items-center p-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="text-gray-600">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="text-center">
            <h1 className="font-semibold text-gray-800">{t.taskDetails}</h1>
          </div>
          <LanguageToggle 
            currentLanguage={language} 
            onLanguageChange={onLanguageChange} 
          />
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Task Header */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800 mb-2">{task.title}</h2>
                <p className="text-gray-600 leading-relaxed">{task.description}</p>
              </div>
              {getPriorityBadge(task.priority)}
            </div>

            <Separator />

            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-cyan-600" />
                <div>
                  <p className="text-sm font-medium text-gray-700">{t.location}</p>
                  <p className="text-sm text-gray-600">{task.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="text-sm font-medium text-gray-700">{t.estimatedTime}</p>
                  <p className="text-sm text-gray-600">{task.estimatedTime}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Materials Needed */}
        {task.materials && (
          <Card className="p-4">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-emerald-600" />
              {t.materials}
            </h3>
            <div className="space-y-2">
              {task.materials.map((material: string, index: number) => (
                <div key={index} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">{material}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Instructions */}
        {task.instructions && (
          <Card className="p-4">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <RotateCcw className="h-5 w-5 text-blue-600" />
              {t.instructions}
            </h3>
            <div className="space-y-3">
              {task.instructions.map((instruction: string, index: number) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{instruction}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Safety Note */}
        {task.safetyNote && (
          <Card className="p-4 border-l-4 border-l-orange-500 bg-orange-50">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-orange-800 mb-1">{t.safetyNote}</p>
                <p className="text-sm text-orange-700">{task.safetyNote}</p>
              </div>
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white h-12"
            onClick={handleStartTask}
          >
            <Play className="h-5 w-5 mr-2" />
            {t.startTask}
          </Button>
          
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={() => onNavigate('ranger-dashboard')}>
              Back to Tasks
            </Button>
            <Button 
              variant="outline" 
              onClick={() => onNavigate('task-update', task.id)}
            >
              <Camera className="h-4 w-4 mr-2" />
              {t.updateTask}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}