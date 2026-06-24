import Link from 'next/link';
import { Utensils, MapPin, Phone, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-orange-500/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Utensils className="w-8 h-8 text-orange-500" />
              <span className="text-2xl font-bold text-white">
                RICE<span className="text-orange-500">BOX</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm">
              Taste the Magic of Rice with Fresh Homemade Goodness
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/" className="block text-gray-400 hover:text-orange-500 transition-colors text-sm">
                Home
              </Link>
              <Link href="/menu" className="block text-gray-400 hover:text-orange-500 transition-colors text-sm">
                Menu
              </Link>
              <Link href="/deals" className="block text-gray-400 hover:text-orange-500 transition-colors text-sm">
                Deals
              </Link>
              <Link href="/contact" className="block text-gray-400 hover:text-orange-500 transition-colors text-sm">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span>49-A Muhafiz Town, beside Bank Alfalah, Canal Road near EME Society, Lahore</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <div>
                  <p>0300-4519922</p>
                  <p>0309-4562222</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Clock className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>11:00 AM - 11:00 PM</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe for exclusive deals and updates
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-zinc-900 border border-orange-500/20 rounded-lg px-4 py-2 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-orange-500"
              />
              <button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-4 py-2 rounded-lg transition-colors text-sm">
                Send
              </button>
            </div>
          </div>
        </div>

        <div className="h-px bg-orange-500/10 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} RICE BOX. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-gray-500 hover:text-orange-500 text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-500 hover:text-orange-500 text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
