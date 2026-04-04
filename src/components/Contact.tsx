import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Instagram, Facebook, Twitter, MessageCircle, Star } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create email content
    const subject = `Photography Inquiry - ${formData.service || 'General'}`;
    const body = `Hi Asmath Ali,

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service Interested In: ${formData.service || 'Not specified'}

Message:
${formData.message}

Best regards,
${formData.name}`;

    // Open email client
    const mailtoLink = `mailto:royalphotographynrt@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  const handleWhatsAppSubmit = () => {
    const message = `Hi Asmath Ali,

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}

Message: ${formData.message}

I would like to discuss my photography requirements. Please let me know your availability.`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/917287063643?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get In <span className="text-amber-500">Touch</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to create something beautiful together? Let's discuss your photography needs and bring your vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Let's Connect</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                I'm always excited to work on new projects and meet amazing people. Whether you're planning a wedding, 
                need professional portraits, or have a creative vision you'd like to bring to life, I'm here to help.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="bg-amber-100 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Phone</h4>
                  <p className="text-gray-600">+91 72870 63643</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-amber-100 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Email</h4>
                  <p className="text-gray-600">royalphotographynrt@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-amber-100 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Location</h4>
                  <p className="text-gray-600">Hyderabad, India</p>
                  <p className="text-sm text-gray-500">Available for shoots anywhere</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-amber-100 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Response Time</h4>
                  <p className="text-gray-600">Within 24 hours</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Follow My Work</h4>
              <div className="flex space-x-4">
                <a 
                  href="https://www.instagram.com/rc_royal_clicks_nrt?igsh=YzFlZTBwd3Yycjl0" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Instagram"
                  aria-label="Visit our Instagram page"
                  className="bg-amber-100 p-3 rounded-lg hover:bg-amber-200 transition-colors"
                >
                  <Instagram className="w-6 h-6 text-amber-600" />
                </a>
                <a 
                  href="https://www.facebook.com/share/1Enz6pSMSX/?mibextid=wwXIfr" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Facebook"
                  aria-label="Visit our Facebook page"
                  className="bg-amber-100 p-3 rounded-lg hover:bg-amber-200 transition-colors"
                >
                  <Facebook className="w-6 h-6 text-amber-600" />
                </a>
                <a 
                  href="#" 
                  className="bg-amber-100 p-3 rounded-lg hover:bg-amber-200 transition-colors opacity-50 cursor-not-allowed"
                  title="Twitter coming soon"
                >
                  <Twitter className="w-6 h-6 text-amber-600" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="Your phone number"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                  Service Interested In
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="">Select a service</option>
                  <option value="wedding">Wedding Photography</option>
                  <option value="portrait">Portrait Photography</option>
                  <option value="fashion">Fashion Photography</option>
                  <option value="corporate">Corporate Events</option>
                  <option value="product">Product Photography</option>
                  <option value="special">Special Events</option>
                  <option value="custom">Custom Package</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Tell me about your project, event date, location, and any specific requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </button>

              <div className="text-center text-gray-500">or</div>

              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Book Your Session?</h3>
          <p className="text-xl mb-8 opacity-90">
            Don't wait to capture your special moments. Let's create something beautiful together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+917287063643"
              className="bg-white text-amber-600 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Call Now: +91 72870 63643
            </a>
            <a
              href="mailto:royalphotographynrt@gmail.com"
              className="border-2 border-white text-white hover:bg-white hover:text-amber-600 font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Email Me
            </a>
          </div>
        </div>

        {/* Review Section */}
        <div className="mt-8 bg-white border-2 border-amber-500 rounded-2xl p-8 md:p-12 text-center shadow-lg">
          <div className="flex justify-center mb-4 space-x-1">
            <Star className="w-8 h-8 text-amber-500 fill-current" />
            <Star className="w-8 h-8 text-amber-500 fill-current" />
            <Star className="w-8 h-8 text-amber-500 fill-current" />
            <Star className="w-8 h-8 text-amber-500 fill-current" />
            <Star className="w-8 h-8 text-amber-500 fill-current" />
          </div>
          <h3 className="text-3xl font-bold mb-4 text-gray-900">Enjoyed Your Experience?</h3>
          <p className="text-xl mb-8 text-gray-600">
            GIVE your valuable feedback here... it will help a lot for me!
          </p>
          <a
            href="https://g.page/r/CQSrX6iWVhJPEBM/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-lg transition-transform transform hover:scale-105 shadow-md"
          >
            Leave a Google Review
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;