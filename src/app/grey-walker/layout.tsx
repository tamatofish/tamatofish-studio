import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: '灰境行者 | Grey Walker',
  description: '以粒子构筑的灰境行者体验：进入灰境，观测地球与人马座。',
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

export default function GreyWalkerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
