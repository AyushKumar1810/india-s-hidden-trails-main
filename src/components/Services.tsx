import { MapPin, Home, Car, Calendar, Smartphone, Headphones } from 'lucide-react';

const services = [
  {
    icon: MapPin,
    title: 'Local Guides',
    description: 'Multilingual professional local tour guides who know every hidden trail and secret spot.',
  },
  {
    icon: Home,
    title: 'Accommodation',
    description: 'Curated homestays, boutique hotels, and luxury options that immerse you in local culture.',
  },
  {
    icon: Car,
    title: 'Transportation',
    description: 'Seamless travel arrangements from airport pickup to scenic mountain drives.',
  },
  {
    icon: Calendar,
    title: 'Itinerary Planning',
    description: 'Customized and flexible plans tailored to your interests and pace.',
  },
  {
    icon: Smartphone,
    title: 'Tech Platform',
    description: 'Easy-to-use website and upcoming mobile app for booking and real-time updates.',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    description: 'Real-time assistance throughout your journey, 24/7 dedicated support.',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <span className="text-primary text-sm font-semibold tracking-wide uppercase">Our Services</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
            Comprehensive Travel <span className="italic text-primary">Solutions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We provide a full suite of services to ensure a seamless and enriching 
            travel experience from start to finish.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-8 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-terracotta flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
