import { Button } from '@/components/ui/button';
import { ChevronDown, Sparkles } from 'lucide-react';
import heroImage from '@/assets/hero-india.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Hidden Himalayan village in India"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gold/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-32 right-20 w-48 h-48 bg-terracotta/10 rounded-full blur-3xl animate-float delay-300" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center max-w-5xl">
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-cream/10 backdrop-blur-sm border border-cream/20 rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-cream/90 text-sm font-medium">Discover Authentic India</span>
          </div>
        </div>

        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-cream leading-tight mb-6 animate-fade-in-up delay-100">
          Uncover India's
          <span className="block italic text-gold-light">Hidden Gems</span>
        </h1>

        <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in-up delay-200">
          A premium marketplace connecting travelers with authentic, off-the-beaten-path 
          destinations while empowering local communities through sustainable tourism.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
          <Button variant="hero" size="xl">
            Explore Destinations
          </Button>
          <Button variant="heroOutline" size="xl">
            Our Story
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 pt-10 border-t border-cream/20 animate-fade-in-up delay-400">
          <div>
            <div className="text-3xl md:text-4xl font-display font-bold text-gold">50+</div>
            <div className="text-cream/70 text-sm mt-1">Hidden Destinations</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-display font-bold text-gold">100+</div>
            <div className="text-cream/70 text-sm mt-1">Local Partners</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-display font-bold text-gold">4.9★</div>
            <div className="text-cream/70 text-sm mt-1">Traveler Rating</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-cream/60 hover:text-cream transition-colors">
          <ChevronDown className="w-8 h-8" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
