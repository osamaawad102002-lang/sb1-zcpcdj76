import React from 'react';
import { DownloadFormat } from '../types';
import { FileText, CheckCircle } from 'lucide-react';

interface FormatSelectorProps {
  formats: DownloadFormat[];
  selectedFormat: string;
  onFormatSelect: (formatId: string) => void;
}

export default function FormatSelector({ 
  formats, 
  selectedFormat, 
  onFormatSelect 
}: FormatSelectorProps) {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="w-6 h-6 text-purple-400" />
        <h3 className="text-xl font-bold text-white">اختر تنسيق التحميل</h3>
      </div>
      
      <div className="space-y-3">
        {formats.map((format) => (
          <button
            key={format.id}
            onClick={() => onFormatSelect(format.id)}
            className={`
              w-full p-4 rounded-xl border-2 transition-all duration-300 text-right
              ${selectedFormat === format.id
                ? 'border-purple-400 bg-purple-500/20 text-white'
                : 'border-white/20 bg-white/5 text-white/80 hover:border-white/40 hover:bg-white/10'
              }
            `}
          >
            <div className="flex items-center justify-between">
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg">{format.name}</span>
                  <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                    .{format.extension}
                  </span>
                </div>
                <p className="text-sm text-white/70 mt-1 leading-relaxed">
                  {format.description}
                </p>
              </div>
              {selectedFormat === format.id && (
                <CheckCircle className="w-5 h-5 text-purple-400" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}