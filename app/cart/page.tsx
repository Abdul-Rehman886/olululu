'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Ticket } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { supabase, type Coupon } from '@/lib/supabase';
import { toast } from 'sonner';

export default function CartPage() {
  const { items, total, removeItem, updateQuantity, clearCart } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [checkingCoupon, setCheckingCoupon] = useState(false);

  const applyCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error('Please enter a coupon code');
      return;
    }

    setCheckingCoupon(true);
    try {
      const { data, error } = await supabase
        .from('coupons')
        .select('*')
        .eq('code', couponCode.toUpperCase())
        .eq('is_active', true)
        .single();

      if (error || !data) {
        toast.error('Invalid coupon code');
        setCoupon(null);
        return;
      }

      if (data.expires_at && new Date(data.expires_at) < new Date()) {
        toast.error('This coupon has expired');
        setCoupon(null);
        return;
      }

      if (data.max_uses && data.used_count >= data.max_uses) {
        toast.error('This coupon has reached its usage limit');
        setCoupon(null);
        return;
      }

      if (total < data.min_order) {
        toast.error(`Minimum order of Rs ${data.min_order} required`);
        setCoupon(null);
        return;
      }

      setCoupon(data);
      toast.success('Coupon applied successfully!');
    } catch {
      toast.error('Failed to apply coupon');
    } finally {
      setCheckingCoupon(false);
    }
  };

  const calculateDiscount = () => {
    if (!coupon) return 0;
    if (coupon.discount_type === 'percentage') {
      return Math.floor(total * coupon.discount_value / 100);
    }
    return coupon.discount_value;
  };

  const discount = calculateDiscount();
  const finalTotal = total - discount;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <div className="pt-24 pb-16 min-h-[60vh] flex flex-col items-center justify-center">
          <ShoppingBag className="w-24 h-24 text-gray-700 mb-6" />
          <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
          <p className="text-gray-400 mb-8">Add some delicious rice boxes to get started!</p>
          <Link href="/menu">
            <Button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold">
              Browse Menu
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white mb-8">
            Your <span className="text-orange-500">Cart</span>
          </h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map(item => (
                <div
                  key={item.id}
                  className="bg-zinc-900/50 border border-orange-500/10 rounded-xl p-4 flex gap-4"
                >
                  <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                    <Image
                      src={item.image_url || 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg'}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-white font-semibold">{item.name}</h3>
                        <p className="text-orange-500 font-bold">Rs {item.price}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-gray-400 hover:text-red-500 hover:bg-red-500/10"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="flex items-center gap-3 mt-3">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-orange-500/30 text-orange-500"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-orange-500/30 text-orange-500"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                      <span className="text-gray-400 ml-auto">
                        Subtotal: <span className="text-white font-medium">Rs {item.price * item.quantity}</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <Button
                variant="ghost"
                className="text-gray-400 hover:text-red-500"
                onClick={() => clearCart()}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Cart
              </Button>
            </div>

            {/* Order Summary */}
            <div className="bg-zinc-900/50 border border-orange-500/10 rounded-xl p-6 h-fit sticky top-24">
              <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>

              {/* Coupon */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="bg-zinc-800 border-orange-500/20 text-white placeholder:text-gray-500"
                  />
                  <Button
                    variant="outline"
                    className="border-orange-500 text-orange-500 hover:bg-orange-500/10"
                    onClick={applyCoupon}
                    disabled={checkingCoupon}
                  >
                    <Ticket className="w-4 h-4" />
                  </Button>
                </div>
                {coupon && (
                  <div className="mt-2 text-sm text-green-500 flex items-center gap-2">
                    <Ticket className="w-4 h-4" />
                    {coupon.code} applied: -Rs {discount}
                  </div>
                )}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">Rs {total}</span>
                </div>
                {coupon && (
                  <div className="flex justify-between text-green-500">
                    <span>Discount</span>
                    <span>-Rs {discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-400">
                  <span>Delivery</span>
                  <span className="text-green-500">Free</span>
                </div>
                <div className="h-px bg-orange-500/10" />
                <div className="flex justify-between text-white font-bold text-lg">
                  <span>Total</span>
                  <span className="text-orange-500">Rs {finalTotal}</span>
                </div>
              </div>

              <Link href="/checkout">
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-black font-bold py-6">
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>

              <Link href="/menu">
                <Button variant="ghost" className="w-full mt-4 text-gray-400 hover:text-white">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
