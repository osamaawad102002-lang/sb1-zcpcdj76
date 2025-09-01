import React, { useState } from 'react';
import Header from './components/Header';
import URLInput from './components/URLInput';
import VideoPreview from './components/VideoPreview';
import LanguageSelector from './components/LanguageSelector';
import FormatSelector from './components/FormatSelector';
import DownloadButton from './components/DownloadButton';
import DownloadHistory from './components/DownloadHistory';
import Features from './components/Features';
import { VideoInfo, SubtitleTrack, DownloadHistory as DownloadHistoryType } from './types';
import { getVideoInfo, getSubtitleTracks } from './utils/youtube';
import { DOWNLOAD_FORMATS } from './constants/formats';

function App() {
  const [currentVideo, setCurrentVideo] = useState<VideoInfo | null>(null);
  const [subtitleTracks, setSubtitleTracks] = useState<SubtitleTrack[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('');
  const [selectedFormat, setSelectedFormat] = useState<string>('srt');
  const [downloadHistory, setDownloadHistory] = useState<DownloadHistoryType[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleVideoSubmit = async (videoId: string) => {
    setIsLoading(true);
    try {
      const videoInfo = await getVideoInfo(videoId);
      const tracks = await getSubtitleTracks(videoId);
      
      if (videoInfo && tracks.length > 0) {
        setCurrentVideo(videoInfo);
        setSubtitleTracks(tracks);
        setSelectedLanguage(tracks[0].languageCode);
      }
    } catch (error) {
      console.error('Error fetching video info:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!currentVideo || !selectedLanguage) return;
    
    const selectedTrack = subtitleTracks.find(track => track.languageCode === selectedLanguage);
    if (!selectedTrack) return;

    const newDownload: DownloadHistoryType = {
      id: Date.now().toString(),
      videoInfo: currentVideo,
      language: selectedTrack.language,
      format: selectedFormat,
      downloadedAt: new Date()
    };

    setDownloadHistory(prev => [newDownload, ...prev.slice(0, 9)]); // Keep last 10
  };

  const handleRedownload = (item: DownloadHistoryType) => {
    // In a real implementation, this would trigger the actual download
    console.log('Redownloading:', item);
  };

  const resetForm = () => {
    setCurrentVideo(null);
    setSubtitleTracks([]);
    setSelectedLanguage('');
    setSelectedFormat('srt');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden" dir="rtl">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.02%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%224%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
      
      <Header />
      
      <main className="relative z-10 px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto space-y-12">
          {!currentVideo ? (
            <>
              <URLInput onVideoSubmit={handleVideoSubmit} />
              <Features />
            </>
          ) : (
            <>
              <div className="text-center">
                <button
                  onClick={resetForm}
                  className="text-white/80 hover:text-white transition-colors duration-200 mb-8 underline"
                >
                  ← البحث عن فيديو آخر
                </button>
              </div>
              
              <VideoPreview videoInfo={currentVideo} />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <LanguageSelector
                  tracks={subtitleTracks}
                  selectedLanguage={selectedLanguage}
                  onLanguageSelect={setSelectedLanguage}
                />
                
                <FormatSelector
                  formats={DOWNLOAD_FORMATS}
                  selectedFormat={selectedFormat}
                  onFormatSelect={setSelectedFormat}
                />
              </div>
              
              <div className="max-w-2xl mx-auto">
                <DownloadButton
                  videoId={currentVideo.id}
                  language={selectedLanguage}
                  format={selectedFormat}
                  disabled={!selectedLanguage || !selectedFormat}
                  onDownload={handleDownload}
                />
              </div>
            </>
          )}
          
          {downloadHistory.length > 0 && (
            <DownloadHistory 
              history={downloadHistory} 
              onRedownload={handleRedownload}
            />
          )}
        </div>
      </main>
      
      <footer className="relative z-10 bg-black/20 backdrop-blur-md border-t border-white/10 py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white/60">
            © 2025 SubDownloader. جميع الحقوق محفوظة.
          </p>
          <p className="text-white/40 text-sm mt-2">
            خدمة مجانية لتحميل ترجمات اليوتيوب
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;