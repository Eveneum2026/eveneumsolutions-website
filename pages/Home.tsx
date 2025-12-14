import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Target, Users } from 'lucide-react';
import Section from '../components/Section';
import FadeIn from '../components/FadeIn';

const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative h-screen min-h-[600px] flex items-center bg-corporate-900 text-white overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-corporate-900">
           <div className="absolute top-0 right-0 w-1/2 h-full bg-corporate-800/50 skew-x-12 translate-x-20"></div>
           {/* Updated Hero Image: Corporate Office Interior */}
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80')] opacity-10 bg-cover bg-center"></div>
           <div className="absolute inset-0 bg-gradient-to-r from-corporate-900 via-corporate-900/90 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 pt-20">
          <div className="max-w-4xl">
            <FadeIn>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-[1.1] mb-8 tracking-tight text-white">
                Precision in Hiring.<br />
                <span className="text-accent italic">Partners in Growth.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="text-xl md:text-2xl text-corporate-100 font-light mb-12 leading-relaxed max-w-2xl border-l-2 border-accent pl-6">
                Eveneum Solutions connects forward-thinking companies with exceptional talent in BPO, KPO, Finance, and Operations.
              </p>
            </FadeIn>
            <FadeIn delay={400}>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link to="/companies" className="group inline-flex items-center justify-center px-8 py-4 bg-accent text-corporate-900 text-lg font-bold hover:bg-white transition-all duration-300">
                  Hire Talent
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/candidates" className="group inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white text-lg font-medium hover:bg-white hover:text-corporate-900 transition-all duration-300">
                  Explore Careers
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right">
            <div>
              <span className="text-accent font-bold tracking-[0.2em] text-xs uppercase mb-6 block">Who We Are</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-corporate-900 mb-8 tracking-tight">
                More than recruiters. <br />
                We are <span className="italic text-corporate-500">hiring partners.</span>
              </h2>
              <p className="text-corporate-500 text-lg leading-relaxed mb-8 font-light">
                Based in Ahmedabad, Eveneum Solutions supports companies that value quality, reliability, and long-term fit. We don't just fill seats; we understand your business dynamics to source candidates who truly belong.
              </p>
              <Link to="/about" className="group text-corporate-900 font-semibold inline-flex items-center hover:text-accent transition-colors">
                Read our story 
                <span className="h-px w-8 bg-corporate-900 ml-3 group-hover:w-12 group-hover:bg-accent transition-all duration-300"></span>
              </Link>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={200}>
            <div className="relative">
               <div className="aspect-[4/5] overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80" alt="Professional meeting" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
               </div>
               <div className="absolute -bottom-10 -left-10 bg-white p-10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] max-w-xs hidden md:block">
                 <p className="font-serif text-2xl text-corporate-900 italic leading-snug">"Quality over volume. Always."</p>
               </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Key Differentiators */}
      <Section bg="light">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-accent font-bold tracking-[0.2em] text-xs uppercase mb-4 block">Why Choose Eveneum</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-corporate-900 tracking-tight">Built on accountability and trust.</h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Target,
              title: "Precision Sourcing",
              desc: "We leverage human-led evaluation and structured screening. No resume dumping—only candidates that match your specific requirements."
            },
            {
              icon: ShieldCheck,
              title: "Replacement Guarantee",
              desc: "We stand by our work with a 60-day replacement guarantee for experienced hires and 90 days for freshers."
            },
            {
              icon: Users,
              title: "Pay-on-Success",
              desc: "Zero upfront fees. We operate on a purely performance-based model, ensuring our goals are aligned with yours."
            }
          ].map((item, index) => (
            <FadeIn key={index} delay={index * 150}>
              <div className="group bg-white p-10 h-full hover:-translate-y-2 transition-transform duration-500 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-transparent hover:border-gray-200">
                <div className="w-14 h-14 bg-corporate-50 rounded-full flex items-center justify-center text-corporate-900 mb-8 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <item.icon size={28} />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4 text-corporate-900">{item.title}</h3>
                <p className="text-corporate-500 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section bg="dark" className="text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="relative z-10">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 tracking-tight text-white">Ready to build your team?</h2>
            <p className="text-corporate-100 text-xl mb-12 max-w-2xl mx-auto font-light">
              Let's discuss your hiring needs and how we can support your growth with the right talent.
            </p>
            <Link to="/contact" className="inline-block px-12 py-5 bg-accent text-corporate-900 font-bold hover:bg-white transition-all duration-300 shadow-2xl">
              Start Hiring
            </Link>
          </FadeIn>
        </div>
      </Section>
    </>
  );
};

export default Home;