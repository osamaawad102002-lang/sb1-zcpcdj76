import { DownloadFormat } from '../types';

export const DOWNLOAD_FORMATS: DownloadFormat[] = [
  {
    id: 'srt',
    name: 'SRT',
    extension: 'srt',
    description: 'تنسيق الترجمة القياسي، متوافق مع معظم مشغلات الفيديو'
  },
  {
    id: 'vtt',
    name: 'VTT',
    extension: 'vtt',
    description: 'تنسيق ترجمة الويب، مثالي للمتصفحات ومشغلات HTML5'
  },
  {
    id: 'txt',
    name: 'TXT',
    extension: 'txt',
    description: 'نص عادي بدون توقيتات، مثالي للقراءة والتحرير'
  }
];