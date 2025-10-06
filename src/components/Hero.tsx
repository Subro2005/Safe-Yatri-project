import { Shield, AlertTriangle, Navigation } from 'lucide-react';

interface HeroProps {
  onStartJourney: () => void;
}

export default function Hero({ onStartJourney }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')] opacity-30"></div>

      <nav className="relative z-10 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white/10 backdrop-blur-sm p-2.5 rounded-xl">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Safe Yatri</h1>
              <p className="text-xs text-blue-100">Your Road Safety Companion</p>
            </div>
          </div>
          <button
            onClick={onStartJourney}
            className="hidden md:flex items-center space-x-2 bg-white text-blue-700 px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Navigation className="w-4 h-4" />
            <span>Start Journey</span>
          </button>
        </div>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-white font-medium">Live Safety Monitoring</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              Travel Safe,<br />
              <span className="text-blue-200">Arrive Alive</span>
            </h2>

            <p className="text-xl text-blue-100 leading-relaxed">
              Real-time alerts for overspeeding, dangerous zones, weather hazards, and traffic conditions.
              Because every journey matters.
            </p>

            <div>
              <button
                onClick={onStartJourney}
                className="flex items-center justify-center space-x-2 bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                <Navigation className="w-5 h-5" />
                <span>Start Your Journey</span>
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-white">1.5L+</p>
                <p className="text-sm text-blue-200">Lives Lost Yearly</p>
              </div>
              <div className="h-12 w-px bg-white/20"></div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">67%</p>
                <p className="text-sm text-blue-200">Due to Overspeeding</p>
              </div>
              <div className="h-12 w-px bg-white/20"></div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">24/7</p>
                <p className="text-sm text-blue-200">Protection</p>
              </div>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-start space-x-4 bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-xl p-4">
                  <div className="bg-red-500 p-2 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-semibold">Speed Alert</p>
                    <p className="text-sm text-red-100">Current: 82 km/h | Limit: 60 km/h</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 bg-yellow-500/20 backdrop-blur-sm border border-yellow-400/30 rounded-xl p-4">
                  <div className="bg-yellow-500 p-2 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-semibold">Weather Warning</p>
                    <p className="text-sm text-yellow-100">Heavy fog detected ahead - 2.5 km</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 bg-green-500/20 backdrop-blur-sm border border-green-400/30 rounded-xl p-4">
                  <div className="bg-green-500 p-2 rounded-lg">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-semibold">Safe Route</p>
                    <p className="text-sm text-green-100">Low accident zone - Safe to proceed</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="flex items-center justify-between">
                  <span className="text-white/80 text-sm">Journey Status</span>
                  <span className="text-green-400 font-semibold text-sm">Active Monitoring</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
