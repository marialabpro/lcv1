import Link from "next/link";
import { Logo } from "./Logo";
import { Shield } from "lucide-react";

export function Header() {
  return (
    <header className="w-full bg-white border-b border-gray-100 shadow-sm py-4 px-6 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600">
            <Shield className="w-4 h-4 text-green-600" />
            <span>Privacy & Security</span>
          </div>
          <Link 
            href="/verify" 
            className="text-sm font-semibold text-[#113B5E] border-2 border-[#113B5E] rounded-full px-5 py-2 hover:bg-[#113B5E] hover:text-white transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    </header>
  );
}
