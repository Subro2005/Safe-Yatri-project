import { X, MapPin, AlertTriangle, Cloud, Shield } from 'lucide-react';

interface SafetyMapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SafetyMapModal({ isOpen, onClose }: SafetyMapModalProps) {
  if (!isOpen) return null;

  const dangerZones = [
    { name: 'Delhi-Agra Highway KM 45', lat: 28.4595, lng: 77.0266, severity: 'High' },
    { name: 'Mumbai-Pune Expressway KM 78', lat: 18.9654, lng: 73.6055, severity: 'High' },
    { name: 'Bangalore ORR Junction', lat: 12.9352, lng: 77.6245, severity: 'Medium' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Safety Map</h3>
            <p className="text-sm text-slate-600 mt-1">Real-time hazard zones and safety information</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-slate-600" />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-slate-100 rounded-xl h-[500px] relative overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7545532.877917145!2d74.88119904472655!3d22.86548487946444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1709812345678!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl"
            ></iframe>
          </div>

          <div className="mt-6">
            <h4 className="text-lg font-bold text-slate-900 mb-4">Known Danger Zones</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {dangerZones.map((zone, index) => (
                <div key={index} className="bg-red-50 rounded-xl p-4 border border-red-200">
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-500 p-2 rounded-lg">
                      <AlertTriangle className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-red-900">{zone.name}</p>
                      <p className="text-xs text-red-700 mt-1">Severity: {zone.severity}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-red-50 rounded-xl p-4 border border-red-200">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <div>
                  <p className="text-xs text-red-600 font-medium">HIGH RISK</p>
                  <p className="text-sm font-semibold text-red-900">Danger Zones</p>
                </div>
              </div>
            </div>
            <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
              <div className="flex items-center space-x-3">
                <Cloud className="w-5 h-5 text-yellow-600" />
                <div>
                  <p className="text-xs text-yellow-600 font-medium">WEATHER</p>
                  <p className="text-sm font-semibold text-yellow-900">Active Alerts</p>
                </div>
              </div>
            </div>
            <div className="bg-green-50 rounded-xl p-4 border border-green-200">
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-xs text-green-600 font-medium">SAFE</p>
                  <p className="text-sm font-semibold text-green-900">Protected Routes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
