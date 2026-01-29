
import { Service } from './types';

export const CONTACT_INFO = {
  name: "د. مابصو",
  phone: "0781214641",
  whatsapp: "0781214641",
  instagram: "https://www.instagram.com/smma_mapso/",
  mapsUrl: "https://maps.app.goo.gl/ArWiWhgSDHFsLnNC7",
  address: "الدار البيضاء، المغرب",
  email: "contact@drmapso.ma"
};

export const SERVICES: Service[] = [
  {
    id: "blanchiment",
    title: "تبييض الأسنان الاحترافي",
    description: "احصل على ابتسامة ناصعة البياض باستخدام أحدث تقنيات الليزر الآمنة والفعالة لنتائج فورية.",
    image: "https://images.pexels.com/photos/6529110/pexels-photo-6529110.jpeg?auto=compress&cs=tinysrgb&w=800",
    icon: "✨"
  },
  {
    id: "implants",
    title: "زراعة الأسنان الفورية",
    description: "استعد وظيفة أسنانك وجمال ابتسامتك مع تقنيات الزراعة المتقدمة التي تضمن لك الراحة الدائمة.",
    image: "https://i.postimg.cc/BvSgPvTW/Implants-dentaires-pas-cher-a-letranger-1536x864.webp",
    icon: "🦷"
  },
  {
    id: "orthodontie",
    title: "تقويم الأسنان الشفاف",
    description: "حلول مبتكرة لتصحيح اصطفاف الأسنان للصغار والكبار، بما في ذلك التقويم غير المرئي لأفضل مظهر.",
    image: "https://images.pexels.com/photos/6528909/pexels-photo-6528909.jpeg?auto=compress&cs=tinysrgb&w=800",
    icon: "📏"
  },
  {
    id: "soins",
    title: "علاج الجذور والتسوس",
    description: "تخلص من الألم نهائياً مع علاجات دقيقة للجذور وحشوات تجميلية تماثل لون الأسنان الطبيعي.",
    image: "https://i.postimg.cc/T3SsxfVR/imgi-24-Dental-Caries-Cavity-2.jpg",
    icon: "🛡️"
  }
];
