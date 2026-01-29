
import React, { useState } from 'react';
import { CONTACT_INFO, SERVICES } from '../constants';
import { AppointmentFormData } from '../types';
import { Send, Phone, MapPin, Clock, CheckCircle2 } from 'lucide-react';

const Appointment: React.FC = () => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp message in Arabic
    const message = `السلام عليكم دكتور مابصو، أود حجز موعد في عيادتكم.%0A%0A` +
      `*الاسم الكامل:* ${formData.fullName}%0A` +
      `*رقم الهاتف:* ${formData.phone}%0A` +
      `*البريد الإلكتروني:* ${formData.email || 'غير متوفر'}%0A` +
      `*الخدمة المطلوبة:* ${formData.service || 'غير محددة'}%0A` +
      `*تاريخ الموعد:* ${formData.date}%0A` +
      `*التوقيت:* ${formData.time}`;

    const whatsappUrl = `https://wa.me/212781214641?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-8 animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 size={60} />
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900">تم إرسال الطلب!</h2>
          <p className="text-gray-500 text-lg">
            لقد تم توجيهك إلى واتساب. يرجى إرسال الرسالة المعدة مسبقاً وسيقوم فريقنا بتأكيد الموعد معك قريباً.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="text-teal-600 font-bold text-lg hover:underline"
          >
            حجز موعد جديد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Form Side */}
          <div className="space-y-10">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">احجز مكانك الآن</h1>
              <p className="text-gray-500 text-xl leading-relaxed">
                املأ النموذج أدناه لتحديد موعدك. بمجرد النقر، سيتم فتح محادثة مباشرة مع العيادة على واتساب لتأكيد الحجز.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-lg font-bold text-gray-700 pr-2">الاسم الكامل</label>
                  <input
                    required
                    type="text"
                    name="fullName"
                    placeholder="مثال: أحمد العلوي"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-6 py-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all outline-none text-lg"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-lg font-bold text-gray-700 pr-2">رقم الهاتف</label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    placeholder="06 XX XX XX XX"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-6 py-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all outline-none text-lg text-left dir-ltr"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-lg font-bold text-gray-700 pr-2">البريد الإلكتروني (اختياري)</label>
                <input
                  type="email"
                  name="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-6 py-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all outline-none text-lg text-left"
                  dir="ltr"
                />
              </div>

              <div className="space-y-3">
                <label className="text-lg font-bold text-gray-700 pr-2">الخدمة المطلوبة</label>
                <div className="relative">
                  <select
                    required
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-6 py-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all outline-none appearance-none text-lg"
                  >
                    <option value="">اختر نوع الخدمة</option>
                    {SERVICES.map(s => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                    <option value="استشارة عامة">استشارة عامة</option>
                    <option value="حالة طارئة">حالة طارئة</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-lg font-bold text-gray-700 pr-2">تاريخ الموعد</label>
                  <input
                    required
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-6 py-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all outline-none text-lg"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-lg font-bold text-gray-700 pr-2">الوقت المفضل</label>
                  <input
                    required
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-6 py-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all outline-none text-lg"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-teal-600 text-white py-6 rounded-2xl font-extrabold text-2xl hover:bg-teal-700 transition-all flex items-center justify-center gap-4 shadow-2xl shadow-teal-600/30"
              >
                تأكيد الحجز عبر واتساب
                <Send size={24} />
              </button>
            </form>
          </div>

          {/* Info Side */}
          <div className="lg:pr-12 flex flex-col justify-center">
            <div className="bg-white rounded-[3rem] p-12 border border-gray-100 shadow-2xl space-y-12 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-2 bg-teal-600 h-full"></div>
              <h3 className="text-3xl font-extrabold text-gray-900">معلومات تهمك</h3>
              
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 flex-shrink-0">
                    <Phone size={32} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xl text-gray-900 mb-1">اتصل بنا</h4>
                    <p className="text-gray-500 text-lg font-outfit">{CONTACT_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 flex-shrink-0">
                    <MapPin size={32} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xl text-gray-900 mb-1">العنوان</h4>
                    <p className="text-gray-500 text-lg">حي المعاريف، الدار البيضاء، المغرب</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 flex-shrink-0">
                    <Clock size={32} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xl text-gray-900 mb-1">ساعات العمل</h4>
                    <p className="text-gray-500 text-lg">نحن متاحون للرد خلال 30 دقيقة أثناء أوقات العمل الرسمية.</p>
                  </div>
                </div>
              </div>

              <div className="pt-10 border-t border-gray-100">
                <p className="text-lg text-gray-500 text-center italic font-medium leading-relaxed">
                  "الابتسامة الجميلة تبدأ بزيارة واحدة للعيادة. نحن ننتظركم."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointment;
