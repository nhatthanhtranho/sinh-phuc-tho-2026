import Link from "next/link";

export const HomeBanner = () => {
  return (
    <section className="relative w-full min-h-[200px] md:min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <img
        src="/ve-chung-toi.webp"
        alt="Hình Trại Hòm Sinh Phúc Thọ"
        className="absolute inset-0 w-full h-full object-cover object-[center_60%] blur-[2px] lg:blur-none"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <img
          src="/sinh-phuc-tho-headline.png"
          className="w-56 md:w-96 mb-1"
          alt="Sinh Phúc Thọ"
        />

        <p className="text-md md:hidden md:text-2xl text-white mb-3 font-medium">
          Đồng hành cùng gia đình trong khoảnh khắc tiễn biệt thiêng liêng.
        </p>

        <p className="hidden md:block text-xl max-w-xl lg:max-w-2xl text-white mb-6 font-medium">
          Đồng hành cùng gia đình trong khoảnh khắc tiễn biệt thiêng liêng, gửi
          trọn nghĩa tình và sự trân quý đến người đã khuất.
        </p>

        <div className="flex justify-center gap-3">
          <Link
            href="#"
            className="bg-white text-gray-800 font-semibold px-4 lg:px-6 py-2 lg:py-3 rounded hover:bg-gray-100 text-sm lg:text-lg"
          >
            Liên Hệ
          </Link>

          <Link
            href="#"
            className="bg-yellow-400 text-gray-900 font-semibold px-4 lg:px-6 py-2 lg:py-3 rounded hover:bg-yellow-500 text-sm lg:text-lg"
          >
            Gói dịch vụ
          </Link>
        </div>
      </div>
    </section>
  );
};
