import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider } from '@/lib/auth-context';
import { CartProvider } from '@/lib/cart-context';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'RICE BOX - Taste the Magic of Rice',
  description: 'Lahore\'s premium rice delivery brand. Fresh homemade rice dishes delivered to your doorstep.',
  openGraph: {
    title: 'RICE BOX - Taste the Magic of Rice',
    description: 'Lahore\'s premium rice delivery brand. Fresh homemade rice dishes delivered to your doorstep.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RICE BOX - Taste the Magic of Rice',
    description: 'Lahore\'s premium rice delivery brand.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans`}>
        <AuthProvider>
          <CartProvider>
            {children}
            <Toaster position="top-center" />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
