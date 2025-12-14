import React from 'react';
import Section from '../components/Section';
import FadeIn from '../components/FadeIn';
import { ArrowRight, FileText, UserCheck, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const Candidates: React.FC = () => {
  return (
    <>
      <div className="bg-corporate-900 text-white py-32">
         <div className="container mx-auto px-6">
            <div className="max-w-4xl">
              <FadeIn>
                <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-white tracking-tight">
                  Elevate your career.
                </h1>
                <p className="text-xl md:text-2xl text-corporate-100 font-light max-w-3xl leading-relaxed border-l-2 border-accent pl-6">
                  We connect skilled professionals with companies that appreciate talent. We are not just a portal; we are your advocates.
                </p>
              </FadeIn>
            </div>
         </div>
      </div>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: FileText, title: "Resume Review", desc: "We look beyond the keywords. We understand your actual experience and potential." },
            { icon: Briefcase, title: "Top Employers", desc: "Access opportunities with stable, growing companies in BPO, Finance, and Operations." },
            { icon: UserCheck, title: "Career Guidance", desc: "We provide feedback and preparation to help you succeed in your interviews." }
          ].map((item, idx) => (
             <FadeIn key={idx} delay={idx * 150} className="text-center md:text-left group">
                <div className="inline-block p-6 bg-corporate-50 rounded-full mb-8 text-corporate-900 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                   <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-serif">{item.title}</h3>
                <p className="text-corporate-500 font-light leading-relaxed">{item.desc}</p>
             </FadeIn>
          ))}
        </div>
      </Section>

      <Section bg="light">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
           <FadeIn direction="right">
             <div>
               <h2 className="text-4xl font-serif font-bold mb-8 text-corporate-900">Current Openings</h2>
               <p className="text-corporate-500 mb-10 text-lg font-light">
                 We are actively hiring for roles in Ahmedabad and for remote offshore teams. Positions often include:
               </p>
               <ul className="space-y-4 mb-10">
                 {['Customer Service Executives', 'Financial Analysts', 'Accountants (US/UK/AUS)', 'Operations Managers', 'Technical Support Specialists'].map(role => (
                   <li key={role} className="flex items-center text-corporate-900 font-medium border-b border-gray-200 pb-4 group">
                     <ArrowRight className="w-5 h-5 text-accent mr-4 group-hover:translate-x-2 transition-transform" /> {role}
                   </li>
                 ))}
               </ul>
               <a 
                 href="https://forms.gle/jwfKdHe5jAPQVfW26" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="inline-block px-10 py-4 bg-corporate-900 text-white font-medium hover:bg-accent transition-colors shadow-lg"
               >
                 Submit Your Resume
               </a>
             </div>
           </FadeIn>
           <FadeIn direction="left" delay={200}>
             <div className="relative h-full min-h-[500px]">
               {/* Updated Image: Professional growth */}
               <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80" alt="Career growth" className="absolute inset-0 w-full h-full object-cover shadow-2xl" />
             </div>
           </FadeIn>
        </div>
      </Section>
    </>
  );
};

export default Candidates;