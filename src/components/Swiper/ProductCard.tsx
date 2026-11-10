import Link from "next/link";
import React from "react";

interface PropTypes {
  price: string;
  name: string;
  highlight?: string;
  banner: string;
  description: string;
  url: string;
  type: string;
  alt?: string;
  isNew?: boolean;
}

function formatPriceForSchema(priceStr: string): string {
  if (!priceStr) return "";
  return priceStr.replace(/[^\d]/g, "");
}

const ProductCard: React.FC<PropTypes> = ({
  price,
  name,
  highlight,
  banner,
  description,
  url,
  alt,
  type,
  isNew,
}) => {
  return (
    <Link
      href={url}
      aria-label={`Xem chi tiết gói ${name}`}
      className="block h-full w-full"
    >
      <article
        itemScope
        itemType="https://schema.org/Product"
        className="flex flex-col h-full rounded-xl bg-white shadow overflow-hidden border-2 border-yellow-400 hover:shadow-lg hover:scale-[1.02] transition-transform"
      >
        {/* Banner */}
        <div className="relative aspect-5/3">
          <img
            src={banner}
            alt={
              alt || `${name} - Gói dịch vụ ${type} trọn gói tại Sinh Phúc Thọ`
            }
            className="object-cover rounded-t"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
            itemProp="image"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 text-left p-5">
          <div className="flex flex-wrap items-center justify-between mb-3 gap-2">
            <span
              className="inline-block px-3 py-1 text-xs font-medium text-white bg-gray-700 rounded"
              itemProp="category"
            >
              {type}
            </span>

            {isNew && (
              <span className="inline-block px-3 py-1 text-xs font-medium text-white bg-green-600 rounded">
                Mới
              </span>
            )}

            <span className="text-xs font-semibold ml-auto">18/03/2026</span>
          </div>

          <h3 itemProp="name" className="font-semibold text-xl">
            {name}
          </h3>

          {highlight && (
            <h4
              itemProp="additionalProperty"
              itemScope
              itemType="https://schema.org/PropertyValue"
              className="line-clamp-1 mb-1 text-sm text-gray-700"
            >
              <span itemProp="value">{highlight}</span>
            </h4>
          )}

          {description && (
            <p
              className="mb-2 text-sm line-clamp-3 flex-1"
              itemProp="description"
            >
              {description}
            </p>
          )}

          {/* Pricing */}
          <div
            itemProp="offers"
            itemScope
            itemType="https://schema.org/Offer"
            className="text-slate-500 mb-2 text-sm tracking-wide"
          >
            <meta itemProp="priceValidUntil" content="2026-12-31" />
            {price === "Liên hệ" ? (
              <strong
                className="text-gray-800 text-base tracking-wide"
                itemProp="price"
                content="0"
              >
                Liên hệ chi tiết
              </strong>
            ) : (
              <>
                Giá chỉ từ:{" "}
                <strong
                  className="text-gray-800 text-base tracking-wide"
                  itemProp="price"
                  content={formatPriceForSchema(price)}
                >
                  {price}
                </strong>
              </>
            )}

            {/* Schema meta */}
            <meta
              itemProp="availability"
              content="https://schema.org/InStock"
            />
            <meta itemProp="priceCurrency" content="VND" />
            <meta itemProp="brand" content="Sinh Phúc Thọ" />

            {/* Shipping Details */}
            <div
              itemProp="shippingDetails"
              itemScope
              itemType="https://schema.org/OfferShippingDetails"
            >
              <div
                itemProp="shippingDestination"
                itemScope
                itemType="https://schema.org/DefinedRegion"
              >
                <meta itemProp="addressCountry" content="VN" />
                <meta itemProp="addressRegion" content="Ho Chi Minh" />
                <meta itemProp="postalCodeRange" content="700000" />
              </div>
              <div
                itemProp="shippingRate"
                itemScope
                itemType="https://schema.org/MonetaryAmount"
              >
                <meta itemProp="value" content="0" />
                <meta itemProp="currency" content="VND" />
              </div>
            </div>

            {/* Return Policy */}
            <div
              itemProp="hasMerchantReturnPolicy"
              itemScope
              itemType="https://schema.org/MerchantReturnPolicy"
            >
              <meta itemProp="applicableCountry" content="VN" />
              <meta
                itemProp="returnPolicyCategory"
                content="https://schema.org/NoReturns"
              />
            </div>
          </div>

          {/* CTA */}
          <div className="mt-auto pt-2 flex justify-end">
            <span className="inline-flex items-center gap-1 text-sm bg-gray-700 text-white px-6 py-2 rounded-lg shadow">
              Xem Chi Tiết
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M13.47 4.47a.75.75 0 0 1 1.06 0l6 6a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 1 1-1.06-1.06L18.94 12l-5.47-5.47a.75.75 0 0 1 0-1.06zM4.5 12a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 0 1.5H5.25A.75.75 0 0 1 4.5 12z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default React.memo(ProductCard);
