import { AlertTriangle, CheckCircle, Clock, Camera, TestTube, Droplets, Users, Package, Menu, Bell, MapPin, User } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import LanguageToggle from "./LanguageToggle";

interface RangerDashboardProps {
  onNavigate: (screen: string, taskId?: string) => void;
  language: string;
  onLanguageChange: (language: string) => void;
  hamburgerMenu?: React.ReactNode;
}

const translations = {
  en: {
    title: "Your Assignments Today",
    welcome: "Good morning, Ranger",
    subtitle: "Ready to serve your community?",
    urgentTasks: "⚠️ Urgent outbreak-related tasks require immediate attention",
    pending: "Pending",
    inProgress: "In Progress", 
    completed: "Completed",
    taskStats: "Today's Progress",
    totalTasks: "Total Tasks",
    viewDetails: "View Details",
    startTask: "Start Task",
    continueTask: "Continue",
    taskCompleted: "Done ✓",
    tasks: {
      chlorinate: {
        title: "Chlorinate Village Well",
        description: "Add chlorine tablets to main water source",
        location: "Riverside Village"
      },
      waterTest: {
        title: "Test Handpump Water Quality",
        description: "Collect samples and test pH, chlorine levels",
        location: "Hill View Settlement"
      },
      hygiene: {
        title: "Conduct Hygiene Awareness",
        description: "Education session on handwashing practices",
        location: "Community Center"
      },
      distribute: {
        title: "Distribute ORS Kits",
        description: "Deliver ORS packets to households",
        location: "Market Area"
      }
    },
    dueToday: "Due Today",
    overdue: "Overdue"
  },
  hi: {
    title: "आज के आपके कार्य",
    welcome: "सुप्रभात, रेंजर",
    subtitle: "अपने समुदाय की सेवा के लिए तैयार हैं?",
    urgentTasks: "⚠️ तत्काल प्रकोप संबंधी कार्यों पर ध्यान दें",
    pending: "बकाया",
    inProgress: "प्रगति में",
    completed: "पूर्ण",
    taskStats: "आज की प्रगति",
    totalTasks: "कुल कार्य",
    viewDetails: "विवरण देखें",
    startTask: "कार्य शुरू करें",
    continueTask: "जारी रखें",
    taskCompleted: "पूर्ण ✓",
    tasks: {
      chlorinate: {
        title: "गाँव के कुएं में क्लोरीन डालें",
        description: "मुख्य पानी स्रोत में क्लोरीन टैबलेट डालें",
        location: "रिवरसाइड गांव"
      },
      waterTest: {
        title: "हैंडपंप पानी गुणवत्ता जांच",
        description: "नमूने लें और pH, क्लोरीन स्तर जांचें",
        location: "हिल व्यू सेटलमेंट"
      },
      hygiene: {
        title: "स्वच्छता जागरूकता सत्र",
        description: "हाथ धोने की प्रथाओं पर शिक्षा",
        location: "कम्युनिटी सेंटर"
      },
      distribute: {
        title: "ORS किट वितरण",
        description: "घरों में ORS पैकेट पहुंचाएं",
        location: "बाजार क्षेत्र"
      }
    },
    dueToday: "आज तक",
    overdue: "समय सीमा समाप्त"
  },
  as: {
    title: "আজি আপোনাৰ কাম",
    welcome: "শুভ প্ৰভাত, ৰেঞ্জাৰ",
    subtitle: "আপোনাৰ সমাজৰ সেৱা কৰিবলৈ সাজু নেকি?",
    urgentTasks: "⚠️ জৰুৰী প্ৰকোপ সম্বন্ধীয় কামত তৎক্ষণাৎ মনোযোগ দিয়ক",
    pending: "বাকী",
    inProgress: "চলি থকা",
    completed: "সম্পূৰ্ণ",
    taskStats: "আজিৰ অগ্ৰগতি",
    totalTasks: "মুঠ কাম",
    viewDetails: "বিৱৰণ চাওক",
    startTask: "কাম আৰম্ভ কৰক",
    continueTask: "অব্যাহত ৰাখক",
    taskCompleted: "সম্পূৰ্ণ ✓",
    tasks: {
      chlorinate: {
        title: "গাঁওৰ নলীনাদত ক্ল'ৰিন দিয়ক",
        description: "মূল পানী উৎসত ক্ল'ৰিন টেবলেট দিয়ক",
        location: "ৰিভাৰছাইড গাঁও"
      },
      waterTest: {
        title: "হেণ্ডপাম্পৰ পানী পৰীক্ষা",
        description: "নমুনা লৈ pH, ক্ল'ৰিন স্তৰ পৰীক্ষা কৰক",
        location: "হিল ভিউ ছেটলমেণ্ট"
      },
      hygiene: {
        title: "স্বাস্থ্য বিধি সজাগতা",
        description: "হাত ধোৱাৰ পদ্ধতিৰ ওপৰত শিক্ষা",
        location: "সামাজিক কেন্দ্ৰ"
      },
      distribute: {
        title: "ORS কিট বিতৰণ",
        description: "ঘৰে ঘৰে ORS পেকেট পৌঁচাওক",
        location: "বজাৰ এলেকা"
      }
    },
    dueToday: "আজিলৈকে",
    overdue: "সময় উকলি গৈছে"
  },
  lus: {
    title: "Nimin i hna tur",
    welcome: "Zing mat, Ranger",
    subtitle: "I khawtlang rawngbawl turin i inpeih em?",
    urgentTasks: "⚠️ Natna darh hmalakna hna rang takin tih tur a awm",
    pending: "La tih loh",
    inProgress: "Tihchhun mek",
    completed: "Zo tawh",
    taskStats: "Nimin kalkawng",
    totalTasks: "Hna zawng zawng",
    viewDetails: "Chipchiar en rawh",
    startTask: "Hna tan rawh",
    continueTask: "Chhunzawm rawh",
    taskCompleted: "Zo tawh ✓",
    tasks: {
      chlorinate: {
        title: "Khawtlang tuikhur chlorine dah",
        description: "Tui lian berte chlorine tablet dah rawh",
        location: "Riverside khawtlang"
      },
      waterTest: {
        title: "Handpump tui enchhin",
        description: "Tui la la pH, chlorine level enchhin rawh",
        location: "Hill View khawtlang"
      },
      hygiene: {
        title: "Hriselna zirtirna siam",
        description: "Kut silna kawng zirtir rawh",
        location: "Community Center"
      },
      distribute: {
        title: "ORS kit sem rawh",
        description: "In tinte ORS packet pe rawh",
        location: "Market hmun"
      }
    },
    dueToday: "Nimin thleng",
    overdue: "Hun liam tawh"
  }
};

export default function RangerDashboard({ onNavigate, language, onLanguageChange, hamburgerMenu }: RangerDashboardProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

  const tasks = [
    {
      id: 'chlorinate-001',
      title: t.tasks.chlorinate.title,
      description: t.tasks.chlorinate.description,
      location: t.tasks.chlorinate.location,
      status: 'pending' as const,
      priority: 'urgent',
      icon: Droplets,
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'bg-cyan-50',
      borderColor: 'border-cyan-200',
      dueTime: '10:00 AM'
    },
    {
      id: 'water-test-002', 
      title: t.tasks.waterTest.title,
      description: t.tasks.waterTest.description,
      location: t.tasks.waterTest.location,
      status: 'inProgress' as const,
      priority: 'high',
      icon: TestTube,
      color: 'from-emerald-500 to-green-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      dueTime: '2:00 PM'
    },
    {
      id: 'hygiene-003',
      title: t.tasks.hygiene.title,
      description: t.tasks.hygiene.description,
      location: t.tasks.hygiene.location,
      status: 'pending' as const,
      priority: 'medium',
      icon: Users,
      color: 'from-purple-500 to-indigo-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      dueTime: '4:00 PM'
    },
    {
      id: 'distribute-004',
      title: t.tasks.distribute.title,
      description: t.tasks.distribute.description,
      location: t.tasks.distribute.location,
      status: 'completed' as const,
      priority: 'medium',
      icon: Package,
      color: 'from-orange-500 to-red-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      dueTime: 'Completed'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">{t.pending}</Badge>;
      case 'inProgress':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-300">{t.inProgress}</Badge>;
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 border-green-300">{t.completed}</Badge>;
      default:
        return null;
    }
  };

  const getActionButton = (task: any) => {
    switch (task.status) {
      case 'pending':
        return (
          <Button 
            size="sm" 
            className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
            onClick={() => onNavigate('task-detail', task.id)}
          >
            {t.startTask}
          </Button>
        );
      case 'inProgress':
        return (
          <Button 
            size="sm" 
            variant="outline"
            className="border-blue-300 text-blue-700"
            onClick={() => onNavigate('task-update', task.id)}
          >
            {t.continueTask}
          </Button>
        );
      case 'completed':
        return (
          <Button 
            size="sm" 
            variant="ghost"
            className="text-green-700"
            disabled
          >
            {t.taskCompleted}
          </Button>
        );
      default:
        return null;
    }
  };

  const urgentTasks = tasks.filter(task => task.priority === 'urgent' && task.status !== 'completed');
  const completedTasks = tasks.filter(task => task.status === 'completed').length;
  const totalTasks = tasks.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-emerald-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex justify-between items-center p-4">
          {hamburgerMenu || (
            <Button variant="ghost" size="sm" className="text-gray-600">
              <Menu className="h-5 w-5" />
            </Button>
          )}
          <div className="text-center">
            <h1 className="font-bold text-gray-800">Jeevan Jal</h1>
            <p className="text-xs text-gray-600">Ranger Portal</p>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="relative text-gray-600 hover:text-cyan-600"
              onClick={() => onNavigate('notifications')}
            >
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 min-w-[1.25rem] h-5">
                2
              </Badge>
            </Button>
            <LanguageToggle 
              currentLanguage={language} 
              onLanguageChange={onLanguageChange} 
            />
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-600 hover:text-cyan-600"
              onClick={() => onNavigate('profile')}
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-800">{t.welcome}</h2>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        {/* Urgent Alert Banner */}
        {urgentTasks.length > 0 && (
          <Card className="p-4 border-l-4 border-l-red-500 bg-red-50">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-6 w-6 text-red-600" />
              <div>
                <p className="font-semibold text-red-800">{t.urgentTasks}</p>
              </div>
            </div>
          </Card>
        )}

        {/* Task Statistics */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8" />
              <div>
                <p className="text-sm opacity-90">{t.taskStats}</p>
                <p className="text-2xl font-bold">{completedTasks}/{totalTasks}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8" />
              <div>
                <p className="text-sm opacity-90">{t.totalTasks}</p>
                <p className="text-2xl font-bold">{totalTasks}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Tasks Section */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4">{t.title}</h3>
          
          <div className="space-y-4">
            {tasks.map((task) => {
              const IconComponent = task.icon;
              return (
                <Card 
                  key={task.id}
                  className={`p-4 border-2 ${task.borderColor} ${task.bgColor} hover:scale-[1.02] transition-transform cursor-pointer`}
                  onClick={() => onNavigate('task-detail', task.id)}
                >
                  <div className="space-y-4">
                    {/* Task Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className={`p-3 rounded-xl bg-gradient-to-r ${task.color} text-white flex-shrink-0`}>
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-800 leading-tight">
                            {task.title}
                          </h4>
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                            {task.description}
                          </p>
                        </div>
                      </div>
                      {getStatusBadge(task.status)}
                    </div>

                    {/* Task Details */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{task.location}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-700">{task.dueTime}</span>
                        {getActionButton(task)}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => onNavigate('task-history')}
          >
            <Clock className="h-4 w-4 mr-2" />
            View History
          </Button>
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => onNavigate('task-update')}
          >
            <Camera className="h-4 w-4 mr-2" />
            Quick Update
          </Button>
        </div>
      </div>
    </div>
  );
}