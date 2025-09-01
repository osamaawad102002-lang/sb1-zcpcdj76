import React from 'react';
import { Download, Youtube } from 'lucide-react';

export default function Header() {
  return (
    <header className="relative z-10 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 p-2 rounded-xl">
              <Youtube className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">SubDownloader</h1>
              <p className="text-xs text-white/70">محمل ترجمات اليوتيوب</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
              الرئيسية
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
              كيفية الاستخدام
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
              اتصل بنا
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}