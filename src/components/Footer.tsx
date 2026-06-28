
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Heart } from 'lucide-react';
import { useLogoUrl } from '../lib/logo';

const Footer = () => {
  const logoUrl = useLogoUrl();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={logoUrl}
                alt="Rc Royal Clicks" 
                className="h-12 w-12 rounded-full object-cover border-2 border-amber-400"
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3 className="text-xl font-bold">Rc Royal Clicks</h3>
                <p className="text-amber-400">Professional Photography</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Capturing emotions, timeless moments, and artistic perspectives that tell real stories. 
              Specializing in royal-style photography with modern techniques and creative vision.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/rc_royal_clicks_nrt?igsh=YzFlZTBwd3Yycjl0" 
                target="_blank" 
                rel="noopener noreferrer"
                title="Instagram"
                aria-label="Visit our Instagram page"
                className="bg-gray-800 p-3 rounded-lg hover:bg-amber-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://www.facebook.com/share/1Enz6pSMSX/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer"
                title="Facebook"
                aria-label="Visit our Facebook page"
                className="bg-gray-800 p-3 rounded-lg hover:bg-amber-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-lg hover:bg-amber-600 transition-colors opacity-50 cursor-not-allowed"
                title="Twitter coming soon"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-amber-400 transition-colors">Home</a></li>
              <li><a href="#portfolio" className="text-gray-300 hover:text-amber-400 transition-colors">Portfolio</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-amber-400 transition-colors">Services</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-amber-400 transition-colors">About</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-amber-400 transition-colors">Contact</a></li>
              <li><a href="https://g.page/r/CQSrX6iWVhJPEBM/review" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:text-amber-300 transition-colors font-medium">Leave a Review ⭐</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-amber-400" />
                <span className="text-gray-300">+91 72870 63643</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-amber-400" />
                <span className="text-gray-300">royalphotographynrt@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span className="text-gray-300">Hyderabad, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Rc Royal Clicks. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm flex items-center mt-4 md:mt-0">
            Made with <Heart className="w-4 h-4 text-red-500 mx-1" /> by Asmath Ali
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;