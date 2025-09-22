import React from "react";
import { ArrowLeft, Phone, RotateCcw, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import LanguageToggle from "./LanguageToggle";

interface PhoneVerificationScreenProps {
  phoneNumber: string;
  onBack: () => void;
  onVerified: () => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

const translations = {
  en: {
    title: "Verify Your Phone",
    subtitle: "Enter Verification Code",
    sentTo: "We sent a 6-digit code to",
    enterCode: "Enter verification code",
    codePlaceholder: "000000",
    verify: "Verify Phone Number",
    resend: "Resend Code",
    didntReceive: "Didn't receive the code?",
    codeExpires: "Code expires in",
    minutes: "minutes",
    verifying: "Verifying...",
    success: "Phone Verified Successfully!",
    invalid: "Invalid verification code",
    expired: "Code has expired"
  },
  hi: {
    title: "अपना फोन सत्यापित करें",
    subtitle: "सत्यापन कोड दर्ज करें",
    sentTo: "हमने 6-अंकीय कोड भेजा है",
    enterCode: "सत्यापन कोड दर्ज करें",
    codePlaceholder: "000000",
    verify: "फोन नंबर सत्यापित करें",
    resend: "कोड फिर से भेजें",
    didntReceive: "कोड नहीं मिला?",
    codeExpires: "कोड समाप्त होगा",
    minutes: "मिनट में",
    verifying: "सत्यापित कर रहे हैं...",
    success: "फोन सफलतापूर्वक सत्यापित!",
    invalid: "गलत सत्यापन कोड",
    expired: "कोड समाप्त हो गया है"
  },
  as: {
    title: "আপোনাৰ ফোন সত্যাপন কৰক",
    subtitle: "সত্যাপন কোড দিয়ক",
    sentTo: "আমি ৬-অংকৰ কোড পঠিয়াইছো",
    enterCode: "সত্যাপন কোড দিয়ক",
    codePlaceholder: "000000",
    verify: "ফোন নম্বৰ সত্যাপন কৰক",
    resend: "কোড পুনৰ পঠিয়াওক",
    didntReceive: "কোড পোৱা নাই?",
    codeExpires: "কোড শেষ হ'ব",
    minutes: "মিনিটত",
    verifying: "সত্যাপন কৰি আছে...",
    success: "ফোন সফলভাৱে সত্যাপিত!",
    invalid: "ভুল সত্যাপন কোড",
    expired: "কোড শেষ হৈ গৈছে"
  },
  lus: {
    title: "I phone finfiahna siam rawh",
    subtitle: "Finfiahna code ziak rawh",
    sentTo: "Digit 6 code kan thawn",
    enterCode: "Finfiahna code ziak rawh",
    codePlaceholder: "000000",
    verify: "Phone number finfiahna siam rawh",
    resend: "Code nawn thawn rawh",
    didntReceive: "Code la hmu lo em?",
    codeExpires: "Code chu a bo ang",
    minutes: "minute-ah",
    verifying: "Finfiahna siam mek...",
    success: "Phone hlawhtling takin finfiahna a ni!",
    invalid: "Finfiahna code dik lo",
    expired: "Code chu a bo tawh"
  }
};

export default function PhoneVerificationScreen({ phoneNumber, onBack, onVerified, language, onLanguageChange }: PhoneVerificationScreenProps) {
  const t = translations[language as keyof typeof translations] || translations.en;
  const [code, setCode] = React.useState("");
  const [isVerifying, setIsVerifying] = React.useState(false);
  const [isVerified, setIsVerified] = React.useState(false);
  const [timeLeft, setTimeLeft] = React.useState(300); // 5 minutes
  const [canResend, setCanResend] = React.useState(false);
  const [error, setError] = React.useState("");

  // Timer countdown
  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCodeChange = (value: string) => {
    const numericCode = value.replace(/\D/g, '').slice(0, 6);
    setCode(numericCode);
    setError("");

    // Auto-verify when 6 digits are entered
    if (numericCode.length === 6) {
      setTimeout(() => verifyCode(numericCode), 500);
    }
  };

  const verifyCode = async (codeToVerify?: string) => {
    const finalCode = codeToVerify || code;
    if (finalCode.length !== 6) return;

    setIsVerifying(true);
    setError("");

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Demo: accept 123456 as valid code
    if (finalCode === "123456") {
      setIsVerified(true);
      setTimeout(() => {
        onVerified();
      }, 1500);
    } else {
      setError(t.invalid);
    }
    
    setIsVerifying(false);
  };

  const handleResendCode = async () => {
    setCanResend(false);
    setTimeLeft(300);
    setCode("");
    setError("");
    
    // Simulate resend API call
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  // Success state
  if (isVerified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-cyan-50 flex items-center justify-center p-4">
        <Card className="p-8 text-center max-w-md w-full">
          <div className="mb-6">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-12 w-12 text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">{t.success}</h2>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-emerald-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="font-bold text-gray-800">{t.title}</h1>
              <p className="text-sm text-gray-600">{t.subtitle}</p>
            </div>
          </div>
          <LanguageToggle 
            currentLanguage={language} 
            onLanguageChange={onLanguageChange} 
          />
        </div>
      </div>

      <div className="p-4 flex items-center justify-center min-h-[calc(100vh-80px)]">
        <Card className="p-8 text-center max-w-md w-full">
          {/* Phone Icon */}
          <div className="w-20 h-20 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Phone className="h-10 w-10 text-cyan-600" />
          </div>

          {/* Phone Number Display */}
          <div className="mb-6">
            <p className="text-gray-600 mb-2">{t.sentTo}</p>
            <p className="font-semibold text-lg text-gray-800">{phoneNumber}</p>
          </div>

          {/* Code Input */}
          <div className="space-y-4 mb-6">
            <Label htmlFor="code" className="block text-left">{t.enterCode}</Label>
            <Input
              id="code"
              type="text"
              inputMode="numeric"
              placeholder={t.codePlaceholder}
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
              className={`text-center text-2xl tracking-widest h-14 ${error ? 'border-red-500' : ''}`}
              maxLength={6}
              autoFocus
            />
            {error && (
              <p className="text-sm text-red-500 text-left">{error}</p>
            )}
          </div>

          {/* Timer */}
          {timeLeft > 0 && (
            <div className="mb-6">
              <p className="text-sm text-gray-500">
                {t.codeExpires} {formatTime(timeLeft)}
              </p>
            </div>
          )}

          {/* Verify Button */}
          <Button 
            onClick={() => verifyCode()}
            disabled={code.length !== 6 || isVerifying}
            className="w-full h-12 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold mb-4"
            size="lg"
          >
            {isVerifying ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                {t.verifying}
              </div>
            ) : (
              t.verify
            )}
          </Button>

          {/* Resend Code */}
          <div className="space-y-2">
            <p className="text-sm text-gray-600">{t.didntReceive}</p>
            <Button
              variant="link"
              onClick={handleResendCode}
              disabled={!canResend}
              className="text-cyan-600 p-0 h-auto"
            >
              <div className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                {t.resend}
              </div>
            </Button>
          </div>

          {/* Demo Code Hint */}
          <div className="mt-6 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
            <p className="text-xs text-yellow-800">
              <strong>Demo:</strong> Use code <code className="font-mono">123456</code> to verify
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}