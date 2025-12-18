import React from "react";

function AboutUsPage() {
  return (
    <div className="w-full bg-white flex justify-center pt-10 pb-16 md:pt-14 md:pb-20 px-4 md:px-10 lg:px-16">
      <div className="max-w-5xl text-black leading-relaxed">
        <h1 className="text-center font-sans text-[32px] md:text-[40px] font-semibold text-black mb-5">
          About Us
        </h1>

        <p className="text-[18.5px] tracking-wide md:tracking-normal md:text-[19px] text-black mb-5">
          Welcome to <span className="font-semibold">Gubera</span>, your friendly
          online shopping app for stylish, comfortable, and affordable footwear.
          We bring you a wide range of slippers and daily-wear essentials that
          perfectly blend comfort, durability, and trend-setting designs.
        </p>

        <p className="text-[18.5px] md:text-[19px] text-black mb-11 md:mb-14">
          What started as a small idea — delivering budget-friendly, quality
          footwear for every home — has now evolved into a growing trusted
          e-commerce destination. Whether you need soft home slippers, durable
          outdoor pairs, or trendy designs for casual outings,{" "}
          <span className="font-semibold">Gubera</span> has something for every
          step you take.
        </p>

        <div className="w-full flex justify-center mb-10">
          <div className="h-[4px] w-[130px] bg-black rounded-full"></div>
        </div>

        <div className="mb-11 md:mb-14">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[22px]">✨</span>
            <h2 className="text-[26px] md:text-[28px] font-semibold text-black">
              Our Brand
            </h2>
          </div>

          <p className="text-[18.5px] md:text-[19px] text-black mb-5">
            At <span className="font-semibold">Gubera</span>, we believe
            affordable shopping shouldn't mean compromising on comfort or
            quality. Every pair you find here is carefully selected to offer
            great cushioning, long-lasting durability, and effortless style.
          </p>

          <ul className="list-disc ml-6 space-y-[10px] text-[18.5px] md:text-[19px] text-black mb-5">
            <li>
              <span className="font-semibold">Men’s Slippers:</span> Tough,
              stylish, and made for daily comfort.
            </li>

            <li>
              <span className="font-semibold">Women’s Slippers:</span> Elegant,
              breathable, and designed for comfort and fashion.
            </li>

            <li>
              <span className="font-semibold">Kid’s Slippers:</span> Soft,
              flexible, and playful designs loved by little feet.
            </li>
          </ul>

          <p className="text-[18.5px] md:text-[19px] text-black">
            Shopping at <span className="font-semibold">Gubera</span> is more
            than just buying slippers — it's choosing comfort, quality, and
            happiness for your feet.
          </p>
        </div>

        <div className="w-full flex justify-center mb-10">
          <div className="h-[4px] w-[130px] bg-black rounded-full"></div>
        </div>

        <div className="mb-20">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[24px]">💎</span>
            <h2 className="text-[26px] md:text-[28px] font-semibold text-black">
              Why Shop With Us?
            </h2>
          </div>

          <ul className="ml-[22px] space-y-[8px] text-[18.5px] md:text-[19px] text-black mb-5">
            <li>
              <span className="text-[18px] md:text-[20px] text-black mr-1">
                ✔
              </span>
              Premium comfort and long-lasting quality
            </li>

            <li>
              <span className="text-[18px] md:text-[20px] text-black mr-1">
                ✔
              </span>
              Affordable prices, direct from trusted sellers
            </li>

            <li>
              <span className="text-[18px] md:text-[20px] text-black mr-1">
                ✔
              </span>
              Lightweight, breathable, and skin-friendly materials
            </li>

            <li>
              <span className="text-[18px] md:text-[20px] text-black mr-1">
                ✔
              </span>
              Simple, smooth, and fast shopping experience
            </li>
          </ul>
        </div>

        <div className="text-center">
          <h2 className="text-[32px] font-semibold text-black mb-3">
            What Our Customers Say!
          </h2>

          <p className="text-[17.5px] text-black mb-6">
            We’d love to hear your experience shopping with Gubera!
          </p>

          <button className="bg-black text-white px-8 py-3 rounded-lg text-[16px] font-medium hover:bg-[#16307a] transition">
            Write a Testimonial
          </button>
        </div>
      </div>
    </div>
  );
}

export default AboutUsPage;
