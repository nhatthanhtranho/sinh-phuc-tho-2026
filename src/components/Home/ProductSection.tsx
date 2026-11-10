import products from "../../data/goi-hoa-tang.json";
import ProductCard from "../Swiper/ProductCard";
import Swiper from "../Swiper/Swiper";

export const ProductSection = () => {
  return (
    <section className="container mx-auto text-center">
      <h2 className="text-xl md:text-3xl font-bold  text-center">
        Gói Hỏa Táng
      </h2>
      <div className=" flex flex-row items-center justify-center mt-2 mb-4">
        <p className="max-w-150 text-lg">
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
