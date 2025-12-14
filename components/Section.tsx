import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  bg?: 'white' | 'light' | 'dark';
}

const Section: React.FC<SectionProps> = ({ children, className = '', bg = 'white' }) => {
  const bgColors = {
    white: 'bg-white',
    light: 'bg-corporate-50',
    dark: 'bg-corporate-900 text-white',
  };

  return (
    <section className={`py-20 md:py-32 ${bgColors[bg]} ${className}`}>
      <div className="container mx-auto px-6">
        {children}
      </div>
    </section>
  );
};

export default Section;