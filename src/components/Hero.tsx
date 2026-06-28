import React from 'react';
import { Camera, Award, Users, Star, Instagram, Facebook, Phone } from 'lucide-react';
import { useLogoUrl } from '../lib/logo';

const Hero = () => {
  const logoUrl = useLogoUrl();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8 mt-32">
          <img 
            src={logoUrl}
            alt="Asmath Ali - Rc Royal Clicks" 
            className="w-48 h-48 rounded-full mx-auto mb-8 border-4 border-amber-400 shadow-2xl object-cover"
            loading="eager"
            decoding="async"
          />
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Rc Royal <span className="text-amber-400">Clicks</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-2">
            Founder & Professional Photographer
          </p>
          <p className="text-lg text-amber-400 mb-8">
            Asmath Ali - Passionate Visual Storyteller
          </p>
        </div>

        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
          Capturing emotions, timeless moments, and artistic perspectives that tell real stories. 
          Specializing in royal-style photography with modern techniques and creative vision.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <div className="flex flex-col items-center gap-3">
            <button 
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              View Portfolio
            </button>
            <div className="flex space-x-3">
              <a 
                href="https://www.instagram.com/rc_royal_clicks_nrt?igsh=YzFlZTBwd3Yycjl0" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-full hover:scale-110 transition-transform"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a 
                href="https://www.facebook.com/share/1Enz6pSMSX/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-blue-600 p-2 rounded-full hover:scale-110 transition-transform"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
          <a 
            href="https://wa.me/917287063643?text=Hi%20Asmath%20Ali,%20I%20would%20like%20to%20book%20a%20photography%20session%20with%20Rc%20Royal%20Clicks.%20Please%20let%20me%20know%20your%20availability." 
            target="_blank" 
            rel="noopener noreferrer"
            className="border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 animate-pulse hover:animate-none"
          >
            <Phone className="w-5 h-5" />
            Book a Session
          </a>
        </div>

        <p className="text-sm text-gray-400 mb-16">Click "Book a Session" to message us directly on WhatsApp</p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto cursor-pointer">
          <div className="text-center">
            <div className="flex justify-center mb-2">
              <Camera className="w-8 h-8 text-amber-400" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">500+</div>
            <div className="text-gray-400">Projects</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-2">
              <Users className="w-8 h-8 text-amber-400" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">300+</div>
            <div className="text-gray-400">Happy Clients</div>
          </div>
          <div className="text-center hover:transform hover:scale-105 transition-transform">
            <div className="flex justify-center mb-2">
              <Award className="w-8 h-8 text-amber-400" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">5+</div>
            <div className="text-gray-400">Years Experience</div>
          </div>
          <div className="text-center hover:transform hover:scale-105 transition-transform cursor-pointer" onClick={() => window.open('https://www.google.com/search?q=Rc+Royal+Clicks+reviews', '_blank')}>
            <div className="flex justify-center mb-2">
              <Star className="w-8 h-8 text-amber-400" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">4.9</div>
            <div className="text-gray-400">Rating</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;