import React, { useState } from 'react';
import { Download, Loader2, CheckCircle } from 'lucide-react';

interface DownloadButtonProps {
  videoId: string;
  language: string;
  format: string;
  disabled?: boolean;
  onDownload?: () => void;
}

export default function DownloadButton({ 
  videoId, 
  language, 
  format, 
  disabled = false,
  onDownload 
}: DownloadButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleDownload = async () => {
    if (disabled || isDownloading) return;
    
    setIsDownloading(true);
    onDownload?.();
    
    // Simulate download process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsDownloading(false);
    setIsComplete(true);
    
    // Reset after 3 seconds
    setTimeout(() => setIsComplete(false), 3000);
  };

  const getButtonContent = () => {
    if (isComplete) {
      return (
        <>
          <CheckCircle className="w-5 h-5" />
          <span>تم التحميل بنجاح</span>
        </>
      );
    }
    
    if (isDownloading) {
      return (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>جاري التحميل...</span>
        </>
      );
    }
    
    return (
      <>
        <Download className="w-5 h-5" />
        <span>تحميل الترجمة</span>
      </>
    );
  };

  return (
    <button
      onClick={handleDownload}
      disabled={disabled || isDownloading}
      className={`
        w-full flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-lg
        transition-all duration-300 transform hover:scale-105 active:scale-95
        ${isComplete
          ? 'bg-green-500 text-white shadow-lg shadow-green-500/25'
          : isDownloading
          ? 'bg-blue-500/50 text-white cursor-not-allowed'
          : disabled
          ? 'bg-gray-500/50 text-white/50 cursor-not-allowed'
          : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30'
        }
      `}
    >
      {getButtonContent()}
    </button>
  );
}