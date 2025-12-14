import React, { useState } from 'react';
import Section from '../components/Section';
import FadeIn from '../components/FadeIn';
import { Mail, Phone, MapPin, MessageCircle, ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    // ----------------------------------------------------------------------
    // TODO: Replace this URL with your own from Formspree.io or Web3Forms
    // Example: "https://formspree.io/f/mzzdndvo"
    // ----------------------------------------------------------------------
    const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID"; 

    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <>
      <div className="bg-corporate-900 text-white py-32">
        <div className="container mx-auto px-6 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight">Get in Touch.</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
              Whether you are a company looking to hire or a candidate looking for a role, we are here to help.
            </p>
          </FadeIn>
        </div>
      </div>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <FadeIn direction="right">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-10 text-corporate-900">Contact Information</h2>
              <div className="space-y-10">
                <div className="flex items-start group">
                  <div className="p-4 bg-corporate-50 text-corporate-900 group-hover:bg-accent group-hover:text-white transition-colors duration-300 mr-6">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2 font-serif">Office Location</h4>
                    <p className="text-corporate-500 font-light text-lg">Ahmedabad, Gujarat, India</p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="p-4 bg-corporate-50 text-corporate-900 group-hover:bg-accent group-hover:text-white transition-colors duration-300 mr-6">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2 font-serif">Email Us</h4>
                    <p className="text-corporate-500 mb-1 font-light text-lg"><a href="mailto:info@eveneum.com" className="hover:text-accent transition-colors">info@eveneum.com</a></p>
                    <p className="text-corporate-500 font-light text-lg"><a href="mailto:hiring@eveneum.com" className="hover:text-accent transition-colors">hiring@eveneum.com</a></p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="p-4 bg-corporate-50 text-corporate-900 group-hover:bg-accent group-hover:text-white transition-colors duration-300 mr-6">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2 font-serif">Call Us</h4>
                    <p className="text-corporate-500 font-light mb-1">Mon-Fri, 9am - 6pm IST</p>
                    <a href="tel:+919712121188" className="text-corporate-900 text-lg font-semibold hover:text-accent transition-colors">+91 97-1212-1188</a>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="p-4 bg-corporate-50 text-corporate-900 group-hover:bg-accent group-hover:text-white transition-colors duration-300 mr-6">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2 font-serif">WhatsApp</h4>
                    <p className="text-corporate-500 font-light mb-1">Chat with us directly</p>
                    <a href="https://wa.me/919712121188" target="_blank" rel="noopener noreferrer" className="text-corporate-900 text-lg font-semibold hover:text-accent transition-colors">
                      +91 97-1212-1188
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn direction="left" delay={200}>
            <div className="bg-white p-10 md:p-14 shadow-2xl border-t-8 border-accent relative overflow-hidden">
              <h2 className="text-3xl font-serif font-bold mb-10 text-corporate-900">Send us a message</h2>
              
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in duration-500">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-corporate-900 mb-4">Message Sent!</h3>
                  <p className="text-corporate-500 mb-8">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="text-accent font-semibold hover:text-corporate-900 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                    <div className="relative">
                      <input 
                        type="text" 
                        name="name"
                        required
                        className="peer w-full py-3 border-b border-gray-300 focus:border-accent focus:outline-none transition-colors bg-transparent placeholder-transparent" 
                        id="name" 
                        placeholder="Name" 
                      />
                      <label htmlFor="name" className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-accent">Name</label>
                    </div>
                    <div className="relative">
                      <input 
                        type="email" 
                        name="email"
                        required
                        className="peer w-full py-3 border-b border-gray-300 focus:border-accent focus:outline-none transition-colors bg-transparent placeholder-transparent" 
                        id="email" 
                        placeholder="Email" 
                      />
                      <label htmlFor="email" className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-accent">Email</label>
                    </div>
                  </div>
                  
                  <div className="mb-10 relative">
                    <select 
                      name="role"
                      className="peer w-full py-3 border-b border-gray-300 focus:border-accent focus:outline-none transition-colors bg-transparent text-corporate-900"
                    >
                      <option value="Company">Company looking to hire</option>
                      <option value="Candidate">Candidate looking for a job</option>
                      <option value="Other">Other</option>
                    </select>
                    <label className="absolute left-0 -top-5 text-sm text-gray-500">I am a...</label>
                  </div>

                  <div className="mb-12 relative">
                    <textarea 
                      name="message"
                      required
                      rows={4} 
                      className="peer w-full py-3 border-b border-gray-300 focus:border-accent focus:outline-none transition-colors bg-transparent placeholder-transparent" 
                      id="message" 
                      placeholder="Message"
                    ></textarea>
                     <label htmlFor="message" className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-accent">Message</label>
                  </div>

                  {status === 'error' && (
                    <div className="mb-6 flex items-center text-red-600 bg-red-50 p-4 rounded-sm">
                      <AlertCircle size={20} className="mr-3 flex-shrink-0" />
                      <span className="text-sm">Something went wrong. Please try again or email us directly.</span>
                    </div>
                  )}

                  <button 
                    type="submit" 
                    disabled={status === 'submitting'}
                    className="group w-full py-5 bg-corporate-900 text-white font-bold tracking-wide hover:bg-accent disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="animate-spin mr-2" size={20} />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
};

export default Contact;