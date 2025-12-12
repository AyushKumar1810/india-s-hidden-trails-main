import { Quote } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-nature">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Badge */}
          <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-4 py-2 mb-6">
            <span className="text-secondary text-sm font-semibold tracking-wide uppercase">Our Vision</span>
          </div>

          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
            Redefining <span className="italic text-primary">Experiential</span> Travel
          </h2>

          <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
            Our vision is to connect travelers with truly authentic, immersive journeys 
            across India, while simultaneously empowering local communities through 
            sustainable tourism.
          </p>

          {/* Mission Quote */}
          <div className="relative bg-card rounded-2xl p-8 md:p-12 shadow-card">
            <Quote className="absolute top-6 left-6 w-10 h-10 text-gold/30" />
            <blockquote className="font-display text-xl md:text-2xl text-foreground italic leading-relaxed">
              "To redefine experiential travel in India by connecting travelers with 
              authentic, immersive journeys while empowering local communities."
            </blockquote>
            <div className="mt-6 flex items-center justify-center gap-2">
              <div className="w-12 h-0.5 bg-gold" />
              <span className="text-muted-foreground text-sm font-medium">Our Mission</span>
              <div className="w-12 h-0.5 bg-gold" />
            </div>
          </div>

          {/* Audience Stats */}
          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <div className="bg-card rounded-2xl p-8 shadow-soft hover:shadow-card transition-shadow">
              <h3 className="font-display text-2xl text-foreground mb-4">Our Travelers</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">International</span>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-[70%] h-full bg-primary rounded-full" />
                    </div>
                    <span className="text-foreground font-semibold">70%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Indian</span>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-[30%] h-full bg-secondary rounded-full" />
                    </div>
                    <span className="text-foreground font-semibold">30%</span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground text-sm mt-4">
                Seeking authentic, off-the-beaten-path experiences
              </p>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-soft hover:shadow-card transition-shadow">
              <h3 className="font-display text-2xl text-foreground mb-4">Customer Segments</h3>
              <div className="flex flex-wrap gap-2">
                {['Adventure', 'Culture', 'Family', 'Honeymoon', 'Luxury', 'Business'].map((segment) => (
                  <span
                    key={segment}
                    className="px-4 py-2 bg-muted rounded-full text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {segment}
                  </span>
                ))}
              </div>
              <p className="text-muted-foreground text-sm mt-4">
                Pan-India coverage, launching in Uttarakhand
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
