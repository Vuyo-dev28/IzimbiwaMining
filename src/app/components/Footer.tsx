import { Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#2c3e50] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <svg className="w-8 h-8 text-white" viewBox="0 0 40 40" fill="currentColor">
                <path d="M20 5 L35 15 L35 25 L20 35 L5 25 L5 15 Z" opacity="0.8" />
                <path d="M20 10 L30 17 L30 23 L20 30 L10 23 L10 17 Z" />
              </svg>
              <span className="ml-2 text-lg font-light">
                allied<span className="font-normal">GOLD</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              An international gold mining company committed to responsible and sustainable operations across Africa.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">About Us</a></li>
              <li><a href="#portfolio" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Our Portfolio</a></li>
              <li><a href="#sustainability" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Sustainability</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Leadership Team</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">Investors</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Investor Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Financial Reports</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Stock Information</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">News & Events</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Corporate Governance</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Newsroom</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Terms of Use</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#5b9bb5] transition-colors">Site Map</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2026 IZIMBIWA MINING Corporation. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              TSX: AAUC | NYSE: AAUC
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}