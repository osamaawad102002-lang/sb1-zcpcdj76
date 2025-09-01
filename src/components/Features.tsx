import React from 'react';
import { Download, Languages, FileText, Clock, Shield, Zap } from 'lucide-react';

const features = [
  {
    icon: Download,
    title: "تحميل سريع وسهل",
    description: "حمل ترجمات أي فيديو يوتيوب بنقرة واحدة فقط",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: Languages,
    title: "دعم جميع اللغات",
    description: "يدعم أكثر من 100 لغة مختلفة بما في ذلك العربية",
    color: "from-green-500 to-green-600"
  },
  {
    icon: FileText,
    title: "تنسيقات متعددة",
    description: "احصل على الترجمات بصيغ SRT، VTT، أو TXT حسب احتياجك",
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: Clock,
    title: "سرعة فائقة",
    description: "معالجة فورية للترجمات بدون انتظار طويل",
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: Shield,
    title: "آمن ومجاني",
    description: "خدمة آمنة 100% ومجانية تماماً بدون قيود",
    color: "from-red-500 to-red-600"
  },
  {
    icon: Zap,
    title: "بدون تسجيل",
    description: "ابدأ التحميل فوراً بدون الحاجة لإنشاء حساب",
    color: "from-teal-500 to-teal-600"
  }
];

export default function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            لماذا تختار موقعنا؟
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            نوفر لك أفضل تجربة لتحميل ترجمات اليوتيوب بجودة عالية وسرعة فائقة
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-xl hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 text-right">
                  {feature.title}
                </h3>
                
                <p className="text-white/70 leading-relaxed text-right">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}