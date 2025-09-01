import React from 'react';
import { DownloadHistory as DownloadHistoryType } from '../types';
import { History, Download, Calendar, FileText } from 'lucide-react';

interface DownloadHistoryProps {
  history: DownloadHistoryType[];
  onRedownload: (item: DownloadHistoryType) => void;
}

export default function DownloadHistory({ history, onRedownload }: DownloadHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-xl text-center">
        <History className="w-12 h-12 text-white/40 mx-auto mb-4" />
        <p className="text-white/60">لا توجد تحميلات سابقة</p>
      </div>
    );
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <History className="w-6 h-6 text-green-400" />
        <h3 className="text-xl font-bold text-white">سجل التحميلات</h3>
      </div>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {history.map((item) => (
          <div
            key={item.id}
            className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-medium truncate mb-2">
                  {item.videoInfo.title}
                </h4>
                <div className="flex items-center gap-4 text-sm text-white/60">
                  <div className="flex items-center gap-1">
                    <FileText className="w-4 h-4" />
                    <span>{item.language} • {item.format.toUpperCase()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{item.downloadedAt.toLocaleDateString('ar-SA')}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => onRedownload(item)}
                className="flex items-center gap-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 px-4 py-2 rounded-lg transition-all duration-200"
              >
                <Download className="w-4 h-4" />
                <span>إعادة تحميل</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}