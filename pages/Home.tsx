
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Star, ShieldCheck, Zap, Users } from 'lucide-react';
import { SERVICES } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-10 pb-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-teal-50/50 -z-10 rounded-r-[100px] hidden lg:block"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-start animate-in fade-in slide-in-from-right duration-1000">
            <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-bold">
              <Star size={16} fill="currentColor" />
              عيادة الأسنان الموثوقة رقم #1 في الدار البيضاء
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.2]">
              اصنع ابتسامة <br />
              <span className="text-teal-600">أحلامك اليوم</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              يرحب بكم الدكتور مابصو وفريقه في عيادة حديثة تقدم أرقى الخدمات العلاجية والتجميلية. خبرة، تقنية وراحة تامة لضمان صحة أسنانكم.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/contact"
                className="bg-teal-600 text-white px-8 py-4 rounded-full text-xl font-bold hover:bg-teal-700 transition-all shadow-xl shadow-teal-600/30 flex items-center justify-center gap-2"
              >
                احجز موعدك الآن
                <ArrowLeft size={20} />
              </Link>
              <Link
                to="/services"
                className="bg-white text-gray-900 border-2 border-gray-100 px-8 py-4 rounded-full text-xl font-bold hover:border-teal-100 hover:bg-teal-50/30 transition-all flex items-center justify-center"
              >
                اكتشف خدماتنا
              </Link>
            </div>
            <div className="flex items-center gap-8 pt-4 justify-center lg:justify-start">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-gray-900">+10</span>
                <span className="text-sm text-gray-500 font-bold">سنوات خبرة</span>
              </div>
              <div className="h-10 w-[1px] bg-gray-200"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-gray-900">+2000</span>
                <span className="text-sm text-gray-500 font-bold">مريض سعيد</span>
              </div>
            </div>
          </div>
          <div className="relative animate-in fade-in slide-in-from-left duration-1000">
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.pexels.com/photos/3845806/pexels-photo-3845806.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="عيادة أسنان حديثة" 
                className="w-full object-cover aspect-[4/5]"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-10 -right-10 z-20 bg-white p-6 rounded-2xl shadow-xl hidden md:block border border-teal-50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">علاجات بدون ألم</p>
                  <p className="text-sm text-gray-500">بأحدث التقنيات العالمية</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-teal-600 mb-2">
                <Zap size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">حداثة</h3>
              <p className="text-xs text-gray-500">أجهزة ومعدات جيل جديد</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-teal-600 mb-2">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">أمان</h3>
              <p className="text-xs text-gray-500">تعقيم صارم بأعلى المعايير</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-teal-600 mb-2">
                <Star size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">جودة</h3>
              <p className="text-xs text-gray-500">مواد طبية ممتازة معتمدة</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-teal-600 mb-2">
                <Users size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">عناية</h3>
              <p className="text-xs text-gray-500">تركيز كامل على راحة المريض</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-teal-600 font-extrabold tracking-widest uppercase text-sm">خبراتنا</h2>
            <h3 className="text-4xl font-extrabold text-gray-900">خدماتنا التخصصية</h3>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              نحن نغطي جميع جوانب طب الأسنان الحديث لضمان صحة وجمال ابتسامتكم.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div 
                key={service.id} 
                className="group relative bg-white border border-gray-100 rounded-3xl p-8 hover:shadow-2xl hover:border-teal-100 transition-all duration-300"
              >
                <div className="absolute top-0 left-0 p-6 text-4xl opacity-10 group-hover:scale-125 transition-transform">
                  {service.icon}
                </div>
                <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-3xl mb-6">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h4>
                <p className="text-gray-500 text-base leading-relaxed mb-8">
                  {service.description}
                </p>
                <Link 
                  to="/services" 
                  className="inline-flex items-center text-teal-600 font-bold text-sm group-hover:gap-2 transition-all"
                >
                  التفاصيل <ArrowLeft size={16} className="mr-2" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link 
              to="/services" 
              className="inline-flex items-center justify-center px-12 py-4 bg-gray-900 text-white rounded-full font-bold text-lg hover:bg-gray-800 transition-colors shadow-xl"
            >
              عرض جميع الخدمات
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto bg-teal-600 rounded-[3rem] p-12 relative overflow-hidden text-center text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500 rounded-full translate-x-1/2 -translate-y-1/2 opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-400 rounded-full -translate-x-1/3 translate-y-1/3 opacity-10"></div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">هل أنت مستعد لتغيير ابتسامتك؟</h2>
          <p className="text-teal-50 text-xl mb-10 max-w-2xl mx-auto relative z-10">
            لا تتردد، صحة فمك هي استثمار في مستقبلك. احجز موعدك الآن عبر واتساب في أقل من دقيقة.
          </p>
          <Link 
            to="/contact" 
            className="inline-block bg-white text-teal-600 px-12 py-5 rounded-full font-bold text-2xl hover:scale-105 transition-transform shadow-2xl relative z-10"
          >
            احجز موعداً الآن
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
