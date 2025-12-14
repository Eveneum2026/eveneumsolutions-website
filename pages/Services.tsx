import React from 'react';
import Section from '../components/Section';
import FadeIn from '../components/FadeIn';
import { Briefcase, BarChart, Settings, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const services = [
    {
      icon: PhoneCall,
      title: "BPO & KPO Staffing",
      description: "Sourcing articulate, skilled professionals for customer support, technical support, and knowledge process roles. We focus on language proficiency and problem-solving abilities."
    },
    {
      icon: BarChart,
      title: "Accounting & Finance",
      description: "Connecting you with qualified accountants, financial analysts, and bookkeepers. We vet for technical accuracy and software proficiency."
    },
    {
      icon: Settings,
      title: "Operations & Admin",
      description: "Finding the backbone of your organization—from operations managers to administrative specialists who keep your business running smoothly."
    },
    {
      icon: Briefcase,
      title: "Offshore Staffing",
      description: "Specialized support for companies building offshore teams in India. We understand the nuances of international service standards."
    }
  ];

  return (
    <>
      <div className="bg-corporate-900 text-white py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-corporate-900 to-corporate-900"></div>
        <div className="container mx-auto px-6 relative z-10">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight">Our Expertise.</h1>
            <p className="text-2xl text-gray-300 max-w-2xl font-light border-l-2 border-accent pl-6">
              Targeted solutions for specialized roles.
            </p>
          </FadeIn>
        </div>
      </div>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <FadeIn key={index} delay={index * 100}>
              <div className="group flex flex-col md:flex-row gap-8 p-10 border border-gray-100 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                <div className="shrink-0">
                  <div className="w-16 h-16 bg-corporate-50 group-hover:bg-corporate-900 transition-colors duration-300 flex items-center justify-center text-accent">
                    <service.icon size={32} />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold mb-4 text-corporate-900">{service.title}</h3>
                  <p className="text-corporate-500 leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section bg="light" className="text-center">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 text-corporate-900">The Eveneum Approach</h2>
            <p className="text-corporate-500 text-lg md:text-xl leading-relaxed mb-12 font-light">
              We don't rely on algorithms alone. Our process involves deep-dive screening, culture-fit assessment, and verification. We save you time by ensuring you only interview candidates who are truly viable.
            </p>
            <Link to="/contact" className="inline-block px-10 py-4 border-2 border-corporate-900 text-corporate-900 font-bold hover:bg-corporate-900 hover:text-white transition-colors duration-300">
              Get in Touch
            </Link>
          </FadeIn>
        </div>
      </Section>
    </>
  );
};

export default Services;