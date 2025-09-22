import { ArrowLeft, User, Edit, Camera, MapPin, Phone, Mail, Calendar, Users, Shield, Heart, AlertTriangle, Home, Activity, Droplets } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";
import LanguageToggle from "./LanguageToggle";

interface ProfileScreenProps {
  onBack: () => void;
  language: string;
  onLanguageChange: (language: string) => void;
  userRole: 'asha' | 'community' | 'ranger';
}

const translations = {
  en: {
    title: "Profile",
    editProfile: "Edit Profile",
    personalInfo: "Personal Information",
    name: "Full Name",
    role: "Role",
    phone: "Phone Number",
    email: "Email Address",
    location: "Location",
    joinedDate: "Member Since",
    ashaWorker: "ASHA Worker",
    communityMember: "Community Member",
    waterRanger: "Water Ranger",
    changePhoto: "Change Photo",
    saveChanges: "Save Changes",
    familyInfo: "Family Information",
    familySize: "Family Size",
    emergencyContact: "Emergency Contact",
    healthInfo: "Health Information",
    bloodGroup: "Blood Group",
    allergies: "Known Allergies",
    chronicConditions: "Chronic Conditions",
    lastCheckup: "Last Health Checkup",
    ashaWorkerAssigned: "Assigned ASHA Worker",
    healthId: "Health ID",
    riskLevel: "Risk Level",
    low: "Low",
    medium: "Medium",
    high: "High",
    waterSource: "Primary Water Source",
    householdMembers: "members",
    none: "None",
    boreWell: "Bore Well",
    communityWell: "Community Well",
    tapWater: "Tap Water",
    workInfo: "Work Information",
    specialization: "Specialization",
    coverage: "Coverage Area",
    certification: "Certification",
    experience: "Experience",
    years: "years",
    tasksCompleted: "Tasks Completed",
    certifiedWaterTester: "Certified Water Tester",
    level2Certification: "Level 2 Certification",
    teamInfo: "Team Information",
    teamName: "Team Name",
    supervisor: "Supervisor",
    teamMembers: "Team Members",
    coordinationCenter: "Coordination Center",
    operationalArea: "Operational Area",
    shiftTime: "Shift Timing",
    vehicleAssigned: "Vehicle Assigned",
    equipment: "Equipment Status"
  },
  hi: {
    title: "प्रोफ़ाइल",
    editProfile: "प्रोफ़ाइल संपादित करें",
    personalInfo: "व्यक्तिगत जानकारी",
    name: "पूरा नाम",
    role: "भूमिका",
    phone: "फ़ोन नंबर",
    email: "ईमेल पता",
    location: "स्थान",
    joinedDate: "सदस्य बने",
    ashaWorker: "आशा कार्यकर्ता",
    communityMember: "समुदायिक सदस्य",
    waterRanger: "जल रेंजर",
    changePhoto: "फोटो बदलें",
    saveChanges: "परिवर्तन सहेजें",
    familyInfo: "पारिवारिक जानकारी",
    familySize: "परिवार का आकार",
    emergencyContact: "आपातकालीन संपर्क",
    healthInfo: "स्वास्थ्य जानकारी",
    bloodGroup: "रक्त समूह",
    allergies: "ज्ञात एलर्जी",
    chronicConditions: "पुरानी बीमारियां",
    lastCheckup: "अंतिम स्वास्थ्य जांच",
    ashaWorkerAssigned: "नियुक्त आशा कार्यकर्ता",
    healthId: "स्वास्थ्य पहचान",
    riskLevel: "जोखिम स्तर",
    low: "कम",
    medium: "मध्यम",
    high: "उच्च",
    waterSource: "मुख्य पानी स्रोत",
    householdMembers: "सदस्य",
    none: "कोई नहीं",
    boreWell: "बोर कुआं",
    communityWell: "सामुदायिक कुआं",
    tapWater: "नल का पानी",
    workInfo: "कार्य जानकारी",
    specialization: "विशेषज्ञता",
    coverage: "कवरेज क्षेत्र",
    certification: "प्रमाणन",
    experience: "अनुभव",
    years: "वर्ष",
    tasksCompleted: "पूर्ण किए गए कार्य",
    certifiedWaterTester: "प्रमाणित जल परीक्षक",
    level2Certification: "स्तर 2 प्रमाणन",
    teamInfo: "टीम जानकारी",
    teamName: "टीम का नाम",
    supervisor: "पर्यवेक्षक",
    teamMembers: "टीम सदस्य",
    coordinationCenter: "समन्वय केंद्र",
    operationalArea: "परिचालन क्षेत्र",
    shiftTime: "शिफ्ट समय",
    vehicleAssigned: "आवंटित वाहन",
    equipment: "उपकरण स्थिति"
  },
  as: {
    title: "প্ৰফাইল",
    editProfile: "প্ৰফাইল সম্পাদনা কৰক",
    personalInfo: "ব্যক্তিগত তথ্য",
    name: "সম্পূৰ্ণ নাম",
    role: "ভূমিকা",
    phone: "ফোন নম্বৰ",
    email: "ইমেইল ঠিকনা",
    location: "অৱস্থান",
    joinedDate: "সদস্য হোৱাৰ তাৰিখ",
    ashaWorker: "আশা কৰ্মী",
    communityMember: "সমাজৰ সদস্য",
    waterRanger: "পানী ৰেঞ্জাৰ",
    changePhoto: "ফটো সলনি কৰক",
    saveChanges: "পৰিৱৰ্তন সংৰক্ষণ কৰক",
    familyInfo: "পাৰিবাৰিক তথ্য",
    familySize: "পৰিয়ালৰ আকাৰ",
    emergencyContact: "জৰুৰীকালীন যোগাযোগ",
    healthInfo: "স্বাস্থ্য তথ্য",
    bloodGroup: "তেজৰ গোট",
    allergies: "জনা এলাৰ্জী",
    chronicConditions: "দীৰ্ঘম্যাদী ৰোগ",
    lastCheckup: "শেষ স্বাস্থ্য পৰীক্ষা",
    ashaWorkerAssigned: "নিযুক্ত আশা কৰ্মী",
    healthId: "স্বাস্থ্য পৰিচয়",
    riskLevel: "আশংকাৰ স্তৰ",
    low: "কম",
    medium: "মধ্যম",
    high: "উচ্চ",
    waterSource: "মূল পানীৰ উৎস",
    householdMembers: "সদস্য",
    none: "একো নাই",
    boreWell: "বৰ কুঁৱা",
    communityWell: "সামাজিক কুঁৱা",
    tapWater: "নলৰ পানী",
    workInfo: "কাম তথ্য",
    specialization: "বিশেষত্ব",
    coverage: "আৱৃত্তি অঞ্চল",
    certification: "প্ৰমাণপত্ৰ",
    experience: "অভিজ্ঞতা",
    years: "বছৰ",
    tasksCompleted: "সম্পূৰ্ণ কৰা কাম",
    certifiedWaterTester: "প্ৰমাণিত পানী পৰীক্ষক",
    level2Certification: "স্তৰ ২ প্ৰমাণপত্ৰ",
    teamInfo: "দল তথ্য",
    teamName: "দলৰ নাম",
    supervisor: "পৰ্যবেক্ষক",
    teamMembers: "দলৰ সদস্য",
    coordinationCenter: "সমন্বয় কেন্দ্ৰ",
    operationalArea: "কাৰ্যকৰী অঞ্চল",
    shiftTime: "শ্বিফট সময়",
    vehicleAssigned: "আৱণ্টিত বাহন",
    equipment: "সঁজুলিৰ অৱস্থা"
  },
  lus: {
    title: "Profile",
    editProfile: "Profile siamţhat rawh",
    personalInfo: "Mimal chanchin",
    name: "Hming kimchang",
    role: "Mawhphurhna",
    phone: "Phone number",
    email: "Email address",
    location: "Hmun",
    joinedDate: "Member ni ta",
    ashaWorker: "ASHA hna thawk tu",
    communityMember: "Khawtlang mi",
    waterRanger: "Tui enkawl tu",
    changePhoto: "Photo thlak rawh",
    saveChanges: "Tihdanglam dahtha rawh",
    familyInfo: "Chhungkaw chanchin",
    familySize: "Chhungkaw zat",
    emergencyContact: "Emergency biak tur",
    healthInfo: "Hriselna chanchin",
    bloodGroup: "Thisen chuan",
    allergies: "Allergy hriat",
    chronicConditions: "Natna rei tak",
    lastCheckup: "Hriselna enfiah hnuhnüt ber",
    ashaWorkerAssigned: "ASHA hna thawk tu pek",
    healthId: "Hriselna ID",
    riskLevel: "Hlauhawm level",
    low: "Tlem",
    medium: "Laimi",
    high: "Sang",
    waterSource: "Tui hmun hmasa ber",
    householdMembers: "mi",
    none: "Awm lo",
    boreWell: "Bore well",
    communityWell: "Khawtlang tuikur",
    tapWater: "Tap tui",
    workInfo: "Hna chanchin",
    specialization: "Thiamna bik",
    coverage: "Hmun huam",
    certification: "Certificate",
    experience: "Tawnhriat",
    years: "kum",
    tasksCompleted: "Hna tih zo",
    certifiedWaterTester: "Tui enchhin thiamtu certificate neitu",
    level2Certification: "Level 2 Certificate",
    teamInfo: "Team chanchin",
    teamName: "Team hming",
    supervisor: "Enkawl tu",
    teamMembers: "Team mi",
    coordinationCenter: "Inlaichhin hmun",
    operationalArea: "Hnathawk hmun",
    shiftTime: "Hna hun",
    vehicleAssigned: "Motor pek",
    equipment: "Hmanraw dinhmun"
  }
};

export default function ProfileScreen({ onBack, language, onLanguageChange, userRole }: ProfileScreenProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

  // Role-specific data
  const getUserData = () => {
    switch (userRole) {
      case 'asha':
        return {
          name: language === 'hi' ? 'प्रिया शर्मा' : 
                language === 'as' ? 'প্ৰিয়া শৰ্মা' : 
                language === 'lus' ? 'Priya Sharma' : 'Priya Sharma',
          healthId: 'ASHA-AS-GUV-2023-456',
          location: language === 'hi' ? 'राजगांव, गुवाहाटी, असम' : 
                    language === 'as' ? 'ৰাজগাওঁ, গুৱাহাটী, অসম' : 
                    language === 'lus' ? 'Rajgaon, Guwahati, Assam' : 'Rajgaon, Guwahati, Assam',
          specialization: language === 'hi' ? 'मातृ एवं शिशु स्वास्थ्य' :
                          language === 'as' ? 'মাতৃ আৰু শিশু স্বাস্থ্য' :
                          language === 'lus' ? 'Nu leh naupang hriselna' : 'Maternal & Child Health'
        };
      case 'ranger':
        return {
          name: language === 'hi' ? 'अरुण कुमार' : 
                language === 'as' ? 'অৰুণ কুমাৰ' : 
                language === 'lus' ? 'Arun Kumar' : 'Arun Kumar',
          healthId: 'WR-AS-GUV-2023-789',
          location: language === 'hi' ? 'गुवाहाটी जिला, असम' : 
                    language === 'as' ? 'গুৱাহাটী জিলা, অসম' : 
                    language === 'lus' ? 'Guwahati District, Assam' : 'Guwahati District, Assam',
          specialization: language === 'hi' ? 'जल गुणवत्ता प्रबंधन' :
                          language === 'as' ? 'পানী গুণগত মান ব্যৱস্থাপনা' :
                          language === 'lus' ? 'Tui tha dan enkawlna' : 'Water Quality Management'
        };
      default: // community
        return {
          name: language === 'hi' ? 'राधिका देवी' : 
                language === 'as' ? 'ৰাধিকা দেৱী' : 
                language === 'lus' ? 'Radhika Devi' : 'Radhika Devi',
          healthId: 'AS-GUV-2023-789',
          location: language === 'hi' ? 'राजगांव, गुवाहाटी, असम' : 
                    language === 'as' ? 'ৰাজগাওঁ, গুৱাহাটী, অসম' : 
                    language === 'lus' ? 'Rajgaon, Guwahati, Assam' : 'Rajgaon, Guwahati, Assam',
          specialization: null
        };
    }
  };

  const userData = getUserData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-emerald-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-cyan-600" />
              <h1 className="font-bold text-lg text-gray-800">{t.title}</h1>
            </div>
          </div>
          <LanguageToggle 
            currentLanguage={language} 
            onLanguageChange={onLanguageChange} 
          />
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Header */}
        <Card className="p-6 text-center">
          <div className="relative inline-block mb-4">
            <Avatar className="w-24 h-24 mx-auto bg-gradient-to-r from-cyan-500 to-emerald-500">
              <User className="w-12 h-12 text-white" />
            </Avatar>
            <Button 
              size="sm" 
              className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 bg-white border-2 border-gray-200 text-gray-600 hover:text-gray-800"
            >
              <Camera className="h-4 w-4" />
            </Button>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-1">
            {userData.name}
          </h2>
          <Badge 
            variant="outline" 
            className={
              userRole === 'asha' 
                ? 'border-emerald-200 text-emerald-700 bg-emerald-50' 
                : userRole === 'ranger'
                ? 'border-cyan-200 text-cyan-700 bg-cyan-50'
                : 'border-orange-200 text-orange-700 bg-orange-50'
            }
          >
            {userRole === 'asha' ? t.ashaWorker : 
             userRole === 'ranger' ? t.waterRanger : 
             t.communityMember}
          </Badge>
        </Card>

        {/* Personal Information */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">{t.personalInfo}</h3>
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              {t.editProfile}
            </Button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <User className="h-5 w-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">{t.name}</p>
                <p className="font-medium text-gray-800">{userData.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <Phone className="h-5 w-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">{t.phone}</p>
                <p className="font-medium text-gray-800">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <MapPin className="h-5 w-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">{t.location}</p>
                <p className="font-medium text-gray-800">{userData.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <Activity className="h-5 w-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">{t.healthId}</p>
                <p className="font-medium text-gray-800">{userData.healthId}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <Calendar className="h-5 w-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">{t.joinedDate}</p>
                <p className="font-medium text-gray-800">January 2023</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Family Information - Only for Community Members */}
        {userRole === 'community' && (
          <Card className="p-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-600" />
              {t.familyInfo}
            </h3>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                <Home className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600">{t.familySize}</p>
                  <p className="font-medium text-gray-800">5 {t.householdMembers}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                <Phone className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600">{t.emergencyContact}</p>
                  <p className="font-medium text-gray-800">+91 98123 45678 (Ramesh Kumar)</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                <Droplets className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600">{t.waterSource}</p>
                  <p className="font-medium text-gray-800">{t.boreWell}</p>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Team Information - Only for Rangers */}
        {userRole === 'ranger' && (
          <Card className="p-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Users className="h-5 w-5 text-cyan-600" />
              {t.teamInfo}
            </h3>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 bg-cyan-50 rounded-lg">
                <Shield className="h-5 w-5 text-cyan-500" />
                <div>
                  <p className="text-sm text-gray-600">{t.teamName}</p>
                  <p className="font-medium text-gray-800">
                    {language === 'hi' ? 'जल गुणवत्ता टीम अल्फा' : 
                     language === 'as' ? 'পানী গুণগত মান দল আলফা' : 
                     language === 'lus' ? 'Tui tha dan team Alpha' : 'Water Quality Team Alpha'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 bg-cyan-50 rounded-lg">
                <User className="h-5 w-5 text-cyan-500" />
                <div>
                  <p className="text-sm text-gray-600">{t.supervisor}</p>
                  <p className="font-medium text-gray-800">
                    {language === 'hi' ? 'राजेश सिंह (वरिष्ठ रेंजर)' : 
                     language === 'as' ? 'ৰাজেশ সিং (বৰিষ্ঠ ৰেঞ্জাৰ)' : 
                     language === 'lus' ? 'Rajesh Singh (Ranger upa)' : 'Rajesh Singh (Senior Ranger)'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 bg-cyan-50 rounded-lg">
                <Users className="h-5 w-5 text-cyan-500" />
                <div>
                  <p className="text-sm text-gray-600">{t.teamMembers}</p>
                  <p className="font-medium text-gray-800">4 {t.householdMembers}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 bg-cyan-50 rounded-lg">
                <MapPin className="h-5 w-5 text-cyan-500" />
                <div>
                  <p className="text-sm text-gray-600">{t.coordinationCenter}</p>
                  <p className="font-medium text-gray-800">
                    {language === 'hi' ? 'गुवाहाटी जिला कार्यालय' : 
                     language === 'as' ? 'গুৱাহাটী জিলা কাৰ্যালয়' : 
                     language === 'lus' ? 'Guwahati District Office' : 'Guwahati District Office'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 bg-cyan-50 rounded-lg">
                <Activity className="h-5 w-5 text-cyan-500" />
                <div>
                  <p className="text-sm text-gray-600">{t.shiftTime}</p>
                  <p className="font-medium text-gray-800">8:00 AM - 6:00 PM</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 bg-cyan-50 rounded-lg">
                <Home className="h-5 w-5 text-cyan-500" />
                <div>
                  <p className="text-sm text-gray-600">{t.vehicleAssigned}</p>
                  <p className="font-medium text-gray-800">AS-01-AB-1234 (4WD Vehicle)</p>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Health Information */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-600" />
            {t.healthInfo}
          </h3>

          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 bg-red-50 rounded-lg">
              <Activity className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm text-gray-600">{t.bloodGroup}</p>
                <p className="font-medium text-gray-800">B+</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3 bg-red-50 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm text-gray-600">{t.allergies}</p>
                <p className="font-medium text-gray-800">{t.none}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3 bg-red-50 rounded-lg">
              <Shield className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm text-gray-600">{t.chronicConditions}</p>
                <p className="font-medium text-gray-800">{t.none}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3 bg-red-50 rounded-lg">
              <Calendar className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm text-gray-600">{t.lastCheckup}</p>
                <p className="font-medium text-gray-800">March 15, 2024</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-4">
                <Shield className="h-5 w-5 text-green-500" />
                <div>
                  <p className="text-sm text-gray-600">{t.riskLevel}</p>
                  <p className="font-medium text-gray-800">{t.low}</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 border-green-200">
                {t.low}
              </Badge>
            </div>
          </div>
        </Card>

        {/* Work Information - For Rangers and ASHA Workers */}
        {(userRole === 'ranger' || userRole === 'asha') && (
          <Card className="p-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-600" />
              {t.workInfo}
            </h3>

            <div className="space-y-4">
              {userData.specialization && (
                <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                  <Shield className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-sm text-gray-600">{t.specialization}</p>
                    <p className="font-medium text-gray-800">{userData.specialization}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                <MapPin className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600">{t.coverage}</p>
                  <p className="font-medium text-gray-800">{userData.location}</p>
                </div>
              </div>

              {userRole === 'ranger' && (
                <>
                  <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                    <Shield className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-600">{t.certification}</p>
                      <p className="font-medium text-gray-800">{t.certifiedWaterTester}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                    <Calendar className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-600">{t.experience}</p>
                      <p className="font-medium text-gray-800">3 {t.years}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                    <Activity className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-600">{t.tasksCompleted}</p>
                      <p className="font-medium text-gray-800">156</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </Card>
        )}

        {/* ASHA Worker Information - Only for Community Members */}
        {userRole === 'community' && (
          <Card className="p-6 bg-gradient-to-r from-emerald-50 to-cyan-50">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <User className="h-5 w-5 text-emerald-600" />
            {t.ashaWorkerAssigned}
          </h3>

          <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-emerald-200">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center">
              <User className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-800">
                {language === 'hi' ? 'प्रिया शर्मा' : 
                 language === 'as' ? 'প্ৰিয়া শৰ্মা' : 
                 language === 'lus' ? 'Priya Sharma' : 'Priya Sharma'}
              </p>
              <p className="text-sm text-gray-600">+91 98765 43210</p>
            </div>
            <Button 
              size="sm" 
              className="bg-emerald-500 hover:bg-emerald-600 text-white"
              onClick={() => window.location.href = 'tel:+919876543210'}
            >
              <Phone className="h-4 w-4" />
            </Button>
          </div>
        </Card>
        )}

        {/* Save Button */}
        <Button 
          className="w-full h-12 bg-gradient-to-r from-cyan-500 to-emerald-600 hover:from-cyan-600 hover:to-emerald-700 text-white font-semibold"
          size="lg"
        >
          {t.saveChanges}
        </Button>
      </div>
    </div>
  );
}