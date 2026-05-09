"use client";
import { useState } from "react";

export default function TabsSection() {
  const [activeTab, setActiveTab] = useState("personal");

  return (
    <>
      <div className="hidden sm:flex justify-center flex-wrap gap-8 md:gap-16 lg:gap-24 mb-16 px-4 border-b border-[#D8E1E8]">
        <div
          className="flex flex-col items-center group cursor-pointer w-full sm:w-auto"
          onClick={() => setActiveTab("personal")}
        >
          <button
            data-testid="tab-personal"
            className={`text-[17px] font-extrabold pb-4 transition-colors duration-500 ${activeTab === "personal" ? "text-[#113B5E]" : "text-[#113B5E]/60"}`}
          >
            Personal Loans
          </button>
          <div className="relative w-full sm:w-[180px] md:w-[240px] lg:w-[320px] h-[3px] overflow-hidden">
            <div
              className={`absolute inset-0 bg-[#EE5F3F] transition-transform duration-300 ease-in-out origin-left ${activeTab === "personal" ? "scale-x-100" : "scale-x-0"}`}
            ></div>
          </div>
        </div>
        <div
          className="flex flex-col items-center group cursor-pointer w-full sm:w-auto"
          onClick={() => setActiveTab("auto")}
        >
          <button
            data-testid="tab-auto"
            className={`text-[17px] font-extrabold pb-4 transition-colors duration-500 ${activeTab === "auto" ? "text-[#113B5E]" : "text-[#113B5E]/60"}`}
          >
            Auto Refinancing
          </button>
          <div className="relative w-full sm:w-[180px] md:w-[240px] lg:w-[320px] h-[3px] overflow-hidden">
            <div
              className={`absolute inset-0 bg-[#EE5F3F] transition-transform duration-300 ease-in-out origin-left ${activeTab === "auto" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
            ></div>
          </div>
        </div>
        <div
          className="flex flex-col items-center group cursor-pointer w-full sm:w-auto"
          onClick={() => setActiveTab("banking")}
        >
          <button
            data-testid="tab-banking"
            className={`text-[17px] font-extrabold pb-4 transition-colors duration-500 ${activeTab === "banking" ? "text-[#113B5E]" : "text-[#113B5E]/60"}`}
          >
            Banking
          </button>
          <div className="relative w-full sm:w-[180px] md:w-[240px] lg:w-[320px] h-[3px] overflow-hidden">
            <div
              className={`absolute inset-0 bg-[#EE5F3F] transition-transform duration-300 ease-in-out origin-left ${activeTab === "banking" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
            ></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        {activeTab === "personal" && (
          <>
            <div className="order-1 lg:order-1 relative group">
              <div className="absolute top-8 left-8 -right-4 -bottom-4 bg-[#EE5F3F] rounded-2xl -z-10 transition-transform duration-500"></div>
              <div className="rounded-2xl overflow-hidden shadow-xl relative min-h-[380px] bg-white border border-gray-100">
                <img
                  src="/assets/img_160880387.jpg"
                  alt="Mother and daughter sharing a joyful moment in their kitchen"
                  className="w-full h-[380px] object-cover"
                  data-testid="img-product-personal"
                  style={{ opacity: 1, transform: "none" }}
                />
              </div>
            </div>
            <div className="order-2 lg:order-2">
              <h3 className="text-2xl md:text-3xl lg:text-[2.25rem] font-black text-[#113B5E] mb-6 leading-[1.1666666667em]">
                Up to $60,000 with rates starting as low as 6.53% APR¹
              </h3>
              <p className="text-[#4A6A80] text-base leading-relaxed mb-10 max-w-xl">
                With the ability to choose a loan amount of up to $60,000,
                LendingClub offers fixed rates and a monthly repayment plan to
                fit within your budget. We understand the importance of getting
                the money you need, so we work to have funds disbursed to you
                quickly upon loan approval.
              </p>
              <a
                href="/verify"
                className="inline-block font-bold px-12 py-3 text-sm transition-all rounded-lg border border-[#113B5E] text-[#113B5E] hover:bg-[#0077B3] hover:text-white hover:border-[#0077B3]"
              >
                Learn More
              </a>
            </div>
          </>
        )}
        {activeTab === "auto" && (
          <>
            <div className="order-1 lg:order-1 relative group">
              <div className="absolute top-8 left-8 -right-4 -bottom-4 bg-[#EE5F3F] rounded-2xl -z-10 transition-transform duration-500"></div>
              <div className="rounded-2xl overflow-hidden shadow-xl relative min-h-[380px] bg-white border border-gray-100 flex items-center justify-center p-8">
                <img
                  src="/assets/img_1512028548.svg"
                  alt="Auto Refinancing"
                  className="w-full h-[280px] object-contain"
                />
              </div>
            </div>
            <div className="order-2 lg:order-2">
              <h3 className="text-2xl md:text-3xl lg:text-[2.25rem] font-black text-[#113B5E] mb-6 leading-[1.1666666667em]">
                Take control of your auto loan
              </h3>
              <p className="text-[#4A6A80] text-base leading-relaxed mb-10 max-w-xl">
                Take control of your auto loan with competitive rates and
                flexible terms. Refinance today to lower your monthly payments
                and keep more money in your pocket. Quick application and fast
                decisions.
              </p>
              <a
                href="/verify"
                className="inline-block font-bold px-12 py-3 text-sm transition-all rounded-lg border border-[#113B5E] text-[#113B5E] hover:bg-[#0077B3] hover:text-white hover:border-[#0077B3]"
              >
                Learn More
              </a>
            </div>
          </>
        )}
        {activeTab === "banking" && (
          <>
            <div className="order-1 lg:order-1 relative group">
              <div className="absolute top-8 left-8 -right-4 -bottom-4 bg-[#EE5F3F] rounded-2xl -z-10 transition-transform duration-500"></div>
              <div className="rounded-2xl overflow-hidden shadow-xl relative min-h-[380px] bg-white border border-gray-100 flex items-center justify-center p-8">
                <img
                  src="/assets/img_1735051175.svg"
                  alt="Banking"
                  className="w-full h-[280px] object-contain"
                />
              </div>
            </div>
            <div className="order-2 lg:order-2">
              <h3 className="text-2xl md:text-3xl lg:text-[2.25rem] font-black text-[#113B5E] mb-6 leading-[1.1666666667em]">
                Award-winning online banking
              </h3>
              <p className="text-[#4A6A80] text-base leading-relaxed mb-10 max-w-xl">
                Make the most of your money with LendingClub. Our checking and
                savings accounts give you high yields and cash back to help your
                money grow faster. No hidden fees and easy mobile access.
              </p>
              <a
                href="/verify"
                className="inline-block font-bold px-12 py-3 text-sm transition-all rounded-lg border border-[#113B5E] text-[#113B5E] hover:bg-[#0077B3] hover:text-white hover:border-[#0077B3]"
              >
                Learn More
              </a>
            </div>
          </>
        )}
      </div>
    </>
  );
}
