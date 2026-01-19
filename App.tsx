
import React, { useState } from 'react';
import { 
  Dumbbell, 
  Target, 
  Users, 
  MapPin, 
  Phone, 
  Clock, 
  MessageCircle, 
  ChevronDown,
  Award,
  Zap,
  Star,
  Send,
  Image as ImageIcon,
  CreditCard,
  Info
} from 'lucide-react';
import { getFitnessAdvice } from './services/gemini';
import { Message } from './types';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleAiChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiMessage.trim()) return;

    const userMsg = aiMessage;
    setAiMessage('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await getFitnessAdvice(userMsg);
    setChatHistory(prev => [...prev, { role: 'model', text: response || '' }]);
    setIsLoading(false);
  };

  const services = [
    {
      id: '1',
      title: 'بناء الأجسام',
      description: 'برامج تدريبية متطورة لزيادة الكتلة العضلية تحت إشراف مباشر.',
      icon: <Dumbbell className="w-10 h-10 text-yellow-400" />
    },
    {
      id: '2',
      title: 'تخسيس الوزن',
      description: 'خطط غذائية وتمارين كارديو مكثفة لحرق الدهون بفعالية.',
      icon: <Target className="w-10 h-10 text-yellow-400" />
    },
    {
      id: '3',
      title: 'تدريب خاص',
      description: 'جلسات تدريب فردية مع الكابتن مراد أدهم لنتائج أسرع.',
      icon: <Users className="w-10 h-10 text-yellow-400" />
    },
    {
      id: '4',
      title: 'لياقة بدنية',
      description: 'تحسين التحمل البدني والمرونة من خلال تمارين متكاملة.',
      icon: <Zap className="w-10 h-10 text-yellow-400" />
    }
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070",
    "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069",
    "https://images.unsplash.com/photo-1571902251103-99bc79010044?q=80&w=2066",
    "https://images.unsplash.com/photo-1623874514711-0f321325f318?q=80&w=2070",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070",
    "https://images.unsplash.com/photo-1574673402453-c36f9268d42c?q=80&w=2073"
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-yellow-400 selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-yellow-400/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <div className="bg-yellow-400 p-2 rounded-lg">
                <Dumbbell className="text-black w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-yellow-400">DRAGO GYM</span>
            </div>
            
            <div className="hidden md:block">
              <div className="flex items-baseline space-x-8 space-x-reverse">
                <a href="#hero" className="hover:text-yellow-400 px-3 py-2 text-sm font-bold transition-colors">الرئيسية</a>
                <a href="#about" className="hover:text-yellow-400 px-3 py-2 text-sm font-bold transition-colors">الكابتن</a>
                <a href="#gallery" className="hover:text-yellow-400 px-3 py-2 text-sm font-bold transition-colors">الصور</a>
                <a href="#pricing" className="hover:text-yellow-400 px-3 py-2 text-sm font-bold transition-colors">الاشتراكات</a>
                <a href="#ai-coach" className="hover:text-yellow-400 px-3 py-2 text-sm font-bold transition-colors text-yellow-400 border border-yellow-400/30 rounded-full px-4">دراغو AI</a>
                <a href="#contact" className="hover:text-yellow-400 px-3 py-2 text-sm font-bold transition-colors">الموقع</a>
              </div>
            </div>

            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-yellow-400 p-2"
              >
                <div className="space-y-1">
                  <div className="w-6 h-0.5 bg-yellow-400"></div>
                  <div className="w-6 h-0.5 bg-yellow-400"></div>
                  <div className="w-6 h-0.5 bg-yellow-400"></div>
                </div>
              </button>
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-zinc-900 p-4 border-b border-yellow-400/20 animate-fade-in">
            <div className="flex flex-col space-y-4 text-center font-bold">
              <a href="#hero" onClick={() => setIsMenuOpen(false)}>الرئيسية</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>الكابتن</a>
              <a href="#gallery" onClick={() => setIsMenuOpen(false)}>الصور</a>
              <a href="#pricing" onClick={() => setIsMenuOpen(false)}>الاشتراكات</a>
              <a href="#ai-coach" onClick={() => setIsMenuOpen(false)} className="text-yellow-400">دراغو AI</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>الموقع</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070" 
            alt="Gym Background" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-6xl animate-fade-in">
          <div className="inline-block px-4 py-1 border border-yellow-400 text-yellow-400 text-xs font-bold rounded-full mb-6 tracking-widest uppercase">
            إدارة الكابتن مراد أدهم
          </div>
          <h1 className="text-6xl md:text-9xl font-black mb-6 text-yellow-400 tracking-tighter drop-shadow-2xl">
            DRAGO GYM
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            أهلاً بك في أرقى صالة رياضية في القائم - العبيدي. رحلة التغيير تبدأ من هنا.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            <a href="#about" className="group flex flex-col items-center justify-center bg-yellow-400 text-black p-6 rounded-2xl font-black text-lg hover:bg-yellow-500 transition-all transform hover:scale-105 shadow-xl">
              <Info className="mb-2 w-6 h-6" />
              <span>عن الكابتن</span>
            </a>
            <a href="#gallery" className="group flex flex-col items-center justify-center bg-zinc-900 border border-yellow-400/50 text-white p-6 rounded-2xl font-black text-lg hover:bg-zinc-800 transition-all transform hover:scale-105 shadow-xl">
              <ImageIcon className="mb-2 w-6 h-6 text-yellow-400" />
              <span>صور الصالة</span>
            </a>
            <a href="#pricing" className="group flex flex-col items-center justify-center bg-zinc-900 border border-yellow-400/50 text-white p-6 rounded-2xl font-black text-lg hover:bg-zinc-800 transition-all transform hover:scale-105 shadow-xl">
              <CreditCard className="mb-2 w-6 h-6 text-yellow-400" />
              <span>الاشتراكات</span>
            </a>
            <a href="#contact" className="group flex flex-col items-center justify-center bg-zinc-900 border border-yellow-400/50 text-white p-6 rounded-2xl font-black text-lg hover:bg-zinc-800 transition-all transform hover:scale-105 shadow-xl">
              <MapPin className="mb-2 w-6 h-6 text-yellow-400" />
              <span>موقعنا</span>
            </a>
          </div>

          <div className="mt-16 animate-bounce">
            <ChevronDown className="mx-auto text-yellow-400 w-8 h-8" />
          </div>
        </div>
      </section>

      {/* About Section (Captain Info) */}
      <section id="about" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400/20 rounded-full blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2adfcd?q=80&w=2070" 
                alt="Captain Murad Adham" 
                className="rounded-2xl shadow-2xl border-4 border-yellow-400/30 transform -rotate-2 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -left-6 bg-yellow-400 p-6 rounded-xl text-black shadow-xl">
                <span className="block text-4xl font-black">10+</span>
                <span className="text-sm font-bold uppercase tracking-tight">سنوات خبرة</span>
              </div>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 border-r-8 border-yellow-400 pr-6 leading-tight">
                بإشراف الكابتن <span className="text-yellow-400">مراد أدهم</span>
              </h2>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                في دراغو جيم، يقود الكابتن مراد أدهم رحلة كل لاعب نحو التميز. بفضل خبرته الطويلة في التدريب الرياضي والأنظمة الغذائية، يضمن لك الوصول إلى أهدافك بأسرع وقت وبطريقة صحية وعلمية.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  'تخصص في بناء الأجسام والقوة البدنية',
                  'خبير في وضع الخطط الغذائية الشخصية',
                  'مدرب معتمد بخبرة تزيد عن عقد',
                  'إشراف مباشر ومتابعة يومية للاعبين'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <Award className="text-yellow-400 w-6 h-6 flex-shrink-0" />
                    <span className="font-bold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">جولة في الصالة</h2>
            <p className="text-gray-400 text-lg">أحدث الأجهزة الرياضية وأجواء حماسية استثنائية</p>
            <div className="w-24 h-1.5 bg-yellow-400 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="overflow-hidden rounded-2xl border border-white/5 hover:border-yellow-400/50 transition-all">
                <img src={img} alt={`Gym gallery ${idx}`} className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">الاشتراكات والعروض</h2>
            <p className="text-gray-400 text-lg">اختر الباقة التي تناسب أهدافك الرياضية</p>
            <div className="w-24 h-1.5 bg-yellow-400 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-zinc-900 border border-white/5 p-8 rounded-3xl hover:border-yellow-400/30 transition-all flex flex-col">
              <h3 className="text-2xl font-black mb-2">الباقة الأساسية</h3>
              <p className="text-gray-500 mb-6">مناسبة للمبتدئين</p>
              <div className="text-4xl font-black mb-8 text-yellow-400">25,000 د.ع <span className="text-lg text-gray-500 font-normal">/ شهر</span></div>
              <ul className="space-y-4 mb-10 flex-1">
                <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400" /> استخدام كامل للأجهزة</li>
                <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400" /> خزائن ملابس خاصة</li>
                <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400" /> جدول تدريب عام</li>
              </ul>
              <button className="w-full py-4 rounded-xl font-bold bg-white/5 hover:bg-white/10 transition-all">استفسر الآن</button>
            </div>
            
            <div className="bg-yellow-400 text-black p-8 rounded-3xl transform scale-105 shadow-2xl relative overflow-hidden flex flex-col">
              <div className="absolute top-4 right-4 bg-black text-yellow-400 text-xs font-black px-3 py-1 rounded-full uppercase">الأكثر طلباً</div>
              <h3 className="text-2xl font-black mb-2">الباقة الذهبية</h3>
              <p className="opacity-70 mb-6">الخيار الأمثل للنتائج</p>
              <div className="text-4xl font-black mb-8">40,000 د.ع <span className="text-lg opacity-70 font-normal">/ شهر</span></div>
              <ul className="space-y-4 mb-10 flex-1">
                <li className="flex items-center gap-2 font-bold"><Zap className="w-4 h-4" /> جميع ميزات الباقة الأساسية</li>
                <li className="flex items-center gap-2 font-bold"><Zap className="w-4 h-4" /> نظام غذائي شخصي</li>
                <li className="flex items-center gap-2 font-bold"><Zap className="w-4 h-4" /> متابعة أسبوعية للقياسات</li>
                <li className="flex items-center gap-2 font-bold"><Zap className="w-4 h-4" /> خصم على المكملات الغذائية</li>
              </ul>
              <button className="w-full py-4 rounded-xl font-black bg-black text-yellow-400 hover:opacity-90 transition-all">اشترك اليوم</button>
            </div>

            <div className="bg-zinc-900 border border-white/5 p-8 rounded-3xl hover:border-yellow-400/30 transition-all flex flex-col">
              <h3 className="text-2xl font-black mb-2">باقة VIP</h3>
              <p className="text-gray-500 mb-6">إشراف شخصي كامل</p>
              <div className="text-4xl font-black mb-8 text-yellow-400">75,000 د.ع <span className="text-lg text-gray-500 font-normal">/ شهر</span></div>
              <ul className="space-y-4 mb-10 flex-1">
                <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400" /> تدريب خاص مع الكابتن</li>
                <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400" /> متابعة يومية دقيقة</li>
                <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400" /> خطة تدريب مكثفة</li>
                <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400" /> استشارات في أي وقت</li>
              </ul>
              <button className="w-full py-4 rounded-xl font-bold bg-white/5 hover:bg-white/10 transition-all">تواصل مباشرة</button>
            </div>
          </div>
        </div>
      </section>

      {/* AI Fitness Section */}
      <section id="ai-coach" className="py-24 bg-gradient-to-b from-zinc-950 to-black">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-zinc-900 border border-yellow-400/20 rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Star className="w-32 h-32 text-yellow-400" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-yellow-400 p-3 rounded-2xl">
                  <MessageCircle className="text-black w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-3xl font-black">اسأل دراغو بوت</h2>
                  <p className="text-yellow-400 font-bold">مساعدك الرياضي الذكي</p>
                </div>
              </div>

              <div className="bg-black/50 rounded-2xl h-80 overflow-y-auto mb-6 p-6 space-y-4 border border-white/5 scrollbar-thin scrollbar-thumb-yellow-400">
                {chatHistory.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 opacity-60">
                    <p className="text-lg font-bold">أهلاً بك يا بطل! أنا هنا لمساعدتك في أي استفسار رياضي.</p>
                    <p className="text-sm">جرب تسألني عن: "أفضل تمرين للصدر" أو "كيف أنزل وزني"</p>
                  </div>
                ) : (
                  chatHistory.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                      <div className={`max-w-[80%] p-4 rounded-2xl font-bold ${
                        msg.role === 'user' 
                        ? 'bg-zinc-800 text-white rounded-tr-none' 
                        : 'bg-yellow-400 text-black rounded-tl-none'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))
                )}
                {isLoading && (
                  <div className="flex justify-end">
                    <div className="bg-yellow-400/20 text-yellow-400 px-4 py-2 rounded-full font-bold animate-pulse">
                      دراغو بوت يفكر...
                    </div>
                  </div>
                )}
              </div>

              <form onSubmit={handleAiChat} className="flex gap-4">
                <input 
                  type="text"
                  value={aiMessage}
                  onChange={(e) => setAiMessage(e.target.value)}
                  placeholder="اسأل دراغو بوت عن التمرين أو التغذية..."
                  className="flex-1 bg-black border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-yellow-400 transition-all font-bold"
                />
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="bg-yellow-400 text-black p-4 rounded-2xl hover:bg-yellow-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(250,204,21,0.3)]"
                >
                  <Send className="w-6 h-6" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section id="contact" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-10">تواصل <span className="text-yellow-400">معنا</span></h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="bg-zinc-900 p-4 rounded-2xl group-hover:bg-yellow-400 transition-colors">
                    <MapPin className="text-yellow-400 w-8 h-8 group-hover:text-black transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2">موقعنا</h3>
                    <p className="text-gray-400 font-bold">العراق - الأنبار - القائم - العبيدي</p>
                    <p className="text-gray-500 text-sm">الشارع الرئيسي، مقابل مجمع التسوق</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="bg-zinc-900 p-4 rounded-2xl group-hover:bg-yellow-400 transition-colors">
                    <Phone className="text-yellow-400 w-8 h-8 group-hover:text-black transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2">رقم الهاتف</h3>
                    <p className="text-gray-400 font-bold" dir="ltr">+964 780 000 0000</p>
                    <p className="text-gray-500 text-sm">متاح من 8 صباحاً حتى 11 مساءً</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="bg-zinc-900 p-4 rounded-2xl group-hover:bg-yellow-400 transition-colors">
                    <Clock className="text-yellow-400 w-8 h-8 group-hover:text-black transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2">أوقات العمل</h3>
                    <div className="space-y-1">
                      <p className="text-gray-400 font-bold flex justify-between gap-4">
                        <span>السبت - الخميس:</span>
                        <span>8:00 ص - 11:00 م</span>
                      </p>
                      <p className="text-gray-400 font-bold flex justify-between gap-4">
                        <span>الجمعة:</span>
                        <span>4:00 م - 10:00 م</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-zinc-900/50 p-10 rounded-[2.5rem] border border-white/5 relative">
              <h3 className="text-3xl font-black mb-8">أرسل لنا رسالة</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-500 mb-2 mr-2">الاسم</label>
                    <input type="text" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-500 mb-2 mr-2">رقم الهاتف</label>
                    <input type="text" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-500 mb-2 mr-2">الموضوع</label>
                  <select className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 transition-all appearance-none">
                    <option>استفسار عن الاشتراك</option>
                    <option>تدريب خاص</option>
                    <option>ملاحظات واقتراحات</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-500 mb-2 mr-2">الرسالة</label>
                  <textarea rows={4} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 transition-all"></textarea>
                </div>
                <button className="w-full bg-yellow-400 text-black py-4 rounded-xl font-black text-lg hover:bg-yellow-500 transition-all shadow-lg">
                  إرسال الرسالة
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-yellow-400 p-1.5 rounded-lg">
                <Dumbbell className="text-black w-5 h-5" />
              </div>
              <span className="text-xl font-black text-yellow-400">DRAGO GYM</span>
            </div>
            
            <p className="text-gray-500 font-bold text-center">
              © {new Date().getFullYear()} جميع الحقوق محفوظة لصالة دراغو جيم | العبيدي - القائم
            </p>

            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-yellow-400 transition-colors"><MessageCircle /></a>
              <a href="#" className="text-gray-500 hover:text-yellow-400 transition-colors"><Star /></a>
              <a href="#" className="text-gray-500 hover:text-yellow-400 transition-colors"><Users /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
