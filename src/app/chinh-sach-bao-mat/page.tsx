import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Lock, FileText, PhoneCall, Mail, MapPin, ArrowLeft } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Chính sách bảo mật dữ liệu cá nhân — easupso.com',
  description:
    'Chính sách thu thập, lưu trữ và bảo vệ dữ liệu cá nhân công dân theo Nghị định 13/2023/NĐ-CP tại Cổng thông tin xã Ea Súp, tỉnh Đắk Lắk.',
  alternates: {
    canonical: '/chinh-sach-bao-mat',
  },
};

export default function PrivacyPolicyPage() {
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
              <ShieldCheck className="w-4 h-4" />
              <span>Tuân thủ Nghị định 13/2023/NĐ-CP</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              CHÍNH SÁCH BẢO MẬT DỮ LIỆU CÁ NHÂN
            </h1>
            <p className="text-xs sm:text-sm text-[#E8F5EE] mt-2">
              Hệ sinh thái Chuyển đổi số xã Ea Súp, tỉnh Đắk Lắk (easupso.com)
            </p>
          </div>

          <div className="p-6 sm:p-10 space-y-6 text-sm sm:text-[15px] leading-relaxed text-[#14211B]">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1B4332] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#C85A32]" />
                <span>1. Cơ quan chủ quản và phạm vi áp dụng</span>
              </h2>
              <p>
                Chính sách này quy định nguyên tắc thu thập, xử lý, lưu trữ và bảo vệ dữ liệu cá nhân của công dân, hội viên và cán bộ khi truy cập, đăng nhập hoặc sử dụng các dịch vụ trên Cổng thông tin điện tử <strong>easupso.com</strong> và các phân hệ trực thuộc (Lịch công tác, Ý kiến cử tri, Nông nghiệp số, Du lịch &amp; Văn hóa, Hội Cựu chiến binh, An sinh xã hội, Thi trực tuyến, QR Studio).
              </p>
              <p>
                Hệ thống thuộc quyền quản lý, vận hành trực tiếp của <strong>Ủy ban Mặt trận Tổ quốc Việt Nam xã Ea Súp, tỉnh Đắk Lắk</strong>, tuân thủ đầy đủ quy định của <strong>Nghị định số 13/2023/NĐ-CP</strong> ngày 17/4/2023 của Chính phủ về bảo vệ dữ liệu cá nhân.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1B4332] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#C85A32]" />
                <span>2. Loại dữ liệu cá nhân được thu thập</span>
              </h2>
              <p>Khi công dân tự nguyện gửi thông tin hoặc đăng nhập xác thực, hệ thống chỉ thu thập các thông tin cần thiết phục vụ nhiệm vụ công vụ và an sinh xã hội:</p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li><strong>Thông tin định danh cơ bản:</strong> Họ và tên, địa chỉ thư điện tử (Email), ảnh đại diện (khi đăng nhập Google SSO), địa bàn thôn/buôn cư trú trong 20 thôn, buôn thuộc xã Ea Súp, tỉnh Đắk Lắk.</li>
                <li><strong>Thông tin liên hệ:</strong> Số điện thoại liên hệ khi công dân gửi phản ánh, kiến nghị hoặc đăng ký tham gia hoạt động đoàn thể.</li>
                <li><strong>Thông tin phản ánh, kiến nghị:</strong> Nội dung góp ý, hình ảnh hiện trường và vị trí phản ánh gửi tới Ủy ban MTTQ Việt Nam xã và chính quyền địa phương.</li>
                <li><strong>Thông tin ủng hộ và hội viên:</strong> Họ tên, nội dung đóng góp Quỹ Vì người nghèo, thông tin sinh hoạt hội viên các đoàn thể chính trị - xã hội (chỉ công khai phần sao kê minh bạch theo quy định và ẩn dữ liệu nhạy cảm).</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1B4332]">
                3. Mục đích sử dụng và nguyên tắc bảo vệ dữ liệu
              </h2>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Tiếp nhận, phân loại và chuyển xử lý đúng thẩm quyền các ý kiến, kiến nghị của cử tri tại 20 thôn, buôn xã Ea Súp, tỉnh Đắk Lắk.</li>
                <li>Xác thực tài khoản cán bộ, trưởng thôn/trưởng buôn, hội viên khi tham gia quản trị nội dung, thi trực tuyến và các hoạt động chuyển đổi số cơ sở.</li>
                <li>Minh bạch công tác an sinh xã hội, Quỹ Vì người nghèo và kết nối tiêu thụ nông sản địa phương.</li>
                <li>Dữ liệu được lưu trữ an toàn trên máy chủ cô lập mạng nội bộ, mã hóa kết nối HTTPS/TLS, kiểm soát truy cập theo vai trò (RBAC + ABAC) và ghi nhật ký kiểm toán.</li>
                <li><strong>Cam kết không chia sẻ thương mại:</strong> Tuyệt đối không bán, trao đổi hoặc cung cấp dữ liệu cá nhân công dân cho bên thứ ba vì mục đích thương mại.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1B4332]">
                4. Quyền của công dân đối với dữ liệu cá nhân
              </h2>
              <p>
                Theo Nghị định 13/2023/NĐ-CP, công dân có quyền được biết, quyền đồng ý hoặc rút lại sự đồng ý, quyền yêu cầu xem, chỉnh sửa hoặc đề nghị xóa dữ liệu cá nhân của mình khỏi hệ thống (trừ trường hợp pháp luật có quy định khác về lưu trữ hồ sơ hành chính).
              </p>
            </section>

            <section className="p-5 rounded-xl bg-[#FAF7F2] border border-[#D5CBBA] space-y-2.5">
              <h2 className="text-base font-bold text-[#1B4332]">
                5. Đầu mối tiếp nhận yêu cầu bảo vệ dữ liệu cá nhân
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
                  <span>Email công vụ: <a href="mailto:Easupsohoa@gmail.com" className="font-bold underline">Easupsohoa@gmail.com</a></span>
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
