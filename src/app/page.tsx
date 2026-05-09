/* eslint-disable react/no-unescaped-entities, @next/next/no-html-link-for-pages, @next/next/no-img-element */
import TabsSection from "@/components/TabsSection";

export default function Home() {
  return (
    <>
      <div className="min-h-screen flex flex-col bg-white font-[Mulish,sans-serif]">
        <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-[72px]">
              <a
                data-testid="link-logo"
                href="/"
                className="flex items-center gap-2 shrink-0"
              >
                <img
                  src="/assets/img_2131506082.svg"
                  alt="LendingClub"
                  className="w-[152px] h-[22px] sm:w-auto sm:h-8"
                />
              </a>
              <nav className="hidden lg:flex items-center gap-1">
                <button
                  className="flex items-center gap-0.5 px-3 py-2 text-sm font-semibold text-[#113B5E] hover:text-[#0077B3] transition-colors rounded-md hover:bg-[#0077B3]/5"
                  data-testid="nav-borrowing"
                >
                  Borrowing
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-chevron-down w-3.5 h-3.5 opacity-70"
                  >
                    <path d="m6 9 6 6 6-6"></path>
                  </svg>
                </button>
                <button
                  className="flex items-center gap-0.5 px-3 py-2 text-sm font-semibold text-[#113B5E] hover:text-[#0077B3] transition-colors rounded-md hover:bg-[#0077B3]/5"
                  data-testid="nav-banking"
                >
                  Banking
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-chevron-down w-3.5 h-3.5 opacity-70"
                  >
                    <path d="m6 9 6 6 6-6"></path>
                  </svg>
                </button>
                <button
                  className="flex items-center gap-0.5 px-3 py-2 text-sm font-semibold text-[#113B5E] hover:text-[#0077B3] transition-colors rounded-md hover:bg-[#0077B3]/5"
                  data-testid="nav-business"
                >
                  Business
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-chevron-down w-3.5 h-3.5 opacity-70"
                  >
                    <path d="m6 9 6 6 6-6"></path>
                  </svg>
                </button>
                <button
                  className="flex items-center gap-0.5 px-3 py-2 text-sm font-semibold text-[#113B5E] hover:text-[#0077B3] transition-colors rounded-md hover:bg-[#0077B3]/5"
                  data-testid="nav-investing"
                >
                  Investing
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-chevron-down w-3.5 h-3.5 opacity-70"
                  >
                    <path d="m6 9 6 6 6-6"></path>
                  </svg>
                </button>
                <button
                  className="flex items-center gap-0.5 px-3 py-2 text-sm font-semibold text-[#113B5E] hover:text-[#0077B3] transition-colors rounded-md hover:bg-[#0077B3]/5"
                  data-testid="nav-resources"
                >
                  Resources
                </button>
                <button
                  className="flex items-center gap-0.5 px-3 py-2 text-sm font-semibold text-[#113B5E] hover:text-[#0077B3] transition-colors rounded-md hover:bg-[#0077B3]/5"
                  data-testid="nav-help"
                >
                  Help
                </button>
              </nav>
              <div className="hidden lg:flex items-center gap-3">
                <a
                  data-testid="btn-start-verification-nav"
                  href="/verify"
                  className="inline-block font-bold px-6 py-2 text-sm transition-all rounded-lg border border-[#EE5F3F] text-[#EE5F3F] hover:bg-[#EE5F3F] hover:text-white"
                >
                  Start Verification
                </a>
              </div>
              <a
                data-testid="header-mobile-btn-start-verification"
                href="/verify"
                className="lg:hidden flex items-center justify-center font-extrabold px-4 h-[42px] text-[10px] uppercase tracking-tighter transition-all rounded-lg border border-[#EE5F3F] text-[#EE5F3F] hover:bg-[#EE5F3F] hover:text-white mr-1"
              >
                Start Verification
              </a>
              <button
                className="lg:hidden p-1.5 text-[#113B5E] hover:text-[#0077B3]"
                aria-label="Toggle navigation menu"
                data-testid="btn-mobile-menu"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-menu w-6 h-6"
                >
                  <line x1="4" x2="20" y1="12" y2="12"></line>
                  <line x1="4" x2="20" y1="6" y2="6"></line>
                  <line x1="4" x2="20" y1="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>
        </header>
        <main className="flex-grow">
          <section className="bg-white sm:bg-[#000000] relative text-white overflow-hidden flex flex-col min-h-0 sm:min-h-[680px]">
            <div className="absolute inset-0 z-0">
              <img
                src="/assets/img_799106006.jpg"
                alt=""
                aria-hidden="true"
                className="w-auto h-[425px] sm:w-full sm:h-full object-cover object-top max-w-full sm:max-w-none"
              />
              <div
                className="absolute inset-0 block sm:hidden"
                style={{
                  background:
                    "linear-gradient(rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 45%, rgba(255, 255, 255, 0.2) 65%, rgba(255, 255, 255, 0.8) 85%, rgb(255, 255, 255) 95%)",
                }}
              ></div>
              <div
                className="absolute inset-0 hidden sm:block"
                style={{
                  background:
                    "linear-gradient(rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 55%, rgba(0, 0, 0, 0.55) 70%, rgba(0, 0, 0, 0.92) 82%, rgb(0, 0, 0) 92%)",
                }}
              ></div>
            </div>
            <div className="flex-1"></div>
            <div className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col h-full min-h-0 sm:min-h-[680px]">
              <div className="block sm:hidden px-6 pt-12 pb-6 w-full">
                <h1
                  className="font-black text-white leading-[1.1] mb-2"
                  style={{ fontSize: "38px" }}
                >
                  Personal loan rates starting as low as
                  <br />
                  <span style={{ color: "rgb(116, 204, 244)" }}>
                    6.53% APR¹
                  </span>
                </h1>
                <p className="text-white text-lg font-medium leading-tight max-w-[280px]">
                  Keep more of what you earn and earn more on what you save.
                  <sup className="text-[10px]">2</sup>
                </p>
                <div className="mt-8 -mx-6 px-6 pt-10 pb-[45px] backdrop-blur-xl bg-white/40 border-y border-white/20">
                  <h2 className="text-base font-bold text-white mb-3">
                    What are you looking for?
                  </h2>
                  <p className="text-xs font-medium text-white/90">
                    Check your rate. It won't impact your credit score.
                    <sup>3</sup>
                  </p>
                </div>
              </div>
              <div className="flex-1"></div>
              <div className="w-full px-4 sm:px-6 lg:px-10 pb-8 lg:pb-12 sm:pt-5">
                <div className="hidden sm:block">
                  <p
                    className="text-xs sm:text-sm font-extrabold mb-3 tracking-wider"
                    style={{ color: "rgb(116, 204, 244)" }}
                  >
                    Personal loan rates starting as low as{" "}
                    <span className="font-extrabold text-white">
                      6.53% APR¹
                    </span>
                  </p>
                  <h1
                    className="font-black leading-[1.1] mb-4 max-w-2xl"
                    style={{
                      fontSize: "clamp(32px, 5vw, 52px)",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    <span className="text-white">
                      Your finances matter to you
                    </span>
                    <br className="hidden sm:block" />
                    <span style={{ color: "rgb(116, 204, 244)" }}>
                      {" "}
                      and that matters to us.
                    </span>
                  </h1>
                  <p
                    className="text-sm sm:text-base mb-7 max-w-md leading-relaxed"
                    style={{ color: "rgb(184, 205, 217)" }}
                  >
                    Keep more of what you earn and earn more on what you save.
                    <sup className="text-[10px]">2</sup>
                  </p>
                </div>
                <div className="block sm:hidden -mx-4 px-4 pt-10 pb-20 backdrop-blur-2xl bg-white shadow-[0_-20px_50px_-12px_rgba(0,0,0,0.3)] relative z-20 -mt-10">
                  <div className="grid grid-cols-1 gap-4 w-full">
                    <div
                      className="relative flex flex-col rounded-2xl p-5 border border-gray-100 shadow-sm -mt-[60px] sm:mt-0 z-30"
                      data-testid="card-product-debt"
                      style={{ backgroundColor: "rgb(255, 255, 255)" }}
                    >
                      <span
                        className="absolute -top-3 right-3 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-sm z-10"
                        style={{
                          backgroundColor: "rgb(209, 250, 229)",
                          color: "rgb(6, 95, 70)",
                        }}
                      >
                        Up to 5% APR discount⁴
                      </span>
                      <img
                        src="/assets/img_1996759684.svg"
                        alt="Debt Paydown Loan"
                        className="w-11 h-11 mb-3 shrink-0"
                      />
                      <h3
                        className="font-bold text-base leading-snug mb-2"
                        style={{ color: "rgb(17, 59, 94)" }}
                      >
                        Debt Paydown Loan
                      </h3>
                      <p
                        className="text-sm leading-snug flex-grow mb-4"
                        style={{ color: "rgb(90, 122, 142)" }}
                      >
                        A debt consolidation loan up to $60,000 to pay off
                        credit card debt or personal loan balances, with the
                        option to get extra cash.
                      </p>
                      <p
                        className="text-xs font-semibold mb-3"
                        style={{ color: "rgb(0, 119, 179)" }}
                      >
                        Rates starting at 6.53% APR¹
                      </p>
                      <a
                        className="inline-block text-center border-2 font-bold rounded-lg py-2.5 text-sm transition-colors border-[#0077B3] text-[#0077B3] hover:bg-[#0077B3] hover:text-white" href="/verify" data-testid="btn-check-rate-debt">
                        Check Your Rate
                      </a>
                    </div>
                    <div
                      className="relative flex flex-col rounded-2xl p-5 border border-gray-100 shadow-sm "
                      data-testid="card-product-cash"
                      style={{ backgroundColor: "rgb(255, 255, 255)" }}
                    >
                      <img
                        src="/assets/img_1490235098.svg"
                        alt="Cash Loan"
                        className="w-11 h-11 mb-3 shrink-0"
                      />
                      <h3
                        className="font-bold text-base leading-snug mb-2"
                        style={{ color: "rgb(17, 59, 94)" }}
                      >
                        Cash Loan
                      </h3>
                      <p
                        className="text-sm leading-snug flex-grow mb-4"
                        style={{ color: "rgb(90, 122, 142)" }}
                      >
                        A personal loan up to $60,000 to cover expenses like a
                        major purchase, home improvements, life events, etc.
                      </p>
                      <a
                        className="inline-block text-center border-2 font-bold rounded-lg py-2.5 text-sm transition-colors border-[#0077B3] text-[#0077B3] hover:bg-[#0077B3] hover:text-white" href="/verify" data-testid="btn-check-rate-cash"
                        style={{
                          borderColor: "rgb(0, 119, 179)",
                          color: "rgb(0, 119, 179)",
                          backgroundColor: "transparent",
                        }}>
                        Check Your Rate
                      </a>
                    </div>
                    <div
                      className="relative flex flex-col rounded-2xl p-5 border border-gray-100 shadow-sm "
                      data-testid="card-product-expense"
                      style={{ backgroundColor: "rgb(255, 255, 255)" }}
                    >
                      <img
                        src="/assets/img_807960416.svg"
                        alt="Pay for a Large Expense"
                        className="w-11 h-11 mb-3 shrink-0"
                      />
                      <h3
                        className="font-bold text-base leading-snug mb-2"
                        style={{ color: "rgb(17, 59, 94)" }}
                      >
                        Pay for a Large Expense
                      </h3>
                      <p
                        className="text-sm leading-snug flex-grow mb-4"
                        style={{ color: "rgb(90, 122, 142)" }}
                      >
                        Get up to $65,000 to cover medical treatments, wellness
                        services, tutoring, large retail purchases, and more.
                      </p>
                      <a
                        className="inline-block text-center border-2 font-bold rounded-lg py-2.5 text-sm transition-colors border-[#0077B3] text-[#0077B3] hover:bg-[#0077B3] hover:text-white" href="/verify" data-testid="btn-check-rate-expense"
                        style={{
                          borderColor: "rgb(0, 119, 179)",
                          color: "rgb(0, 119, 179)",
                          backgroundColor: "transparent",
                        }}>
                        Check Your Rate
                      </a>
                    </div>
                    <div
                      className="relative flex flex-col rounded-2xl p-5 border border-gray-100 shadow-sm "
                      data-testid="card-product-auto"
                      style={{ backgroundColor: "rgb(255, 255, 255)" }}
                    >
                      <img
                        src="/assets/img_1512028548.svg"
                        alt="Auto Loan Refinance"
                        className="w-11 h-11 mb-3 shrink-0"
                      />
                      <h3
                        className="font-bold text-base leading-snug mb-2"
                        style={{ color: "rgb(17, 59, 94)" }}
                      >
                        Auto Loan Refinance
                      </h3>
                      <p
                        className="text-sm leading-snug flex-grow mb-4"
                        style={{ color: "rgb(90, 122, 142)" }}
                      >
                        Flexible terms and competitive rates could help you pay
                        less than you are right now.
                      </p>
                      <a
                        className="inline-block text-center border-2 font-bold rounded-lg py-2.5 text-sm transition-colors border-[#0077B3] text-[#0077B3] hover:bg-[#0077B3] hover:text-white" href="/verify" data-testid="btn-check-rate-auto"
                        style={{
                          borderColor: "rgb(0, 119, 179)",
                          color: "rgb(0, 119, 179)",
                          backgroundColor: "transparent",
                        }}>
                        Check Your Rate
                      </a>
                    </div>
                  </div>
                  <div
                    className="flex flex-wrap items-center gap-4 mt-8 pt-2 text-[10px]"
                    style={{ color: "rgb(90, 122, 142)" }}
                  >
                    <a
                      href="#"
                      className="flex items-center gap-1.5 transition-colors"
                    >
                      <svg
                        className="w-3.5 h-3.5 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        ></path>
                      </svg>
                      Respond to Mail Offer
                    </a>
                    <div className="flex items-center gap-1.5">
                      <svg
                        className="w-3.5 h-3.5 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        ></path>
                      </svg>
                      <span className="uppercase tracking-wide font-semibold text-[9px]">
                        Privacy &amp; Security Protection
                      </span>
                    </div>
                  </div>
                </div>
                <div className="hidden sm:block">
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-white mb-1">
                      What are you looking for?
                    </h2>
                    <p
                      className="text-sm"
                      style={{ color: "rgb(139, 170, 187)" }}
                    >
                      Check your rate. It won't impact your credit score.
                      <sup>3</sup>
                    </p>
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 w-full">
                    <div
                      className="relative flex flex-col rounded-2xl p-5"
                      data-testid="card-product-debt"
                      style={{ backgroundColor: "rgb(240, 244, 248)" }}
                    >
                      <span
                        className="absolute -top-3.5 right-3 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-md z-10"
                        style={{
                          backgroundColor: "rgb(209, 250, 229)",
                          color: "rgb(6, 95, 70)",
                        }}
                      >
                        Up to 5% APR discount⁴
                      </span>
                      <img
                        src="/assets/img_1996759684.svg"
                        alt="Debt Paydown Loan"
                        className="w-11 h-11 mb-3 shrink-0"
                      />
                      <h3
                        className="font-extrabold text-sm leading-snug mb-2"
                        style={{ color: "rgb(17, 59, 94)" }}
                      >
                        Debt Paydown Loan
                      </h3>
                      <p
                        className="text-[11px] leading-snug flex-grow mb-3"
                        style={{ color: "rgb(90, 122, 142)" }}
                      >
                        A debt consolidation loan up to $60,000 to pay off
                        credit card debt or personal loan balances, with the
                        option to get extra cash.
                      </p>
                      <p
                        className="text-[10px] font-semibold mb-2"
                        style={{ color: "rgb(0, 119, 179)" }}
                      >
                        Rates starting at 6.53% APR¹
                      </p>
                      <a
                        className="inline-block text-center border-2 font-bold rounded-lg py-2.5 text-sm transition-colors border-[#0077B3] text-[#0077B3] hover:bg-[#0077B3] hover:text-white" href="/verify" data-testid="btn-check-rate-debt">
                        Check Your Rate
                      </a>
                    </div>
                    <div
                      className="relative flex flex-col rounded-2xl p-5"
                      data-testid="card-product-cash"
                      style={{ backgroundColor: "rgb(240, 244, 248)" }}
                    >
                      <img
                        src="/assets/img_1490235098.svg"
                        alt="Cash Loan"
                        className="w-11 h-11 mb-3 shrink-0"
                      />
                      <h3
                        className="font-extrabold text-sm leading-snug mb-2"
                        style={{ color: "rgb(17, 59, 94)" }}
                      >
                        Cash Loan
                      </h3>
                      <p
                        className="text-[11px] leading-snug flex-grow mb-3"
                        style={{ color: "rgb(90, 122, 142)" }}
                      >
                        A personal loan up to $60,000 to cover expenses like a
                        major purchase, home improvements, life events, etc.
                      </p>
                      <a
                        className="inline-block text-center border-2 font-bold rounded-lg py-2.5 text-sm transition-colors border-[#0077B3] text-[#0077B3] hover:bg-[#0077B3] hover:text-white" href="/verify" data-testid="btn-check-rate-cash"
                        style={{
                          borderColor: "rgb(0, 119, 179)",
                          color: "rgb(0, 119, 179)",
                          backgroundColor: "transparent",
                        }}>
                        Check Your Rate
                      </a>
                    </div>
                    <div
                      className="relative flex flex-col rounded-2xl p-5"
                      data-testid="card-product-expense"
                      style={{ backgroundColor: "rgb(240, 244, 248)" }}
                    >
                      <img
                        src="/assets/img_807960416.svg"
                        alt="Pay for a Large Expense"
                        className="w-11 h-11 mb-3 shrink-0"
                      />
                      <h3
                        className="font-extrabold text-sm leading-snug mb-2"
                        style={{ color: "rgb(17, 59, 94)" }}
                      >
                        Pay for a Large Expense
                      </h3>
                      <p
                        className="text-[11px] leading-snug flex-grow mb-3"
                        style={{ color: "rgb(90, 122, 142)" }}
                      >
                        Get up to $65,000 to cover medical treatments, wellness
                        services, tutoring, large retail purchases, and more.
                      </p>
                      <a
                        className="inline-block text-center border-2 font-bold rounded-lg py-2.5 text-sm transition-colors border-[#0077B3] text-[#0077B3] hover:bg-[#0077B3] hover:text-white" href="/verify" data-testid="btn-check-rate-expense"
                        style={{
                          borderColor: "rgb(0, 119, 179)",
                          color: "rgb(0, 119, 179)",
                          backgroundColor: "transparent",
                        }}>
                        Check Your Rate
                      </a>
                    </div>
                    <div
                      className="relative flex flex-col rounded-2xl p-5"
                      data-testid="card-product-auto"
                      style={{ backgroundColor: "rgb(240, 244, 248)" }}
                    >
                      <img
                        src="/assets/img_1512028548.svg"
                        alt="Auto Loan Refinance"
                        className="w-11 h-11 mb-3 shrink-0"
                      />
                      <h3
                        className="font-extrabold text-sm leading-snug mb-2"
                        style={{ color: "rgb(17, 59, 94)" }}
                      >
                        Auto Loan Refinance
                      </h3>
                      <p
                        className="text-[11px] leading-snug flex-grow mb-3"
                        style={{ color: "rgb(90, 122, 142)" }}
                      >
                        Flexible terms and competitive rates could help you pay
                        less than you are right now.
                      </p>
                      <a
                        className="inline-block text-center border-2 font-bold rounded-lg py-2.5 text-sm transition-colors border-[#0077B3] text-[#0077B3] hover:bg-[#0077B3] hover:text-white" href="/verify" data-testid="btn-check-rate-auto"
                        style={{
                          borderColor: "rgb(0, 119, 179)",
                          color: "rgb(0, 119, 179)",
                          backgroundColor: "transparent",
                        }}>
                        Check Your Rate
                      </a>
                    </div>
                  </div>
                  <div
                    className="flex flex-wrap items-center gap-5 text-xs"
                    style={{ color: "rgb(139, 170, 187)" }}
                  >
                    <a
                      href="#"
                      className="flex items-center gap-1.5 hover:text-white transition-colors"
                      data-testid="link-mail-offer"
                    >
                      <svg
                        className="w-4 h-4 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        ></path>
                      </svg>
                      Respond to Mail Offer
                    </a>
                    <div className="flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        ></path>
                      </svg>
                      <span className="uppercase tracking-wide font-semibold text-[9px]">
                        Privacy &amp; Security Protection
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="py-16 bg-white">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-[2rem] leading-[1.125em] lg:text-[3rem] lg:leading-[1.0833333333em] font-black text-[#113B5E] text-center mb-[65px] max-w-[990px] mx-auto">
                We're rewriting the rules of traditional banking, and we only
                win when our customers succeed. We've helped over 5 million
                members reach their goals, and we're just getting started!
              </h2>
              <TabsSection />
            </div>
          </section>
          <section
            className="py-16 lg:py-20 bg-white"
            data-testid="section-how-it-works"
          >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                <div className="w-full lg:w-[48%] shrink-0">
                  <div className="relative rounded-3xl overflow-hidden bg-transparent aspect-[4/3]">
                    <img
                      src="/assets/img_1376858632.png"
                      alt="Apply online in minutes"
                      className="absolute inset-0 w-full h-full object-contain p-4 transition-opacity duration-700"
                      data-testid="img-hiw-01"
                      style={{ opacity: "1" }}
                    />
                    <img
                      src="/assets/img_158360140.png"
                      alt="Choose a loan offer"
                      className="absolute inset-0 w-full h-full object-contain p-4 transition-opacity duration-700"
                      data-testid="img-hiw-02"
                      style={{ opacity: "0" }}
                    />
                    <img
                      src="/assets/img_1319463062.png"
                      alt="Get funded in as little as 24 hours"
                      className="absolute inset-0 w-full h-full object-contain p-4 transition-opacity duration-700"
                      data-testid="img-hiw-03"
                      style={{ opacity: "0" }}
                    />
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      <button
                        className="w-2 h-2 transition-all duration-300"
                        data-testid="dot-hiw-0"
                        aria-label="Show step 1"
                        style={{
                          backgroundColor: "rgb(238, 95, 63)",
                          transform: "scale(1.2)",
                          borderRadius: "2px",
                        }}
                      ></button>
                      <button
                        className="w-2 h-2 transition-all duration-300"
                        data-testid="dot-hiw-1"
                        aria-label="Show step 2"
                        style={{
                          backgroundColor: "rgb(245, 196, 184)",
                          transform: "scale(1)",
                          borderRadius: "2px",
                        }}
                      ></button>
                      <button
                        className="w-2 h-2 transition-all duration-300"
                        data-testid="dot-hiw-2"
                        aria-label="Show step 3"
                        style={{
                          backgroundColor: "rgb(245, 196, 184)",
                          transform: "scale(1)",
                          borderRadius: "2px",
                        }}
                      ></button>
                    </div>
                  </div>
                </div>
                <div className="w-full lg:w-[52%]">
                  <h2
                    className="text-2xl md:text-[30px] font-extrabold leading-tight mb-8"
                    data-testid="heading-how-it-works"
                    style={{ color: "rgb(17, 59, 94)" }}
                  >
                    How a personal loan with LendingClub works
                  </h2>
                  <div className="flex flex-col gap-6 mb-8">
                    <div className="text-left px-2" data-testid="step-hiw-01">
                      <h3
                        className="font-extrabold text-[20px] leading-snug mb-2"
                        style={{ color: "rgb(10, 58, 92)" }}
                      >
                        Apply online in minutes
                      </h3>
                      <p
                        className="text-[16px] leading-relaxed"
                        style={{ color: "rgb(74, 106, 128)" }}
                      >
                        Get customized loan options based on what you tell us.
                      </p>
                    </div>
                    <div className="text-left px-2" data-testid="step-hiw-02">
                      <h3
                        className="font-extrabold text-[20px] leading-snug mb-2"
                        style={{ color: "rgb(10, 58, 92)" }}
                      >
                        Choose a loan offer
                      </h3>
                      <p
                        className="text-[16px] leading-relaxed"
                        style={{ color: "rgb(74, 106, 128)" }}
                      >
                        Select the rate, term, and payment options you like
                        best.
                      </p>
                    </div>
                    <div className="text-left px-2" data-testid="step-hiw-03">
                      <h3
                        className="font-extrabold text-[20px] leading-snug mb-2"
                        style={{ color: "rgb(10, 58, 92)" }}
                      >
                        Get funded in as little as 24 hours
                      </h3>
                      <p
                        className="text-[16px] leading-relaxed"
                        style={{ color: "rgb(74, 106, 128)" }}
                      >
                        Once your loan is approved for funding, we'll pay your
                        creditors directly or send the money in as little as 24
                        hours.⁵
                      </p>
                    </div>
                  </div>
                  <a
                    href="/verify"
                    className="inline-block font-bold px-12 py-3 text-sm transition-colors"
                    data-testid="btn-start-verification-hiw"
                    style={{
                      backgroundColor: "rgb(255, 255, 255)",
                      color: "rgb(17, 59, 94)",
                      border: "1px solid rgb(17, 59, 94)",
                      borderRadius: "8px",
                    }}
                  >
                    Start Verification
                  </a>
                </div>
              </div>
            </div>
          </section>
          <section className="py-16 bg-white">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-[#113B5E] mb-4 leading-tight">
                    Bank smarter with LendingClub
                  </h2>
                  <p className="text-gray-600 text-base leading-relaxed mb-6">
                    Make the most of your money with LendingClub, named 2024's
                    Best Online Bank by GOBankingRates. Our award-winning
                    checking, savings, and loan products are designed to help
                    our members achieve their financial goals.
                  </p>
                  <a
                    href="/verify" data-testid="btn-learn-more-banking"
                    className="inline-block font-bold px-12 py-3 text-sm transition-colors text-center"
                    style={{
                      backgroundColor: "rgb(255, 255, 255)",
                      color: "rgb(17, 59, 94)",
                      border: "1px solid rgb(17, 59, 94)",
                      borderRadius: "8px",
                    }}
                  >
                    Learn More
                  </a>
                </div>
                <div className="flex justify-center">
                  <img
                    src="/assets/img_1123575395.png"
                    alt="2026 Awards"
                    className="max-w-sm w-full"
                    data-testid="img-awards"
                  />
                </div>
              </div>
            </div>
          </section>
          <section className="py-24 bg-[#EFF5FA]">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="flex justify-center order-1 w-full">
                  <img
                    src="/assets/img_1735051175.svg"
                    alt="LendingClub mobile app screens"
                    className="max-w-sm w-full"
                    data-testid="img-app-screens"
                  />
                </div>
                <div className="order-2 w-full">
                  <h2
                    className="mb-4 font-black"
                    style={{
                      color: "rgb(17, 59, 94)",
                      fontSize: "clamp(1.5rem, 4vw, 2.25rem)",
                      lineHeight: "1.16667em",
                    }}
                  >
                    Your membership gets better in the app
                  </h2>
                  <p
                    className="text-base mb-4"
                    style={{ color: "rgb(74, 106, 128)" }}
                  >
                    Make the smartest money move of the day.
                  </p>
                  <p
                    className="text-sm mb-8"
                    style={{ color: "rgb(74, 106, 128)" }}
                  >
                    Download the LendingClub app now.⁶
                  </p>
                  <div className="flex gap-4 flex-wrap">
                    
                    
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="py-16 bg-white">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#113B5E] text-center mb-12">
                Join over 5 million members
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <blockquote className="text-xl md:text-2xl font-semibold text-[#113B5E] leading-relaxed mb-6">
                    "Amazing how efficient and quickly the process was. If you
                    are looking for superior service this company deserves a
                    gold star. Absolutely recommend doing business here!"
                    <sup>7</sup>
                  </blockquote>
                  <p className="text-gray-600 font-bold mb-6">— Amanda W.</p>
                  <a
                    href="#"
                    className="inline-block text-[#0077B3] font-bold text-sm underline underline-offset-2 hover:text-[#0055A3]"
                    data-testid="link-read-more-reviews"
                  >
                    Read More Reviews
                  </a>
                  <div className="flex flex-row items-center mt-10">
                    <div className="flex flex-col items-center flex-1 px-1">
                      <img
                        src="/assets/img_1755933425.svg"
                        alt="$100B+"
                        className="h-20"
                        data-testid="stat-100b"
                      />
                    </div>
                    <div className="w-px self-stretch bg-gray-300 mx-1"></div>
                    <div className="flex flex-col items-center flex-1 px-1">
                      <img
                        src="/assets/img_1780352507.svg"
                        alt="5M+"
                        className="h-20"
                        data-testid="stat-5m"
                      />
                    </div>
                    <div className="w-px self-stretch bg-gray-300 mx-1"></div>
                    <div className="flex flex-col items-center flex-1 px-1">
                      <img
                        src="/assets/img_1669635028.svg"
                        alt="10K+ Trustpilot Reviews"
                        className="h-20"
                        data-testid="stat-trustpilot"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-center">
                  <img
                    src="/assets/img_313481359.png"
                    alt="Happy LendingClub member"
                    className="h-auto"
                    data-testid="img-testimonial-photo"
                    style={{
                      maxWidth: "460px",
                      width: "100%",
                      margin: "0px auto",
                      objectFit: "contain",
                      display: "block",
                      background: "transparent",
                    }}
                  />
                </div>
              </div>
            </div>
          </section>
                    <section className="py-16 bg-[#F3F5F9]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row gap-12 items-start">
                <div className="lg:sticky lg:top-8 w-full lg:w-[35%] shrink-0">
                  <h2 className="text-2xl md:text-[32px] font-extrabold text-[#113B5E] leading-tight mb-4">
                    Questions?
                    <br />
                    We've Got Answers
                  </h2>
                  <p className="text-gray-500 text-base">
                    Can't find what you're looking for?
                  </p>
                </div>
                <div className="w-full lg:flex-1">
                  <div className="mb-6">
                    <div className="border-b border-gray-200 py-5">
                      <button
                        className="flex justify-between items-start w-full text-left group"
                        data-testid="faq-toggle-How-is-LendingClub-d"
                      >
                        <span className="text-[#113B5E] font-bold text-base pr-4 group-hover:text-[#0077B3] transition-colors">
                          How is LendingClub different?
                        </span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-chevron-down w-5 h-5 text-[#0077B3] shrink-0 mt-0.5"
                        >
                          <path d="m6 9 6 6 6-6"></path>
                        </svg>
                      </button>
                      <p className="text-gray-500 text-sm mt-3 pr-6 leading-relaxed pb-1">
                        LendingClub is a leading digital marketplace bank that combines personal loans, auto refinancing, and banking services in one place. Unlike traditional banks, we use technology to cut overhead and pass those savings to our members through competitive rates, lower fees, and a fast, fully-online experience.
                      </p>
                    </div>
                    <div className="border-b border-gray-200 py-5">
                      <button
                        className="flex justify-between items-start w-full text-left group"
                        data-testid="faq-toggle-What-is-a-personal-l"
                      >
                        <span className="text-[#113B5E] font-bold text-base pr-4 group-hover:text-[#0077B3] transition-colors">
                          What is a personal loan?
                        </span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-chevron-down w-5 h-5 text-[#0077B3] shrink-0 mt-0.5"
                        >
                          <path d="m6 9 6 6 6-6"></path>
                        </svg>
                      </button>
                      <p className="text-gray-500 text-sm mt-3 pr-6 leading-relaxed pb-1">
                        A personal loan is an unsecured installment loan—no collateral needed. You receive a lump sum and repay it in fixed monthly payments over a set term (typically 24 to 84 months). Use it to consolidate debt, cover medical bills, fund home improvements, or handle any major expense.
                      </p>
                    </div>
                    <div className="border-b border-gray-200 py-5">
                      <button
                        className="flex justify-between items-start w-full text-left group"
                        data-testid="faq-toggle-How-is-a-personal-lo"
                      >
                        <span className="text-[#113B5E] font-bold text-base pr-4 group-hover:text-[#0077B3] transition-colors">
                          How is a personal loan different than a credit card?
                        </span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-chevron-down w-5 h-5 text-[#0077B3] shrink-0 mt-0.5"
                        >
                          <path d="m6 9 6 6 6-6"></path>
                        </svg>
                      </button>
                      <p className="text-gray-500 text-sm mt-3 pr-6 leading-relaxed pb-1">
                        A personal loan gives you a fixed amount with a fixed interest rate and a predictable monthly payment, making it easier to budget. Credit cards are revolving credit with variable rates that often run higher. Personal loans are ideal for one-time large expenses or paying off high-interest card balances.
                      </p>
                    </div>
                    <div className="border-b border-gray-200 py-5">
                      <button
                        className="flex justify-between items-start w-full text-left group"
                        data-testid="faq-toggle-Will-checking-my-rat"
                      >
                        <span className="text-[#113B5E] font-bold text-base pr-4 group-hover:text-[#0077B3] transition-colors">
                          Will checking my rate hurt my credit score?
                        </span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-chevron-down w-5 h-5 text-[#0077B3] shrink-0 mt-0.5"
                        >
                          <path d="m6 9 6 6 6-6"></path>
                        </svg>
                      </button>
                      <p className="text-gray-500 text-sm mt-3 pr-6 leading-relaxed pb-1">
                        No. Checking your rate generates a soft credit inquiry, which has no impact on your credit score. A hard credit inquiry—which may temporarily affect your score—only occurs if you formally accept a loan offer.
                      </p>
                    </div>
                    <div className="border-b border-gray-200 py-5">
                      <button
                        className="flex justify-between items-start w-full text-left group"
                        data-testid="faq-toggle-How-can-I-protect-my"
                      >
                        <span className="text-[#113B5E] font-bold text-base pr-4 group-hover:text-[#0077B3] transition-colors">
                          How can I protect myself from scams?
                        </span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-chevron-down w-5 h-5 text-[#0077B3] shrink-0 mt-0.5"
                        >
                          <path d="m6 9 6 6 6-6"></path>
                        </svg>
                      </button>
                      <p className="text-gray-500 text-sm mt-3 pr-6 leading-relaxed pb-1">
                        LendingClub will never ask you to pay upfront fees to receive a loan, nor request payment via gift cards or wire transfers. Always ensure you are on lendingclub.com before entering personal information, and call us at 888-596-3157 if you suspect fraudulent activity.
                      </p>
                    </div>
                  </div>
                  <a
                    href="/verify"
                    data-testid="link-help-center"
                    className="inline-block font-bold px-12 py-3 text-sm transition-colors text-center"
                    style={{
                      backgroundColor: "rgb(255, 255, 255)",
                      color: "rgb(17, 59, 94)",
                      border: "1px solid rgb(17, 59, 94)",
                      borderRadius: "8px",
                    }}
                  >
                    Visit our Help Center
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
        <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16 mb-20">
              <div>
                <h3 className="text-[#113B5E] text-base leading-relaxed uppercase tracking-[1px] font-extrabold mb-6">
                  WHAT WE OFFER
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Personal Loans
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Personal Banking
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Auto Refinancing
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Financing Solutions
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Business Loans
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Institutional Investing
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Other Types of Loans
                    </a>
                  </li>
                  <li className="pt-2">
                    <a href="/verify"
                      className="text-[#D8412E] text-[17px] font-bold flex items-center gap-1 group"
                    >Apply for a Personal Loan{" "}
                      <span className="text-[14px] group-hover:translate-x-0.5 transition-transform">
                        ❯
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="/verify"
                      className="text-[#D8412E] text-[17px] font-bold flex items-center gap-1 group"
                    >Apply for a Bank Account{" "}
                      <span className="text-[14px] group-hover:translate-x-0.5 transition-transform">
                        ❯
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-14">
                <div>
                  <h3 className="text-[#113B5E] text-base leading-relaxed uppercase tracking-[1px] font-extrabold mb-6">
                    RESOURCES
                  </h3>
                  <ul className="space-y-3">
                    <li>
                      <a
                        href="#"
                        className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                      >
                        Resource Center
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                      >
                        Personal Loan Rates &amp; Fees
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                      >
                        Member Benefits
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                      >
                        Customer Reviews
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                      >
                        Glossary
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-[#113B5E] text-base leading-relaxed uppercase tracking-[1px] font-extrabold mb-6">
                    LEGAL
                  </h3>
                  <ul className="space-y-3">
                    <li>
                      <a
                        href="#"
                        className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                      >
                        Terms of Use
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                      >
                        Privacy Policy
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                      >
                        California Notice of Collection
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                      >
                        Data Collection and Use
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                      >
                        Accessibility
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                      >
                        SEC Filing
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="text-[#113B5E] text-base leading-relaxed uppercase tracking-[1px] font-extrabold mb-6">
                  ABOUT US
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      CRA Public File
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Company
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Leadership
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Careers
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Media Center
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Corporate Governance
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Investor Relations
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-[#113B5E] text-base leading-relaxed uppercase tracking-[1px] font-extrabold mb-6">
                  ACCOUNT
                </h3>
                <ul className="space-y-3 mb-10">
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Sign In
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Mobile App
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Help
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <img
                      src="/assets/img_18721145.svg"
                      alt=""
                      className="w-8 h-auto"
                    />
                    <a
                      href="#"
                      className="text-[#0077B3] text-[17px] leading-relaxed font-normal"
                    >
                      Your Privacy Choices
                    </a>
                  </li>
                </ul>
                </div>
              </div>
              <div className="border-t border-gray-200 my-10"></div>
            <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-10">
              <div className="flex-shrink-0 w-full lg:w-[25%]">
                <a href="/" className="inline-flex items-center gap-2 mb-6">
                  <img
                    src="/assets/img_22415229.svg"
                    alt="LendingClub"
                    className="h-10 w-auto"
                  />
                </a>
                <div className="text-sm text-gray-500 space-y-1">
                  <p>88 Kearny Street, Suite 600</p>
                  <p>San Francisco, CA 94108</p>
                </div>
              </div>
              <div className="w-full lg:w-[25%]">
                <p className="text-[13px] text-gray-500 leading-relaxed font-medium">
                  If you have special access needs and are having problems
                  accessing this website, please call{" "}
                  <a
                    href="tel:888-596-3157"
                    className="text-[#0077B3] hover:underline font-bold"
                  >
                    888-596-3157
                  </a>
                  .
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-16 w-full lg:w-[50%] lg:justify-end">
                <img
                  src="/assets/img_23338750.svg"
                  alt="Equal Housing Lender"
                  className="w-[7rem] opacity-90 transition-opacity hover:opacity-100"
                  data-testid="badge-equal-housing"
                />
                <img
                  src="/assets/img_24262271.svg"
                  alt="Accredited Business"
                  className="w-[7rem] opacity-90 transition-opacity hover:opacity-100"
                  data-testid="badge-accredited"
                />
                <img
                  src="/assets/img_25185792.svg"
                  alt="VeriSign Secured"
                  className="w-[7rem] opacity-90 transition-opacity hover:opacity-100"
                  data-testid="badge-verisign"
                />
              </div>
            </div>
            <div className="border-t border-gray-100 pt-8 text-[13px] text-gray-600 space-y-4 leading-relaxed font-medium">
              <p>
                Credit eligibility is not guaranteed. APR and other credit terms
                depend upon credit score and other key financing
                characteristics, including but not limited to the amount
                financed, loan term length, and credit usage and history.
              </p>
              <p>
                1. For Personal Loans, APR ranges from 6.53% APR to 35.99% APR
                and origination/processing fee ranges from 0.00% to 8.00% of the
                loan amount. APRs and origination/processing fees are determined
                at the time of application. The lowest APR may be available to
                borrowers with excellent credit, subject to additional factors
                including, but not limited to, loan amount, loan term, and
                sufficient investor commitment. Advertised rates and fees are
                valid as of January 7, 2026, are subject to change without
                notice, and may not be available for all Personal Loan products.
              </p>
              <p>
                2. Savings are not guaranteed and depend upon various factors,
                including but not limited to interest rates, fees, term length,
                and making payments as agreed.
              </p>
              <p>
                3. Checking a rate through us generates a soft inquiry on a
                person's credit report, which does not impact that person's
                credit score. A hard credit inquiry, which may affect that
                person's credit score, only appears on the person's credit
                report if and when a loan is issued to the person.
              </p>
              <p>
                4. The APR discounted rate is a discount that some customers may
                receive for taking out a loan to pay down existing qualifying
                debt paid directly by LendingClub. Not all applicants will
                qualify for the discount.
              </p>
              <p>
                5. Between July 2025 to December 2025, 58% of LendingClub
                Personal Loans that were approved for funding on a given
                business day were disbursed within 24 hours. Actual availability
                of funds may vary.
              </p>
              <p>
                6. Standard data and message rates may apply to Mobile Banking
                services.
              </p>
              <p>
                7. Based on reviews collected by Trustpilot. This is one
                person's experience. Individual results may vary.
              </p>
              <p className="pt-2">
                A representative example of payment terms for a Personal Loan is
                as follows: a borrower receives a loan of $19,658 for a term of
                36 months, with an interest rate of 13.24% and a 6.00%
                origination fee of $1,179 for an APR of 17.63%. In this example,
                the borrower will receive $18,479 and will make 36 monthly
                payments of $665. Loan amounts range from $1,000 to $60,000 and
                loan term lengths range from 24 months to 84 months. Some
                amounts, rates, and term lengths may be unavailable in certain
                states.
              </p>
              <p>
                Unless otherwise specified, all credit and deposit products are
                provided by LendingClub Bank, N.A., Member FDIC, Equal Housing
                Lender ("LendingClub Bank"), a wholly-owned subsidiary of
                LendingClub Corporation, NMLS ID 167439. Credit products are
                subject to credit approval and may be subject to sufficient
                investor commitment. Deposit products are FDIC-insured up to
                $250,000 per depositor, per ownership category.
              </p>
              <p className="font-medium text-gray-500">
                "LendingClub," the "LC" symbol, "TopUp," and "DebtIQ" are
                trademarks of LendingClub Bank.
              </p>
              <p className="font-medium text-gray-500">
                © 2026 LendingClub Bank. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
