import { Droplets, Plus } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  // Auto-advance after 3 seconds
  setTimeout(onComplete, 3000);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-400 via-emerald-400 to-blue-500 flex flex-col items-center justify-center p-6 text-white">
      {/* Logo */}
      <div className="relative mb-8">
        <div className="relative">
          <Droplets className="h-24 w-24 text-white drop-shadow-lg" />
          <div className="absolute -top-2 -right-2 bg-white rounded-full p-2">
            <Plus className="h-8 w-8 text-emerald-500" />
          </div>
        </div>
      </div>
      
      {/* App Name */}
      <h1 className="text-4xl font-bold mb-2 text-center tracking-wide">
        Jeevan Jal
      </h1>
      
      {/* Tagline */}
      <p className="text-xl text-center text-white/90 mb-8 max-w-xs">
        Smart Health, Safe Water
      </p>
      
      {/* Loading indicator */}
      <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
      
      {/* Bottom text */}
      <p className="absolute bottom-8 text-sm text-white/80 text-center">
        Empowering Rural Communities
      </p>
    </div>
  );
}