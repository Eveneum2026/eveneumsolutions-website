import React from 'react';
import Section from '../components/Section';
import FadeIn from '../components/FadeIn';

const About: React.FC = () => {
  return (
    <>
      <div className="bg-corporate-900 text-white py-32">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight">About Eveneum.</h1>
            <p className="text-xl text-gray-300 max-w-2xl font-light border-l-2 border-accent pl-6">
              Redefining recruitment through transparency, precision, and long-term partnerships.
            </p>
          </FadeIn>
        </div>
      </div>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <FadeIn direction="right">
            <h2 className="text-4xl font-serif font-bold mb-8 text-corporate-900">Our Philosophy</h2>
            <div className="space-y-8 text-corporate-500 text-lg leading-relaxed font-light">
              <p>
                Eveneum Solutions was founded on a simple premise: recruitment should be about people, not just numbers. In an industry often driven by volume, we chose to focus on <span className="font-semibold text-corporate-900">value</span>.
              </p>
              <p>
                We act as an extension of your team. By taking the time to understand your company culture, team dynamics, and long-term goals, we reduce the risk of bad hires and help build teams that last.
              </p>
              <p>
                Our "Pay-on-Success" model and generous replacement guarantees are not just policies—they are proof of our confidence in our process.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 gap-4">
            {/* Updated Images: Corporate environment & Analytics/Review */}
            <FadeIn direction="left" delay={200}>
              <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80" alt="Office culture" className="w-full h-full object-cover shadow-lg" />
            </FadeIn>
            <FadeIn direction="left" delay={400}>
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80" alt="Team meeting" className="w-full h-full object-cover mt-12 shadow-lg" />
            </FadeIn>
          </div>
        </div>
      </Section>

      <Section bg="light">
        <div className="container mx-auto max-w-5xl">
           <FadeIn>
             <h2 className="text-3xl md:text-5xl font-serif font-bold mb-16 text-center text-corporate-900">Our Core Values</h2>
           </FadeIn>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {[
               { title: "Trust", desc: "We build relationships that last. Our clients rely on us for honest advice and transparent processes." },
               { title: "Precision", desc: "We don't guess. We analyze, screen, and select candidates that fit your specific requirements." },
               { title: "Accountability", desc: "We own our results. Our guarantee policies ensure we are as invested in the hire's success as you are." },
               { title: "Transparency", desc: "No hidden fees, no ambiguous terms. Clear communication at every step of the hiring journey." }
             ].map((item, idx) => (
               <FadeIn key={idx} delay={idx * 100}>
                 <div className="bg-white p-10 h-full hover:shadow-lg transition-shadow duration-300 border-l-4 border-accent">
                   <h3 className="text-2xl font-bold mb-4 font-serif text-corporate-900">{item.title}</h3>
                   <p className="text-corporate-500 font-light leading-relaxed">{item.desc}</p>
                 </div>
               </FadeIn>
             ))}
           </div>
        </div>
      </Section>
    </>
  );
};

export default About;