import { ArrowLeft, Calendar, Filter, Image, MapPin, CheckCircle, Clock, Camera } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useState } from "react";
import LanguageToggle from "./LanguageToggle";

interface TaskHistoryScreenProps {
  onBack: () => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    taskHistory: "Task History",
    filterBy: "Filter By",
    thisWeek: "This Week",
    lastMonth: "Last Month", 
    allTasks: "All Tasks",
    completed: "Completed",
    inProgress: "In Progress",
    pending: "Pending",
    viewPhoto: "View Photo",
    noTasks: "No tasks found for the selected period",
    tasksFound: "tasks found",
    completedOn: "Completed on",
    tasks: [
      {
        id: 'task-001',
        title: "Chlorinate Village Well",
        location: "Riverside Village",
        completedDate: "Today, 2:30 PM",
        status: "completed",
        hasPhoto: true,
        notes: "Well chlorinated successfully. Water tested after 30 minutes."
      },
      {
        id: 'task-002', 
        title: "Distribute ORS Kits",
        location: "Market Area",
        completedDate: "Yesterday, 4:15 PM",
        status: "completed", 
        hasPhoto: true,
        notes: "Distributed 50 ORS packets to households. Good community response."
      },
      {
        id: 'task-003',
        title: "Test Handpump Water Quality",
        location: "Hill View Settlement",
        completedDate: "2 days ago",
        status: "completed",
        hasPhoto: true,
        notes: "pH levels normal, chlorine residual adequate."
      },
      {
        id: 'task-004',
        title: "Conduct Hygiene Awareness",
        location: "Community Center", 
        completedDate: "3 days ago",
        status: "completed",
        hasPhoto: false,
        notes: "Session attended by 25 community members. Good engagement."
      },
      {
        id: 'task-005',
        title: "Water Source Inspection",
        location: "North Village",
        completedDate: "5 days ago", 
        status: "completed",
        hasPhoto: true,
        notes: "Source clean, no contamination detected."
      }
    ]
  },
  hi: {
    taskHistory: "कार्य इतिहास",
    filterBy: "फिल्टर करें",
    thisWeek: "इस सप्ताह",
    lastMonth: "पिछले महीने",
    allTasks: "सभी कार्य", 
    completed: "पूर्ण",
    inProgress: "प्रगति में",
    pending: "बकाया",
    viewPhoto: "फोटो देखें",
    noTasks: "चुनी गई अवधि के लिए कोई कार्य नहीं मिला",
    tasksFound: "कार्य मिले",
    completedOn: "पूर्ण किया गया",
    tasks: [
      {
        id: 'task-001',
        title: "गाँव के कुएं में क्लोरीन डालें",
        location: "रिवरसाइड गांव",
        completedDate: "आज, 2:30 PM",
        status: "completed",
        hasPhoto: true,
        notes: "कुआं सफलतापूर्वक क्लोरीनेट किया गया। 30 मिनट बाद पानी का परीक्षण किया गया।"
      }
    ]
  },
  as: {
    taskHistory: "কামৰ ইতিহাস", 
    filterBy: "ফিল্টাৰ কৰক",
    thisWeek: "এই সপ্তাহ",
    lastMonth: "যোৱা মাহ",
    allTasks: "সকলো কাম",
    completed: "সম্পূৰ্ণ", 
    inProgress: "চলি থকা",
    pending: "বাকী",
    viewPhoto: "ফ'টো চাওক",
    noTasks: "বাছনি কৰা সময়ৰ বাবে কোনো কাম পোৱা নগ'ল",
    tasksFound: "কাম পোৱা গৈছে",
    completedOn: "সম্পূৰ্ণ কৰা হৈছে"
  },
  lus: {
    taskHistory: "Hna chanchin",
    filterBy: "Filter rawh", 
    thisWeek: "Karni thla",
    lastMonth: "Thla kal ta",
    allTasks: "Hna zawng zawng",
    completed: "Zo tawh",
    inProgress: "Tihchhun mek", 
    pending: "La tih loh",
    viewPhoto: "Photo en rawh",
    noTasks: "Thlang hun atana hna awm lo",
    tasksFound: "hna hmuh",
    completedOn: "Tihfel hun"
  }
};

export default function TaskHistoryScreen({ onBack, language, onLanguageChange }: TaskHistoryScreenProps) {
  const t = translations[language as keyof typeof translations] || translations.en;
  const [filter, setFilter] = useState("thisWeek");

  const getFilteredTasks = () => {
    // In real app, this would filter based on actual dates
    const allTasks = t.tasks || [];
    
    switch (filter) {
      case 'thisWeek':
        return allTasks.slice(0, 2);
      case 'lastMonth': 
        return allTasks.slice(0, 4);
      case 'allTasks':
      default:
        return allTasks;
    }
  };

  const filteredTasks = getFilteredTasks();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 border-green-300">{t.completed}</Badge>;
      case 'inProgress':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-300">{t.inProgress}</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">{t.pending}</Badge>;
      default:
        return null;
    }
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
            <h1 className="font-semibold text-gray-800">{t.taskHistory}</h1>
          </div>
          <LanguageToggle 
            currentLanguage={language} 
            onLanguageChange={onLanguageChange} 
          />
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Filter Section */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-600" />
              <span className="font-medium text-gray-700">{t.filterBy}</span>
            </div>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="thisWeek">{t.thisWeek}</SelectItem>
                <SelectItem value="lastMonth">{t.lastMonth}</SelectItem>
                <SelectItem value="allTasks">{t.allTasks}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Results Count */}
        <div className="flex items-center gap-2 px-2">
          <Calendar className="h-4 w-4 text-gray-600" />
          <span className="text-sm text-gray-600">
            {filteredTasks.length} {t.tasksFound}
          </span>
        </div>

        {/* Tasks List */}
        {filteredTasks.length > 0 ? (
          <div className="space-y-4">
            {filteredTasks.map((task: any) => (
              <Card key={task.id} className="p-4 hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  {/* Task Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{task.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                        <MapPin className="h-4 w-4" />
                        <span>{task.location}</span>
                      </div>
                    </div>
                    {getStatusBadge(task.status)}
                  </div>

                  {/* Completion Info */}
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    <span>{t.completedOn} {task.completedDate}</span>
                  </div>

                  {/* Notes */}
                  {task.notes && (
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">{task.notes}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-xs text-gray-500">{task.completedDate}</span>
                    </div>
                    
                    {task.hasPhoto && (
                      <Button size="sm" variant="outline" className="gap-2">
                        <Camera className="h-4 w-4" />
                        {t.viewPhoto}
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">{t.noTasks}</p>
          </Card>
        )}

        {/* Quick Stats */}
        <Card className="p-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white">
          <div className="text-center">
            <p className="text-sm opacity-90">Total Completed This Month</p>
            <p className="text-3xl font-bold mt-1">{filteredTasks.length}</p>
          </div>
        </Card>
      </div>
    </div>
  );
}