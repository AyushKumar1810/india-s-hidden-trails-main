import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import ValueProposition from '@/components/ValueProposition';
import RevenueModel from '@/components/RevenueModel';
import Operations from '@/components/Operations';
import Strategy from '@/components/Strategy';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <ValueProposition />
      <RevenueModel />
      <Operations />
      <Strategy />
      <Footer />
    </div>
  );
};

export default Index;
