
import React from 'react';
import { Instagram, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          {/* Brand */}
          <div className="space-y-8">
            <h2 className="text-3xl font-extrabold text-white tracking-tight font-outfit">DR. MAPSO</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              ابتسامتكم هي أولويتنا القصوى. نستخدم أحدث التقنيات لنقدم لكم رعاية طبية متميزة في قلب الدار البيضاء.
            </p>
            <div className="flex gap-4">
              <a 
                href={CONTACT_INFO.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-gray-800 flex items-center justify-center hover:bg-teal-600 transition-all text-white shadow-lg"
              >
                <Instagram size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h3 className="text-xl font-extrabold text-white">روابط سريعة</h3>
            <ul className="space-y-5">
              <li className="flex items-center gap-4">
                <Phone className="text-teal-500 flex-shrink-0" size={20} />
                <span className="text-lg font-outfit">{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-teal-500 flex-shrink-0" size={20} />
                <span className="text-lg">{CONTACT_INFO.email}</span>
              </li>
              <li className="flex items-center gap-4">
                <MapPin className="text-teal-500 flex-shrink-0" size={20} />
                <span className="text-lg">الدار البيضاء، المغرب</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-8">
            <h3 className="text-xl font-extrabold text-white">أوقات العمل</h3>
            <ul className="space-y-5">
              <li className="flex items-center gap-4">
                <Clock className="text-teal-500 flex-shrink-0" size={20} />
                <div>
                  <p className="text-sm text-gray-500">الاثنين - الجمعة</p>
                  <p className="text-white font-bold text-lg">09:00 - 18:30</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Clock className="text-teal-500 flex-shrink-0" size={20} />
                <div>
                  <p className="text-sm text-gray-500">السبت</p>
                  <p className="text-white font-bold text-lg">09:00 - 14:00</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div className="space-y-6">
            <h3 className="text-xl font-extrabold text-white">موقعنا</h3>
            <div className="rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 h-44 shadow-2xl border border-gray-800">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d400.86110000554396!2d-7.4860451266703985!3d33.61793607553525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sma!4v1769720294894!5m2!1sen!2sma" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <a 
              href={CONTACT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-500 text-base font-bold hover:underline flex items-center gap-2"
            >
              افتح في خرائط جوجل
            </a>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-800 text-center text-base">
          <p>&copy; {new Date().getFullYear()} عيادة الدكتور مابصو. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
