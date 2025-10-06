import { Shield, Gauge, Cloud, MapPin, Users, TrendingDown } from 'lucide-react';

const features = [
  {
    icon: Gauge,
    title: 'Speed Monitoring',
    description: 'Real-time speed tracking with instant alerts when exceeding safe limits',
    color: 'bg-red-500',
    lightColor: 'bg-red-50',
    textColor: 'text-red-600'
  },
  {
    icon: Cloud,
    title: 'Weather Alerts',
    description: 'Get warnings about fog, rain, and adverse weather conditions ahead',
    color: 'bg-yellow-500',
    lightColor: 'bg-yellow-50',
    textColor: 'text-yellow-600'
  },
  {
    icon: MapPin,
    title: 'Danger Zone Detection',
    description: 'Identify accident-prone areas and high-risk zones along your route',
    color: 'bg-orange-500',
    lightColor: 'bg-orange-50',
    textColor: 'text-orange-600'
  },
  {
    icon: Shield,
    title: 'Emergency SOS',
    description: 'One-tap emergency alert to share location with contacts and authorities',
    color: 'bg-blue-500',
    lightColor: 'bg-blue-50',
    textColor: 'text-blue-600'
  },
  {
    icon: Users,
    title: 'Passenger Alerts',
    description: 'Keep passengers informed with safety notifications throughout the journey',
    color: 'bg-green-500',
    lightColor: 'bg-green-50',
    textColor: 'text-green-600'
  },
  {
    icon: TrendingDown,
    title: 'Traffic Updates',
    description: 'Live traffic congestion data and alternative route suggestions',
    color: 'bg-purple-500',
    lightColor: 'bg-purple-50',
    textColor: 'text-purple-600'
  }
];

export default function Features() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4">
            <Shield className="w-4 h-4" />
            <span className="text-sm font-semibold">Comprehensive Protection</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Features Built for Safety
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Advanced technology to keep you aware and protected on every journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-slate-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-200"
              >
                <div className={`${feature.lightColor} ${feature.textColor} w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
