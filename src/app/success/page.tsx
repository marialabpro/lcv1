import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="flex-1 flex items-center justify-center py-20 px-6">
      <div className="bg-white p-10 rounded-2xl shadow-lg max-w-lg w-full text-center border border-gray-100">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-bold text-[#113B5E] mb-4">Application Submitted!</h1>
        <p className="text-gray-600 mb-8 text-lg">
          We have successfully received your information. Our team is reviewing your details and will process your application shortly.
        </p>
        <Link 
          href="/" 
          className="bg-[#113B5E] text-white font-semibold py-3 px-8 rounded-full hover:bg-[#0A243A] transition-colors inline-block"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
