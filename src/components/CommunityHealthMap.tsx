import { MapPin, AlertTriangle, Droplets, Shield, Users, Heart, Navigation } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface CommunityHealthMapProps {
  language: string;
}

const translations = {
  en: {
    title: "Community Health Map",
    yourLocation: "Your Location",
    legend: "Map Legend",
    outbreak: "Disease Outbreak",
    contaminated: "Contaminated Water",
    safe: "Safe Zone",
    ashaWorker: "ASHA Worker",
    healthCenter: "Health Center",
    waterSource: "Safe Water Source",
    riskHigh: "High Risk",
    riskMedium: "Medium Risk",
    riskLow: "Low Risk",
    tapForDetails: "Tap markers for details",
    navigate: "Get Directions",
    report: "Report Issue",
    lastUpdated: "Last updated: 2 hours ago",
    emergencyAlert: "Emergency Alert Active",
    stayAway: "Stay away from red zones",
    useBoiledWater: "Use only boiled water from yellow areas"
  },
  hi: {
    title: "सामुदायिक स्वास्थ्य मानचित्र",
    yourLocation: "आपका स्थान",
    legend: "मानचित्र किंवदंती",
    outbreak: "रोग प्रकोप",
    contaminated: "दूषित पानी",
    safe: "सुरक्षित क्षेत्र",
    ashaWorker: "आशा कार्यकर्ता",
    healthCenter: "स्वास्थ्य केंद्र",
    waterSource: "सुरक्षित पानी स्रोत",
    riskHigh: "उच्च जोखिम",
    riskMedium: "मध्यम जोखिम",
    riskLow: "कम जोखिम",
    tapForDetails: "विवरण के लिए मार्करों पर टैप करें",
    navigate: "दिशा निर्देश प्राप्त करें",
    report: "समस्या की रिपोर्ट करें",
    lastUpdated: "अंतिम अपडेट: 2 घंटे पहले",
    emergencyAlert: "आपातकालीन अलर्ट सक्रिय",
    stayAway: "लाल क्षेत्रों से दूर रहें",
    useBoiledWater: "पीले क्षेत्रों से केवल उबला हुआ पानी उपयोग करें"
  },
  as: {
    title: "সামাজিক স্বাস্থ্য মানচিত্ৰ",
    yourLocation: "আপোনাৰ স্থান",
    legend: "মানচিত্ৰ কিংবদন্তি",
    outbreak: "ৰোগ প্ৰাদুৰ্ভাব",
    contaminated: "দূষিত পানী",
    safe: "নিৰাপদ অঞ্চল",
    ashaWorker: "আশা কৰ্মী",
    healthCenter: "স্বাস্থ্য কেন্দ্ৰ",
    waterSource: "নিৰাপদ পানীৰ উৎস",
    riskHigh: "উচ্চ আশংকা",
    riskMedium: "মধ্যম আশংকা",
    riskLow: "কম আশংকা",
    tapForDetails: "বিৱৰণৰ বাবে মাৰ্কাৰত টেপ কৰক",
    navigate: "দিশ নিৰ্দেশনা পাওক",
    report: "সমস্যাৰ প্ৰতিবেদন দিয়ক",
    lastUpdated: "শেষ আপডেট: ২ ঘণ্টা আগত",
    emergencyAlert: "জৰুৰীকালীন সতৰ্কবাণী সক্ৰিয়",
    stayAway: "ৰঙা অঞ্চলৰ পৰা আঁতৰত থাকক",
    useBoiledWater: "হালধীয়া অঞ্চলৰ পৰা কেৱল উতলোৱা পানী ব্যৱহাৰ কৰক"
  },
  lus: {
    title: "Khawtlang hriselna damdawi",
    yourLocation: "I hmun",
    legend: "Damdawi sawifiahna",
    outbreak: "Natna lian",
    contaminated: "Tui bawlhhlawh",
    safe: "Hmun him",
    ashaWorker: "ASHA hna thawk tu",
    healthCenter: "Hriselna hmun",
    waterSource: "Tui him hmun",
    riskHigh: "Hlauhawm nasa",
    riskMedium: "Hlauhawm laimi",
    riskLow: "Hlauhawm tlem",
    tapForDetails: "Chipchiar nan khih rawh",
    navigate: "Kawng entir rawh",
    report: "Thil sual sawi rawh",
    lastUpdated: "A thar ber: darkar 2 hmaa",
    emergencyAlert: "Emergency hriattirna awm",
    stayAway: "Sen hmun aṭangin hla la",
    useBoiledWater: "Hmun eng aṭangin tui luah chauh hmang rawh"
  }
};

const mapAreas = [
  {
    id: 'outbreak1',
    type: 'outbreak',
    x: 25,
    y: 30,
    title: 'Village Center',
    description: 'Waterborne disease outbreak reported',
    risk: 'high'
  },
  {
    id: 'contaminated1',
    type: 'contaminated',
    x: 65,
    y: 25,
    title: 'Main Well',
    description: 'E.coli contamination detected',
    risk: 'high'
  },
  {
    id: 'contaminated2',
    type: 'contaminated',
    x: 45,
    y: 60,
    title: 'River Section',
    description: 'Chemical runoff contamination',
    risk: 'medium'
  },
  {
    id: 'safe1',
    type: 'safe',
    x: 75,
    y: 70,
    title: 'Community Hall',
    description: 'Safe gathering area',
    risk: 'low'
  },
  {
    id: 'asha1',
    type: 'asha',
    x: 35,
    y: 75,
    title: 'ASHA Worker - Priya',
    description: 'Available for consultation',
    risk: 'low'
  },
  {
    id: 'health1',
    type: 'health',
    x: 80,
    y: 40,
    title: 'Primary Health Center',
    description: 'Full medical services',
    risk: 'low'
  },
  {
    id: 'water1',
    type: 'water',
    x: 20,
    y: 65,
    title: 'Bore Well #3',
    description: 'Recently tested - Safe',
    risk: 'low'
  },
  {
    id: 'user',
    type: 'user',
    x: 50,
    y: 50,
    title: 'Your Location',
    description: 'You are here',
    risk: 'medium'
  }
];

export default function CommunityHealthMap({ language }: CommunityHealthMapProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

  const getMarkerIcon = (type: string) => {
    switch (type) {
      case 'outbreak': return AlertTriangle;
      case 'contaminated': return Droplets;
      case 'safe': return Shield;
      case 'asha': return Users;
      case 'health': return Heart;
      case 'water': return Droplets;
      case 'user': return Navigation;
      default: return MapPin;
    }
  };

  const getMarkerColor = (type: string, risk: string) => {
    if (type === 'user') return 'bg-blue-500 border-blue-600';
    if (type === 'outbreak') return 'bg-red-500 border-red-600';
    if (type === 'contaminated') return 'bg-orange-500 border-orange-600';
    if (type === 'safe') return 'bg-green-500 border-green-600';
    if (type === 'asha') return 'bg-emerald-500 border-emerald-600';
    if (type === 'health') return 'bg-purple-500 border-purple-600';
    if (type === 'water') return 'bg-cyan-500 border-cyan-600';
    return 'bg-gray-500 border-gray-600';
  };

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRiskText = (risk: string) => {
    switch (risk) {
      case 'high': return t.riskHigh;
      case 'medium': return t.riskMedium;
      case 'low': return t.riskLow;
      default: return '';
    }
  };

  return (
    <div className="space-y-4">
      {/* Emergency Alert */}
      <Card className="p-4 bg-red-50 border-red-200 border-l-4 border-l-red-500">
        <div className="flex items-center gap-3">
          <AlertTriangle className="h-5 w-5 text-red-600" />
          <div>
            <h4 className="font-semibold text-red-800">{t.emergencyAlert}</h4>
            <p className="text-sm text-red-700">{t.stayAway}</p>
            <p className="text-sm text-red-700">{t.useBoiledWater}</p>
          </div>
        </div>
      </Card>

      {/* Map Container */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">{t.title}</h3>
          <Badge variant="outline" className="text-xs">
            {t.lastUpdated}
          </Badge>
        </div>

        {/* Map Area */}
        <div className="relative bg-green-50 rounded-lg border-2 border-gray-200 h-64 overflow-hidden">
          {/* Map Background with Geographic Features */}
          <svg 
            className="absolute inset-0 w-full h-full" 
            viewBox="0 0 400 256" 
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Base terrain */}
            <defs>
              <pattern id="grass" patternUnits="userSpaceOnUse" width="4" height="4">
                <rect width="4" height="4" fill="#dcfce7"/>
                <circle cx="1" cy="1" r="0.5" fill="#bbf7d0" opacity="0.5"/>
                <circle cx="3" cy="3" r="0.3" fill="#86efac" opacity="0.3"/>
              </pattern>
              <pattern id="buildings" patternUnits="userSpaceOnUse" width="8" height="8">
                <rect width="8" height="8" fill="#f3f4f6"/>
                <rect x="1" y="1" width="2" height="2" fill="#e5e7eb" stroke="#d1d5db" strokeWidth="0.2"/>
                <rect x="5" y="2" width="1.5" height="1.5" fill="#e5e7eb" stroke="#d1d5db" strokeWidth="0.2"/>
              </pattern>
            </defs>
            
            {/* Grass/terrain base */}
            <rect width="400" height="256" fill="url(#grass)"/>
            
            {/* River */}
            <path 
              d="M 0,180 Q 100,160 200,180 T 400,170" 
              stroke="#60a5fa" 
              strokeWidth="12" 
              fill="none" 
              opacity="0.7"
            />
            <path 
              d="M 0,180 Q 100,160 200,180 T 400,170" 
              stroke="#3b82f6" 
              strokeWidth="8" 
              fill="none" 
              opacity="0.5"
            />
            
            {/* Main road */}
            <path 
              d="M 50,0 L 80,120 L 150,150 L 250,140 L 350,180 L 400,200" 
              stroke="#9ca3af" 
              strokeWidth="8" 
              fill="none"
            />
            <path 
              d="M 50,0 L 80,120 L 150,150 L 250,140 L 350,180 L 400,200" 
              stroke="#6b7280" 
              strokeWidth="6" 
              fill="none"
            />
            
            {/* Secondary roads */}
            <path 
              d="M 0,80 L 120,90 L 180,110" 
              stroke="#9ca3af" 
              strokeWidth="4" 
              fill="none"
            />
            <path 
              d="M 0,80 L 120,90 L 180,110" 
              stroke="#6b7280" 
              strokeWidth="3" 
              fill="none"
            />
            
            <path 
              d="M 200,50 L 280,80 L 400,70" 
              stroke="#9ca3af" 
              strokeWidth="4" 
              fill="none"
            />
            <path 
              d="M 200,50 L 280,80 L 400,70" 
              stroke="#6b7280" 
              strokeWidth="3" 
              fill="none"
            />
            
            {/* Village center (buildings cluster) */}
            <rect x="90" y="70" width="40" height="30" fill="#e5e7eb" stroke="#d1d5db" strokeWidth="1" rx="2"/>
            <rect x="95" y="75" width="8" height="8" fill="#f9fafb" stroke="#d1d5db" strokeWidth="0.5"/>
            <rect x="110" y="75" width="8" height="8" fill="#f9fafb" stroke="#d1d5db" strokeWidth="0.5"/>
            <rect x="95" y="87" width="8" height="8" fill="#f9fafb" stroke="#d1d5db" strokeWidth="0.5"/>
            <rect x="110" y="87" width="8" height="8" fill="#f9fafb" stroke="#d1d5db" strokeWidth="0.5"/>
            
            {/* Scattered houses */}
            <rect x="180" y="190" width="16" height="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="0.5" rx="1"/>
            <polygon points="180,190 188,185 196,190" fill="#dc2626"/>
            
            <rect x="320" y="100" width="18" height="14" fill="#ddd6fe" stroke="#8b5cf6" strokeWidth="0.5" rx="1"/>
            <polygon points="320,100 329,94 338,100" fill="#dc2626"/>
            
            <rect x="60" y="200" width="14" height="10" fill="#fce7f3" stroke="#ec4899" strokeWidth="0.5" rx="1"/>
            <polygon points="60,200 67,196 74,200" fill="#dc2626"/>
            
            <rect x="280" y="220" width="16" height="12" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="0.5" rx="1"/>
            <polygon points="280,220 288,215 296,220" fill="#dc2626"/>
            
            {/* Trees/vegetation */}
            <circle cx="40" cy="40" r="6" fill="#22c55e" opacity="0.6"/>
            <circle cx="42" cy="38" r="4" fill="#16a34a" opacity="0.8"/>
            
            <circle cx="160" cy="30" r="8" fill="#22c55e" opacity="0.6"/>
            <circle cx="165" cy="28" r="5" fill="#16a34a" opacity="0.8"/>
            
            <circle cx="300" cy="160" r="7" fill="#22c55e" opacity="0.6"/>
            <circle cx="303" cy="157" r="4" fill="#16a34a" opacity="0.8"/>
            
            <circle cx="380" cy="40" r="5" fill="#22c55e" opacity="0.6"/>
            <circle cx="382" cy="38" r="3" fill="#16a34a" opacity="0.8"/>
            
            {/* Small paths */}
            <path d="M 150,150 L 185,190" stroke="#a3a3a3" strokeWidth="2" fill="none" opacity="0.7"/>
            <path d="M 280,80 L 320,100" stroke="#a3a3a3" strokeWidth="2" fill="none" opacity="0.7"/>
            <path d="M 130,100 L 160,30" stroke="#a3a3a3" strokeWidth="2" fill="none" opacity="0.7"/>
            
            {/* Well/water source indicator */}
            <circle cx="80" cy="170" r="4" fill="#0ea5e9" stroke="#0284c7" strokeWidth="1"/>
            <circle cx="80" cy="170" r="2" fill="#f0f9ff"/>
            
            {/* Bridge over river */}
            <rect x="190" y="175" width="20" height="10" fill="#78716c" rx="1"/>
            <rect x="192" y="177" width="16" height="6" fill="#a8a29e"/>
          </svg>
          
          {/* Subtle overlay grid for coordinate reference */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `
                linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }}
          />
          
          {/* Map markers */}
          {mapAreas.map((area) => {
            const IconComponent = getMarkerIcon(area.type);
            return (
              <div
                key={area.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                style={{ left: `${area.x}%`, top: `${area.y}%` }}
              >
                {/* Marker */}
                <div className={`
                  relative w-8 h-8 rounded-full border-2 flex items-center justify-center
                  ${getMarkerColor(area.type, area.risk)}
                  shadow-lg hover:scale-110 transition-transform duration-200
                `}>
                  <IconComponent className="h-4 w-4 text-white" />
                  
                  {/* Pulse animation for high risk areas */}
                  {area.risk === 'high' && (
                    <div className="absolute inset-0 rounded-full animate-ping bg-red-400 opacity-75" />
                  )}
                </div>

                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                  <div className="bg-white rounded-lg shadow-lg border p-3 w-48">
                    <h4 className="font-semibold text-sm text-gray-800 mb-1">
                      {area.title}
                    </h4>
                    <p className="text-xs text-gray-600 mb-2">
                      {area.description}
                    </p>
                    <Badge 
                      className={`text-xs ${getRiskBadgeColor(area.risk)}`}
                      variant="outline"
                    >
                      {getRiskText(area.risk)}
                    </Badge>
                  </div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-white" />
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-gray-600 mt-2 text-center">
          {t.tapForDetails}
        </p>
      </Card>

      {/* Legend */}
      <Card className="p-4">
        <h4 className="font-semibold text-gray-800 mb-3">{t.legend}</h4>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
              <AlertTriangle className="h-2.5 w-2.5 text-white" />
            </div>
            <span className="text-gray-700">{t.outbreak}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center">
              <Droplets className="h-2.5 w-2.5 text-white" />
            </div>
            <span className="text-gray-700">{t.contaminated}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
              <Shield className="h-2.5 w-2.5 text-white" />
            </div>
            <span className="text-gray-700">{t.safe}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
              <Users className="h-2.5 w-2.5 text-white" />
            </div>
            <span className="text-gray-700">{t.ashaWorker}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-500 rounded-full flex items-center justify-center">
              <Heart className="h-2.5 w-2.5 text-white" />
            </div>
            <span className="text-gray-700">{t.healthCenter}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-cyan-500 rounded-full flex items-center justify-center">
              <Droplets className="h-2.5 w-2.5 text-white" />
            </div>
            <span className="text-gray-700">{t.waterSource}</span>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button 
          variant="outline" 
          className="gap-2 border-cyan-200 text-cyan-700 hover:bg-cyan-50"
          onClick={() => {
            // Mock navigation function
            alert('Opening navigation...');
          }}
        >
          <Navigation className="h-4 w-4" />
          {t.navigate}
        </Button>
        <Button 
          variant="outline" 
          className="gap-2 border-orange-200 text-orange-700 hover:bg-orange-50"
          onClick={() => {
            // Mock report function
            alert('Opening report form...');
          }}
        >
          <AlertTriangle className="h-4 w-4" />
          {t.report}
        </Button>
      </div>
    </div>
  );
}