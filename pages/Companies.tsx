import React from 'react';
import Section from '../components/Section';
import FadeIn from '../components/FadeIn';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Companies: React.FC = () => {
  return (
    <>
      <div className="bg-corporate-900 text-white py-32">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight">For Companies.</h1>
            <p className="text-xl text-gray-300 max-w-2xl font-light border-l-2 border-accent pl-6">
              Mitigate risk. Save time. Hire with confidence.
            </p>
          </FadeIn>
        </div>
      </div>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeIn direction="right">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-8 text-corporate-900">Why partner with us?</h2>
              <p className="text-corporate-500 text-lg mb-10 leading-relaxed font-light">
                Hiring the wrong person is costly—financially and culturally. At Eveneum, we position ourselves as your strategic partner, helping you avoid bad hires and build a resilient workforce.
              </p>
              
              <ul className="space-y-6">
                {[
                  "No sign-up or recurring fees.",
                  "Pay only upon successful hiring.",
                  "60-day replacement guarantee for experienced hires.",
                  "90-day replacement guarantee for freshers.",
                  "Extensive network in Ahmedabad and beyond.",
                  "Focus on BPO, KPO, Finance, and Operations."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start group">
                    <CheckCircle className="w-6 h-6 text-accent mr-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="text-corporate-900 font-medium text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={200}>
            <div className="bg-corporate-50 p-12 md:p-16 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl"></div>
              <h3 className="text-2xl font-serif font-bold mb-8 relative z-10">Our Promise</h3>
              <blockquote className="text-xl italic text-corporate-500 mb-10 leading-relaxed relative z-10 font-serif">
                "We understand the urgency of your open roles, but we never compromise on quality. Our goal is to send you candidates you want to hire, not just interview."
              </blockquote>
              <Link to="/contact" className="w-full block text-center bg-accent text-white py-5 font-bold hover:bg-corporate-900 transition-colors shadow-lg relative z-10">
                Request a Consultation
              </Link>
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section bg="dark">
         <div className="container mx-auto text-center">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-20 tracking-tight">Our Process</h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
               {[
                 { step: "01", title: "Discovery", desc: "We learn your culture and requirements." },
                 { step: "02", title: "Sourcing", desc: "Targeted outreach to passive and active talent." },
                 { step: "03", title: "Screening", desc: "Rigorous interviews and skill checks." },
                 { step: "04", title: "Selection", desc: "You meet only the best fits." }
               ].map((item, idx) => (
                 <FadeIn key={idx} delay={idx * 150}>
                   <div className="relative group">
                      <span className="text-8xl font-serif font-bold text-white/5 absolute -top-12 left-1/2 -translate-x-1/2 transition-colors duration-500 group-hover:text-accent/10">{item.step}</span>
                      <h3 className="text-2xl font-bold mb-4 relative z-10 text-white">{item.title}</h3>
                      <p className="text-gray-400 text-sm font-light leading-relaxed">{item.desc}</p>
                   </div>
                 </FadeIn>
               ))}
            </div>
         </div>
      </Section>
    </>
  );
};

export default Companies;