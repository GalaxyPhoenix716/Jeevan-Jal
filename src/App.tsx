import { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import OnboardingScreen from './components/OnboardingScreen';
import LoginScreen from './components/LoginScreen';
import RegistrationScreen from './components/RegistrationScreen';
import PhoneVerificationScreen from './components/PhoneVerificationScreen';
import HomeDashboard from './components/HomeDashboard';
import ReportSymptoms from './components/ReportSymptoms';
import WaterQualityEntry from './components/WaterQualityEntry';
import AlertsAwareness from './components/AlertsAwareness';
import CommunityView from './components/CommunityView';
import ProfileScreen from './components/ProfileScreen';
import SettingsScreen from './components/SettingsScreen';
import AboutScreen from './components/AboutScreen';
import NotificationsScreen from './components/NotificationsScreen';
import RangerDashboard from './components/RangerDashboard';
import ClinicDashboard from './components/ClinicDashboard';
import MedicalDataUpload from './components/MedicalDataUpload';
import ContactASHA from './components/ContactASHA';
import TaskDetailScreen from './components/TaskDetailScreen';
import TaskUpdateScreen from './components/TaskUpdateScreen';
import TaskHistoryScreen from './components/TaskHistoryScreen';
import HamburgerMenu from './components/HamburgerMenu';
import { Button } from './components/ui/button';
import { Toaster } from './components/ui/sonner';
import { Menu } from 'lucide-react';

type Screen = 'splash' | 'onboarding' | 'login' | 'register' | 'phone-verification' | 'home' | 'symptoms' | 'water' | 'alerts' | 'community' | 'profile' | 'settings' | 'about' | 'notifications' | 'ranger-dashboard' | 'clinic-dashboard' | 'medical-upload' | 'contact-asha' | 'task-detail' | 'task-update' | 'task-history';
type UserRole = 'asha' | 'community' | 'ranger' | 'clinic' | null;
type AlertStatus = 'safe' | 'outbreak';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [language, setLanguage] = useState('en');
  const [alertStatus, setAlertStatus] = useState<AlertStatus>('outbreak'); // Demo with outbreak alert
  const [selectedTaskId, setSelectedTaskId] = useState<string | undefined>(undefined);
  const [isFirstTime, setIsFirstTime] = useState(true); // Track if it's user's first time
  const [registrationData, setRegistrationData] = useState<{
    phone: string;
    name: string;
    role: string;
  } | null>(null);

  const handleSplashComplete = () => {
    // Check if user has seen onboarding before (in real app, check localStorage)
    if (isFirstTime) {
      setCurrentScreen('onboarding');
    } else {
      setCurrentScreen('login');
    }
  };

  const handleOnboardingComplete = () => {
    setIsFirstTime(false);
    setCurrentScreen('login');
  };

  const handleRegister = () => {
    setCurrentScreen('register');
  };

  const handleRegistrationSubmit = (role: string, phone: string, name: string) => {
    setRegistrationData({ role, phone, name });
    setCurrentScreen('phone-verification');
  };

  const handlePhoneVerified = () => {
    if (registrationData) {
      setUserRole(registrationData.role as UserRole);
      // Navigate to appropriate dashboard based on role
      if (registrationData.role === 'community') {
        setCurrentScreen('community');
      } else if (registrationData.role === 'ranger') {
        setCurrentScreen('ranger-dashboard');
      } else if (registrationData.role === 'clinic') {
        setCurrentScreen('clinic-dashboard');
      } else {
        setCurrentScreen('home');
      }
    }
  };

  const handleBackToLogin = () => {
    setCurrentScreen('login');
    setRegistrationData(null);
  };

  const handleLogin = (role: string) => {
    setUserRole(role as UserRole);
    if (role === 'community') {
      setCurrentScreen('community');
    } else if (role === 'ranger') {
      setCurrentScreen('ranger-dashboard');
    } else if (role === 'clinic') {
      setCurrentScreen('clinic-dashboard');
    } else {
      setCurrentScreen('home');
    }
  };

  const handleNavigation = (screen: string, taskId?: string) => {
    setCurrentScreen(screen as Screen);
    if (taskId) {
      setSelectedTaskId(taskId);
    }
  };

  const handleBack = () => {
    if (userRole === 'community') {
      setCurrentScreen('community');
    } else if (userRole === 'ranger') {
      setCurrentScreen('ranger-dashboard');
    } else if (userRole === 'clinic') {
      setCurrentScreen('clinic-dashboard');
    } else {
      setCurrentScreen('home');
    }
  };

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentScreen('login');
  };

  // Add Google Fonts for better typography
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    // Apply font to body
    document.body.style.fontFamily = '"Nunito", system-ui, -apple-system, sans-serif';
    
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={handleSplashComplete} />;
      
      case 'onboarding':
        return (
          <OnboardingScreen 
            onComplete={handleOnboardingComplete}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      case 'login':
        return (
          <LoginScreen 
            onLogin={handleLogin}
            onRegister={handleRegister}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      case 'register':
        return (
          <RegistrationScreen 
            onBack={handleBackToLogin}
            onRegister={handleRegistrationSubmit}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      case 'phone-verification':
        return (
          <PhoneVerificationScreen 
            phoneNumber={registrationData?.phone || ''}
            onBack={handleBackToLogin}
            onVerified={handlePhoneVerified}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      case 'home':
        return (
          <HomeDashboard 
            onNavigate={handleNavigation}
            language={language}
            onLanguageChange={handleLanguageChange}
            alertStatus={alertStatus}
            hamburgerMenu={
              <HamburgerMenu
                userRole={userRole as 'asha' | 'community' | 'ranger' | 'clinic'}
                language={language}
                onNavigate={handleNavigation}
                onLogout={handleLogout}
                currentScreen={currentScreen}
              />
            }
          />
        );
      
      case 'symptoms':
        return (
          <ReportSymptoms 
            onBack={handleBack}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      case 'water':
        return (
          <WaterQualityEntry 
            onBack={handleBack}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      case 'alerts':
        return (
          <AlertsAwareness 
            onBack={handleBack}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      case 'community':
        return (
          <CommunityView 
            language={language}
            onLanguageChange={handleLanguageChange}
            alertStatus={alertStatus}
            onNavigate={handleNavigation}
            hamburgerMenu={
              <HamburgerMenu
                userRole={userRole as 'asha' | 'community' | 'ranger' | 'clinic'}
                language={language}
                onNavigate={handleNavigation}
                onLogout={handleLogout}
                currentScreen={currentScreen}
              />
            }
          />
        );
      
      case 'profile':
        return (
          <ProfileScreen 
            onBack={handleBack}
            language={language}
            onLanguageChange={handleLanguageChange}
            userRole={userRole as 'asha' | 'community' | 'ranger' | 'clinic'}
          />
        );
      
      case 'settings':
        return (
          <SettingsScreen 
            onBack={handleBack}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      case 'about':
        return (
          <AboutScreen 
            onBack={handleBack}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      case 'notifications':
        return (
          <NotificationsScreen 
            onBack={handleBack}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      case 'ranger-dashboard':
        return (
          <RangerDashboard 
            onNavigate={handleNavigation}
            language={language}
            onLanguageChange={handleLanguageChange}
            hamburgerMenu={
              <HamburgerMenu
                userRole={userRole as 'asha' | 'community' | 'ranger' | 'clinic'}
                language={language}
                onNavigate={handleNavigation}
                onLogout={handleLogout}
                currentScreen={currentScreen}
              />
            }
          />
        );
      
      case 'task-detail':
        return (
          <TaskDetailScreen 
            taskId={selectedTaskId}
            onBack={handleBack}
            onNavigate={handleNavigation}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      case 'task-update':
        return (
          <TaskUpdateScreen 
            taskId={selectedTaskId}
            onBack={handleBack}
            onNavigate={handleNavigation}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      case 'task-history':
        return (
          <TaskHistoryScreen 
            onBack={handleBack}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );

      case 'clinic-dashboard':
        return (
          <ClinicDashboard 
            onNavigate={handleNavigation}
            language={language}
            onLanguageChange={handleLanguageChange}
            hamburgerMenu={
              <HamburgerMenu
                userRole={userRole as 'asha' | 'community' | 'ranger' | 'clinic'}
                language={language}
                onNavigate={handleNavigation}
                onLogout={handleLogout}
                currentScreen={currentScreen}
              />
            }
          />
        );

      case 'medical-upload':
        return (
          <MedicalDataUpload 
            onBack={handleBack}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );

      case 'contact-asha':
        return (
          <ContactASHA 
            onBack={handleBack}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        );
      
      default:
        if (userRole === 'community') {
          return (
            <CommunityView 
              language={language}
              onLanguageChange={handleLanguageChange}
              alertStatus={alertStatus}
              onNavigate={handleNavigation}
              hamburgerMenu={
                <HamburgerMenu
                  userRole={userRole as 'asha' | 'community' | 'ranger' | 'clinic'}
                  language={language}
                  onNavigate={handleNavigation}
                  onLogout={handleLogout}
                  currentScreen={currentScreen}
                />
              }
            />
          );
        } else if (userRole === 'ranger') {
          return (
            <RangerDashboard 
              onNavigate={handleNavigation}
              language={language}
              onLanguageChange={handleLanguageChange}
              hamburgerMenu={
                <HamburgerMenu
                  userRole={userRole as 'asha' | 'community' | 'ranger' | 'clinic'}
                  language={language}
                  onNavigate={handleNavigation}
                  onLogout={handleLogout}
                  currentScreen={currentScreen}
                />
              }
            />
          );
        } else if (userRole === 'clinic') {
          return (
            <ClinicDashboard 
              onNavigate={handleNavigation}
              language={language}
              onLanguageChange={handleLanguageChange}
              hamburgerMenu={
                <HamburgerMenu
                  userRole={userRole as 'asha' | 'community' | 'ranger' | 'clinic'}
                  language={language}
                  onNavigate={handleNavigation}
                  onLogout={handleLogout}
                  currentScreen={currentScreen}
                />
              }
            />
          );
        } else {
          return (
            <HomeDashboard 
              onNavigate={handleNavigation}
              language={language}
              onLanguageChange={handleLanguageChange}
              alertStatus={alertStatus}
              hamburgerMenu={
                <HamburgerMenu
                  userRole={userRole as 'asha' | 'community' | 'ranger' | 'clinic'}
                  language={language}
                  onNavigate={handleNavigation}
                  onLogout={handleLogout}
                  currentScreen={currentScreen}
                />
              }
            />
          );
        }
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Mobile viewport meta tag simulation */}
      <div className="max-w-md mx-auto bg-white shadow-xl min-h-screen no-scrollbar overflow-y-auto">
        {renderScreen()}
        <Toaster position="top-center" richColors />
      </div>
    </div>
  );
}