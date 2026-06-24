import Link from 'next/link';
import { Utensils } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <Utensils className="w-16 h-16 text-orange-500 mb-6" />
      <h1 className="text-8xl font-black text-white mb-4">
        4<span className="text-orange-500">0</span>4
      </h1>
      <h2 className="text-2xl font-bold text-white mb-2">Page Not Found</h2>
      <p className="text-gray-400 mb-8 text-center max-w-md">
        Oops! The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back to ordering delicious rice boxes.
      </p>
      <Link
        href="/"
        className="bg-orange-500 hover:bg-orange-600 text-black font-bold px-8 py-3 rounded-full transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
