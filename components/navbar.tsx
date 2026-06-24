'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, ShoppingCart, User, X, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/deals', label: 'Deals' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { items } = useCart();
  const { user, isAdmin } = useAuth();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-orange-500/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Utensils className="w-8 h-8 text-orange-500 group-hover:scale-110 transition-transform" />
            <span className="text-xl md:text-2xl font-bold text-white tracking-tight">
              RICE<span className="text-orange-500">BOX</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-orange-500 transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative text-gray-300 hover:text-orange-500 hover:bg-orange-500/10">
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-scale-in">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>

            {user ? (
              <Link href={isAdmin ? '/admin' : '/orders'}>
                <Button variant="ghost" size="icon" className="text-gray-300 hover:text-orange-500 hover:bg-orange-500/10">
                  <User className="w-5 h-5" />
                </Button>
              </Link>
            ) : (
              <Link href="/login" className="hidden md:block">
                <Button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold">
                  Sign In
                </Button>
              </Link>
            )}

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" className="text-gray-300">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-black border-l border-orange-500/20 w-[280px]">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col pt-8">
                  <div className="flex items-center justify-between mb-8">
                    <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                      <Utensils className="w-7 h-7 text-orange-500" />
                      <span className="text-xl font-bold text-white">
                        RICE<span className="text-orange-500">BOX</span>
                      </span>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsOpen(false)}
                      className="text-gray-400 hover:text-white"
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>

                  <div className="flex flex-col gap-4">
                    {navLinks.map(link => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="text-lg font-medium text-gray-300 hover:text-orange-500 transition-colors py-2"
                      >
                        {link.label}
                      </Link>
                    ))}
                    <div className="h-px bg-orange-500/20 my-4" />
                    {user ? (
                      <Link
                        href={isAdmin ? '/admin' : '/orders'}
                        onClick={() => setIsOpen(false)}
                        className="text-lg font-medium text-gray-300 hover:text-orange-500 transition-colors py-2"
                      >
                        {isAdmin ? 'Admin Dashboard' : 'My Orders'}
                      </Link>
                    ) : (
                      <Link href="/login" onClick={() => setIsOpen(false)}>
                        <Button className="w-full bg-orange-500 hover:bg-orange-600 text-black font-semibold">
                          Sign In
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
