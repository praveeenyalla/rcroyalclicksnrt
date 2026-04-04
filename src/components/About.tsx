import React from 'react';
import { Camera, Heart, Award, MapPin, Palette, Users } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Heart,
      title: "Passionate Visual Storyteller",
      description: "Photography isn't just my profession — it's my passion and purpose. I specialize in capturing emotions, timeless moments, and artistic perspectives that tell real stories."
    },
    {
      icon: Camera,
      title: "Founder of Rc Royal Clicks",
      description: "Rc Royal Clicks is more than just a brand — it's a reflection of my vision for modern, royal-style photography. Whether it's portraits, weddings, fashion, or events, I strive to create classy and memorable visual experiences."
    },
    {
      icon: Palette,
      title: "Creative & Detail-Oriented",
      description: "Every shot I take is thoughtfully composed, edited with care, and aimed at perfection. My goal is to blend creativity with professionalism to deliver high-quality visuals that truly stand out."
    },
    {
      icon: Users,
      title: "Client-Focused Approach",
      description: "I believe in building trust and understanding with every client. From consultation to final delivery, I work closely with you to ensure your vision is brought to life — with a touch of Rc Royal elegance."
    },
    {
      icon: Award,
      title: "Modern Equipment & Techniques",
      description: "I use industry-leading gear and editing tools to ensure sharp, vibrant, and cinematic results. My style is clean, contemporary, and designed to meet both personal and commercial needs."
    },
    {
      icon: MapPin,
      title: "Based in Hyderabad, Working Everywhere",
      description: "Based in Hyderabad, but available for shoots anywhere — I travel to make your memories timeless and your visuals unforgettable."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-amber-500">Asmath Ali</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the creative mind behind Rc Royal Clicks - a passionate photographer dedicated to capturing life's most precious moments with royal elegance and modern artistry.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105">
              <div className="flex items-center mb-4">
                <div className="bg-amber-100 p-3 rounded-lg mr-4">
                  <feature.icon className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Create Something Beautiful?</h3>
          <p className="text-xl mb-8 opacity-90">
            Let's work together to capture your special moments with the royal touch they deserve.
          </p>
          <button className="bg-white text-amber-600 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;