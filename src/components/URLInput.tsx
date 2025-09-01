import React, { useState } from 'react';
import { Search, AlertCircle, Youtube } from 'lucide-react';
import { isValidYouTubeUrl, extractVideoId } from '../utils/youtube';

interface URLInputProps {
  onVideoSubmit: (videoId: string) => void;
}

export default function URLInput({ onVideoSubmit }: URLInputProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!url.trim()) {
      setError('يرجى إدخال رابط فيديو يوتيوب');
      return;
    }

    if (!isValidYouTubeUrl(url)) {
      setError('رابط يوتيوب غير صحيح. يرجى التأكد من الرابط والمحاولة مرة أخرى');
      return;
    }

    const videoId = extractVideoId(url);
    if (!videoId) {
      setError('لا يمكن استخراج معرف الفيديو من الرابط');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsLoading(false);
    onVideoSubmit(videoId);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          محمل ترجمات اليوتيوب
        </h1>
        <p className="text-xl text-white/80 leading-relaxed">
          حمل ترجمات أي فيديو يوتيوب بسهولة وسرعة
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Youtube className="w-6 h-6" />
          </div>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="الصق رابط فيديو اليوتيوب هنا..."
            className="w-full pr-14 pl-6 py-4 text-lg rounded-2xl border-2 border-white/20 bg-white/10 backdrop-blur-md text-white placeholder-white/60 focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-400/20 transition-all duration-300"
            dir="rtl"
          />
        </div>
        
        {error && (
          <div className="flex items-center gap-2 text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl p-4">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg py-4 px-8 rounded-2xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isLoading ? (
            <>
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>جاري البحث...</span>
            </>
          ) : (
            <>
              <Search className="w-6 h-6" />
              <span>البحث عن الترجمات</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}