'use client';

import React from 'react';
import {
  Landmark,
  Sprout,
  MapPin,
  ShieldCheck,
  GraduationCap,
  Wifi,
  QrCode,
  Cpu,
} from 'lucide-react';

interface BeamConfig {
  id: string;
  d: string;
  duration: string;
  delay: string;
  gradientId: string;
  mobileVisible?: boolean;
  centerSoft?: boolean;
}

const DATA_BEAMS: BeamConfig[] = [
  // Cánh trái hội tụ về cụm thẻ ứng dụng bên dưới
  {
    id: 'beam-l1',
    d: 'M -40 85 C 190 55, 320 220, 470 465',
    duration: '5.4s',
    delay: '0s',
    gradientId: 'pulse-grad-emerald',
    mobileVisible: true,
  },
  {
    id: 'beam-l2',
    d: 'M -30 210 C 170 165, 340 290, 580 480',
    duration: '6.8s',
    delay: '-2.1s',
    gradientId: 'pulse-grad-gold',
    mobileVisible: true,
  },
  {
    id: 'beam-l3',
    d: 'M 40 25 C 260 120, 420 210, 680 455',
    duration: '7.5s',
    delay: '-4.2s',
    gradientId: 'pulse-grad-emerald',
    mobileVisible: false,
    centerSoft: true,
  },
  {
    id: 'beam-l4',
    d: 'M -50 320 C 140 280, 290 360, 390 490',
    duration: '4.8s',
    delay: '-1.3s',
    gradientId: 'pulse-grad-cyan',
    mobileVisible: false,
  },
  // Cánh phải hội tụ về cụm thẻ ứng dụng bên dưới
  {
    id: 'beam-r1',
    d: 'M 1480 90 C 1250 60, 1120 225, 970 465',
    duration: '5.8s',
    delay: '-1.1s',
    gradientId: 'pulse-grad-emerald',
    mobileVisible: true,
  },
  {
    id: 'beam-r2',
    d: 'M 1470 215 C 1270 170, 1100 295, 860 480',
    duration: '6.4s',
    delay: '-3.4s',
    gradientId: 'pulse-grad-gold',
    mobileVisible: true,
  },
  {
    id: 'beam-r3',
    d: 'M 1400 25 C 1180 125, 1020 215, 760 455',
    duration: '7.8s',
    delay: '-5.0s',
    gradientId: 'pulse-grad-cyan',
    mobileVisible: false,
    centerSoft: true,
  },
  {
    id: 'beam-r4',
    d: 'M 1490 325 C 1300 285, 1150 365, 1050 490',
    duration: '5.1s',
    delay: '-2.6s',
    gradientId: 'pulse-grad-emerald',
    mobileVisible: false,
  },
];

interface DigitalNodeConfig {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  positionClass: string;
  duration: string;
  delay: string;
  hasRadar?: boolean;
  radarDuration?: string;
  hideOnMobile?: boolean;
  accentClass: string;
}

const DIGITAL_NODES: DigitalNodeConfig[] = [
  // Cánh trái
  {
    id: 'node-admin',
    icon: Landmark,
    positionClass: 'left-[4%] top-[15%]',
    duration: '6.2s',
    delay: '0s',
    hasRadar: true,
    radarDuration: '4.8s',
    accentClass: 'text-emerald-200 border-emerald-300/35',
  },
  {
    id: 'node-agri',
    icon: Sprout,
    positionClass: 'left-[13%] top-[36%]',
    duration: '7.0s',
    delay: '-2.2s',
    accentClass: 'text-amber-200 border-amber-300/30',
  },
  {
    id: 'node-map',
    icon: MapPin,
    positionClass: 'left-[5%] top-[55%]',
    duration: '5.8s',
    delay: '-3.8s',
    hideOnMobile: true,
    accentClass: 'text-cyan-200 border-cyan-300/30',
  },
  {
    id: 'node-shield',
    icon: ShieldCheck,
    positionClass: 'left-[19%] top-[17%]',
    duration: '6.6s',
    delay: '-1.5s',
    hideOnMobile: true,
    accentClass: 'text-emerald-200 border-emerald-300/30',
  },
  // Cánh phải
  {
    id: 'node-edu',
    icon: GraduationCap,
    positionClass: 'right-[4%] top-[16%]',
    duration: '6.5s',
    delay: '-1.0s',
    hasRadar: true,
    radarDuration: '5.2s',
    accentClass: 'text-amber-200 border-amber-300/35',
  },
  {
    id: 'node-wifi',
    icon: Wifi,
    positionClass: 'right-[13%] top-[37%]',
    duration: '7.2s',
    delay: '-3.1s',
    hasRadar: true,
    radarDuration: '5.6s',
    accentClass: 'text-emerald-200 border-emerald-300/30',
  },
  {
    id: 'node-qr',
    icon: QrCode,
    positionClass: 'right-[6%] top-[55%]',
    duration: '6.0s',
    delay: '-4.4s',
    hideOnMobile: true,
    accentClass: 'text-cyan-200 border-cyan-300/30',
  },
  {
    id: 'node-cpu',
    icon: Cpu,
    positionClass: 'right-[19%] top-[18%]',
    duration: '6.8s',
    delay: '-2.4s',
    hideOnMobile: true,
    accentClass: 'text-emerald-200 border-emerald-300/30',
  },
];

export function DigitalNetworkOverlay() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-10 pointer-events-none overflow-hidden select-none"
    >
      {/* 1. LỚP ĐƯỜNG TRUYỀN ĐIỆN TỪ (ELECTROMAGNETIC DATA BEAMS) */}
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-95"
      >
        <defs>
          {/* Gradient phát sáng cho xung điện từ */}
          <linearGradient id="pulse-grad-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
            <stop offset="35%" stopColor="#34d399" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#a7f3d0" stopOpacity="0.95" />
            <stop offset="85%" stopColor="#fde68a" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="pulse-grad-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0" />
            <stop offset="40%" stopColor="#6ee7b7" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#fde68a" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="pulse-grad-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="45%" stopColor="#34d399" stopOpacity="0.85" />
            <stop offset="75%" stopColor="#a7f3d0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>

          {/* Bộ lọc sáng dịu nhẹ cho xung điện & gói dữ liệu */}
          <filter id="beam-soft-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Mặt nạ bảo vệ vùng trung tâm (tiêu đề + thanh tìm kiếm luôn rõ nét 100%) */}
          <radialGradient id="center-safe-mask" cx="50%" cy="32%" r="34%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.2" />
            <stop offset="60%" stopColor="#000000" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
          </radialGradient>
        </defs>

        {DATA_BEAMS.map((beam) => (
          <g
            key={beam.id}
            className={beam.mobileVisible ? 'block' : 'hidden md:block'}
            opacity={beam.centerSoft ? 0.22 : 0.85}
          >
            {/* Đường dẫn nền mảnh 1px */}
            <path
              d={beam.d}
              fill="none"
              stroke="rgba(167, 243, 208, 0.12)"
              strokeWidth="1"
            />

            {/* Xung điện từ chạy dọc theo quỹ đạo cong */}
            <path
              d={beam.d}
              fill="none"
              stroke={`url(#${beam.gradientId})`}
              strokeWidth={beam.centerSoft ? '1.3' : '2'}
              strokeLinecap="round"
              strokeDasharray="130 920"
              filter="url(#beam-soft-glow)"
              className="digital-beam-pulse"
              style={{
                animationDuration: beam.duration,
                animationDelay: beam.delay,
              }}
            />

            {/* Gói dữ liệu nhỏ (data packet) lướt dọc quỹ đạo */}
            {!beam.centerSoft && (
              <circle r="2.4" fill="#fde68a" opacity="0.75" filter="url(#beam-soft-glow)" className="digital-data-packet">
                <animateMotion
                  dur={beam.duration}
                  begin={beam.delay}
                  repeatCount="indefinite"
                  path={beam.d}
                />
              </circle>
            )}
          </g>
        ))}
      </svg>

      {/* 2. LỚP BIỂU TƯỢNG CHUYỂN ĐỔI SỐ ẨN HIỆN (FLOATING DIGITAL NODES) */}
      {DIGITAL_NODES.map((node) => {
        const Icon = node.icon;
        return (
          <div
            key={node.id}
            className={`absolute ${node.positionClass} ${
              node.hideOnMobile ? 'hidden md:flex' : 'flex'
            } items-center justify-center`}
          >
            {/* Vòng tròn radar lan tỏa nhẹ ở 2-3 node chính */}
            {node.hasRadar && (
              <span
                className="digital-radar-ring absolute w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-emerald-300/40"
                style={{
                  animationDuration: node.radarDuration || '5s',
                  animationDelay: node.delay,
                }}
              />
            )}

            {/* Node kính mờ phát sáng dịu */}
            <div
              className={`digital-node-float w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#143326]/45 backdrop-blur-[2px] border flex items-center justify-center shadow-[0_0_16px_rgba(52,211,153,0.22)] ${node.accentClass}`}
              style={{
                animationDuration: node.duration,
                animationDelay: node.delay,
              }}
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
