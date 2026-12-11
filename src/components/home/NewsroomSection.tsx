'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import {
  PlusCircle,
  Edit2,
  Trash2,
  Images,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  MapPin,
  Calendar,
  Sparkles,
  Filter,
  ChevronDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { NewsEditorModal } from '@/components/news/NewsEditorModal';
import { ArticleMediaItem } from '@/lib/news-gallery';

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  contentHtml?: string;
  thumbnailUrl: string | null;
  images?: string[];
  mediaItems?: ArticleMediaItem[];
  orgCode: string;
  isFeatured: boolean;
  viewCount: number;
  publishedAt: string | Date | null;
  createdAt: string | Date;
  category: {
    id: string;
    slug: string;
    name: string;
    badgeColor?: string;
  };
  village?: {
    id: string;
    name: string;
    code: string;
  } | null;
  author?: {
    name?: string | null;
    positionTitle?: string | null;
  } | null;
}

const CATEGORY_TABS = [
  { id: 'all', label: 'Tất cả bản tin', shortLabel: 'Tất cả', slug: '' },
  { id: 'mttq', label: 'Ủy ban MTTQ', shortLabel: 'UB MTTQ', slug: 'mat-tran-to-quoc' },
  { id: 'phu-nu', label: 'Hội Phụ nữ', shortLabel: 'Phụ Nữ', slug: 'hoi-phu-nu' },
  { id: 'nong-dan', label: 'Hội Nông dân', shortLabel: 'Nông Dân', slug: 'hoi-nong-dan' },
  { id: 'doan-tn', label: 'Đoàn Thanh niên', shortLabel: 'Đoàn TN', slug: 'doan-thanh-nien' },
  { id: 'ccb', label: 'Hội CCB', shortLabel: 'Hội CCB', slug: 'hoi-cuu-chien-binh' },
  { id: 'thon-buon', label: '20 Thôn Buôn', shortLabel: 'Thôn/buôn', slug: 'hoat-dong-thon-buon' },
];

export function NewsroomSection({
  initialArticles = [],
}: {
  initialArticles?: NewsItem[];
}) {
  const { data: session } = useSession();
  const isStaff = Boolean(session?.user && session.user.role && session.user.role !== 'PUBLIC');

  const [selectedCategory, setSelectedCategory] = useState('');
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  const [articles, setArticles] = useState<NewsItem[]>(initialArticles);
  const [isLoading, setIsLoading] = useState(false);

  // Đóng dropdown khi nhấn ra ngoài
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        categoryDropdownRef.current &&
        !categoryDropdownRef.current.contains(event.target as Node)
      ) {
        setIsCategoryDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<any | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Fetch khi đổi tab chuyên mục
  useEffect(() => {
    let isMounted = true;
    async function loadFilteredNews() {
      setIsLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedCategory) params.set('category', selectedCategory);
        params.set('limit', '12');

        const res = await fetch(`/api/public/news?${params.toString()}`);
        const json = await res.json();
        if (isMounted && json.success) {
          setArticles(json.data);
        }
      } catch (err) {
        console.error('Lỗi tải tin tức:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadFilteredNews();

    return () => {
      isMounted = false;
    };
  }, [selectedCategory]);

  // Mở modal tạo mới
  function handleOpenCreateModal() {
    setEditingArticle(null);
    setIsModalOpen(true);
  }

  // Mở modal sửa
  function handleOpenEditModal(e: React.MouseEvent, art: any) {
    e.preventDefault();
    e.stopPropagation();
    setEditingArticle(art);
    setIsModalOpen(true);
  }

  // Xóa bài viết
  async function handleDeleteArticle(e: React.MouseEvent, art: any) {
    e.preventDefault();
    e.stopPropagation();

    const confirmDelete = window.confirm(
      `Đồng chí có chắc chắn muốn XÓA VĨNH VIỄN bản tin:\n"${art.title}"?\n\nHành động này không thể hoàn tác.`
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/admin/news/${art.id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        setArticles((prev) => prev.filter((item) => item.id !== art.id));
        setActionNotice('Đã xóa bản tin thành công.');
        setTimeout(() => setActionNotice(null), 3500);
      } else {
        alert(json.error || 'Có lỗi xảy ra khi xóa bản tin.');
      }
    } catch (err) {
      console.error('Lỗi xóa bài:', err);
      alert('Không thể kết nối máy chủ để xóa bản tin.');
    }
  }

  function handleSaveSuccess(savedArticle: any) {
    if (editingArticle) {
      setArticles((prev) =>
        prev.map((item) => (item.id === savedArticle.id ? { ...item, ...savedArticle } : item))
      );
      setActionNotice('Đã cập nhật bản tin thành công!');
    } else {
      setArticles((prev) => [savedArticle, ...prev]);
      setActionNotice('Đã đăng bản tin mới thành công!');
    }
    setTimeout(() => setActionNotice(null), 4000);
  }

  // Sắp xếp danh sách tin mới nhất lên trên cùng (theo publishedAt / createdAt giảm dần)
  const sortedArticles = useMemo(() => {
    return [...articles].sort((a, b) => {
      const timeA = new Date(a.publishedAt || a.createdAt).getTime() || 0;
      const timeB = new Date(b.publishedAt || b.createdAt).getTime() || 0;
      return timeB - timeA;
    });
  }, [articles]);

  // Danh sách các tin cho Slider Tiêu điểm (Tối đa 6 bài viết mới nhất)
  const sliderArticles = useMemo(() => {
    return sortedArticles.slice(0, Math.min(sortedArticles.length, 6));
  }, [sortedArticles]);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Tự động lật thay đổi bản tin mỗi 3 giây (mô phỏng visual slider như ảnh 2)
  useEffect(() => {
    if (sliderArticles.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % sliderArticles.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [sliderArticles.length, isPaused]);

  // Reset về slide 0 khi đổi chuyên mục hoặc khi danh sách bài viết thay đổi
  useEffect(() => {
    setActiveSlide(0);
  }, [selectedCategory, articles.length]);

  const handlePrevSlide = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide((prev) => (prev - 1 + sliderArticles.length) % sliderArticles.length);
  };

  const handleNextSlide = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide((prev) => (prev + 1) % sliderArticles.length);
  };

  const handleDotClick = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide(index);
  };

  // Phân chia bài viết cho bố cục Editorial:
  // - Bên trái: Bản tin tiêu điểm xoay vòng
  // - Cột bên phải: 6 bản tin mới nhất xếp từ trên xuống dưới (tin mới nhất luôn nằm trên cùng)
  // - Phía dưới: Các bản tin tiếp theo từ vị trí thứ 7 trở đi
  const leadStory = sliderArticles[activeSlide] || sortedArticles[0] || null;
  const secondaryStories = sortedArticles.slice(0, 6);
  const remainingStories = sortedArticles.slice(6);

  return (
    <section id="tin-tuc" className="py-12 sm:py-16 bg-[#FAF8F5] border-t border-[#E6E2D8] overflow-x-clip">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TIÊU ĐỀ KHU VỰC BẢN TIN CHUẨN BÁO CHÍ */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0F3D2E]/10 text-[#0F3D2E] text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#C88A2B]" />
            <span>TÒA SOẠN SỐ MẶT TRẬN &amp; ĐOÀN THỂ</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111827] tracking-tight uppercase">
            BẢN TIN HOẠT ĐỘNG XÃ EA SÚP
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] mt-1.5 max-w-2xl mx-auto">
            Tin tức thời sự, phong trào thi đua và hoạt động đại đoàn kết toàn dân tộc tại 20 thôn buôn
          </p>
        </div>

        {/* THÔNG BÁO THAO TÁC CÁN BỘ (NẾU CÓ) */}
        {actionNotice && (
          <div className="max-w-xl mx-auto mb-6 p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-semibold flex items-center justify-center gap-2 shadow-xs animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{actionNotice}</span>
          </div>
        )}

        {/* THANH ĐIỀU HƯỚNG TINH GỌN: CHUYÊN MỤC DẠNG SỔ XUỐNG & NÚT ĐĂNG TIN */}
        <div className="max-w-4xl mx-auto mb-8 px-1 flex items-center justify-between flex-wrap gap-3">
          {/* MENU SỔ XUỐNG CHỌN CHUYÊN MỤC */}
          <div className="relative" ref={categoryDropdownRef}>
            <button
              type="button"
              onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-[#E8E2D5] hover:border-[#0F3D2E] text-[#14211B] text-xs sm:text-sm font-bold shadow-xs hover:shadow-sm transition active:scale-[0.99] cursor-pointer"
              aria-expanded={isCategoryDropdownOpen}
              aria-label="Chọn chuyên mục bản tin"
            >
              <div className="w-6 h-6 rounded-lg bg-[#0F3D2E]/10 text-[#0F3D2E] flex items-center justify-center font-bold text-xs">
                <Filter className="w-3.5 h-3.5 text-[#0F3D2E]" />
              </div>
              <span className="text-[#6B7280] font-normal hidden xs:inline">Chuyên mục:</span>
              <span className="text-[#0F3D2E] font-bold">
                {CATEGORY_TABS.find((t) => t.slug === selectedCategory)?.label || CATEGORY_TABS[0].label}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#6B7280] transition-transform duration-200 ${
                  isCategoryDropdownOpen ? 'rotate-180 text-[#0F3D2E]' : ''
                }`}
              />
            </button>

            {/* DANH SÁCH TÙY CHỌN KHI SỔ XUỐNG */}
            {isCategoryDropdownOpen && (
              <div className="absolute left-0 mt-2 w-64 sm:w-72 bg-white rounded-2xl border border-[#E8E2D5] shadow-xl py-2 z-40 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3.5 py-1.5 border-b border-[#F0EBE1] text-[11px] font-bold text-[#6B7280] uppercase tracking-wider flex items-center justify-between">
                  <span>Chọn chuyên mục xem tin</span>
                  <span className="font-mono text-[10px] text-[#0F3D2E] font-semibold">{CATEGORY_TABS.length} mục</span>
                </div>
                <div className="py-1">
                  {CATEGORY_TABS.map((tab) => {
                    const isSelected = selectedCategory === tab.slug;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(tab.slug);
                          setIsCategoryDropdownOpen(false);
                        }}
                        className={`w-full px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold flex items-center justify-between transition cursor-pointer ${
                          isSelected
                            ? 'bg-[#0F3D2E] text-white font-bold'
                            : 'text-[#14211B] hover:bg-[#FAF7F2] hover:text-[#0F3D2E]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isSelected ? 'bg-[#D4AF37]' : 'bg-[#D5CBBA]'
                            }`}
                          />
                          <span>{tab.label}</span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#D4AF37]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* NÚT ĐĂNG TIN CỦA CÁN BỘ (NẾU CÓ QUYỀN) */}
          {isStaff && (
            <button
              onClick={handleOpenCreateModal}
              className="px-4 py-2.5 rounded-xl bg-[#0F3D2E] hover:bg-[#165B44] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition flex items-center gap-2 active:scale-95 cursor-pointer shrink-0"
            >
              <PlusCircle className="w-4 h-4 text-[#D4AF37]" />
              <span>+ Đăng bản tin mới</span>
            </button>
          )}
        </div>

        {/* KHU VỰC HIỂN THỊ NỘI DUNG (LOADING / EMPTY / EDITORIAL GRID) */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
            <div className="col-span-1 md:col-span-2 h-96 bg-stone-200 rounded-2xl" />
            <div className="h-96 bg-stone-200 rounded-2xl" />
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-[#E6E2D8] p-8 max-w-md mx-auto">
            <p className="text-sm font-bold text-[#111827]">Chưa có bản tin nào thuộc chuyên mục này.</p>
            {isStaff && (
              <button
                onClick={handleOpenCreateModal}
                className="mt-3 px-4 py-2 bg-[#0F3D2E] text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 shadow"
              >
                <PlusCircle className="w-4 h-4 text-[#D4AF37]" />
                <span>Đăng bản tin đầu tiên ngay</span>
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            
            {/* 1. KHỐI TIÊU ĐIỂM BÁO CHÍ (EDITORIAL HERO SECTION) - CHẾ ĐỘ VISUAL SLIDER TỰ ĐỘNG CHUYỂN TIN 3S */}
            {leadStory && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* TIN TIÊU ĐIỂM LỚN (FEATURED LEAD STORY - Chiếm 7 hoặc 12 cột) - TỰ ĐỘNG LẬT MỖI 3S MÔ PHỎNG ẢNH 2 */}
                <div
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  className={`${
                    secondaryStories.length > 0 ? 'lg:col-span-7 xl:col-span-8' : 'lg:col-span-12'
                  } bg-white rounded-2xl border border-[#E6E2D8] shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group relative`}
                >
                  {/* HUY HIỆU TIN TIÊU ĐIỂM / TIN NÓNG (MÔ PHỎNG ẢNH 2) */}
                  <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#111827] text-xs font-bold shadow-md pointer-events-none border border-black/5">
                    <Flame className="w-3.5 h-3.5 text-[#C85A32] fill-[#C85A32]" />
                    <span>Tin tiêu điểm</span>
                  </div>

                  {/* BẢNG THAO TÁC CÁN BỘ (SỬA / XÓA) - TƯƠNG TÁC VỚI BẢN TIN HIỆN TẠI */}
                  {isStaff && (
                    <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-xs p-1.5 rounded-xl border border-white/20 shadow-md">
                      <button
                        type="button"
                        onClick={(e) => handleOpenEditModal(e, leadStory)}
                        className="px-2.5 py-1 rounded-lg bg-[#D4AF37] hover:bg-yellow-600 text-[#111827] font-bold text-xs flex items-center gap-1 transition shadow-xs cursor-pointer"
                        title="Chỉnh sửa bản tin này"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Sửa</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteArticle(e, leadStory)}
                        className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1 transition shadow-xs cursor-pointer"
                        title="Xóa vĩnh viễn bản tin này"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Xóa</span>
                      </button>
                    </div>
                  )}

                  {/* NÚT ĐIỀU HƯỚNG TRƯỚC / SAU (PREV / NEXT CHUẨN VISUAL ẢNH 2) */}
                  {sliderArticles.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        className="absolute left-3 top-[32%] sm:top-[38%] -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/40 hover:bg-black/75 text-white flex items-center justify-center transition-all opacity-70 sm:opacity-0 sm:group-hover:opacity-100 shadow-md active:scale-90 cursor-pointer"
                        title="Bản tin trước"
                        aria-label="Bản tin trước"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextSlide}
                        className="absolute right-3 top-[32%] sm:top-[38%] -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/40 hover:bg-black/75 text-white flex items-center justify-center transition-all opacity-70 sm:opacity-0 sm:group-hover:opacity-100 shadow-md active:scale-90 cursor-pointer"
                        title="Bản tin tiếp theo"
                        aria-label="Bản tin tiếp theo"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  <Link href={`/news/${leadStory.slug}`} className="flex flex-col h-full justify-between">
                    {/* Ảnh lớn bìa tiêu điểm + Thanh chấm tròn Dots Pagination (Visual Slider) */}
                    <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-stone-100 overflow-hidden">
                      <img
                        key={leadStory.id}
                        src={
                          leadStory.thumbnailUrl ||
                          leadStory.images?.[0] ||
                          'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80'
                        }
                        alt={leadStory.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 animate-in fade-in"
                        loading="lazy"
                      />

                      {/* Lớp phủ dải chấm tròn Dots Indicator chuẩn phong cách Ảnh 2 */}
                      {sliderArticles.length > 1 && (
                        <div className="absolute bottom-2.5 left-0 right-0 z-20 flex items-center justify-center gap-1.5 pointer-events-auto">
                          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-xs">
                            {sliderArticles.map((_, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={(e) => handleDotClick(e, idx)}
                                aria-label={`Bản tin ${idx + 1}`}
                                className={`transition-all duration-300 rounded-full cursor-pointer ${
                                  activeSlide === idx
                                    ? 'w-5 h-2 bg-[#D4AF37] shadow-xs'
                                    : 'w-2 h-2 bg-white/60 hover:bg-white'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Nội dung tiêu điểm */}
                    <div
                      key={`content-${leadStory.id}`}
                      className="p-5 sm:p-7 flex-1 flex flex-col justify-between animate-in fade-in duration-300"
                    >
                      <div>
                        {/* Huy hiệu Chuyên mục & Thôn buôn */}
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider bg-[#0F3D2E] text-white">
                            {leadStory.category?.name || 'Ủy ban MTTQ xã'}
                          </span>
                          {leadStory.village && (
                            <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#FAF0EC] text-[#C85A32] border border-[#EBBAA7] flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              <span>{leadStory.village.name}</span>
                            </span>
                          )}
                          <span className="text-[11px] text-[#6B7280] flex items-center gap-1 ml-auto">
                            <Calendar className="w-3 h-3 text-[#C88A2B]" />
                            <span>
                              {leadStory.publishedAt
                                ? new Date(leadStory.publishedAt).toLocaleDateString('vi-VN', {
                                    day: '2-digit',
                                    month: '2-digit',
                                    year: 'numeric',
                                  })
                                : 'Vừa đăng'}
                            </span>
                          </span>
                        </div>

                        {/* Tiêu đề tiêu điểm báo chí */}
                        <h3 className="font-heading text-lg sm:text-2xl font-bold text-[#111827] group-hover:text-[#0F3D2E] leading-snug tracking-tight mb-2.5 transition-colors line-clamp-2 sm:line-clamp-none">
                          {leadStory.title}
                        </h3>

                        {/* Sapo tiêu điểm */}
                        <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed line-clamp-3">
                          {leadStory.summary}
                        </p>
                      </div>

                      {/* Footer thẻ */}
                      <div className="mt-5 pt-3.5 border-t border-[#E6E2D8] flex items-center justify-between text-xs font-bold text-[#0F3D2E]">
                        <span className="text-[11px] font-normal text-[#6B7280]">
                          Bản tin {activeSlide + 1}/{sliderArticles.length} (Tự động lật 3s)
                        </span>
                        <span className="inline-flex items-center gap-1.5 group-hover:translate-x-1.5 transition-transform text-[#0F3D2E]">
                          <span>Xem toàn văn bài báo</span>
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* DANH SÁCH BẢN TIN XẾP THEO CỘT BÊN PHẢI (TIN MỚI NHẤT Ở TRÊN CÙNG, TỐI ĐA 6 TIN) */}
                {secondaryStories.length > 0 && (
                  <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-3">
                    {secondaryStories.map((art, idx) => {
                      const isCurrentSlide = leadStory?.id === art.id;
                      return (
                        <div
                          key={art.id}
                          className={`bg-white rounded-2xl border shadow-xs hover:shadow-md transition-all overflow-hidden p-3 group relative flex flex-col justify-between ${
                            isCurrentSlide
                              ? 'border-[#0F3D2E]/50 ring-1 ring-[#0F3D2E]/20 bg-[#FAF7F2]/50'
                              : 'border-[#E6E2D8]'
                          }`}
                        >
                          {/* Nút sửa/xóa cho cán bộ */}
                          {isStaff && (
                            <div className="absolute top-2 right-2 z-20 flex items-center gap-1 bg-black/60 backdrop-blur-xs p-1 rounded-lg">
                              <button
                                type="button"
                                onClick={(e) => handleOpenEditModal(e, art)}
                                className="p-1 rounded bg-[#D4AF37] text-[#111827] text-[10px] font-bold"
                                title="Sửa bài"
                              >
                                <Edit2 className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => handleDeleteArticle(e, art)}
                                className="p-1 rounded bg-red-600 text-white text-[10px] font-bold"
                                title="Xóa bài"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          )}

                          <Link href={`/news/${art.slug}`} className="flex gap-3 items-start">
                            {/* Ảnh thumbnail nhỏ */}
                            <div className="relative w-20 sm:w-24 aspect-[4/3] rounded-xl overflow-hidden bg-stone-100 shrink-0">
                              <img
                                src={
                                  art.thumbnailUrl ||
                                  art.images?.[0] ||
                                  'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=300&q=80'
                                }
                                alt={art.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                loading="lazy"
                              />
                              {idx === 0 && (
                                <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-[#C85A32] text-white text-[9px] font-bold uppercase shadow-xs">
                                  Mới nhất
                                </span>
                              )}
                            </div>

                            {/* Tiêu đề & metadata */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] font-bold uppercase text-[#C88A2B] truncate">
                                  {art.category?.name || 'Mặt trận'}
                                </span>
                                {art.village && (
                                  <span className="text-[10px] text-[#6B7280] truncate">
                                    &bull; {art.village.name}
                                  </span>
                                )}
                              </div>

                              <h4 className="text-xs sm:text-sm font-bold text-[#111827] group-hover:text-[#0F3D2E] leading-snug line-clamp-2">
                                {art.title}
                              </h4>

                              <p className="text-[11px] text-[#6B7280] line-clamp-1 mt-1">
                                {art.summary}
                              </p>
                            </div>
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                )}

              </div>
            )}

            {/* 2. LƯỚI BẢN TIN BỔ SUNG (NẾU CÒN NHIỀU BÀI VIẾT) */}
            {remainingStories.length > 0 && (
              <div className="pt-6 border-t border-[#E6E2D8]">
                <h4 className="text-sm font-bold text-[#0F3D2E] uppercase tracking-wide mb-4">
                  Các bản tin hoạt động khác
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {remainingStories.map((art) => {
                    const imageCount = art.images?.length || (art.thumbnailUrl ? 1 : 0);
                    return (
                      <div
                        key={art.id}
                        className="bg-white rounded-2xl overflow-hidden border border-[#E6E2D8] shadow-xs hover:shadow-md transition-all group flex flex-col justify-between relative"
                      >
                        {isStaff && (
                          <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-xs p-1.5 rounded-xl border border-white/20 shadow-md">
                            <button
                              type="button"
                              onClick={(e) => handleOpenEditModal(e, art)}
                              className="px-2 py-1 rounded-lg bg-[#D4AF37] hover:bg-yellow-600 text-[#111827] font-bold text-[11px] flex items-center gap-1"
                            >
                              <Edit2 className="w-3 h-3" />
                              <span>Sửa</span>
                            </button>
                            <button
                              type="button"
                              onClick={(e) => handleDeleteArticle(e, art)}
                              className="px-2 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-[11px] flex items-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Xóa</span>
                            </button>
                          </div>
                        )}

                        <Link href={`/news/${art.slug}`} className="flex flex-col h-full justify-between">
                          <div className="relative aspect-[16/10] w-full bg-stone-100 overflow-hidden">
                            <img
                              src={
                                art.thumbnailUrl ||
                                art.images?.[0] ||
                                'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80'
                              }
                              alt={art.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              loading="lazy"
                            />
                          </div>

                          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between text-[11px] mb-1.5">
                                <span className="font-bold text-[#C88A2B] uppercase">
                                  {art.category?.name || 'Mặt trận'}
                                </span>
                                {art.village && <span className="text-[#6B7280]">{art.village.name}</span>}
                              </div>
                              <h3 className="text-sm sm:text-base font-bold text-[#111827] group-hover:text-[#0F3D2E] leading-snug line-clamp-2">
                                {art.title}
                              </h3>
                              <p className="text-xs text-[#6B7280] mt-2 line-clamp-2 leading-relaxed">
                                {art.summary}
                              </p>
                            </div>

                            <div className="mt-4 pt-3 border-t border-[#E6E2D8] flex items-center justify-between text-xs text-[#0F3D2E] font-semibold">
                              <span>Xem chi tiết</span>
                              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        )}

      </div>

      {/* MODAL SOẠN THẢO BẢN TIN TÒA SOẠN CHUYÊN NGHIỆP */}
      <NewsEditorModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleSaveSuccess}
        articleToEdit={editingArticle}
      />
    </section>
  );
}
