import { ChevronRight, Target, BookOpen, MessageSquare, Phone, Shield } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="min-h-screen pt-16 bg-black">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255, 0, 51, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 0, 51, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }}
          />
        </div>
        
        {/* Corner Frames */}
        <div className="corner-frame corner-frame-tl" />
        <div className="corner-frame corner-frame-tr" />
        <div className="corner-frame corner-frame-bl" />
        <div className="corner-frame corner-frame-br" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="mb-6">
            <span 
              className="inline-block px-4 py-2 border border-[#ff0033]/50 text-[#ff0033] text-xs tracking-[0.3em]"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              СИСТЕМА ОБУЧЕНИЯ АКТИВИРОВАНА
            </span>
          </div>
          
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            <span className="text-white">ДОБРО ПОЖАЛОВАТЬ В</span>
            <br />
            <span className="text-[#ff0033] glitch" data-text="ROCKEFELLERS">ROCKEFELLERS</span>
          </h1>
          
          <p 
            className="text-lg md:text-xl text-white/70 mb-4 max-w-2xl mx-auto"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Обучающая платформа для отдела №1 — Rockefellers в компании Цифровой Диалог
          </p>
          
          <p 
            className="text-sm text-white/50 mb-12 max-w-xl mx-auto"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Здесь новенькие и старенькие будут учиться искусству продаж, 
            отработке возражений и работе с клиентами
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('courses')}
              className="araska-btn flex items-center gap-2"
            >
              <span>Начать обучение</span>
              <ChevronRight size={18} />
            </button>
            <button
              onClick={() => onNavigate('glossary')}
              className="px-6 py-3 border border-white/30 text-white/70 hover:text-white hover:border-white/60 transition-all text-sm tracking-[0.15em]"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              Библиарий
            </button>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute bottom-8 left-8 text-xs text-white/30 terminal-text">
          <p>SYS.STATUS: ONLINE</p>
          <p>SECURE CONNECTION</p>
        </div>
        
        <div className="absolute bottom-8 right-8 text-xs text-[#ff0033]/50 terminal-text text-right">
          <p>ARASAKA CORP</p>
          <p>v2.0.77</p>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 
            className="text-2xl md:text-3xl font-bold text-center mb-16"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            <span className="text-white">ЧТО </span>
            <span className="text-[#ff0033]">ВЫ ПОЛУЧИТЕ</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: '18 дней обучения',
                description: 'Полный курс от новичка до профессионала в продажах'
              },
              {
                icon: BookOpen,
                title: 'Библиарий',
                description: '100+ терминов и определений из мира IT и продаж'
              },
              {
                icon: MessageSquare,
                title: 'Скрипты',
                description: 'Готовые сценарии для холодных звонков и встреч'
              },
              {
                icon: Phone,
                title: 'Отработка возражений',
                description: 'Техники Михаила Гребенюка и Максима Батырева'
              },
              {
                icon: Shield,
                title: 'Практика',
                description: 'Реальные задания и чек-листы для ежедневной работы'
              },
              {
                icon: ChevronRight,
                title: 'Поддержка',
                description: 'Доступ к материалам 24/7 из любой точки'
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="araska-card p-6 group hover:border-[#ff0033]/60 transition-all duration-300"
              >
                <feature.icon 
                  className="w-8 h-8 text-[#ff0033] mb-4 group-hover:scale-110 transition-transform" 
                />
                <h3 
                  className="text-lg font-bold text-white mb-2"
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  {feature.title}
                </h3>
                <p 
                  className="text-white/60 text-sm"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Quote Section */}
      <section className="py-20 px-4 border-t border-[#ff0033]/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-6xl text-[#ff0033]/20">
              "
            </div>
            <blockquote 
              className="text-xl md:text-2xl text-white/80 italic mb-6"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              Продажи — это способность делать так, чтобы люди принимали убеждения, 
              которые вам нужны
            </blockquote>
            <cite 
              className="text-[#ff0033] text-sm tracking-[0.2em] not-italic"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              — МИХАИЛ ГРЕБЕНЮК
            </cite>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-4 border-t border-[#ff0033]/20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 
            className="text-2xl md:text-3xl font-bold mb-6"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            <span className="text-white">ГОТОВЫ </span>
            <span className="text-[#ff0033]">НАЧАТЬ?</span>
          </h2>
          <p 
            className="text-white/60 mb-8"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Первый день ждет вас. Погрузитесь в мир профессиональных продаж 
            и станьте частью команды победителей.
          </p>
          <button
            onClick={() => onNavigate('courses')}
            className="araska-btn"
          >
            Перейти к курсам
          </button>
        </div>
      </section>
    </div>
  );
}
