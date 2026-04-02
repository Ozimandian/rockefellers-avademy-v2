import { useState } from 'react';
import { ChevronRight, ChevronLeft, BookOpen, CheckCircle } from 'lucide-react';
import { allLessons } from '../data/courses';
import type { Lesson } from '../data/courses';

export default function Courses() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  
  const renderContent = (content: any, index: number) => {
    switch (content.type) {
      case 'text':
        return (
          <div key={index} className="text-white/80 mb-6 leading-relaxed whitespace-pre-line" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            {content.content?.split('**').map((part: string, i: number) => 
              i % 2 === 0 ? part : <strong key={i} className="text-[#ff0033]">{part}</strong>
            )}
          </div>
        );
      case 'heading':
        return (
          <h3 key={index} className="text-xl font-bold text-white mt-8 mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            {content.content}
          </h3>
        );
      case 'quote':
        return (
          <blockquote key={index} className="border-l-4 border-[#ff0033] pl-6 my-6 py-2">
            <p className="text-white/90 italic text-lg leading-relaxed whitespace-pre-line" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              {content.content}
            </p>
            {content.author && (
              <cite className="text-[#ff0033] text-sm mt-2 block not-italic" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                — {content.author}
              </cite>
            )}
          </blockquote>
        );
      case 'script':
        return (
          <div key={index} className="bg-[#ff0033]/10 border border-[#ff0033]/30 rounded-lg p-6 my-6">
            <h4 className="text-[#ff0033] font-bold mb-4 flex items-center gap-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <BookOpen size={18} />
              {content.title}
            </h4>
            <div className="text-white/90 whitespace-pre-line leading-relaxed" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              {content.content?.split('**').map((part: string, i: number) => 
                i % 2 === 0 ? part : <strong key={i} className="text-[#ff0033]">{part}</strong>
              )}
            </div>
          </div>
        );
      case 'exercise':
        return (
          <div key={index} className="bg-white/5 border border-white/20 rounded-lg p-6 my-6">
            <h4 className="text-white font-bold mb-4 flex items-center gap-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <CheckCircle size={18} className="text-[#ff0033]" />
              {content.title}
            </h4>
            <div className="text-white/80 whitespace-pre-line leading-relaxed" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              {content.content?.split('**').map((part: string, i: number) => 
                i % 2 === 0 ? part : <strong key={i} className="text-white">{part}</strong>
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };
  
  if (selectedLesson) {
    return (
      <div className="min-h-screen pt-16 bg-black">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Back Button */}
          <button
            onClick={() => setSelectedLesson(null)}
            className="flex items-center gap-2 text-white/60 hover:text-[#ff0033] transition-colors mb-6"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            <ChevronLeft size={20} />
            Назад к курсам
          </button>
          
          {/* Lesson Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-[#ff0033] text-sm tracking-[0.2em]" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {selectedLesson.title}
              </span>
            </div>
            <h1 
              className="text-2xl md:text-3xl font-bold text-white"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              {selectedLesson.subtitle}
            </h1>
          </div>
          
          {/* Lesson Content */}
          <div className="space-y-4">
            {selectedLesson.content.map((item, index) => renderContent(item, index))}
          </div>
          
          {/* Practice Section */}
          <div className="mt-12 pt-8 border-t border-[#ff0033]/30">
            <h3 
              className="text-xl font-bold text-[#ff0033] mb-6"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              Практическое задание
            </h3>
            <div 
              className="bg-[#ff0033]/5 border border-[#ff0033]/20 rounded-lg p-6 text-white/80 whitespace-pre-line leading-relaxed"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              {selectedLesson.practice.split('**').map((part: string, i: number) => 
                i % 2 === 0 ? part : <strong key={i} className="text-[#ff0033]">{part}</strong>
              )}
            </div>
          </div>
          
          {/* Navigation */}
          <div className="mt-12 flex justify-between">
            {selectedLesson.id > 1 && (
              <button
                onClick={() => {
                  const prev = allLessons.find(l => l.id === selectedLesson.id - 1);
                  if (prev) setSelectedLesson(prev);
                }}
                className="flex items-center gap-2 text-white/60 hover:text-[#ff0033] transition-colors"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                <ChevronLeft size={20} />
                Предыдущий день
              </button>
            )}
            {selectedLesson.id < allLessons.length && (
              <button
                onClick={() => {
                  const next = allLessons.find(l => l.id === selectedLesson.id + 1);
                  if (next) setSelectedLesson(next);
                }}
                className="flex items-center gap-2 text-white/60 hover:text-[#ff0033] transition-colors ml-auto"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                Следующий день
                <ChevronRight size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen pt-16 bg-black">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            <span className="text-white">КУРС </span>
            <span className="text-[#ff0033]">ОБУЧЕНИЯ</span>
          </h1>
          <p 
            className="text-white/60 max-w-2xl mx-auto"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            18 дней интенсивного обучения продажам. От новичка до профессионала.
          </p>
        </div>
        
        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allLessons.map((lesson) => (
            <div
              key={lesson.id}
              onClick={() => setSelectedLesson(lesson)}
              className="araska-card p-6 cursor-pointer group hover:border-[#ff0033]/60 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <span 
                  className="text-[#ff0033] text-sm tracking-[0.15em]"
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  {lesson.title}
                </span>
                <ChevronRight 
                  className="text-white/30 group-hover:text-[#ff0033] group-hover:translate-x-1 transition-all" 
                  size={20} 
                />
              </div>
              <h3 
                className="text-white font-bold mb-2 group-hover:text-[#ff0033] transition-colors"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                {lesson.subtitle}
              </h3>
              <div className="flex items-center gap-2 mt-4">
                <BookOpen size={14} className="text-white/40" />
                <span className="text-white/40 text-sm" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Нажмите для изучения
                </span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Coming Soon */}
        <div className="mt-12 text-center">
          <p 
            className="text-white/40 text-sm tracking-[0.2em]"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            ДНИ 8-18 • В РАЗРАБОТКЕ
          </p>
        </div>
      </div>
    </div>
  );
}
