import { ArrowLeft, Camera, Image, Upload, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useState } from "react";
import LanguageToggle from "./LanguageToggle";

interface TaskUpdateScreenProps {
  taskId?: string;
  onBack: () => void;
  onNavigate: (screen: string) => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    updateTask: "Update Task",
    taskProgress: "Task Progress",
    photoProof: "Photo Proof",
    takePhoto: "Take Photo",
    uploadPhoto: "Upload from Gallery",
    photoUploaded: "Photo uploaded successfully",
    notes: "Additional Notes",
    notesPlaceholder: "Add any observations, issues encountered, or additional details...",
    taskStatus: "Task Status",
    pending: "Pending",
    inProgress: "In Progress",
    completed: "Completed",
    submitUpdate: "Submit Update",
    cancel: "Cancel",
    photoRequired: "Photo proof is required for task completion",
    updateSuccess: "Task updated successfully!",
    completeSuccess: "Task completed successfully!",
    selectStatus: "Select status",
    currentStatus: "Current Status",
    taskTitle: "Chlorinate Village Well",
    location: "Riverside Village - Main Well"
  },
  hi: {
    updateTask: "कार्य अपडेट करें",
    taskProgress: "कार्य प्रगति",
    photoProof: "फोटो प्रमाण",
    takePhoto: "फोटो लें",
    uploadPhoto: "गैलरी से अपलोड करें",
    photoUploaded: "फोटो सफलतापूर्वक अपलोड हुई",
    notes: "अतिरिक्त टिप्पणियां",
    notesPlaceholder: "कोई भी अवलोकन, सामना की गई समस्याएं, या अतिरिक्त विवरण जोड़ें...",
    taskStatus: "कार्य स्थिति",
    pending: "बकाया",
    inProgress: "प्रगति में",
    completed: "पूर्ण",
    submitUpdate: "अपडेट जमा करें",
    cancel: "रद्द करें",
    photoRequired: "कार्य पूर्णता के लिए फोटो प्रमाण आवश्यक है",
    updateSuccess: "कार्य सफलतापूर्वक अपडेट हुआ!",
    completeSuccess: "कार्य सफलतापूर्वक पूरा हुआ!",
    selectStatus: "स्थिति चुनें",
    currentStatus: "वर्तमान स्थिति",
    taskTitle: "गाँव के कुएं में क्लोरीन डालें",
    location: "रिवरसाइड गांव - मुख्य कुआं"
  },
  as: {
    updateTask: "কাম আপডেট কৰক",
    taskProgress: "কামৰ অগ্ৰগতি",
    photoProof: "ফ'টো প্ৰমাণ",
    takePhoto: "ফ'টো তোলক",
    uploadPhoto: "গেলাৰীৰ পৰা আপল'ড কৰক",
    photoUploaded: "ফ'টো সফলভাৱে আপল'ড হৈছে",
    notes: "অতিৰিক্ত টোকা",
    notesPlaceholder: "কোনো নিৰীক্ষণ, সমস্যা, বা অতিৰিক্ত বিৱৰণ যোগ কৰক...",
    taskStatus: "কামৰ অৱস্থা",
    pending: "বাকী",
    inProgress: "চলি থকা",
    completed: "সম্পূৰ্ণ",
    submitUpdate: "আপডেট জমা দিয়ক",
    cancel: "বাতিল কৰক",
    photoRequired: "কাম সম্পূৰ্ণ কৰিবলৈ ফ'টো প্ৰমাণ প্ৰয়োজন",
    updateSuccess: "কাম সফলভাৱে আপডেট হৈছে!",
    completeSuccess: "কাম সফলভাৱে সম্পূৰ্ণ হৈছে!",
    selectStatus: "অৱস্থা বাছনি কৰক",
    currentStatus: "বৰ্তমান অৱস্থা"
  },
  lus: {
    updateTask: "Hna thar rawh",
    taskProgress: "Hna kalkawng",
    photoProof: "Photo neihna",
    takePhoto: "Photo la rawh",
    uploadPhoto: "Gallery atanga upload rawh",
    photoUploaded: "Photo tha takin upload a ni",
    notes: "Thudang ziakna",
    notesPlaceholder: "Enfiah, harsatna, a nih loh leh thudang dang ziak rawh...",
    taskStatus: "Hna dinhmun",
    pending: "La tih loh",
    inProgress: "Tihchhun mek",
    completed: "Zo tawh",
    submitUpdate: "Update thawn rawh",
    cancel: "Tihtawp rawh",
    photoRequired: "Hna tihfel nan photo a ngai",
    updateSuccess: "Hna tha takin thar a ni!",
    completeSuccess: "Hna tha takin zo tawh!",
    selectStatus: "Dinhmun thlang rawh",
    currentStatus: "Tunlai dinhmun"
  }
};

export default function TaskUpdateScreen({ taskId, onBack, onNavigate, language, onLanguageChange }: TaskUpdateScreenProps) {
  const t = translations[language as keyof typeof translations] || translations.en;
  const [photo, setPhoto] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("inProgress");
  const [showSuccess, setShowSuccess] = useState(false);

  const handlePhotoCapture = () => {
    // Simulate photo capture
    setPhoto("captured_photo_url");
  };

  const handlePhotoUpload = () => {
    // Simulate photo upload from gallery
    setPhoto("uploaded_photo_url");
  };

  const handleSubmit = () => {
    if (status === 'completed' && !photo) {
      alert(t.photoRequired);
      return;
    }

    // Simulate submission
    setShowSuccess(true);
    
    // Show success message for 2 seconds then navigate back
    setTimeout(() => {
      onNavigate('ranger-dashboard');
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-cyan-50 flex items-center justify-center">
        <Card className="p-8 text-center max-w-sm mx-4">
          <CheckCircle className="h-16 w-16 text-emerald-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            {status === 'completed' ? t.completeSuccess : t.updateSuccess}
          </h2>
          <p className="text-gray-600">Returning to dashboard...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-emerald-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex justify-between items-center p-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="text-gray-600">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="text-center">
            <h1 className="font-semibold text-gray-800">{t.updateTask}</h1>
          </div>
          <LanguageToggle 
            currentLanguage={language} 
            onLanguageChange={onLanguageChange} 
          />
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Task Info */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-800">{t.taskTitle}</h3>
            <Badge className="bg-blue-100 text-blue-800 border-blue-300">
              {t.currentStatus}: {status === 'pending' ? t.pending : status === 'inProgress' ? t.inProgress : t.completed}
            </Badge>
          </div>
          <p className="text-sm text-gray-600">{t.location}</p>
        </Card>

        {/* Photo Proof Section */}
        <Card className="p-4">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Camera className="h-5 w-5 text-cyan-600" />
            {t.photoProof}
          </h3>

          {photo ? (
            <div className="space-y-3">
              <div className="aspect-video bg-gradient-to-br from-emerald-100 to-cyan-100 rounded-lg border-2 border-dashed border-emerald-300 flex items-center justify-center">
                <div className="text-center">
                  <Image className="h-12 w-12 text-emerald-600 mx-auto mb-2" />
                  <p className="text-sm text-emerald-700">{t.photoUploaded}</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setPhoto(null)}
                className="w-full"
              >
                Replace Photo
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              <Button 
                variant="outline" 
                onClick={handlePhotoCapture}
                className="flex items-center justify-center gap-2 h-12"
              >
                <Camera className="h-5 w-5" />
                {t.takePhoto}
              </Button>
              <Button 
                variant="outline" 
                onClick={handlePhotoUpload}
                className="flex items-center justify-center gap-2 h-12"
              >
                <Upload className="h-5 w-5" />
                {t.uploadPhoto}
              </Button>
            </div>
          )}
        </Card>

        {/* Task Status */}
        <Card className="p-4">
          <h3 className="font-semibold text-gray-800 mb-3">{t.taskStatus}</h3>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder={t.selectStatus} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">{t.pending}</SelectItem>
              <SelectItem value="inProgress">{t.inProgress}</SelectItem>
              <SelectItem value="completed">{t.completed}</SelectItem>
            </SelectContent>
          </Select>
        </Card>

        {/* Additional Notes */}
        <Card className="p-4">
          <h3 className="font-semibold text-gray-800 mb-3">{t.notes}</h3>
          <Textarea
            placeholder={t.notesPlaceholder}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[100px] resize-none"
          />
        </Card>

        {/* Warning for completed tasks */}
        {status === 'completed' && !photo && (
          <Card className="p-4 border-l-4 border-l-orange-500 bg-orange-50">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-orange-700">{t.photoRequired}</p>
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white h-12"
            onClick={handleSubmit}
            disabled={status === 'completed' && !photo}
          >
            <CheckCircle className="h-5 w-5 mr-2" />
            {t.submitUpdate}
          </Button>
          
          <Button 
            variant="outline" 
            onClick={onBack}
            className="w-full"
          >
            {t.cancel}
          </Button>
        </div>
      </div>
    </div>
  );
}