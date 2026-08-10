import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaChevronRight,
  FaHeart,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white font-sans pt-16 pb-8 border-t-4 border-[#A50000]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1 & 2: Branding & Overview */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logos/image_3.png"
                alt="Index Hospital Logo"
                className="h-14 w-auto bg-white rounded-xl p-1 shadow-md"
              />
              <div>
                <h3 className="text-xl font-black font-serif text-white tracking-tight">
                  INDEX HOSPITAL
                </h3>
                <p className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                  Super Speciality Hospital, Indore
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed font-normal max-w-sm">
              Index Super Speciality Hospital is a premier healthcare institution providing 24x7 emergency, critical care, super-speciality surgery, and patient-centric treatments in Indore, Madhya Pradesh.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#3B5998] flex items-center justify-center text-white text-xs transition-colors"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#1DA1F2] flex items-center justify-center text-white text-xs transition-colors"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E1306C] flex items-center justify-center text-white text-xs transition-colors"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF0000] flex items-center justify-center text-white text-xs transition-colors"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Col 3: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white tracking-wider uppercase border-l-2 border-[#A50000] pl-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              {["About Us", "Departments", "Doctor Schedule", "Patient Portal", "Career", "Contact Us"].map(
                (item, idx) => (
                  <li key={idx}>
                    <a href="#" className="hover:text-amber-400 flex items-center gap-1.5 transition-colors">
                      <FaChevronRight className="text-[9px] text-[#A50000]" />
                      <span>{item}</span>
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Col 4: Super Specialties */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white tracking-wider uppercase border-l-2 border-[#A50000] pl-3">
              Specialties
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              {[
                "Cardiology & Heart Care",
                "Neurology & Surgery",
                "Orthopedics & Joint",
                "Oncology & Cancer Care",
                "Gastroenterology",
                "24x7 Trauma & ICU",
              ].map((item, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-amber-400 flex items-center gap-1.5 transition-colors">
                    <FaChevronRight className="text-[9px] text-[#A50000]" />
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Emergency Contact */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white tracking-wider uppercase border-l-2 border-[#A50000] pl-3">
              Contact & Emergency
            </h4>
            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <FaMapMarkerAlt className="text-[#A50000] text-sm shrink-0 mt-0.5" />
                <p>Near Khudel, Nemawar Road, Indore, MP 452016</p>
              </div>
              <div className="flex items-center gap-2.5">
                <FaPhoneAlt className="text-amber-400 text-sm shrink-0" />
                <div>
                  <p className="font-bold text-white">0731-X00000XX</p>
                  <p className="text-[10px] text-red-400 font-semibold">Emergency 24x7</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <FaEnvelope className="text-amber-400 text-sm shrink-0" />
                <p>info@indexhospital.com</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-gray-800 text-center text-xs text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Index Super Speciality Hospital, Indore. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <FaHeart className="text-red-600 text-xs" />
            <span>for Healthcare Excellence</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
