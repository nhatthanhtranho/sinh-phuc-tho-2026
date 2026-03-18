import products from "../../data/goi-hoa-tang.json";
import ProductCard from "../Swiper/ProductCard";
import Swiper from "../Swiper/Swiper";

export const ProductSection = () => {
  return (
    <section className="container mx-auto text-center">
      <div className=" flex flex-row items-center justify-center mt-2 mb-4 lg:mb-8">
        <p className="max-w-150 ">
          <strong>Trại Hòm Sinh Phúc Thọ</strong> chuyên cung cấp
          <strong> các gói hỏa táng trọn gói tại TP.HCM</strong>, với quy trình
          chuyên nghiệp, tận tâm và minh bạch.
        </p>
      </div>

      <Swiper>
        {products.map((item) => (
          <div key={item.url} className="p-2 flex">
            <ProductCard type="Hỏa Táng" {...item} />
          </div>
        ))}
      </Swiper>
    </section>
  );
};
