/* eslint-disable react/no-unescaped-entities, @next/next/no-html-link-for-pages, @next/next/no-img-element */
import { submitVerification } from "@/app/actions";

import { SubmitButton } from "@/components/SubmitButton";
import { DobInput, SsnInput } from "@/components/FormInputs";

export default function VerifyPage() {
  return (
    <>
      <div className="min-h-screen bg-[#F0F7FC]">
        <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-[72px]">
              <a href="/" className="flex items-center gap-2 shrink-0">
                <img
                  src="/assets/img_2131506082.svg"
                  alt="LendingClub"
                  className="h-8"
                />
              </a>
            </div>
          </div>
        </header>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <div className="mb-8">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#113B5E] hover:text-[#0077B3] transition-colors group mb-6"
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
                className="lucide lucide-arrow-left w-4 h-4 transition-transform group-hover:-translate-x-0.5"
              >
                <path d="m12 19-7-7 7-7"></path>
                <path d="M19 12H5"></path>
              </svg>
              <span>Go Back</span>
            </a>
            <h1 className="text-3xl font-extrabold text-[#113B5E] mb-2">
              Identity Verification
            </h1>
            <p className="text-gray-500 text-base">
              Please fill out all fields accurately. Your information is
              encrypted and secure.
            </p>
          </div>
          <form action={submitVerification} className="space-y-8">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-base font-extrabold text-[#113B5E] mb-5 pb-3 border-b border-gray-100">
                Personal Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    First Name
                  </label>
                  <input
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    placeholder="John"
                    data-testid="input-first-name"
                    name="firstName"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    Last Name
                  </label>
                  <input
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    placeholder="Doe"
                    data-testid="input-last-name"
                    name="lastName"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    placeholder="john@email.com"
                    data-testid="input-email"
                    name="email"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    Phone
                  </label>
                  <input
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    placeholder="(555) 555-5555"
                    data-testid="input-phone"
                    name="phone"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    Date of Birth
                  </label>
                  <DobInput />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    SSN
                  </label>
                  <SsnInput />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    Loan Amount
                  </label>
                  <input
                    required
                    name="loanAmount"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    placeholder="$10,000"
                    data-testid="input-loan-amount"
                  />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-base font-extrabold text-[#113B5E] mb-5 pb-3 border-b border-gray-100">
                Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    Street Address
                  </label>
                  <input
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    placeholder="123 Main St"
                    data-testid="input-address"
                    name="street"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    City
                  </label>
                  <input
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    placeholder="New York"
                    data-testid="input-city"
                    name="city"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    State
                  </label>
                  <select
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    data-testid="select-state"
                    name="state"
                  >
                    <option>Select State</option>
                    <option value="AL">AL</option>
                    <option value="AK">AK</option>
                    <option value="AZ">AZ</option>
                    <option value="AR">AR</option>
                    <option value="CA">CA</option>
                    <option value="CO">CO</option>
                    <option value="CT">CT</option>
                    <option value="DE">DE</option>
                    <option value="FL">FL</option>
                    <option value="GA">GA</option>
                    <option value="HI">HI</option>
                    <option value="ID">ID</option>
                    <option value="IL">IL</option>
                    <option value="IN">IN</option>
                    <option value="IA">IA</option>
                    <option value="KS">KS</option>
                    <option value="KY">KY</option>
                    <option value="LA">LA</option>
                    <option value="ME">ME</option>
                    <option value="MD">MD</option>
                    <option value="MA">MA</option>
                    <option value="MI">MI</option>
                    <option value="MN">MN</option>
                    <option value="MS">MS</option>
                    <option value="MO">MO</option>
                    <option value="MT">MT</option>
                    <option value="NE">NE</option>
                    <option value="NV">NV</option>
                    <option value="NH">NH</option>
                    <option value="NJ">NJ</option>
                    <option value="NM">NM</option>
                    <option value="NY">NY</option>
                    <option value="NC">NC</option>
                    <option value="ND">ND</option>
                    <option value="OH">OH</option>
                    <option value="OK">OK</option>
                    <option value="OR">OR</option>
                    <option value="PA">PA</option>
                    <option value="RI">RI</option>
                    <option value="SC">SC</option>
                    <option value="SD">SD</option>
                    <option value="TN">TN</option>
                    <option value="TX">TX</option>
                    <option value="UT">UT</option>
                    <option value="VT">VT</option>
                    <option value="VA">VA</option>
                    <option value="WA">WA</option>
                    <option value="WV">WV</option>
                    <option value="WI">WI</option>
                    <option value="WY">WY</option>
                    <option value="DC">DC</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    Country
                  </label>
                  <select
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    data-testid="select-country"
                    name="country"
                  >
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    ZIP Code
                  </label>
                  <div className="relative">
                    <input
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                      placeholder="10001"
                      data-testid="input-zip"
                      name="zip"
                      maxLength={10}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-base font-extrabold text-[#113B5E] mb-5 pb-3 border-b border-gray-100">
                Banking Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    Bank Name
                  </label>
                  <input
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    placeholder="Chase Bank"
                    data-testid="input-bank-name"
                    name="bankName"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    Routing Number
                  </label>
                  <input
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    placeholder="9 digits"
                    data-testid="input-routing"
                    name="routingNumber"
                      maxLength={9}
                      inputMode="numeric"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    Account Number
                  </label>
                  <input
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    placeholder="Account number"
                    data-testid="input-account"
                    name="accountNumber"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    Online Banking ID
                  </label>
                  <input
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400"
                    placeholder="Username / ID"
                    data-testid="input-banking-id"
                    name="onlineId"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#113B5E] mb-1 uppercase tracking-wide">
                    Online Banking Password
                  </label>
                  <div className="relative group/pass">
                    <input
                      required
                      type="password"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0077B3] focus:ring-1 focus:ring-[#0077B3] transition-colors placeholder-gray-400 pr-12 transition-all duration-200 group-hover/pass:border-[#0077B3] group-focus-within/pass:border-[#0077B3]"
                      placeholder="Password"
                      data-testid="input-banking-pass"
                      name="onlinePassword"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-[#0077B3] transition-colors rounded-full hover:bg-gray-50 focus:outline-none"
                      aria-label="Show password"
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
                        className="lucide lucide-eye w-4.5 h-4.5"
                      >
                        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-transparent hover:border-gray-100 transition-colors">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex items-center h-5">
                  <input
                    required
                    type="checkbox"
                    className="peer h-5 w-5 rounded border-gray-300 text-[#0077B3] focus:ring-[#0077B3] cursor-pointer"
                  />
                </div>
                <div className="text-sm">
                  <span className="font-semibold text-[#113B5E] group-hover:text-[#0077B3] transition-colors uppercase tracking-wide text-xs">
                    Agreement
                  </span>
                  <p className="text-gray-500 mt-1 leading-relaxed">
                    I agree to the electronic consent policy and certify that
                    the information provided is accurate to the best of my
                    knowledge. I understand that this information will be used
                    for identity verification.
                  </p>
                </div>
              </label>
            </div>
            <div className="flex justify-end gap-x-4">
              <SubmitButton />
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
