import React from 'react';
import { Camera, Heart, Users, Briefcase, Palette, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const navigate = useNavigate();

  const handleBookNow = (service: string, price: string) => {
    // Extract numeric price
    const numericPrice = price.replace(/[^\d]/g, '');
    const advanceAmount = Math.round(parseInt(numericPrice) * 0.2); // 20% advance
    
    // Navigate to payment page with service details
    navigate('/payment', { 
      state: { 
        service, 
        totalAmount: numericPrice,
        advanceAmount 
      } 
    });
  };

  const services = [
    {
      icon: Heart,
      title: 'Wedding Photography',
      description: 'Capture your special day with royal elegance and timeless beauty. From intimate ceremonies to grand celebrations.',
      features: ['Pre-wedding shoots', 'Ceremony coverage', 'Reception photography', 'Edited gallery delivery'],
      price: 'Starting from ₹50,000'
    },
    {
      icon: Users,
      title: 'Portrait Photography',
      description: 'Professional portraits that showcase your personality and style with artistic flair and perfect lighting.',
      features: ['Individual portraits', 'Family sessions', 'Professional headshots', 'Creative concepts'],
      price: 'Starting from ₹10,000'
    },
    {
      icon: Palette,
      title: 'Fashion Photography',
      description: 'High-end fashion shoots with creative direction, perfect for models, designers, and fashion brands.',
      features: ['Editorial shoots', 'Lookbook creation', 'Brand campaigns', 'Creative direction'],
      price: 'Starting from ₹9,999'
    },
    {
      icon: Briefcase,
      title: 'Corporate Events',
      description: 'Professional documentation of your business events, conferences, and corporate gatherings.',
      features: ['Event coverage', 'Team photography', 'Product launches', 'Conference documentation'],
      price: 'Starting from ₹12,000'
    },
    {
      icon: Camera,
      title: 'Product Photography',
      description: 'Stunning product images that showcase your items in the best light for e-commerce and marketing.',
      features: ['E-commerce photos', 'Lifestyle shots', 'Detail photography', 'Brand consistency'],
      price: 'Starting from ₹6,999'
    },
    {
      icon: Star,
      title: 'Special Events',
      description: 'Birthdays, anniversaries, and milestone celebrations captured with creativity and attention to detail.',
      features: ['Birthday parties', 'Anniversaries', 'Graduations', 'Cultural events'],
      price: 'Starting from ₹9,999'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="text-amber-500">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional photography services tailored to capture your most important moments with royal elegance and modern artistry.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105">
              <div className="bg-amber-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-amber-600" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="border-t pt-6">
                <div className="text-2xl font-bold text-amber-600 mb-4">{service.price}</div>
                <button 
                  onClick={() => handleBookNow(service.title, service.price)}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Custom Packages Available</h3>
          <p className="text-xl mb-8 opacity-90">
            Need something specific? I create custom photography packages tailored to your unique requirements and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/payment', { state: { service: 'Custom Package', totalAmount: '0', advanceAmount: 0 } })}
              className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Get Custom Quote
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-8 py-4 rounded-lg transition-colors">
              View All Packages
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;