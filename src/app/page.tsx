
import Link from "next/link";

const projects = [
  {
    name: "Khu công nghiệp Đông Phú",
    location: "Lâm Đồng, Việt Nam",
    area: "350 ha",
    status: "Đang phát triển",
    image:
      "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Khu công nghiệp Tân Bình",
    location: "Bình Dương, Việt Nam",
    area: "420 ha",
    status: "Đang khai thác",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Khu công nghiệp Nam Phú",
    location: "Đồng Nai, Việt Nam",
    area: "280 ha",
    status: "Đang quy hoạch",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85"
  }
];

const advantages = [
  {
    icon: "◈",
    title: "Vị trí chiến lược",
    description:
      "Kết nối thuận tiện với các tuyến giao thông huyết mạch, cảng biển, sân bay và trung tâm kinh tế."
  },
  {
    icon: "⌂",
    title: "Hạ tầng đồng bộ",
    description:
      "Hệ thống giao thông nội khu, điện, nước, viễn thông và xử lý nước thải được đầu tư bài bản."
  },
  {
    icon: "♧",
    title: "Phát triển bền vững",
    description:
      "Định hướng khu công nghiệp xanh, thân thiện môi trường và tối ưu hiệu quả sử dụng tài nguyên."
  },
  {
    icon: "↗",
    title: "Đồng hành đầu tư",
    description:
      "Hỗ trợ doanh nghiệp trong quá trình tìm hiểu, triển khai dự án và vận hành sản xuất."
  }
];

const services = [
  "Tư vấn và cho thuê đất công nghiệp",
  "Nhà xưởng xây sẵn và nhà xưởng theo yêu cầu",
  "Hạ tầng kỹ thuật và tiện ích khu công nghiệp",
  "Hỗ trợ thủ tục đầu tư và triển khai dự án"
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-800 text-2xl font-black text-white">
              D
            </div>
            <div>
              <p className="text-lg font-black leading-tight tracking-tight text-green-950">
                GREENHORIZON
              </p>
              <p className="text-[9px] font-semibold tracking-[0.2em] text-slate-500">
                INDUSTRIAL DEVELOPMENT
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {[
              ["Trang chủ", "#home"],
              ["Giới thiệu", "#about"],
              ["Dự án", "#projects"],
              ["Lợi thế đầu tư", "#advantages"],
              ["Dịch vụ", "#services"]
            ].map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="text-sm font-semibold text-slate-600 transition hover:text-green-800"
              >
                {label}
              </Link>
            ))}
          </nav>

          <Link
            href="#contact"
            className="rounded-md bg-green-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-900"
          >
            Liên hệ đầu tư
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative flex min-h-[680px] items-center bg-slate-950">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=2000&q=90')"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/20" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-32">
          <div className="max-w-3xl">

            <div className="mb-8 inline-flex items-center gap-3 border-l-4 border-green-500 bg-white/10 px-5 py-3 text-sm font-semibold tracking-wide text-white backdrop-blur">
              ĐỐI TÁC PHÁT TRIỂN CÔNG NGHIỆP BỀN VỮNG
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
              KIẾN TẠO
              <span className="block text-green-400">
                TƯƠNG LAI CÔNG NGHIỆP
              </span>
              VIỆT NAM
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
              Phát triển hệ sinh thái khu công nghiệp hiện đại, đồng bộ
              hạ tầng và tối ưu lợi thế đầu tư. Đồng hành cùng doanh nghiệp
              trên hành trình mở rộng sản xuất và phát triển bền vững.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#projects"
                className="bg-green-700 px-8 py-4 font-bold text-white transition hover:bg-green-600"
              >
                KHÁM PHÁ DỰ ÁN →
              </Link>

              <Link
                href="#about"
                className="border border-white/60 px-8 py-4 font-bold text-white transition hover:bg-white hover:text-slate-900"
              >
                VỀ CHÚNG TÔI
              </Link>
            </div>

            <div className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-white/30 pt-8">
              <div>
                <p className="text-3xl font-black text-white">10+</p>
                <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                  Năm kinh nghiệm
                </p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">1.000+</p>
                <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                  Hecta quy hoạch*
                </p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">24/7</p>
                <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                  Đồng hành doanh nghiệp
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section id="about" className="px-6 py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85"
              alt="Không gian làm việc và quản lý doanh nghiệp"
              className="h-[440px] w-full object-cover"
            />

            <div className="absolute -bottom-7 -right-4 hidden bg-green-800 p-8 text-white shadow-xl sm:block">
              <p className="text-4xl font-black">VISION</p>
              <p className="mt-2 text-sm text-green-100">
                Tầm nhìn phát triển dài hạn
              </p>
            </div>
          </div>

          <div>
            <p className="mb-5 text-sm font-bold tracking-[0.2em] text-green-800">
              VỀ CHÚNG TÔI
            </p>

            <h2 className="text-4xl font-black leading-tight text-slate-900 sm:text-5xl">
              Đồng hành kiến tạo
              <span className="text-green-800"> giá trị bền vững.</span>
            </h2>

            <p className="mt-7 leading-8 text-slate-600">
              GREENHORIZON là đơn vị định hướng đầu tư và phát triển
              hạ tầng khu công nghiệp, hướng đến việc xây dựng môi trường
              sản xuất hiện đại, hiệu quả và thân thiện với môi trường.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Chúng tôi tập trung vào chất lượng hạ tầng, lợi thế vị trí
              và khả năng kết nối nhằm mang đến những cơ hội đầu tư
              dài hạn cho cộng đồng doanh nghiệp trong và ngoài nước.
            </p>

            <Link
              href="#advantages"
              className="mt-9 inline-flex items-center gap-3 border-b-2 border-green-800 pb-2 font-bold text-green-800"
            >
              TÌM HIỂU THÊM <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section id="advantages" className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 max-w-2xl">
            <p className="mb-5 text-sm font-bold tracking-[0.2em] text-green-800">
              LỢI THẾ CẠNH TRANH
            </p>
            <h2 className="text-4xl font-black leading-tight text-slate-900 sm:text-5xl">
              Nền tảng vững chắc
              <span className="text-green-800"> cho đầu tư.</span>
            </h2>
            <p className="mt-5 leading-7 text-slate-500">
              Tạo dựng môi trường thuận lợi để doanh nghiệp phát triển
              sản xuất, nâng cao năng lực cạnh tranh và mở rộng thị trường.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item, index) => (
              <article
                key={item.title}
                className="border border-slate-200 bg-white p-8 transition hover:-translate-y-2 hover:border-green-700 hover:shadow-xl"
              >
                <div className="mb-8 text-4xl text-green-800">
                  {item.icon}
                </div>
                <p className="mb-4 text-sm font-bold text-green-700">
                  0{index + 1}
                </p>
                <h3 className="text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-5 text-sm font-bold tracking-[0.2em] text-green-800">
                DANH MỤC DỰ ÁN
              </p>
              <h2 className="text-4xl font-black text-slate-900 sm:text-5xl">
                Dự án tiêu biểu
              </h2>
            </div>

            <p className="max-w-md leading-7 text-slate-500">
              Khám phá các dự án khu công nghiệp với định hướng
              phát triển hạ tầng đồng bộ và kết nối chiến lược.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.name}
                className="group overflow-hidden border border-slate-200 bg-white transition hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={`Hình ảnh minh họa ${project.name}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <span className="absolute left-5 top-5 bg-green-800 px-4 py-2 text-xs font-bold text-white">
                    {project.status}
                  </span>
                </div>

                <div className="p-7">
                  <p className="text-sm font-medium text-green-700">
                    {project.location}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-slate-900">
                    {project.name}
                  </h3>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5">
                    <span className="text-sm text-slate-500">
                      Quy mô dự kiến
                    </span>
                    <span className="font-bold text-slate-900">
                      {project.area}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs text-slate-400">
            * Dữ liệu dự án, diện tích và trạng thái trong giao diện là nội dung minh họa.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-green-950 px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">

          <div>
            <p className="mb-5 text-sm font-bold tracking-[0.2em] text-green-400">
              GIẢI PHÁP ĐẦU TƯ
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              Một điểm đến.
              <span className="block text-green-400">
                Nhiều cơ hội phát triển.
              </span>
            </h2>

            <p className="mt-7 leading-8 text-green-100/70">
              Cung cấp các giải pháp hạ tầng và dịch vụ hỗ trợ doanh nghiệp
              trong quá trình tìm kiếm địa điểm, xây dựng và phát triển
              hoạt động sản xuất.
            </p>

            <Link
              href="#contact"
              className="mt-9 inline-block bg-white px-8 py-4 font-bold text-green-950 transition hover:bg-green-100"
            >
              KẾT NỐI VỚI CHÚNG TÔI →
            </Link>
          </div>

          <div className="space-y-0">
            {services.map((service, index) => (
              <div
                key={service}
                className="flex items-center gap-6 border-b border-white/20 py-7"
              >
                <span className="text-lg font-bold text-green-400">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-semibold">
                  {service}
                </h3>
                <span className="ml-auto text-xl text-green-400">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden bg-slate-100 px-8 py-20 text-center sm:px-16">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-green-700/10 blur-3xl" />

            <div className="relative">
              <p className="mb-5 text-sm font-bold tracking-[0.2em] text-green-800">
                LET'S CONNECT
              </p>

              <h2 className="mx-auto max-w-3xl text-4xl font-black leading-tight text-slate-900 sm:text-5xl">
                Cùng kiến tạo cơ hội đầu tư mới.
              </h2>

              <p className="mx-auto mt-6 max-w-xl leading-7 text-slate-500">
                Hãy liên hệ với chúng tôi để được tư vấn về vị trí,
                hạ tầng và các giải pháp phát triển khu công nghiệp.
              </p>

              <a
                href="mailto:investment@example.com"
                className="mt-9 inline-block bg-green-800 px-10 py-4 font-bold text-white transition hover:bg-green-900"
              >
                LIÊN HỆ TƯ VẤN →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 px-6 pb-8 pt-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 border-b border-white/10 pb-12 md:grid-cols-3">

          <div>
            <p className="text-2xl font-black tracking-tight">
              GREENHORIZON
            </p>
            <p className="mt-2 text-xs tracking-[0.2em] text-green-400">
              INDUSTRIAL DEVELOPMENT
            </p>
            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
              Kiến tạo hệ sinh thái công nghiệp hiện đại,
              đồng hành cùng sự phát triển bền vững của doanh nghiệp.
            </p>
          </div>

          <div>
            <h3 className="font-bold">LIÊN KẾT NHANH</h3>
            <div className="mt-6 flex flex-col gap-4 text-sm text-slate-400">
              <Link href="#about" className="hover:text-green-400">Giới thiệu</Link>
              <Link href="#projects" className="hover:text-green-400">Dự án</Link>
              <Link href="#advantages" className="hover:text-green-400">Lợi thế đầu tư</Link>
              <Link href="#services" className="hover:text-green-400">Dịch vụ</Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">THÔNG TIN LIÊN HỆ</h3>
            <div className="mt-6 space-y-4 text-sm leading-7 text-slate-400">
              <p>Địa chỉ: Việt Nam</p>
              <p>Email: investment@example.com</p>
              <p>Hotline: 0252 000 0000</p>
              <p>Thứ 2 - Thứ 6: 07:30 - 17:00</p>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} GREENHORIZON. All rights reserved.</p>
          <p>Industrial Infrastructure · Sustainable Development</p>
        </div>
      </footer>
    </main>
  );
}
