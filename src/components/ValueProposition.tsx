import { Compass, Users, Heart } from 'lucide-react';
import templeImage from '@/assets/destination-temple.jpg';
import homestayImage from '@/assets/destination-homestay.jpg';
import lakeImage from '@/assets/destination-lake.jpg';

const valueProps = [
  {
    icon: Compass,
    title: 'Hidden Gem Recommendations',
    description: 'Local-validated, off-the-beaten-path destinations with low tourism. Discover places only locals know.',
    image: templeImage,
  },
  {
    icon: Users,
    title: 'Community Empowerment',
    description: 'Direct benefits to local communities through training and premium earnings. Travel that gives back.',
    image: homestayImage,
  },
  {
    icon: Heart,
    title: 'Immersive Experiences',
    description: 'Cultural and experiential offerings that connect travelers with authentic local life and traditions.',
    image: lakeImage,
  },
];

const ValueProposition = () => {
  return (
    <section id="destinations" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-gold/10 rounded-full px-4 py-2 mb-6">
            <span className="text-gold text-sm font-semibold tracking-wide uppercase">Why Choose Us</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
            Beyond the <span className="italic text-primary">Tourist Trail</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Our unique value proposition lies in offering truly authentic experiences 
            that benefit both travelers and local communities.
          </p>
        </div>

        {/* Value Props */}
        <div className="space-y-20">
          {valueProps.map((prop, index) => (
            <div
              key={prop.title}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-12 items-center`}
            >
              {/* Image */}
              <div className="lg:w-1/2">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-gold/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img
                    src={prop.image}
                    alt={prop.title}
                    className="relative w-full h-80 lg:h-96 object-cover rounded-2xl shadow-card group-hover:shadow-elevated transition-shadow duration-500"
                  />
                  <div className="absolute top-6 left-6 w-14 h-14 rounded-xl bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-soft">
                    <prop.icon className="w-7 h-7 text-primary" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="lg:w-1/2 space-y-6">
                <h3 className="font-display text-2xl md:text-4xl text-foreground">
                  {prop.title}
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {prop.description}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-1 bg-gradient-to-r from-primary to-gold rounded-full" />
                  <span className="text-sm font-medium text-primary">Learn More</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
