import { CreditCard, TrendingUp, Percent } from 'lucide-react';

const RevenueModel = () => {
  return (
    <section className="py-24 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary-foreground/10 rounded-full px-4 py-2 mb-6">
            <span className="text-secondary-foreground/80 text-sm font-semibold tracking-wide uppercase">Business Model</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl mb-6">
            Sustainable <span className="italic text-gold-light">Revenue Streams</span>
          </h2>
          <p className="text-secondary-foreground/80 text-lg">
            Our innovative revenue model ensures profitability while fostering a 
            thriving ecosystem for our local partners.
          </p>
        </div>

        {/* Revenue Streams */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-secondary-foreground/5 backdrop-blur-sm rounded-2xl p-8 border border-secondary-foreground/10 hover:border-gold/30 transition-colors">
            <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center mb-6">
              <CreditCard className="w-7 h-7 text-gold-light" />
            </div>
            <h3 className="font-display text-xl mb-3">Marketplace Subscription</h3>
            <p className="text-secondary-foreground/70 leading-relaxed">
              No charge to travelers. Partners pay a subscription for 4-5x ROI after 
              earning a minimum threshold.
            </p>
          </div>

          <div className="bg-secondary-foreground/5 backdrop-blur-sm rounded-2xl p-8 border border-secondary-foreground/10 hover:border-gold/30 transition-colors">
            <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center mb-6">
              <Percent className="w-7 h-7 text-gold-light" />
            </div>
            <h3 className="font-display text-xl mb-3">Premium Commission</h3>
            <p className="text-secondary-foreground/70 leading-relaxed">
              Commission charged to local partners based on booking value, duration, 
              and service quality.
            </p>
          </div>

          <div className="bg-secondary-foreground/5 backdrop-blur-sm rounded-2xl p-8 border border-secondary-foreground/10 hover:border-gold/30 transition-colors">
            <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center mb-6">
              <TrendingUp className="w-7 h-7 text-gold-light" />
            </div>
            <h3 className="font-display text-xl mb-3">Dynamic Pricing</h3>
            <p className="text-secondary-foreground/70 leading-relaxed">
              Seasonal pricing adjusts to match demand and travel costs, maximizing 
              value for everyone.
            </p>
          </div>
        </div>

        {/* Metrics */}
        <div className="bg-secondary-foreground/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-secondary-foreground/10">
          <h3 className="font-display text-2xl md:text-3xl text-center mb-10">
            Driving Scalable Profitability
          </h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">4-5x</div>
              <div className="text-secondary-foreground/80 font-medium">Partner ROI</div>
              <p className="text-secondary-foreground/60 text-sm mt-2">
                Earning potential over subscription cost
              </p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">High</div>
              <div className="text-secondary-foreground/80 font-medium">Scalability</div>
              <p className="text-secondary-foreground/60 text-sm mt-2">
                Platform increases margin with growth
              </p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">Diverse</div>
              <div className="text-secondary-foreground/80 font-medium">Revenue Streams</div>
              <p className="text-secondary-foreground/60 text-sm mt-2">
                Subscriptions, commissions, advertising
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RevenueModel;
