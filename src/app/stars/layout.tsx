import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: { absolute: '群星' },
  description: '以粒子构筑的群星：地球、射手座与十二月冬夜星座。',
};

// 全屏粒子体验：允许延伸到手机刘海 / 安全区，并固定缩放
export const viewport: Viewport = {
  themeColor: '#08090a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export default function StarsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
