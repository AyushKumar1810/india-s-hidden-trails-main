import { Megaphone, ShieldCheck, TrendingUp, Users } from 'lucide-react';

const Strategy = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Go-To-Market */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
              <Megaphone className="w-4 h-4 text-primary" />
              <span className="text-primary text-sm font-semibold">Go-To-Market Strategy</span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl text-foreground mb-8">
              Launching & Sustaining Success
            </h3>
            <div className="space-y-6">
              {[
                {
                  icon: TrendingUp,
                  title: 'Social Media Marketing',
                  description: 'International & domestic campaigns targeting adventure seekers',
                },
                {
                  icon: Users,
                  title: 'Local Partnerships',
                  description: 'Collaborate with local businesses and destination managers',
                },
                {
                  icon: Megaphone,
                  title: 'End-to-End Guidance',
                  description: 'Guide travelers from airport landing to full experience',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Mitigation */}
          <div>
            <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-4 py-2 mb-6">
              <ShieldCheck className="w-4 h-4 text-secondary" />
              <span className="text-secondary text-sm font-semibold">Risk Mitigation</span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl text-foreground mb-8">
              Proactive Risk Management
            </h3>
            <div className="bg-card rounded-2xl p-6 shadow-soft">
              <ul className="space-y-4">
                {[
                  { risk: 'Regulatory Barriers', solution: 'Strong documentation & compliance' },
                  { risk: 'Quality Control', solution: 'Technology for feedback & monitoring' },
                  { risk: 'Seasonality', solution: 'Dynamic pricing strategies' },
                  { risk: 'Partner Reliability', solution: 'Thorough vetting & direct support' },
                ].map((item) => (
                  <li key={item.risk} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <span className="text-muted-foreground">{item.risk}</span>
                    <span className="text-foreground font-medium text-sm bg-muted px-3 py-1 rounded-full">
                      {item.solution}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Strategy;
