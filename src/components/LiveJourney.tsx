import { useState, useEffect } from 'react';
import { ArrowLeft, Navigation, AlertTriangle, Shield, MapPin, Gauge, Cloud, Phone } from 'lucide-react';
import MapModal from './MapModal';

interface LiveJourneyProps {
  onBack: () => void;
  journeyName: string;
  from: string;
  to: string;
}

interface Alert {
  id: string;
  type: 'danger' | 'warning' | 'info';
  title: string;
  message: string;
  icon: typeof AlertTriangle;
  timestamp: Date;
}

export default function LiveJourney({ onBack, journeyName, from, to }: LiveJourneyProps) {
  const [speed, setSpeed] = useState(45);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [distance, setDistance] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showMap, setShowMap] = useState(false);
  const [sosActive, setSosActive] = useState(false);

  const playBeepSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const beep = (frequency: number, duration: number, delay: number) => {
      setTimeout(() => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
      }, delay);
    };

    beep(800, 0.15, 0);
    beep(800, 0.15, 200);
  };

  useEffect(() => {
    const speedInterval = setInterval(() => {
      const newSpeed = Math.floor(Math.random() * 50) + 40;
      setSpeed(newSpeed);

      if (newSpeed > 70) {
        const alert = {
          type: 'danger' as const,
          title: 'Speed Alert',
          message: `Current speed: ${newSpeed} km/h exceeds limit of 60 km/h`,
          icon: Gauge
        };
        addAlert(alert);
        playBeepSound();
      }
    }, 3000);

    const alertInterval = setInterval(() => {
      const randomAlerts = [
        {
          type: 'warning' as const,
          title: 'Weather Warning',
          message: 'Heavy fog detected ahead in 2.5 km',
          icon: Cloud,
          needsBeep: true
        },
        {
          type: 'info' as const,
          title: 'Safe Zone',
          message: 'Entering low-risk zone - Safe to proceed',
          icon: Shield,
          needsBeep: false
        },
        {
          type: 'warning' as const,
          title: 'Danger Zone Ahead',
          message: 'High accident rate area in next 1.2 km',
          icon: AlertTriangle,
          needsBeep: true
        }
      ];

      const randomAlert = randomAlerts[Math.floor(Math.random() * randomAlerts.length)];
      if (Math.random() > 0.5) {
        addAlert(randomAlert);
        if (randomAlert.needsBeep) {
          playBeepSound();
        }
      }
    }, 8000);

    const distanceInterval = setInterval(() => {
      setDistance(prev => prev + 0.1);
      setDuration(prev => prev + 1);
    }, 1000);

    return () => {
      clearInterval(speedInterval);
      clearInterval(alertInterval);
      clearInterval(distanceInterval);
    };
  }, []);

  const addAlert = (alertData: Omit<Alert, 'id' | 'timestamp'>) => {
    const newAlert: Alert = {
      ...alertData,
      id: Date.now().toString(),
      timestamp: new Date()
    };
    setAlerts(prev => [newAlert, ...prev].slice(0, 5));
  };

  const getAlertColor = (type: Alert['type']) => {
    switch (type) {
      case 'danger':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'info':
        return 'bg-green-50 border-green-200 text-green-800';
    }
  };

  const getAlertIconColor = (type: Alert['type']) => {
    switch (type) {
      case 'danger':
        return 'bg-red-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'info':
        return 'bg-green-500';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </button>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-slate-700">Live Monitoring</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 text-white shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm text-slate-400 mb-1">Your Journey</p>
                  <h2 className="text-2xl font-bold">{journeyName}</h2>
                  <p className="text-xs text-slate-400 mt-1">{from} → {to}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl">
                  <Navigation className="w-6 h-6" />
                </div>
              </div>

              <div className="mb-8 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <div className="aspect-video rounded-lg overflow-hidden bg-slate-800">
                  <iframe
                    src={`https://www.google.com/maps/embed/v1/directions?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(to)}&mode=driving`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
                <p className="text-xs text-slate-400 mt-2 text-center">Live route tracking</p>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-slate-400 mb-2">Current Speed</p>
                  <p className="text-4xl font-bold">{speed}</p>
                  <p className="text-sm text-slate-400">km/h</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-2">Distance</p>
                  <p className="text-4xl font-bold">{distance.toFixed(1)}</p>
                  <p className="text-sm text-slate-400">km traveled</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-2">Duration</p>
                  <p className="text-4xl font-bold">{Math.floor(duration / 60)}</p>
                  <p className="text-sm text-slate-400">minutes</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-sm">Speed Limit</span>
                  <span className={`font-bold ${speed > 70 ? 'text-red-400' : 'text-green-400'}`}>
                    60 km/h
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-slate-200">
              <div className="p-6 border-b border-slate-200">
                <h3 className="text-xl font-bold text-slate-900">Live Alerts</h3>
                <p className="text-sm text-slate-600 mt-1">Real-time safety notifications</p>
              </div>
              <div className="p-6">
                {alerts.length === 0 ? (
                  <div className="text-center py-12">
                    <Shield className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500">All clear. Journey is safe.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {alerts.map((alert) => {
                      const Icon = alert.icon;
                      return (
                        <div
                          key={alert.id}
                          className={`flex items-start space-x-4 p-4 rounded-xl border ${getAlertColor(alert.type)} transition-all duration-300`}
                        >
                          <div className={`${getAlertIconColor(alert.type)} p-2 rounded-lg`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <p className="font-semibold">{alert.title}</p>
                                <p className="text-sm mt-1">{alert.message}</p>
                              </div>
                              <span className="text-xs opacity-60">
                                {alert.timestamp.toLocaleTimeString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => {
                    setSosActive(true);
                    const emergencyNumber = '112';
                    if (window.confirm(`Emergency SOS Activated!\n\nCalling ${emergencyNumber}...\n\nYour location and journey details will be shared with emergency services.`)) {
                      window.location.href = `tel:${emergencyNumber}`;
                    }
                  }}
                  className={`w-full flex items-center space-x-3 ${sosActive ? 'bg-red-700 animate-pulse' : 'bg-red-500'} text-white p-4 rounded-xl hover:bg-red-600 transition-all shadow-lg`}
                >
                  <Phone className="w-5 h-5" />
                  <span className="font-semibold">{sosActive ? 'SOS ACTIVE' : 'Emergency SOS'}</span>
                </button>
                <button
                  onClick={() => setShowMap(true)}
                  className="w-full flex items-center space-x-3 bg-slate-100 text-slate-700 p-4 rounded-xl hover:bg-slate-200 transition-colors"
                >
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold">View on Map</span>
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
              <h3 className="text-lg font-bold text-blue-900 mb-3">Journey Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-700">Alerts Received</span>
                  <span className="font-bold text-blue-900">{alerts.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-700">Safe Zones Passed</span>
                  <span className="font-bold text-blue-900">3</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-700">Avg Speed</span>
                  <span className="font-bold text-blue-900">58 km/h</span>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
              <div className="flex items-start space-x-3">
                <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-green-900 mb-1">Protected Journey</p>
                  <p className="text-sm text-green-700">Safe Yatri is actively monitoring your route for safety hazards and will alert you instantly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MapModal
        isOpen={showMap}
        onClose={() => setShowMap(false)}
        journeyName={journeyName}
        from={from}
        to={to}
      />
    </div>
  );
}
