import { X, MapPin, AlertTriangle } from 'lucide-react';

interface MapModalProps {
  isOpen: boolean;
  onClose: () => void;
  journeyName: string;
  from: string;
  to: string;
}

export default function MapModal({ isOpen, onClose, journeyName, from, to }: MapModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Journey Map</h3>
            <p className="text-sm text-slate-600 mt-1">{journeyName}</p>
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
              src={`https://www.google.com/maps/embed/v1/directions?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(to)}&mode=driving`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl"
            ></iframe>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-xs text-blue-600 font-medium">Starting Point</p>
                  <p className="text-sm font-semibold text-blue-900">{from}</p>
                </div>
              </div>
            </div>
            <div className="bg-green-50 rounded-xl p-4 border border-green-200">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-xs text-green-600 font-medium">Destination</p>
                  <p className="text-sm font-semibold text-green-900">{to}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 bg-yellow-50 rounded-xl p-4 border border-yellow-200">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-yellow-900">Live Tracking Active</p>
                <p className="text-xs text-yellow-700 mt-1">
                  Your route is being monitored for safety hazards, dangerous zones, and weather conditions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
