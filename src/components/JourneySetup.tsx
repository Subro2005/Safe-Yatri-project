import { useState, useEffect } from 'react';
import { ArrowLeft, Navigation, Cloud, Droplets, Wind, Sun } from 'lucide-react';

interface JourneySetupProps {
  onBack: () => void;
  onStartJourney: (journeyName: string, from: string, to: string) => void;
}

export default function JourneySetup({ onBack, onStartJourney }: JourneySetupProps) {
  const [journeyName, setJourneyName] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [showWeather, setShowWeather] = useState(false);
  const [weather, setWeather] = useState({
    temp: 28,
    condition: 'Partly Cloudy',
    humidity: 65,
    windSpeed: 12,
    rainChance: 30
  });

  useEffect(() => {
    if (journeyName && from && to) {
      const temps = [25, 28, 30, 32, 27];
      const conditions = ['Clear Sky', 'Partly Cloudy', 'Cloudy', 'Light Rain Expected'];
      setWeather({
        temp: temps[Math.floor(Math.random() * temps.length)],
        condition: conditions[Math.floor(Math.random() * conditions.length)],
        humidity: Math.floor(Math.random() * 30) + 50,
        windSpeed: Math.floor(Math.random() * 15) + 5,
        rainChance: Math.floor(Math.random() * 60) + 10
      });
    }
  }, [journeyName, from, to]);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (journeyName.trim() && from.trim() && to.trim()) {
      setShowWeather(true);
    }
  };

  const handleStartJourney = () => {
    onStartJourney(journeyName, from, to);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900">
      <nav className="px-6 py-6">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Home</span>
          </button>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Navigation className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Start Your Journey</h2>
              <p className="text-slate-600 mt-1">Enter your journey details to begin monitoring</p>
            </div>
          </div>

          {!showWeather ? (
            <form onSubmit={handleNext} className="space-y-6">
            <div>
              <label htmlFor="journeyName" className="block text-sm font-semibold text-slate-700 mb-2">
                Journey Name *
              </label>
              <input
                type="text"
                id="journeyName"
                value={journeyName}
                onChange={(e) => setJourneyName(e.target.value)}
                placeholder="e.g., Morning Commute, Delhi Trip, Weekend Drive"
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-slate-900 placeholder-slate-400"
                required
              />
            </div>

            <div>
              <label htmlFor="from" className="block text-sm font-semibold text-slate-700 mb-2">
                Starting Location *
              </label>
              <input
                type="text"
                id="from"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder="e.g., Guwahati, Assam"
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-slate-900 placeholder-slate-400"
                required
              />
            </div>

            <div>
              <label htmlFor="to" className="block text-sm font-semibold text-slate-700 mb-2">
                Destination *
              </label>
              <input
                type="text"
                id="to"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="e.g., Delhi, NCR"
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-slate-900 placeholder-slate-400"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
            >
              <Navigation className="w-5 h-5" />
              <span>Next: View Weather</span>
            </button>
          </form>
          ) : (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-2xl p-6 border border-blue-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center space-x-2">
                  <Cloud className="w-6 h-6 text-blue-600" />
                  <span>Weather Conditions</span>
                </h3>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center space-x-2 mb-2">
                      <Sun className="w-5 h-5 text-orange-500" />
                      <span className="text-sm text-slate-600">Temperature</span>
                    </div>
                    <p className="text-3xl font-bold text-slate-900">{weather.temp}°C</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center space-x-2 mb-2">
                      <Droplets className="w-5 h-5 text-blue-500" />
                      <span className="text-sm text-slate-600">Rain Chance</span>
                    </div>
                    <p className="text-3xl font-bold text-slate-900">{weather.rainChance}%</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center space-x-2 mb-2">
                      <Cloud className="w-5 h-5 text-slate-500" />
                      <span className="text-sm text-slate-600">Humidity</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{weather.humidity}%</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center space-x-2 mb-2">
                      <Wind className="w-5 h-5 text-teal-500" />
                      <span className="text-sm text-slate-600">Wind Speed</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{weather.windSpeed} km/h</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4">
                  <p className="text-sm font-semibold text-slate-900 mb-1">Forecast</p>
                  <p className="text-slate-700">{weather.condition}</p>
                  {weather.rainChance > 50 && (
                    <p className="text-sm text-orange-600 mt-2 font-medium">⚠️ High chance of rain. Drive carefully!</p>
                  )}
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowWeather(false)}
                  className="flex-1 bg-slate-100 text-slate-700 px-6 py-4 rounded-xl font-semibold hover:bg-slate-200 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handleStartJourney}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
                >
                  <Navigation className="w-5 h-5" />
                  <span>Start Journey</span>
                </button>
              </div>
            </div>
          )}

          {!showWeather && (
            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-600 text-center">
                Safe Yatri will monitor your speed, route hazards, and weather conditions in real-time
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
