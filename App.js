import React, { useState } from 'react';
import { 
  LayoutDashboard, MessageSquareCode, Share2, GraduationCap, 
  Calendar as CalendarIcon, Settings, Menu, X, Send, CheckCircle2, 
  Circle, Plus, Briefcase, UserCircle
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      active ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </button>
);

export default function HorrPlatform() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAiOpen, setIsAiOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-['Inter', 'Cairo', sans-serif]" dir="rtl">
      {/* Sidebar */}
      <aside className="fixed right-0 top-0 h-full w-64 bg-slate-900 border-l border-slate-800 p-4 hidden lg:block">
        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-2xl font-bold text-white">ح</span>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-l from-white to-blue-400 bg-clip-text text-transparent">
            حر - Horr
          </h1>
        </div>
        
        <nav className="space-y-2">
          <SidebarItem icon={LayoutDashboard} label="لوحة التحكم" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <SidebarItem icon={Share2} label="مركز الربط" active={activeTab === 'integrations'} onClick={() => setActiveTab('integrations')} />
          <SidebarItem icon={GraduationCap} label="أكاديمية التدريب" active={activeTab === 'academy'} onClick={() => setActiveTab('academy')} />
          <SidebarItem icon={CalendarIcon} label="التقويم" active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} />
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
           <SidebarItem icon={Settings} label="الإعدادات" />
        </div>
      </aside>

      {/* Main Content */}
      <main className={`transition-all duration-300 ${isAiOpen ? 'lg:mr-64 lg:ml-80' : 'lg:mr-64 ml-0'} p-4 lg:p-8`}>
        {activeTab === 'dashboard' && <DashboardView />}
        {activeTab === 'integrations' && <IntegrationsView />}
        {activeTab === 'academy' && <AcademyView />}
        {activeTab === 'calendar' && <CalendarView />}
      </main>

      {/* AI Workspace Sidebar (Gemini Powered) */}
      <AIWorkspace isOpen={isAiOpen} setIsOpen={setIsAiOpen} />
        const DashboardView = () => (
  <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
    <header>
      <h2 className="text-3xl font-bold text-white">مرحباً بك، أيها المبدع 👋</h2>
      <p className="text-slate-400 mt-2">إليك ملخص سريع لأدائك اليوم.</p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { label: 'المهام الجارية', value: '12', color: 'border-blue-500' },
        { label: 'الساعات المسجلة', value: '145', color: 'border-emerald-500' },
        { label: 'الأرباح المتوقعة', value: '$2,400', color: 'border-amber-500' },
      ].map((stat, i) => (
        <div key={i} className={`bg-slate-900 p-6 rounded-2xl border-r-4 ${stat.color} shadow-sm`}>
          <p className="text-slate-400 text-sm">{stat.label}</p>
          <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <CalendarIcon className="text-blue-500" /> المواعيد القادمة
        </h3>
        <div className="space-y-4">
          {[1, 2].map((_, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl">
              <div>
                <p className="font-medium">مقابلة مشروع "تطبيق توصيل"</p>
                <p className="text-xs text-slate-500 italic">غداً، 10:00 صباحاً</p>
              </div>
              <span className="text-xs bg-blue-500/10 text-blue-400 px-2 py-1 rounded-full">Zoom</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
        <h3 className="text-xl font-bold mb-4">أحدث النشاطات</h3>
        <div className="space-y-4 text-sm text-slate-400">
          <p>✅ تم إكمال مهمة "تصميم واجهة المستخدم"</p>
          <p>🔗 تم ربط حساب Upwork بنجاح</p>
          <p>🤖 تم إنشاء 5 مهام فرعية لمشروع "المتجر الإلكتروني"</p>
        </div>
      </div>
    </div>
  </div>
);
const AIWorkspace = ({ isOpen, setIsOpen }) => {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState([
    { id: 1, text: 'تجهيز بيئة العمل', completed: true },
    { id: 2, text: 'تصميم قاعدة البيانات', completed: false },
  ]);

  const handleSend = () => {
    // محاكاة تفكيك المهام (Placeholder لـ Gemini API)
    if (input.trim()) {
      const newTasks = [
        { id: Date.now(), text: `تفكيك: ${input}`, completed: false },
        { id: Date.now()+1, text: 'تحليل المتطلبات المبدئية', completed: false }
      ];
      setTasks([...tasks, ...newTasks]);
      setInput('');
    }
  };

  return (
    <div className={`fixed left-0 top-0 h-full bg-slate-900 border-r border-slate-800 transition-all duration-300 z-50 ${isOpen ? 'w-80' : 'w-0 overflow-hidden'}`}>
      <div className="p-4 h-full flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <h3 className="font-bold text-blue-400">مساعد حر الذكي</h3>
          </div>
          <button onClick={() => setIsOpen(false)}><X size={20}/></button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 text-sm">
          <div className="bg-slate-800 p-3 rounded-2xl rounded-tr-none">
            مرحباً! أعطني مهمة كبيرة وسأقوم بتفكيكها لك إلى خطوات تنفيذية.
          </div>
          <div className="bg-blue-600/20 border border-blue-500/30 p-3 rounded-2xl rounded-tl-none mr-8">
            أريد بناء نظام دفع إلكتروني.
          </div>
        </div>

        {/* To-do list from AI */}
        <div className="bg-slate-950/50 rounded-xl p-3 mb-4 border border-slate-800">
          <p className="text-xs font-bold text-slate-500 mb-2 uppercase">قائمة المهام المولدة</p>
          <div className="space-y-2">
            {tasks.map(task => (
              <div key={task.id} className="flex items-center gap-2 text-sm group">
                <button className="text-slate-600 hover:text-blue-500 transition-colors">
                  {task.completed ? <CheckCircle2 size={16} className="text-emerald-500" /> : <Circle size={16} />}
                </button>
                <span className={task.completed ? 'line-through text-slate-600' : ''}>{task.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اكتب مهمة..."
            className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pr-4 pl-10 focus:outline-none focus:border-blue-500"
          />
          <button onClick={handleSend} className="absolute left-2 top-2 p-1.5 bg-blue-600 rounded-lg text-white">
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
const IntegrationsView = () => (
  <div className="max-w-4xl mx-auto">
    <h2 className="text-3xl font-bold mb-6">مركز الربط</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[
        { name: 'Upwork', status: 'متصل', icon: '🟢' },
        { name: 'Freelancer', status: 'غير متصل', icon: '🔴' },
        { name: 'Google Calendar', status: 'متصل', icon: '🔵' },
        { name: 'Gemini AI', status: 'نشط', icon: '✨' },
      ].map((tool, i) => (
        <div key={i} className="bg-slate-900 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-2xl bg-slate-800 w-12 h-12 rounded-xl flex items-center justify-center">{tool.icon}</div>
            <div>
              <p className="font-bold">{tool.name}</p>
              <p className="text-xs text-slate-500">{tool.status}</p>
            </div>
          </div>
          <button className="text-sm bg-slate-800 px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">إعدادات</button>
        </div>
      ))}
    </div>
  </div>
);

const AcademyView = () => (
  <div className="max-w-4xl mx-auto space-y-8">
    <div className="flex gap-4 border-b border-slate-800">
      <button className="pb-4 border-b-2 border-blue-500 px-4 font-bold">باني السيرة الذاتية</button>
      <button className="pb-4 border-b-2 border-transparent px-4 text-slate-500">محاكي المقابلات</button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2 bg-slate-900 p-8 rounded-3xl border border-slate-800 min-h-[400px] flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-blue-600/10 text-blue-500 rounded-full flex items-center justify-center mb-4">
          <Briefcase size={40} />
        </div>
        <h3 className="text-xl font-bold uppercase tracking-wider">أداة بناء الـ CV الذكية</h3>
        <p className="text-slate-400 mt-2 max-w-sm">قم بربط حساباتك وسنقوم بتوليد سيرة ذاتية احترافية مدعومة بالذكاء الاصطناعي.</p>
        <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20">
          ابدأ الآن
        </button>
      </div>
      
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-3xl text-white">
        <h3 className="font-bold text-lg mb-4">نصيحة اليوم الذكية 💡</h3>
        <p className="text-blue-100 text-sm leading-relaxed">
          "عند التقديم على مشاريع البرمجة، ركز على حل المشكلة للأعمال وليس فقط التقنيات المستخدمة."
        </p>
      </div>
    </div>
  </div>
);

const CalendarView = () => (
  <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 text-center">
    <CalendarIcon size={48} className="mx-auto text-slate-700 mb-4" />
    <h2 className="text-2xl font-bold">نظام إدارة المواعيد</h2>
    <p className="text-slate-500 mt-2">جاري مزامنة المهام مع التقويم الخاص بك...</p>
    {/* هنا يمكن دمج مكتبة FullCalendar لاحقاً */}
  </div>
);
    </div>
  );
}
