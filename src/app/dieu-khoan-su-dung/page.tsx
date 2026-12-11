import type { Metadata } from 'next';
import Link from 'next/link';
import { Scale, CheckCircle2, AlertTriangle, PhoneCall, Mail, MapPin, ArrowLeft } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Điều khoản sử dụng — easupso.com',
  description:
    'Quy định và điều khoản sử dụng Cổng thông tin Hệ sinh thái Chuyển đổi số xã Ea Súp, tỉnh Đắk Lắk do Ủy ban MTTQ Việt Nam xã quản lý.',
  alternates: {
    canonical: '/dieu-khoan-su-dung',
  },
};

export default function TermsOfUsePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#14211B]">
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1B4332] hover:text-[#C85A32] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại Trang chủ Cổng thông tin</span>
          </Link>
        </div>

        <article className="bg-white rounded-2xl border border-[#E8E2D5] shadow-sm overflow-hidden">
          <div className="px-6 py-7 sm:px-10 sm:py-9 bg-[#1B4332] text-white border-b-4 border-[#D4AF37]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3">
              <Scale className="w-4 h-4" />
              <span>Quy chuẩn vận hành Cổng thông tin điện tử</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              ĐIỀU KHOẢN SỬ DỤNG HỆ THỐNG
            </h1>
            <p className="text-xs sm:text-sm text-[#E8F5EE] mt-2">
              Áp dụng đối với Cổng thông tin xã Ea Súp, tỉnh Đắk Lắk (easupso.com)
            </p>
          </div>

          <div className="p-6 sm:p-10 space-y-6 text-sm sm:text-[15px] leading-relaxed text-[#14211B]">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1B4332] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C85A32]" />
                <span>1. Chấp thuận điều khoản</span>
              </h2>
              <p>
                Khi truy cập và sử dụng Cổng thông tin <strong>easupso.com</strong> cùng các phân hệ thành phần thuộc Hệ sinh thái Chuyển đổi số xã Ea Súp, tỉnh Đắk Lắk, người dân, hội viên và cán bộ đồng ý tuân thủ các quy định tại Điều khoản sử dụng này, <Link href="/chinh-sach-bao-mat" className="text-[#1B4332] font-bold underline">Chính sách bảo mật dữ liệu cá nhân</Link> và các quy định pháp luật hiện hành của nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1B4332]">
                2. Quyền và trách nhiệm của người sử dụng
              </h2>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Cung cấp thông tin trung thực, chính xác khi gửi phản ánh hiện trường, kiến nghị cử tri, đăng ký nông sản hoặc tham gia ủng hộ Quỹ Vì người nghèo.</li>
                <li>Sử dụng ngôn ngữ văn minh, chuẩn mực, tôn trọng sự thật khách quan và không xâm phạm quyền, lợi ích hợp pháp của tổ chức, cá nhân khác.</li>
                <li>Tự bảo mật thông tin đăng nhập tài khoản cá nhân; không chia sẻ quyền truy cập nội bộ cho người không có thẩm quyền.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1B4332] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#C85A32]" />
                <span>3. Các hành vi nghiêm cấm</span>
              </h2>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Đăng tải, phát tán thông tin sai sự thật, xuyên tạc chủ trương của Đảng, chính sách pháp luật của Nhà nước hoặc gây mất đoàn kết tại 20 thôn, buôn xã Ea Súp, tỉnh Đắk Lắk.</li>
                <li>Tấn công mạng, dò quét lỗ hổng, phát tán mã độc, làm quá tải hoặc can thiệp trái phép vào dữ liệu và hạ tầng vận hành của hệ thống.</li>
                <li>Sao chép, chỉnh sửa hoặc sử dụng hình ảnh, bản tin gắn nhận diện <strong>easupso.com</strong> vào mục đích sai lệch, lừa đảo hoặc thương mại trái phép.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1B4332]">
                4. Quyền quản lý của cơ quan chủ quản
              </h2>
              <p>
                <strong>Ủy ban Mặt trận Tổ quốc Việt Nam xã Ea Súp, tỉnh Đắk Lắk</strong> có quyền kiểm duyệt, biên tập, từ chối hiển thị hoặc gỡ bỏ các nội dung vi phạm điều khoản sử dụng; đồng thời có quyền cập nhật, bổ sung nội dung điều khoản để phù hợp với quy định pháp luật và thực tiễn vận hành chính quyền địa phương.
              </p>
            </section>

            <section className="p-5 rounded-xl bg-[#FAF7F2] border border-[#D5CBBA] space-y-2.5">
              <h2 className="text-base font-bold text-[#1B4332]">
                5. Thông tin liên hệ hỗ trợ &amp; giải đáp
              </h2>
              <div className="space-y-1.5 text-xs sm:text-sm">
                <p className="font-bold">Ủy ban Mặt trận Tổ quốc Việt Nam xã Ea Súp, tỉnh Đắk Lắk</p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C85A32] shrink-0" />
                  <span>Địa chỉ: Trụ sở Cơ quan xã Ea Súp, tỉnh Đắk Lắk</span>
                </p>
                <p className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-[#1B4332] shrink-0" />
                  <span>Đường dây nóng: <a href="tel:0888023023" className="font-bold underline">0888 023 023</a></span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#1B4332] shrink-0" />
                  <span>Email: <a href="mailto:Easupsohoa@gmail.com" className="font-bold underline">Easupsohoa@gmail.com</a></span>
                </p>
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
