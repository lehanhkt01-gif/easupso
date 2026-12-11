'use client';

import React from 'react';
import {
  CalendarDays,
  MessageSquareText,
  Sprout,
  Compass,
  ShieldCheck,
  HeartHandshake,
  Award,
  QrCode,
  ArrowUpRight,
} from 'lucide-react';

const ECOSYSTEM_APPS = [
  {
    id: 'lichcongtac',
    title: 'Lịch Công Tác Số',
    domain: 'lichcongtac.easupso.com',
    url: 'https://lichcongtac.easupso.com',
    desc: 'Lịch công tác Đảng ủy, HĐND, UBND, UBMTTQ',
    actionText: 'Xem lịch tuần',
    icon: CalendarDays,
    colorStyle: {
      borderTop: 'border-t-[#1B4332]',
      borderHover: 'hover:border-[#1B4332]',
      iconGradient: 'from-[#1B4332] to-[#2D6A4F]',
      hoverBg: 'hover:bg-gradient-to-b hover:from-white hover:to-emerald-50/80',
      hoverGlow: 'hover:shadow-[0_12px_24px_-6px_rgba(27,67,50,0.32)]',
      domainBadge: 'bg-emerald-50/80 text-emerald-800 border-emerald-200/80',
      btnBg: 'bg-[#1B4332] hover:bg-[#143326]',
      accentColor: '#1B4332',
    },
  },
  {
    id: 'ykien',
    title: 'Tiếng Nói Cử Tri',
    domain: 'ykien.easupso.com',
    url: 'https://ykien.easupso.com',
    desc: 'Tiếp nhận, xử lý phản ánh, kiến nghị của cử tri',
    actionText: 'Gửi phản ánh',
    icon: MessageSquareText,
    colorStyle: {
      borderTop: 'border-t-[#C85A32]',
      borderHover: 'hover:border-[#C85A32]',
      iconGradient: 'from-[#C85A32] to-[#E06D43]',
      hoverBg: 'hover:bg-gradient-to-b hover:from-white hover:to-orange-50/80',
      hoverGlow: 'hover:shadow-[0_12px_24px_-6px_rgba(200,90,50,0.35)]',
      domainBadge: 'bg-orange-50/80 text-orange-900 border-orange-200/80',
      btnBg: 'bg-[#C85A32] hover:bg-[#A84520]',
      accentColor: '#C85A32',
    },
  },
  {
    id: 'nongnghiep',
    title: 'Nông Nghiệp Số',
    domain: 'nongnghiep.easupso.com',
    url: 'https://nongnghiep.easupso.com',
    desc: 'Chợ nông sản số, nhật ký mùa vụ, vùng trồng',
    actionText: 'Chợ nông sản',
    icon: Sprout,
    colorStyle: {
      borderTop: 'border-t-[#15803D]',
      borderHover: 'hover:border-[#15803D]',
      iconGradient: 'from-[#15803D] to-[#22C55E]',
      hoverBg: 'hover:bg-gradient-to-b hover:from-white hover:to-green-50/80',
      hoverGlow: 'hover:shadow-[0_12px_24px_-6px_rgba(21,128,61,0.35)]',
      domainBadge: 'bg-green-50/80 text-green-900 border-green-200/80',
      btnBg: 'bg-[#15803D] hover:bg-[#166534]',
      accentColor: '#15803D',
    },
  },
  {
    id: 'dulich',
    title: 'Du Lịch & Văn Hóa',
    domain: 'dulich.easupso.com',
    url: 'https://dulich.easupso.com',
    desc: 'Bản đồ du lịch, ẩm thực và danh lam thắng cảnh',
    actionText: 'Khám phá ngay',
    icon: Compass,
    colorStyle: {
      borderTop: 'border-t-[#D4AF37]',
      borderHover: 'hover:border-[#D4AF37]',
      iconGradient: 'from-[#D4AF37] to-[#B45309]',
      hoverBg: 'hover:bg-gradient-to-b hover:from-white hover:to-amber-50/80',
      hoverGlow: 'hover:shadow-[0_12px_24px_-6px_rgba(212,175,55,0.38)]',
      domainBadge: 'bg-amber-50/80 text-amber-900 border-amber-200/80',
      btnBg: 'bg-[#B45309] hover:bg-[#92400E]',
      accentColor: '#B45309',
    },
  },
  {
    id: 'ccb',
    title: 'Hội Cựu Chiến Binh',
    domain: 'ccb.easupso.com',
    url: 'https://ccb.easupso.com',
    desc: 'Hệ thống điều hành và nghiệp vụ Hội CCB E-CCB',
    actionText: 'Vào phân hệ',
    icon: ShieldCheck,
    colorStyle: {
      borderTop: 'border-t-[#DC2626]',
      borderHover: 'hover:border-[#DC2626]',
      iconGradient: 'from-[#B91C1C] to-[#EF4444]',
      hoverBg: 'hover:bg-gradient-to-b hover:from-white hover:to-red-50/80',
      hoverGlow: 'hover:shadow-[0_12px_24px_-6px_rgba(220,38,38,0.35)]',
      domainBadge: 'bg-red-50/80 text-red-900 border-red-200/80',
      btnBg: 'bg-[#B91C1C] hover:bg-[#991B1B]',
      accentColor: '#DC2626',
    },
  },
  {
    id: 'nguoingheo',
    title: 'An Sinh Xã Hội',
    domain: 'nguoingheo.easupso.com',
    url: 'https://nguoingheo.easupso.com',
    desc: 'Ủng hộ Quỹ vì người nghèo, sao kê tức thời',
    actionText: 'Ủng hộ & Sao kê',
    icon: HeartHandshake,
    colorStyle: {
      borderTop: 'border-t-[#E11D48]',
      borderHover: 'hover:border-[#E11D48]',
      iconGradient: 'from-[#C85A32] to-[#E11D48]',
      hoverBg: 'hover:bg-gradient-to-b hover:from-white hover:to-rose-50/80',
      hoverGlow: 'hover:shadow-[0_12px_24px_-6px_rgba(225,29,72,0.35)]',
      domainBadge: 'bg-rose-50/80 text-rose-900 border-rose-200/80',
      btnBg: 'bg-[#E11D48] hover:bg-[#BE123C]',
      accentColor: '#E11D48',
    },
  },
  {
    id: 'thitructuyen',
    title: 'Thi Trực Tuyến',
    domain: 'thi.easupso.com',
    url: 'https://thi.easupso.com',
    desc: 'Cổng thi trực tuyến kiến thức, hình ảnh, video clip',
    actionText: 'Vào thi ngay',
    icon: Award,
    colorStyle: {
      borderTop: 'border-t-[#0284C7]',
      borderHover: 'hover:border-[#0284C7]',
      iconGradient: 'from-[#0369A1] to-[#0284C7]',
      hoverBg: 'hover:bg-gradient-to-b hover:from-white hover:to-sky-50/80',
      hoverGlow: 'hover:shadow-[0_12px_24px_-6px_rgba(2,132,199,0.35)]',
      domainBadge: 'bg-sky-50/80 text-sky-900 border-sky-200/80',
      btnBg: 'bg-[#0284C7] hover:bg-[#0369A1]',
      accentColor: '#0284C7',
    },
  },
  {
    id: 'qrstudio',
    title: 'QR STUDIO',
    domain: 'qr.easupso.com',
    url: 'https://qr.easupso.com',
    desc: 'Tạo mã QR Tĩnh tức thì, QR Động theo dõi lượt quét, tất cả trong một',
    actionText: 'Tạo mã QR ngay',
    icon: QrCode,
    colorStyle: {
      borderTop: 'border-t-[#0D9488]',
      borderHover: 'hover:border-[#0D9488]',
      iconGradient: 'from-[#0F766E] to-[#0D9488]',
      hoverBg: 'hover:bg-gradient-to-b hover:from-white hover:to-teal-50/80',
      hoverGlow: 'hover:shadow-[0_12px_24px_-6px_rgba(13,148,136,0.35)]',
      domainBadge: 'bg-teal-50/80 text-teal-900 border-teal-200/80',
      btnBg: 'bg-[#0D9488] hover:bg-[#0F766E]',
      accentColor: '#0D9488',
    },
  },
];

export function EcosystemBentoGrid() {
  return (
    <section id="ecosystem-grid" className="pt-2 pb-6 sm:pb-8 bg-transparent relative z-10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TIÊU ĐỀ KHU VỰC: NỀN XANH LÁ CÂY CHỮ SÁNG MÀU VÀNG TRANG TRỌNG */}
        <div className="text-center mb-4 sm:mb-6 flex justify-center">
          <div className="inline-block bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#1B4332] px-6 py-2 sm:px-8 sm:py-2.5 rounded-xl border border-yellow-400/60 shadow-lg shadow-black/35">
            <h2 className="text-base sm:text-xl lg:text-2xl font-serif font-bold text-yellow-300 uppercase tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              CÁC ỨNG DỤNG THUỘC HỆ SINH THÁI EA SÚP SỐ
            </h2>
          </div>
        </div>

        {/* LƯỚI 8 THẺ PHÂN HỆ SỐ CỐT LÕI - 2 CỘT GỌN TRÊN MOBILE, 8 CỘT TRÊN MÀN HÌNH LỚN */}
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-2 sm:gap-2.5 lg:gap-3">
          {ECOSYSTEM_APPS.map((app) => {
            const IconComponent = app.icon;
            const style = app.colorStyle;

            return (
              <a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group bg-white/95 backdrop-blur-xs rounded-xl p-2 sm:py-2.5 sm:px-3 border border-[#E8E2D5] border-t-[3px] ${style.borderTop} ${style.borderHover} ${style.hoverBg} ${style.hoverGlow} shadow-xs hover:-translate-y-1 hover:shadow-md active:scale-[0.98] transition-all duration-200 flex flex-col`}
              >
                {/* PHẦN TRÊN: ICON NẰM NGANG VỚI TÊN PHÂN HỆ */}
                <div className="flex items-center sm:items-start gap-1.5 sm:gap-2">
                  {/* Icon container nhỏ gọn */}
                  <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg shrink-0 flex items-center justify-center bg-gradient-to-br ${style.iconGradient} text-white shadow-xs group-hover:scale-105 transition-transform duration-200`}>
                    <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>

                  {/* Dòng tên nằm ngang với icon */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h3 className="text-[11px] sm:text-[13px] font-bold text-[#14211B] group-hover:text-[#1B4332] transition-colors leading-[1.15] sm:leading-tight line-clamp-2">
                        {app.title}
                      </h3>
                      <div className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded-full bg-[#FAF7F2] border border-[#E8E2D5] shrink-0 flex items-center justify-center group-hover:bg-white group-hover:shadow-xs transition-colors">
                        <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#6B7C73] group-hover:text-[#14211B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subdomain link badge căn lề trái thẳng hàng với icon phía trên để hiển thị trọn vẹn tên miền */}
                <div className="mt-1 sm:mt-1.5">
                  <span className={`inline-block text-[9px] sm:text-[9.5px] font-mono px-1 sm:px-1.5 py-0.5 rounded truncate max-w-full font-semibold leading-none ${style.domainBadge}`}>
                    {app.domain}
                  </span>
                </div>

                {/* PHẦN DƯỚI: NỘI DUNG MÔ TẢ ĐƯỢC KÉO SÁT LÊN TRÊN */}
                <div className="mt-1 pt-1 sm:mt-2 sm:pt-1.5 border-t border-[#E8E2D5]/70">
                  <p className="text-[10px] sm:text-[11px] text-[#556960] group-hover:text-[#14211B] leading-[1.25] sm:leading-snug transition-colors line-clamp-2">
                    {app.desc}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
