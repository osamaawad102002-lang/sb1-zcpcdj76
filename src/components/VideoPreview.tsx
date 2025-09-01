import React from 'react';
import { VideoInfo } from '../types';
import { Play, Clock, User } from 'lucide-react';

interface VideoPreviewProps {
  videoInfo: VideoInfo;
}

export default function VideoPreview({ videoInfo }: VideoPreviewProps) {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="relative group">
          <img
            src={videoInfo.thumbnail}
            alt={videoInfo.title}
            className="w-full md:w-64 h-36 md:h-40 object-cover rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Play className="w-12 h-12 text-white" fill="white" />
          </div>
        </div>
        
        <div className="flex-1 space-y-4">
          <h2 className="text-xl font-bold text-white leading-relaxed">
            {videoInfo.title}
          </h2>
          
          <div className="flex items-center gap-6 text-white/80">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="text-sm">{videoInfo.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{videoInfo.duration}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="h-2 bg-green-500 rounded-full w-2"></div>
            <span className="text-green-400 text-sm font-medium">متاح للتحميل</span>
          </div>
        </div>
      </div>
    </div>
  );
}