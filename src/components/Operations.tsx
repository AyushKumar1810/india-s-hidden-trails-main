import { Shield, Wallet, CheckCircle, UserCheck, MessageSquare, FileCheck } from 'lucide-react';

const Operations = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-4 py-2 mb-6">
            <span className="text-secondary text-sm font-semibold tracking-wide uppercase">Operations</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
            Seamless Operations, <span className="italic text-primary">Assured Quality</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Platform & Payments */}
          <div className="bg-card rounded-2xl p-8 shadow-soft">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-2xl text-foreground">Platform & Payments</h3>
            </div>
            <ul className="space-y-4">
              {[
                'Launch via web portal, mobile app post-launch',
                'Booking & payment via secure partner APIs',
                'Wallet model for transparent partner payouts',
                'Dedicated region-wise customer support',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quality Assurance */}
          <div className="bg-card rounded-2xl p-8 shadow-soft">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-display text-2xl text-foreground">Quality Assurance</h3>
            </div>
            <ul className="space-y-4">
              {[
                'Train one local region lead per destination',
                'Ongoing feedback loop and resolution system',
                'Direct dealing with traveler issues for rapid response',
                'All local partners undergo KYC and ID verification',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Growth Strategy */}
        <div className="mt-16">
          <h3 className="font-display text-2xl md:text-3xl text-foreground text-center mb-10">
            Strategic Rollout & Growth
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card rounded-2xl p-6 shadow-soft text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-primary font-display font-bold text-xl">1</span>
              </div>
              <h4 className="font-display text-lg text-foreground mb-2">Initial Rollout</h4>
              <p className="text-muted-foreground text-sm">
                Launch in Uttarakhand with 5-6 vetted partner guides and businesses.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-soft text-center">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-secondary font-display font-bold text-xl">2</span>
              </div>
              <h4 className="font-display text-lg text-foreground mb-2">Staged Expansion</h4>
              <p className="text-muted-foreground text-sm">
                Replicate model in other Indian states based on market response.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-soft text-center">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-gold font-display font-bold text-xl">3</span>
              </div>
              <h4 className="font-display text-lg text-foreground mb-2">Legal & Compliance</h4>
              <p className="text-muted-foreground text-sm">
                All business and tourism licenses secured prior to launch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Operations;
