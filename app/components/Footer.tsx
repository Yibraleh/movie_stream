import Link from "next/link";
import { FaPhone, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* About Us */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">ABOUT US</h3>
          <p className="text-sm">
            Pellentesque suscipit pellentesque luctus. 
            Nulla vel tellus nec risus tempus feugiat.
          </p>
        </div>

        {/* Information */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">INFORMATION</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-red-500">About us</Link></li>
            <li><Link href="/contact" className="hover:text-red-500">Contact us</Link></li>
            <li><Link href="/terms" className="hover:text-red-500">Terms & Conditions</Link></li>
            <li><Link href="/privacy" className="hover:text-red-500">Privacy Policy</Link></li>
            <li><Link href="/press" className="hover:text-red-500">Press</Link></li>
          </ul>
        </div>

        {/* Category */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">CATEGORY</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/videos" className="hover:text-red-500">Videos</Link></li>
            <li><Link href="/gaming" className="hover:text-red-500">Gaming</Link></li>
            <li><Link href="/travel" className="hover:text-red-500">Travel</Link></li>
            <li><Link href="/music" className="hover:text-red-500">Music</Link></li>
            <li><Link href="/sports" className="hover:text-red-500">Sports</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">CONNECT WITH US</h3>
          <p className="text-sm flex items-center gap-2">
            <FaPhone className="text-red-500" /> 911
          </p>
          <p className="text-sm flex items-center gap-2">
            <FaEnvelope className="text-red-500" /> yibraleh987@gmail.com
          </p>
        </div>
      </div>

     {/* Bottom bar */}
<div className="border-t border-gray-700 mt-8 pt-4 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
  <p>© 2025 <span className="text-white font-semibold">streamtube</span>. All rights reserved.</p>
  
  <div className="flex gap-4 mt-2 sm:mt-0">
    <Link href="/privacy" className="hover:text-red-500">Privacy Policy</Link>
    <Link href="/terms" className="hover:text-red-500">Terms of Service</Link>
  </div>
</div>
    </footer>
  );
}
