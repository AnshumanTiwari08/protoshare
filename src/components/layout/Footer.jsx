import { Link } from 'react-router-dom';
import { Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-200 border-t border-navy-800">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-white mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric-500 to-cyan-500 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-extrabold">ProtoShare</span>
            </Link>
            <p className="text-sm text-navy-300 leading-relaxed">
              Share Hardware. Build Innovation. Making technical education and prototyping accessible across colleges and schools.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/marketplace" className="hover:text-cyan-400 transition-colors">Hardware Marketplace</Link></li>
              <li><Link to="/campus" className="hover:text-cyan-400 transition-colors">Campus Connect</Link></li>
              <li><Link to="/campus/partnerships" className="hover:text-cyan-400 transition-colors">Partnership Program</Link></li>
              <li><Link to="/workshops" className="hover:text-cyan-400 transition-colors">Workshops</Link></li>
              <li><Link to="/groups" className="hover:text-cyan-400 transition-colors">Technical Clubs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-cyan-400 transition-colors">About ProtoShare</Link></li>
              <li><Link to="/faq" className="hover:text-cyan-400 transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/terms" className="hover:text-cyan-400 transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-cyan-400 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-navy-400">
          <p>© {new Date().getFullYear()} ProtoShare. All rights reserved.</p>
          <p>Built for student innovators, technical clubs, and educational institutions.</p>
        </div>
      </div>
    </footer>
  );
}
