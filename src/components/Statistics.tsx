import { AlertTriangle, Users, Clock, TrendingDown } from 'lucide-react';

const stats = [
  {
    icon: AlertTriangle,
    value: '1.5 Lakh+',
    label: 'Annual Road Fatalities in India',
    subtitle: 'One life every 4 minutes',
    color: 'text-red-600',
    bgColor: 'bg-red-100'
  },
  {
    icon: TrendingDown,
    value: '67%',
    label: 'Accidents Due to Overspeeding',
    subtitle: 'Leading preventable cause',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100'
  },
  {
    icon: Users,
    value: '18-35',
    label: 'Most Affected Age Group',
    subtitle: 'Youth and young professionals',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  {
    icon: Clock,
    value: '16,000',
    label: 'Fog-Related Accidents Annually',
    subtitle: 'Weather hazard risks',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100'
  }
];

export default function Statistics() {
  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            The Reality of Road Safety in India
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Behind every statistic is a story. Let's work together to change these numbers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200"
              >
                <div className={`${stat.bgColor} ${stat.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm font-semibold text-slate-700">{stat.label}</p>
                  <p className="text-xs text-slate-500">{stat.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-center">
          <p className="text-white text-lg md:text-xl font-medium">
            Together, we can reduce these numbers and save lives. Start your safe journey today.
          </p>
        </div>
      </div>
    </section>
  );
}
