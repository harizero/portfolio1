import React, { useState } from 'react';
import { Send, Mail, Linkedin, Github, Twitter, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    guild: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setSubmitted(true);
    setIsSubmitting(false);
    setFormData({ name: '', email: '', guild: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com/yourusername', color: 'text-neutral-400' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/in/yourprofile', color: 'text-blue-400' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/yourusername', color: 'text-sky-400' },
    { name: 'Email', icon: Mail, url: 'mailto:your.email@example.com', color: 'text-red-400' }
  ];

  return (
    <div className="min-h-screen p-6 pt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-5xl font-cinzel font-bold magic-text mb-4">
            Multiplayer Contact
          </h1>
          <p className="text-xl text-neutral-400">
            Send a message via magical communication crystal
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="animate-slideIn">
            <div className="quest-scroll rounded-lg p-8">
              {!submitted ? (
                <>
                  <h2 className="text-2xl font-cinzel font-bold text-brown-900 mb-6 text-center">
                    Enchanted Message Scroll
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-brown-800 mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full p-3 border-2 border-brown-600 rounded bg-amber-50 text-brown-900 focus:border-brown-800 focus:outline-none transition-colors"
                        placeholder="Enter your adventurer name..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-brown-800 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full p-3 border-2 border-brown-600 rounded bg-amber-50 text-brown-900 focus:border-brown-800 focus:outline-none transition-colors"
                        placeholder="your.email@realm.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-brown-800 mb-2">
                        Guild/Company
                      </label>
                      <select
                        name="guild"
                        value={formData.guild}
                        onChange={handleChange}
                        className="w-full p-3 border-2 border-brown-600 rounded bg-amber-50 text-brown-900 focus:border-brown-800 focus:outline-none transition-colors"
                      >
                        <option value="">Select your guild...</option>
                        <option value="startup">Startup Adventurers</option>
                        <option value="enterprise">Enterprise Kingdom</option>
                        <option value="freelance">Freelance Wanderer</option>
                        <option value="agency">Creative Agency</option>
                        <option value="other">Other Realm</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-brown-800 mb-2">
                        Your Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full p-3 border-2 border-brown-600 rounded bg-amber-50 text-brown-900 focus:border-brown-800 focus:outline-none transition-colors resize-none"
                        placeholder="Share your quest details, project ideas, or collaboration proposals..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brown-800 text-amber-100 py-3 px-6 rounded font-semibold hover:bg-brown-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-amber-100"></div>
                          <span>Sending via Raven...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-8 animate-fadeIn">
                  <MessageSquare className="w-16 h-16 text-brown-700 mx-auto mb-4" />
                  <h3 className="text-2xl font-cinzel font-bold text-brown-900 mb-4">
                    Message Sent!
                  </h3>
                  <p className="text-brown-800 mb-6">
                    Your message has been delivered via magical raven. I'll respond to your quest within 24 hours!
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-brown-800 text-amber-100 py-2 px-4 rounded hover:bg-brown-700 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Guild Information & Social Links */}
          <div className="space-y-8 animate-slideIn" style={{ animationDelay: '0.2s' }}>
            {/* Communication Crystal */}
            <div className="leather rounded-lg p-8">
              <h3 className="text-2xl font-cinzel font-bold text-golden-400 mb-6 text-center">
                Communication Crystal
              </h3>
              <div className="text-center mb-6">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-golden-400 to-amber-600 p-1 animate-float">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center">
                    <Mail className="w-8 h-8 text-golden-400" />
                  </div>
                </div>
                <p className="text-neutral-300 text-sm leading-relaxed">
                  The crystal glows with mystical energy, ready to transmit your message across the digital realms. 
                  Choose your preferred method of magical communication below.
                </p>
              </div>
            </div>

            {/* Guild Connections */}
            <div className="leather rounded-lg p-8">
              <h3 className="text-2xl font-cinzel font-bold text-golden-400 mb-6">
                Guild Connections
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inventory-slot rounded-lg p-4 hover:scale-105 transition-all duration-300 group animate-fadeIn`}
                      style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                    >
                      <div className="text-center">
                        <Icon className={`w-8 h-8 mx-auto mb-2 ${link.color} group-hover:text-golden-400 transition-colors`} />
                        <p className="text-sm text-neutral-300 group-hover:text-golden-400 transition-colors">
                          {link.name}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Available for Quests */}
            <div className="leather rounded-lg p-8">
              <h3 className="text-2xl font-cinzel font-bold text-golden-400 mb-4">
                Available for Quests
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-neutral-300">Full-stack Development</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-neutral-300">Technical Consulting</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-neutral-300">Code Review & Mentoring</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                  <span className="text-neutral-300">Long-term Partnerships</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;