import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Video from "../Video";

export const About = () => {
  return (
    <section className="w-full container mx-auto">
      <div className="flex flex-col lg:flex-row lg:gap-12 px-4 xl:px-0">
        <div className="text-center lg:text-left mb-6 lg:mb-0 lg:flex-1">
          <h2 className="text-xl md:text-3xl font-bold mb-4 md:max-w-xl mx-auto lg:mx-0">
            Dịch Vụ Mai Táng, Trang Nghiêm Trọn Vẹn Nghĩa Tình
          </h2>

          <p className="lg:mb-2 max-w-xl mx-auto lg:mx-0">
            <strong>Sinh Phúc Thọ</strong> là đơn vị uy tín trong lĩnh vực{" "}
            <em>tổ chức tang lễ, đám tang</em> chuyên nghiệp. Với{" "}
            <strong>hơn 30 năm kinh nghiệm</strong>, chúng tôi cung cấp{" "}
            <span className="font-semibold">dịch vụ mai táng trọn gói</span> —
            từ <strong>trại hòm</strong>, xe tang, trang trí lễ đường đến các
            nghi thức theo phong tục – tôn giáo.
          </p>
          <p className="hidden lg:block mb-5 text-gray-600">
            Không chỉ là dịch vụ, chúng tôi thấu hiểu rằng mỗi lễ tiễn đưa là
            một hành trình đầy xúc động. Vì vậy, đội ngũ luôn tận tâm trong từng
            chi tiết nhỏ nhất, đảm bảo mọi nghi thức được diễn ra{" "}
            <span className="font-semibold">
              trang nghiêm, chu toàn và đúng đạo lý
            </span>
            , giúp gia quyến an tâm trong những giây phút tiễn biệt người thân.
          </p>

          {/* BUTTON */}
          <Link
            href="/ve-chung-toi"
            className="hidden md:inline-flex items-center text-sm gap-2 px-4 py-2.5 rounded bg-yellow-400 text-gray-800 font-semibold hover:bg-amber-500"
          >
            Tìm hiểu thêm
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* VIDEO */}
        <div className="flex items-center justify-center w-full md:w-[80%] lg:w-full mx-auto lg:flex-1">
          <div className="rounded-2xl overflow-hidden w-full">
            <Video videoId="kPiyL_1pBmo" thumbnailUrl="/ve-chung-toi.webp" />
          </div>
        </div>
      </div>
    </section>
  );
};
