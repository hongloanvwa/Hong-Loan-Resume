import { useState } from 'react';
import portraitImg from './assets/portraitBase64';
import {
  Mail,
  Phone,
  Globe,
  ExternalLink,
  BookOpen,
  Sparkles,
  Download,
  Share2,
  Check,
  Star,
  Play,
  FileText,
  X,
  Languages,
  Briefcase,
  GraduationCap,
  Tv,
  Video
} from 'lucide-react';

interface Project {
  title: string;
  client: string;
  slug?: string;
  image: string;
  category: 'broadcast' | 'tiktok' | 'commercial' | 'shortfilm';
  desc: string;
}

const QMNC_PAGE = 'https://www.facebook.com/profile.php?id=61566731191311';
const CV_PDF = './cv/CV-Nguyen-Hong-Loan.pdf';

const PROJECTS: Project[] = [
  {
    image: './images/work/phuc-son-tu.jpg',
    title: 'Phóng sự "Phúc Sơn Tự"',
    client: 'Phóng sự truyền hình',
    slug: 'https://vwavn-my.sharepoint.com/:v:/r/personal/2373240142_hpn_edu_vn/_layouts/15/stream.aspx?id=%2Fpersonal%2F2373240142_hpn_edu_vn%2FDocuments%2FT%E1%BB%94NG%20H%E1%BB%A2P%20D%E1%BB%B0%20%C3%81N%20H%E1%BB%8CC%20PH%E1%BA%A6N%2FPh%C3%B3ng%20s%E1%BB%B1%20Ph%C3%BAc%20S%C6%A1n%20T%E1%BB%B1.mov&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&share=cQrgPjldFMY1T7-QDYF74D4NEgUD1QdIRhd31KGhm0PoqGhBHw',
    category: 'broadcast',
    desc: 'Phóng sự hơn 3 phút về chùa Phúc Sơn, Bắc Ninh, làm cho học phần Kỹ thuật ghi hình.',
  },
  {
    image: './images/work/y-dang-hop-long-dan.jpg',
    title: 'Phóng sự "Sáp nhập xã - Ý Đảng hợp lòng dân"',
    client: 'Phóng sự xã hội',
    slug: 'https://vwavn-my.sharepoint.com/:v:/r/personal/2373240142_hpn_edu_vn/_layouts/15/stream.aspx?id=%2Fpersonal%2F2373240142_hpn_edu_vn%2FDocuments%2FT%E1%BB%94NG%20H%E1%BB%A2P%20D%E1%BB%B0%20%C3%81N%20H%E1%BB%8CC%20PH%E1%BA%A6N%2FS%C3%A1p%20nh%E1%BA%ADp%20x%C3%A3%20-%20%C3%9D%20%C4%90%E1%BA%A3ng%20h%E1%BB%A3p%20l%C3%B2ng%20d%C3%A2n.MP4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&share=cQrD03O7qcHlTqFjUljETvq-EgUD8b_NTSpcliYPMzmE8zeJWA',
    category: 'broadcast',
    desc: 'Phóng sự hơn 4 phút về việc sáp nhập xã, ghi hình và phỏng vấn người dân tại địa phương.',
  },
  {
    image: './images/work/van-hoa-an-mac-giang-duong.jpg',
    title: 'Bản tin "Văn hoá ăn mặc giảng đường"',
    client: 'Bản tin thời sự học đường',
    slug: 'https://vwavn-my.sharepoint.com/:v:/r/personal/2373240142_hpn_edu_vn/_layouts/15/stream.aspx?id=%2Fpersonal%2F2373240142_hpn_edu_vn%2FDocuments%2FT%E1%BB%94NG%20H%E1%BB%A2P%20D%E1%BB%B0%20%C3%81N%20H%E1%BB%8CC%20PH%E1%BA%A6N%2FB%E1%BA%A3n%20tin%20%26%23x22%3BV%C4%83n%20ho%C3%A1%20%C4%83n%20m%E1%BA%B7c%20gi%E1%BA%A3ng%20%C4%91%C6%B0%E1%BB%9Dng%26%23x22%3B.mp4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&share=cQpeWfvAfzNfTI-as6oW4orsEgUDTR368hNUGGYHXY38ymAuew',
    category: 'broadcast',
    desc: 'Bản tin gần 4 phút về cách ăn mặc của sinh viên khi lên giảng đường.',
  },
  {
    image: './images/work/quang-cao-tuyen-sinh-hvpnvn.jpg',
    title: 'Quảng cáo tuyển sinh Khoa Truyền thông Đa phương tiện',
    client: 'Quảng cáo tuyển sinh',
    slug: 'https://vwavn-my.sharepoint.com/:v:/r/personal/2373240142_hpn_edu_vn/_layouts/15/stream.aspx?id=%2Fpersonal%2F2373240142_hpn_edu_vn%2FDocuments%2FT%E1%BB%94NG%20H%E1%BB%A2P%20D%E1%BB%B0%20%C3%81N%20H%E1%BB%8CC%20PH%E1%BA%A6N%2FTuy%E1%BB%83n%20sinh%20Khoa%20TT%C4%90PT%20HVPNVN.mp4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&share=cQpVNfWf-iaRQJ7N1T8dHm74EgUD3SrBTxgfQSKUdFOsM67QhA',
    category: 'commercial',
    desc: 'Video hơn 1 phút quảng bá tuyển sinh cho Khoa, Học viện Phụ nữ Việt Nam.',
  },
  {
    image: './images/work/quang-cao-cao-sao-vang.jpg',
    title: 'Quảng cáo kỹ xảo "Cao Sao Vàng"',
    client: 'Quảng cáo VFX',
    slug: 'https://vwavn-my.sharepoint.com/:v:/r/personal/2373240142_hpn_edu_vn/_layouts/15/stream.aspx?id=%2Fpersonal%2F2373240142_hpn_edu_vn%2FDocuments%2FT%E1%BB%94NG%20H%E1%BB%A2P%20D%E1%BB%B0%20%C3%81N%20H%E1%BB%8CC%20PH%E1%BA%A6N%2FQu%E1%BA%A3ng%20c%C3%A1o%20Cao%20Sao%20V%C3%A0ng.mp4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&share=cQqCaTcQFi4GS7fBvEKWwefsEgUDH4hync4jDvHU61oKjItDpA',
    category: 'commercial',
    desc: 'Quảng cáo khoảng 30 giây có dùng kỹ xảo, làm cho học phần.',
  },
  {
    image: './images/work/mv-chang-con-nhung-ngay-ay.jpg',
    title: 'MV "Chẳng còn những ngày ấy"',
    client: 'Music video học đường',
    slug: 'https://vwavn-my.sharepoint.com/:v:/r/personal/2373240142_hpn_edu_vn/_layouts/15/stream.aspx?id=%2Fpersonal%2F2373240142_hpn_edu_vn%2FDocuments%2FT%E1%BB%94NG%20H%E1%BB%A2P%20D%E1%BB%B0%20%C3%81N%20H%E1%BB%8CC%20PH%E1%BA%A6N%2FMV%20Ch%E1%BA%B3ng%20c%C3%B2n%20nh%E1%BB%AFng%20ng%C3%A0y%20%E1%BA%A5y.mp4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&share=cQp3FCq8o088Qb7NwqTliCiqEgUDeZWun-NSpx3gWM4rCer36g',
    category: 'shortfilm',
    desc: 'Music video hơn 4 phút về tuổi học trò.',
  },
  {
    image: './images/work/duong-tro-ve.jpg',
    title: 'Phim ngắn tiếng Anh "Đường trở về"',
    client: 'Giải Nhất Tiểu phẩm cấp tỉnh',
    slug: 'https://youtu.be/hY036Er_HRI?si=QplmLOLEFU4NVJO_',
    category: 'shortfilm',
    desc: 'Tiểu phẩm tiếng Anh dựng thành phim ngắn, đạt Giải Nhất Tiểu phẩm cấp tỉnh.',
  },
  {
    image: './images/work/tiktok-ao-xua-pho-moi.jpg',
    title: 'Kênh TikTok Việt phục "Áo xưa phố mới"',
    client: 'Dự án xây kênh TikTok',
    slug: 'https://www.tiktok.com/@moiphoxuaao',
    category: 'tiktok',
    desc: 'Dự án xây kênh TikTok đưa Việt phục đến gần hơn với người trẻ. Vai trò: Trưởng ban Tổ chức.',
  },
  {
    image: './images/work/tiktok-nhap-vai-van-hoc.jpg',
    title: 'Kênh TikTok nhập vai văn học "Chuyện Học Văn"',
    client: 'Giải Nhì Sáng tạo Thanh thiếu niên, Nhi đồng',
    slug: 'https://www.tiktok.com/@chuyen.hoc.van',
    category: 'tiktok',
    desc: 'Kênh TikTok nhập vai các nhân vật văn học trong sách giáo khoa lớp 12.',
  },
  {
    image: './images/work/kem-bo-ho.jpg',
    title: 'TVC "Kem Bờ Hồ - Hương vị vượt thời gian"',
    client: 'Quảng cáo hoài niệm',
    category: 'commercial',
    desc: 'TVC theo phong cách hoài niệm về món kem Bờ Hồ.',
  },
];

const SKILLS = [
  {
    name: 'AI: ChatGPT Pro, Claude Pro, Gemini Pro',
    icon: './images/home/education-skill/ai-tools.svg',
    rating: 5,
    desc: 'Tìm, tổng hợp tư liệu và gợi ý bố cục; luôn tự kiểm chứng thông tin',
  },
  {
    name: 'Biên kịch & Kịch bản',
    icon: './images/home/education-skill/bien-kich-kich-ban.png',
    rating: 5,
    desc: 'Lên đề tài, viết kịch bản truyền hình, video ngắn, caption và E-magazine',
  },
  {
    name: 'CapCut & Dựng Mobile',
    icon: './images/home/education-skill/capcut.png',
    rating: 5,
    desc: 'Dựng video dọc, highlight có phụ đề và hậu trường phim cho VTV5',
  },
  {
    name: 'Adobe Photoshop',
    icon: './images/home/education-skill/adobe-photoshop.jpg',
    rating: 4,
    desc: 'Thiết kế ảnh bìa, social post, quote và poster phim cho VTV5',
  },
  {
    name: 'Adobe Illustrator',
    icon: './images/home/education-skill/illustrator.png',
    rating: 4,
    desc: 'Thiết kế vector, ấn phẩm đồ họa nhận diện thương hiệu',
  },
  {
    name: 'Quay phim & Dẫn hiện trường (MC)',
    icon: './images/home/education-skill/quay-phim-mc.jpg',
    rating: 4,
    desc: 'Quay hiện trường, phỏng vấn nhân vật, dẫn chương trình và lồng tiếng',
  },
];

interface Experience {
  period: string;
  role: string;
  company: string;
  unit?: string;
  type: string;
  points: string[];
}

const EXPERIENCES: Experience[] = [
  {
    period: '07/2026 - nay',
    role: 'CTV Biên tập viên',
    company: 'VTV5, Đài Truyền hình Việt Nam',
    unit: 'Phòng Thương hiệu, Sự kiện và Kinh doanh',
    type: 'CTV',
    points: [
      'Biên tập, thiết kế và quản lý fanpage chương trình "Quét mã nguồn cội": lên content plan theo chủ đề từng số, làm 10-15 bài cho mỗi chủ đề.',
      'Viết và thiết kế E-magazine về văn hoá truyền thống, đăng trên fanpage và website VTV5.',
      'Thành viên tổ chủ nhiệm phim sitcom "Mặt trời treo đỉnh núi", đầu mối của VTV5 với đoàn phim khoảng 40 người. Tiếp tục làm tổ chủ nhiệm cho một phim sitcom phát sóng năm 2027.',
      'Làm nội dung số cho phim: lên kế hoạch, thiết kế poster, quay hậu trường, phỏng vấn diễn viên và dựng video dọc.',
      'Được Trưởng phòng đề xuất ở lại thực tập tốt nghiệp (10 - 12/2026) sau kỳ thực tập chuyên ngành.',
    ],
  },
  {
    period: '10/2024 - 01/2025',
    role: 'Video Editor & Creative Content',
    company: 'Chippi&co',
    type: 'Part-time',
    points: [
      'Quay phim, ghi hình sản phẩm, thuyết minh và lồng tiếng.',
      'Dựng chuỗi video ngắn TikTok giới thiệu sản phẩm.',
    ],
  },
  {
    period: '09/2024',
    role: 'Thực tập sinh Truyền thông',
    company: 'Đài PT&TH Bắc Giang (nay là Bắc Ninh)',
    type: 'Thực tập',
    points: [
      'Tìm hiểu quy trình sản xuất tin tức truyền hình.',
      'Tham gia tác nghiệp phóng sự, chụp ảnh, ghi hình hiện trường và phỏng vấn nhân vật.',
    ],
  },
  {
    period: '2023 - nay',
    role: 'Content Creator',
    company: 'Cá nhân & Kênh Văn hoá',
    type: 'Freelance',
    points: [
      'Viết kịch bản, quay và dựng video ngắn cho kênh TikTok cá nhân (21K followers, 1.6M lượt thích).',
      'Làm vlog cinematic và phim ngắn cá nhân.',
    ],
  },
];

const EDUCATION = [
  {
    title: 'Truyền thông Đa phương tiện',
    period: '2023 - 2027',
    institution: 'Học viện Phụ nữ Việt Nam',
    detail: 'Sinh viên năm cuối, chuyên ngành Thiết kế đa phương tiện. GPA 3.42 / 4.0.',
    badge: 'Học lực Giỏi',
  },
  {
    title: 'Nghiên cứu khoa học sinh viên',
    period: '2025 - 2026',
    institution: 'Giải Khuyến khích cấp Bộ 2026, Giải Nhất cấp Học viện 2025',
    detail: 'Đề tài "Tiếp nhận văn hoá truyền thống của giới trẻ qua chương trình truyền hình thực tế Anh trai vượt ngàn chông gai".',
    badge: 'Giải cấp Bộ',
  },
  {
    title: 'Tiếng Anh IELTS B1',
    period: '',
    institution: 'Khả năng ngoại ngữ',
    detail: 'Đọc tài liệu và khai thác tin tức từ các nguồn báo chí nước ngoài.',
    badge: 'IELTS B1',
  },
];

const AWARDS = [
  'Giải "Giọng nói truyền cảm nhất", cuộc thi MC Vị Nhà',
  'Giải Nhất cấp Học viện và Khuyến khích toàn quốc, cuộc thi Genesis - Ý tưởng khởi nghiệp dành cho nữ sinh viên 2024',
  'Trưởng ban Tổ chức talkshow, workshop "Chèo trong tiếng hát em" với khách mời NSƯT Ngọc Bích',
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showResumeModal, setShowResumeModal] = useState<boolean>(false);
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div id="portfolio-root" className="min-h-screen bg-[#FBFBFB] text-[#111111] font-sans selection:bg-[#fe4300] selection:text-white">
      {/* Top Navigation */}
      <header id="main-header" className="sticky top-0 z-50 bg-[#FBFBFB]/90 backdrop-blur-md border-b border-black/10 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a id="nav-brand-logo" href="#" className="flex items-center gap-3 group">
            <img
              src="./images/logo/logo.svg"
              alt="Nguyễn Hồng Loan Logo"
              className="w-11 h-11 transition-transform group-hover:scale-105"
              onError={(e) => {
                // fallback if svg fails
                e.currentTarget.style.display = 'none';
              }}
            />
            <div>
              <span className="font-bold text-lg tracking-tight block leading-tight text-black">HỒNG LOAN</span>
              <span className="text-xs text-[#fe4300] font-medium tracking-wide uppercase">CTV BTV VTV5</span>
            </div>
          </a>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-700">
            <a href="#about" className="hover:text-[#fe4300] transition-colors">Giới thiệu</a>
            <a href="#experience" className="hover:text-[#fe4300] transition-colors">Kinh nghiệm</a>
            <a href="#vtv5" className="hover:text-[#fe4300] transition-colors">Dự án VTV5</a>
            <a href="#skills" className="hover:text-[#fe4300] transition-colors">Kỹ năng</a>
            <a href="#projects" className="hover:text-[#fe4300] transition-colors">Dự án khác</a>
            <a href="#contact" className="hover:text-[#fe4300] transition-colors">Liên hệ</a>
          </nav>

          {/* Action Button */}
          <div className="flex items-center gap-3">
            <button
              id="btn-open-resume"
              onClick={() => setShowResumeModal(true)}
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-full border-2 border-black text-black text-sm font-semibold hover:bg-black hover:text-white transition-all shadow-sm active:scale-95"
            >
              <FileText className="w-4 h-4 text-[#fe4300]" />
              <span>Xem Resume CV</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fe4300]/10 text-[#fe4300] text-xs sm:text-sm font-semibold mb-6">
                <span className="w-2 h-2 rounded-full bg-[#fe4300] animate-pulse"></span>
                <span>Cộng tác viên Biên tập viên, VTV5</span>
              </div>

              {/* Heading */}
              <div className="flex items-center gap-4 mb-3">
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-black">
                  Nguyễn Hồng Loan{' '}
                  <span aria-hidden="true" className="wave select-none text-3xl sm:text-4xl">👋</span>
                </h1>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#fe4300] mb-5 tracking-tight">
                Biên tập truyền thông số
              </h2>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
                Người trẻ yêu thích văn hoá truyền thống, có kinh nghiệm biên tập và sản xuất nội dung số tại VTV5, mong muốn tìm một công việc <span className="whitespace-nowrap">full-time</span> để gắn bó lâu dài, học hỏi thêm và phát triển cùng đội ngũ.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 items-center mb-10">
                <a
                  id="hero-btn-explore"
                  href="#vtv5"
                  className="px-7 py-3.5 rounded-full bg-[#fe4300] text-white font-semibold text-sm sm:text-base hover:bg-[#d83900] transition-colors shadow-lg shadow-[#fe4300]/25 flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Khám phá dự án</span>
                </a>
                <a
                  id="hero-btn-contact"
                  href="#contact"
                  className="px-7 py-3.5 rounded-full bg-white border border-gray-300 text-black font-semibold text-sm sm:text-base hover:border-black transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-gray-700" />
                  <span>Kết nối ngay</span>
                </a>
              </div>

              {/* Quick Contact Chips */}
              <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-gray-200 w-full text-xs sm:text-sm text-gray-600">
                <div
                  onClick={() => copyToClipboard('hongloanvwa@gmail.com', 'email')}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 cursor-pointer transition-colors"
                  title="Nhấp để copy email"
                >
                  <Mail className="w-4 h-4 text-[#fe4300]" />
                  <span>hongloanvwa@gmail.com</span>
                  {copied === 'email' && <Check className="w-3.5 h-3.5 text-green-600" />}
                </div>

                <div
                  onClick={() => copyToClipboard('+84369608516', 'phone')}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 cursor-pointer transition-colors"
                  title="Nhấp để copy số điện thoại"
                >
                  <Phone className="w-4 h-4 text-[#fe4300]" />
                  <span>+84 369 608 516</span>
                  {copied === 'phone' && <Check className="w-3.5 h-3.5 text-green-600" />}
                </div>

                <a
                  href="https://www.tiktok.com/@nghongloan"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700 font-medium"
                >
                  <span>@nghongloan</span>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                </a>
              </div>
            </div>

            {/* Right Portrait & Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md">
                {/* Decorative background shape */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#fe4300]/20 to-orange-100 rounded-3xl transform rotate-2 scale-102"></div>
                
                {/* Main Card */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white border border-gray-200 p-2">
                  <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100 relative group">
                    <img
                      src={portraitImg}
                      alt="Nguyễn Hồng Loan - Chân dung"
                      className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01: Giới thiệu (About Me) */}
      <section id="about" className="py-20 lg:py-32 bg-[#F2F2F2] border-b border-black/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex items-center justify-between border-b-2 border-black pb-6 mb-12">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">Giới thiệu</h2>
            </div>
            <span className="text-xl font-bold text-[#fe4300] whitespace-nowrap shrink-0 pl-4">( 01 )</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left image */}
            <div className="lg:col-span-4 hidden lg:block">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-300 bg-white">
                <img
                  src={portraitImg}
                  alt="Nguyễn Hồng Loan Giới thiệu"
                  className="w-full h-[460px] object-cover"
                />
              </div>
            </div>

            {/* Right text & stats */}
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-4 text-base sm:text-lg text-gray-700 leading-relaxed">
                <p>
                  Sinh viên năm cuối ngành <strong>Truyền thông Đa phương tiện</strong>, Học viện Phụ nữ Việt Nam (khoá 2023-2027). Theo đuổi báo chí, truyền hình và sản xuất nội dung văn hoá.
                </p>
                <p>
                  Từ tháng 7/2026 là <strong>CTV Biên tập viên tại Phòng Thương hiệu, Sự kiện và Kinh doanh, VTV5</strong>: quản lý fanpage chương trình "Quét mã nguồn cội", làm E-magazine cho website VTV5, tham gia tổ chủ nhiệm và làm nội dung số cho phim sitcom "Mặt trời treo đỉnh núi".
                </p>
                <p>
                  Nghiên cứu khoa học về mảng văn hoá đạt <strong>Giải Khuyến khích cấp Bộ 2026</strong> và <strong>Giải Nhất cấp Học viện 2025</strong>.
                </p>
                <p>
                  Linh hoạt, đa nhiệm và sẵn sàng đảm nhận nhiều vị trí công việc khác nhau, từ biên tập, viết kịch bản, quay dựng, thiết kế đến dẫn chương trình và tổ chức sản xuất.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 sm:gap-8 py-8 border-y border-gray-300">
                <div id="stat-experience" className="text-center sm:text-left">
                  <span className="block text-3xl sm:text-5xl font-black text-black tracking-tight">02</span>
                  <span className="text-xs sm:text-base text-gray-600 font-medium mt-1 block">Phim sitcom VTV5 tham gia tổ chủ nhiệm</span>
                </div>
                <div id="stat-engagement" className="text-center sm:text-left border-x border-gray-300 px-3 sm:px-6">
                  <span className="block text-3xl sm:text-5xl font-black text-[#fe4300] tracking-tight whitespace-nowrap">10-15</span>
                  <span className="text-xs sm:text-base text-gray-600 font-medium mt-1 block">Bài đăng cho mỗi chủ đề "Quét mã nguồn cội"</span>
                </div>
                <div id="stat-projects" className="text-center sm:text-left">
                  <span className="block text-3xl sm:text-5xl font-black text-black tracking-tight">1.6M</span>
                  <span className="text-xs sm:text-base text-gray-600 font-medium mt-1 block">Lượt thích trên TikTok cá nhân</span>
                </div>
              </div>

              {/* Language Tags */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-2 text-black font-semibold text-base">
                  <Languages className="w-5 h-5 text-[#fe4300]" />
                  <span>Ngôn ngữ:</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <span className="px-4 py-2 rounded-full bg-white text-black font-medium text-sm border border-gray-300 shadow-sm">
                    🇻🇳 Tiếng Việt (Bản ngữ)
                  </span>
                  <span className="px-4 py-2 rounded-full bg-white text-black font-medium text-sm border border-gray-300 shadow-sm">
                    🇬🇧 Tiếng Anh (IELTS B1)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Kinh nghiệm (Experience) */}
      <section id="experience" className="py-20 lg:py-32 bg-white border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b-2 border-black pb-6 mb-16">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">Kinh nghiệm làm việc</h2>
            </div>
            <span className="text-xl font-bold text-[#fe4300] whitespace-nowrap shrink-0 pl-4">( 02 )</span>
          </div>

          <div className="space-y-10">
            {EXPERIENCES.map((exp, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start p-6 rounded-2xl hover:bg-gray-50 transition-colors border border-gray-100"
              >
                {/* Time & Role */}
                <div className="md:col-span-4">
                  <span className="inline-block px-3 py-1 bg-black text-white text-xs font-semibold rounded-md mb-2">
                    {exp.period}
                  </span>
                  <h3 className="text-xl font-bold text-black">{exp.role}</h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-sm font-semibold text-[#d83900]">{exp.company}</span>
                    <span className="text-xs px-2 py-0.5 bg-gray-200 text-gray-700 rounded-full font-medium">{exp.type}</span>
                  </div>
                  {exp.unit && <p className="text-sm text-gray-600 mt-1">{exp.unit}</p>}
                </div>

                {/* Timeline connector visual on desktop */}
                <div className="hidden md:flex md:col-span-1 justify-center pt-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-[#fe4300] ring-4 ring-[#fe4300]/20"></div>
                </div>

                {/* Description */}
                <div className="md:col-span-7">
                  <ul className="list-disc pl-5 space-y-2 text-gray-700 text-base leading-relaxed marker:text-[#fe4300]">
                    {exp.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03: Dự án tại VTV5 */}
      <section id="vtv5" className="py-20 lg:py-32 bg-[#fe4300] text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b-2 border-white pb-6 mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Dự án tại VTV5</h2>
              <p className="text-base font-semibold text-black mt-1">Phòng Thương hiệu, Sự kiện và Kinh doanh, từ tháng 7/2026</p>
            </div>
            <span className="text-xl font-bold text-white whitespace-nowrap shrink-0 pl-4">( 03 )</span>
          </div>

          {/* Quét mã nguồn cội */}
          <article className="bg-white rounded-3xl p-5 sm:p-8 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-3">
              <img
                src="./images/vtv5/qmnc-so-9-dinh-lang-viet.jpg"
                width={1100}
                height={407}
                loading="lazy"
                alt="Ảnh bìa số 9 Quét mã nguồn cội, chủ đề Đình làng Việt"
                className="w-full rounded-2xl"
              />
              <div className="grid grid-cols-3 gap-3">
                <img src="./images/vtv5/qmnc-ban-co-biet.jpg" width={700} height={700} loading="lazy" alt="Bài Bạn có biết về âm nhạc cổ truyền ở sân đình" className="w-full rounded-xl" />
                <img src="./images/vtv5/qmnc-quote-xam.jpg" width={700} height={700} loading="lazy" alt="Quote của nghệ sĩ Mezzo Phạm trong số về Xẩm" className="w-full rounded-xl" />
                <img src="./images/vtv5/qmnc-dan-nhi.jpg" width={700} height={700} loading="lazy" alt="Bài về các tên gọi của đàn nhị" className="w-full rounded-xl" />
              </div>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#d83900]">Biên tập, thiết kế và quản lý fanpage</p>
              <h3 className="text-2xl sm:text-3xl font-bold mt-2">Quét mã nguồn cội</h3>
              <p className="text-gray-700 leading-relaxed mt-3">Chương trình của VTV5 giải mã các giá trị văn hoá Việt, mỗi số một chủ đề.</p>
              <ul className="list-disc pl-5 mt-4 space-y-2 text-gray-700 leading-relaxed marker:text-[#fe4300]">
                <li>Đề xuất nội dung mở rộng quanh chủ đề từng số: Luật Thủ đô, Xẩm, Đình làng Việt, Đàn nhị.</li>
                <li>Thiết kế ảnh bìa, bài giới thiệu MC và khách mời, quote, bài "Bạn có biết?" bằng Photoshop.</li>
                <li>Cắt highlight có phụ đề và dựng video ngắn từ chương trình.</li>
                <li>Lên lịch đăng, bảo đảm bài cố định lên trước giờ phát sóng.</li>
              </ul>
              <a
                href={QMNC_PAGE}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black hover:bg-[#d83900] text-white text-sm font-bold transition-colors"
              >
                <span>Xem fanpage</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </article>

          {/* Phim sitcom */}
          <article className="bg-white rounded-3xl p-5 sm:p-8 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-6 sm:mt-8">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#d83900]">Tổ chủ nhiệm, nội dung số</p>
              <h3 className="text-2xl sm:text-3xl font-bold mt-2">Phim sitcom <span className="block">"Mặt trời treo đỉnh núi"</span></h3>
              <p className="text-gray-700 leading-relaxed mt-3">Phát sóng 11h15 hằng ngày trên VTV5 và VTVgo, từ 17/12/2026.</p>
              <ul className="list-disc pl-5 mt-4 space-y-2 text-gray-700 leading-relaxed marker:text-[#fe4300]">
                <li>Đầu mối của VTV5 đi cùng đoàn phim khoảng 40 người tại Bản làng Thái Hải, Thái Nguyên: lịch trình, ăn ở, xe đưa đón, làm việc với địa phương.</li>
                <li>Thiết kế poster phim, hậu kỳ ảnh hậu trường đăng trên page VTV5.</li>
                <li>Lên kế hoạch nội dung số, quay hậu trường, phỏng vấn diễn viên và dựng video dọc 15-60 giây.</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                Sau phim này, tiếp tục làm tổ chủ nhiệm và nội dung số cho một phim sitcom quay tại Ninh Bình và Hà Nội, phát sóng năm 2027.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <img
                src="./images/vtv5/mat-troi-treo-dinh-nui-poster.jpg"
                width={825}
                height={1100}
                loading="lazy"
                alt="Poster phim Mặt trời treo đỉnh núi"
                className="w-full rounded-2xl"
              />
              <figure>
                <img
                  src="./images/vtv5/mat-troi-treo-dinh-nui-credit-zoom.jpg"
                  width={420}
                  height={200}
                  loading="lazy"
                  alt="Phóng to mục Chủ nhiệm: Nguyễn Việt Dũng, Nguyễn Bích Hiền, Trần Thành Long, Nguyễn Hồng Loan"
                  className="w-full rounded-2xl mb-3"
                />
                <a href="./images/vtv5/mat-troi-treo-dinh-nui-credit.jpg" target="_blank" rel="noreferrer" title="Mở ảnh lớn">
                  <img
                    src="./images/vtv5/mat-troi-treo-dinh-nui-credit.jpg"
                    width={1290}
                    height={725}
                    loading="lazy"
                    alt="Phần giới thiệu ê-kíp cuối phim, có tên Nguyễn Hồng Loan ở mục Chủ nhiệm"
                    className="w-full rounded-2xl"
                  />
                </a>
                <figcaption className="text-sm text-gray-600 mt-3">Tên Nguyễn Hồng Loan ở mục Chủ nhiệm, cuối tập 6 phát ngày 22/12/2026.</figcaption>
              </figure>
            </div>
          </article>

          {/* E-magazine và chuỗi bài */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-6 sm:mt-8">
            <article className="bg-white rounded-3xl p-5 sm:p-8 shadow-xl">
              <img
                src="./images/vtv5/emagazine-hat-xam.jpg"
                width={1000}
                height={833}
                loading="lazy"
                alt="Bìa E-magazine Hát Xẩm"
                className="w-full aspect-[16/10] object-cover object-top rounded-2xl"
              />
              <h3 className="text-xl font-bold mt-5">E-magazine cho website VTV5</h3>
              <p className="text-gray-700 leading-relaxed mt-2">
                Bài dài kết hợp chữ, ảnh và đồ hoạ theo chủ đề từng số, ví dụ "Hát Xẩm - Bộ 3 không gian diễn xướng và những dòng Xẩm đặc trưng".
              </p>
            </article>
            <article className="bg-white rounded-3xl p-5 sm:p-8 shadow-xl">
              <img
                src="./images/vtv5/mung-ngay-van-hoa.jpg"
                width={800}
                height={800}
                loading="lazy"
                alt="Ấn phẩm mừng Ngày Văn hoá Việt Nam 24/11"
                className="w-full aspect-[16/10] object-cover object-top rounded-2xl"
              />
              <h3 className="text-xl font-bold mt-5">Chuỗi bài Ngày Văn hoá Việt Nam 24/11</h3>
              <p className="text-gray-700 leading-relaxed mt-2">
                Bài giải thích ngày 24/11 và Ngày Di sản Văn hoá 23/11, bài tổng hợp sự kiện văn hoá tại Hà Nội và ấn phẩm chúc mừng.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Section 04: Học vấn & Kỹ năng */}
      <section id="skills" className="py-20 lg:py-32 bg-[#F6F6F6] border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b-2 border-black pb-6 mb-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">Học vấn & Kỹ năng</h2>
              <p className="text-sm text-gray-500 mt-1">Nền tảng học thuật và năng lực chuyên môn thực chiến</p>
            </div>
            <span className="text-xl font-bold text-[#fe4300] whitespace-nowrap shrink-0 pl-4">( 04 )</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Education column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap className="w-6 h-6 text-[#fe4300]" />
                <h3 className="text-2xl font-bold text-black">Học vấn & Thành tích</h3>
              </div>

              <div className="space-y-6">
                {EDUCATION.map((edu, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm relative overflow-hidden">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h4 className="font-bold text-lg text-black">{edu.title}</h4>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-[#fe4300]/10 text-[#fe4300] font-bold whitespace-nowrap">
                        {edu.badge}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-gray-600 mb-2">{edu.institution}{edu.period && <span className="text-gray-500 font-normal"> • {edu.period}</span>}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{edu.detail}</p>
                  </div>
                ))}
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                  <h4 className="font-bold text-lg text-black mb-3">Giải thưởng & hoạt động khác</h4>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600 leading-relaxed marker:text-[#fe4300]">
                    {AWARDS.map((award) => (
                      <li key={award}>{award}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Skills Grid */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-6 h-6 text-[#fe4300]" />
                <h3 className="text-2xl font-bold text-black">Kỹ năng chuyên môn</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {SKILLS.map((skill, index) => (
                  <div
                    key={index}
                    className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:border-[#fe4300] transition-all hover:shadow-md flex flex-col justify-between"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-gray-100 p-2 flex items-center justify-center overflow-hidden border border-gray-200 shrink-0">
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-black">{skill.name}</h4>
                        {/* Rating Stars */}
                        <div className="flex items-center gap-1 mt-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < skill.rating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'fill-gray-200 text-gray-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">{skill.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 05: Dự án khác */}
      <section id="projects" className="py-20 lg:py-32 bg-[#EFEFEF] border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b-2 border-black pb-6 mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">Dự án khác</h2>
              <p className="text-base text-gray-800 mt-2 max-w-3xl"><strong>Ghi chú:</strong> Sản phẩm thuộc dự án học phần tại Học viện Phụ nữ Việt Nam (HVPNVN). Riêng phim "Đường trở về" và kênh "Chuyện Học Văn" là hoạt động ngoại khoá.</p>
              <p className="text-sm text-gray-600 mt-1 max-w-3xl">Vai trò linh hoạt theo từng dự án: kịch bản, quay, dựng, VJ, MC, lồng tiếng, trưởng nhóm.</p>
            </div>
            <span className="text-xl font-bold text-[#fe4300] whitespace-nowrap shrink-0 pl-4">( 05 )</span>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {[
              { key: 'all', label: `Tất cả (${PROJECTS.length})` },
              { key: 'broadcast', label: 'Phóng sự & Báo chí' },
              { key: 'tiktok', label: 'TikTok & Viral Content' },
              { key: 'commercial', label: 'TVC & Quảng cáo' },
              { key: 'shortfilm', label: 'MV & Phim ngắn' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveCategory(tab.key)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === tab.key
                    ? 'bg-black text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-200 border border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Project Thumbnail */}
                <div className="relative aspect-video overflow-hidden bg-gray-900 cursor-pointer" onClick={() => setSelectedProject(project)}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    onError={(e) => {
                      // Fallback visual banner
                      e.currentTarget.src = portraitImg;
                    }}
                  />
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-white text-xs font-semibold">
                      {project.client}
                    </span>
                  </div>

                  {/* Play / View overlay */}
                  {project.slug && (
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(project.slug, '_blank');
                      }}
                      className="p-3.5 rounded-full bg-[#fe4300] text-white hover:scale-110 transition-transform shadow-lg"
                      title="Mở liên kết tác phẩm"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </button>
                  </div>
                  )}
                </div>

                {/* Project Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-lg sm:text-xl text-black line-clamp-2 group-hover:text-[#fe4300] transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{project.desc}</p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-bold text-gray-700 hover:text-black flex items-center gap-1"
                    >
                      <span>Xem thông tin</span>
                    </button>

                    {project.slug && (
                    <a
                      href={project.slug}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gray-100 hover:bg-[#fe4300] hover:text-white text-gray-900 text-xs font-semibold transition-colors"
                    >
                      <span>Xem tác phẩm</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05: Kết nối & Liên hệ (Contact Section) */}
      <section id="contact" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Info */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fe4300]/10 text-[#fe4300] text-xs font-bold">
                <span>LIÊN HỆ & HỢP TÁC</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight leading-tight">
                Sẵn sàng đồng hành cùng các dự án truyền hình & nội dung số
              </h2>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                Quý cơ quan, đối tác hoặc đơn vị sản xuất có nhu cầu cộng tác biên tập, sản xuất video hoặc xây dựng kịch bản, vui lòng liên hệ trực tiếp qua thông tin dưới đây.
              </p>

              <div className="space-y-4 pt-4">
                <a
                  href="mailto:hongloanvwa@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-2xl border border-gray-200 hover:border-black transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-[#fe4300] group-hover:scale-105 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-medium block">Email cá nhân</span>
                    <span className="text-base font-bold text-black">hongloanvwa@gmail.com</span>
                  </div>
                </a>

                <a
                  href="tel:+84369608516"
                  className="flex items-center gap-4 p-4 rounded-2xl border border-gray-200 hover:border-black transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-[#fe4300] group-hover:scale-105 transition-transform">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-medium block">Số điện thoại / Zalo</span>
                    <span className="text-base font-bold text-black">+84 369 608 516</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Social Channels & Quick message */}
            <div className="lg:col-span-6 bg-gray-50 rounded-3xl p-8 border border-gray-200 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-black mb-4">Các kênh nội dung</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <a
                    href={QMNC_PAGE}
                    target="_blank"
                    rel="noreferrer"
                    className="sm:col-span-2 p-4 bg-white rounded-xl border border-gray-200 hover:border-[#fe4300] transition-colors flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#fe4300] text-white flex items-center justify-center">
                      <Tv className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Fanpage chương trình VTV5</p>
                      <p className="text-sm font-bold text-black">Quét mã nguồn cội</p>
                    </div>
                  </a>

                  <a
                    href="https://www.tiktok.com/@nghongloan"
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 bg-white rounded-xl border border-gray-200 hover:border-[#fe4300] transition-colors flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center font-bold text-xs">
                      TT
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">TikTok Cá nhân</p>
                      <p className="text-sm font-bold text-black">@nghongloan</p>
                    </div>
                  </a>

                  <a
                    href="https://www.tiktok.com/@chuyen.hoc.van"
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 bg-white rounded-xl border border-gray-200 hover:border-[#fe4300] transition-colors flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">TikTok Văn học</p>
                      <p className="text-sm font-bold text-black">@chuyen.hoc.van</p>
                    </div>
                  </a>

                  <a
                    href="https://www.tiktok.com/@moiphoxuaao"
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 bg-white rounded-xl border border-gray-200 hover:border-[#fe4300] transition-colors flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-amber-600 text-white flex items-center justify-center font-bold text-xs">
                      CP
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">TikTok Cổ Phục</p>
                      <p className="text-sm font-bold text-black">@moiphoxuaao</p>
                    </div>
                  </a>

                  <a
                    href="https://www.youtube.com/@onlyelse_"
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 bg-white rounded-xl border border-gray-200 hover:border-[#fe4300] transition-colors flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-red-600 text-white flex items-center justify-center">
                      <Video className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">YouTube Channel</p>
                      <p className="text-sm font-bold text-black">@onlyelse_</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Resume download prompt box */}
              <div className="bg-white p-6 rounded-2xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-black text-sm">Hồ sơ năng lực hoàn chỉnh (CV)</p>
                  <p className="text-xs text-gray-500">Xem hoặc tải bản PDF đầy đủ thông tin chi tiết</p>
                </div>
                <button
                  onClick={() => setShowResumeModal(true)}
                  className="px-5 py-2.5 rounded-full bg-black text-white text-xs font-bold hover:bg-[#fe4300] transition-colors whitespace-nowrap flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Xem CV</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3">
              <img
                src="./images/logo/logo.svg"
                alt="Logo"
                className="w-10 h-10"
              />
              <div>
                <span className="font-bold text-lg text-white block">Nguyễn Hồng Loan</span>
                <span className="text-xs text-gray-400">CTV Biên tập viên, VTV5</span>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-400">
              <a href="#about" className="hover:text-white transition-colors">Giới thiệu</a>
              <a href="#experience" className="hover:text-white transition-colors">Kinh nghiệm</a>
              <a href="#vtv5" className="hover:text-white transition-colors">Dự án VTV5</a>
              <a href="#skills" className="hover:text-white transition-colors">Kỹ năng</a>
              <a href="#projects" className="hover:text-white transition-colors">Dự án khác</a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
            <p>© {new Date().getFullYear()} Nguyễn Hồng Loan. All rights reserved.</p>
            <p>Thiết kế & hoàn thiện hồ sơ năng lực truyền thông đa phương tiện.</p>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="relative aspect-video bg-black">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = portraitImg;
                }}
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <span className="px-3 py-1 rounded-full bg-[#fe4300]/10 text-[#fe4300] text-xs font-bold">
                {selectedProject.client}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-black">
                {selectedProject.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {selectedProject.desc}
              </p>

              <div className="pt-4 border-t border-gray-200 flex items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold text-gray-600 hover:bg-gray-100"
                >
                  Đóng
                </button>
                {selectedProject.slug && (
                <a
                  href={selectedProject.slug}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-2.5 rounded-full bg-[#fe4300] hover:bg-[#d83900] text-white text-sm font-bold flex items-center gap-2 shadow-md shadow-[#fe4300]/25"
                >
                  <span>Mở video / Liên kết gốc</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Resume Modal */}
      {showResumeModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-[#fe4300]" />
                <h3 className="text-xl font-bold text-black">Hồ Sơ Năng Lực (Resume CV)</h3>
              </div>
              <button
                onClick={() => setShowResumeModal(false)}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Printable CV Content */}
            <div className="space-y-6 text-left text-sm text-gray-800">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50 p-5 rounded-2xl border border-gray-200">
                <div>
                  <h2 className="text-2xl font-black text-black">NGUYỄN HỒNG LOAN</h2>
                  <p className="text-[#d83900] font-bold">BIÊN TẬP TRUYỀN THÔNG SỐ | CTV BIÊN TẬP VIÊN, VTV5</p>
                  <p className="text-xs text-gray-600 mt-1 flex flex-wrap gap-x-3">
                    <span className="whitespace-nowrap">📧 hongloanvwa@gmail.com</span>
                    <span className="whitespace-nowrap">📱 +84 369 608 516</span>
                  </p>
                </div>
                <a
                  href={CV_PDF}
                  download
                  className="px-4 py-2 rounded-full bg-black text-white text-xs font-bold hover:bg-[#fe4300] transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>Tải CV (PDF)</span>
                </a>
              </div>

              <div>
                <h4 className="font-bold text-base text-black border-b border-gray-300 pb-1 mb-2">MỤC TIÊU NGHỀ NGHIỆP</h4>
                <p className="text-gray-700 leading-relaxed">
                  Tìm công việc <span className="whitespace-nowrap">full-time</span> trong mảng biên tập và sản xuất nội dung số để gắn bó lâu dài, học hỏi thêm và phát triển cùng đội ngũ. Linh hoạt, đa nhiệm, sẵn sàng đảm nhận nhiều vị trí khác nhau.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-base text-black border-b border-gray-300 pb-1 mb-2">KINH NGHIỆM LÀM VIỆC</h4>
                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.period}>
                      <p className="font-bold text-black">{exp.role} | {exp.company} ({exp.period})</p>
                      <ul className="list-disc pl-5 mt-1 space-y-1 text-gray-700">
                        {exp.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-base text-black border-b border-gray-300 pb-1 mb-2">HỌC VẤN & THÀNH TÍCH</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
                  {EDUCATION.map((edu) => (
                    <li key={edu.title}><strong>{edu.title}</strong>: {edu.institution}. {edu.detail}</li>
                  ))}
                  {AWARDS.map((award) => (
                    <li key={award}>{award}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-base text-black border-b border-gray-300 pb-1 mb-2">KỸ NĂNG CHUYÊN MÔN</h4>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-3 py-1 bg-gray-100 rounded-md text-xs font-semibold">AI: ChatGPT Pro, Claude Pro, Gemini Pro</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-md text-xs font-semibold">Biên kịch & Kịch bản</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-md text-xs font-semibold">CapCut & Dựng Mobile</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-md text-xs font-semibold">Adobe Photoshop</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-md text-xs font-semibold">Adobe Illustrator</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-md text-xs font-semibold">Quay phim & MC hiện trường</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setShowResumeModal(false)}
                className="px-6 py-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold text-sm"
              >
                Đóng lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
