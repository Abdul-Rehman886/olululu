'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent } from '@/components/ui/card';
import { Banknote, Smartphone, CreditCard, MapPin, Phone, User, FileText } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

const paymentMethods = [
  {
    id: 'cod',
    label: 'Cash on Delivery',
    icon: Banknote,
    description: 'Pay when your order arrives',
  },
  {
    id: 'easypaisa',
    label: 'Easypaisa',
    icon: Smartphone,
    description: 'Pay via Easypaisa mobile wallet',
  },
  {
    id: 'jazzcash',
    label: 'JazzCash',
    icon: Smartphone,
    description: 'Pay via JazzCash mobile wallet',
  },
  {
    id: 'card',
    label: 'Credit/Debit Card',
    icon: CreditCard,
    description: 'Pay with your card securely',
  },
];

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.address) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!user) {
      toast.error('Please sign in to place an order');
      router.push('/login?redirect=/checkout');
      return;
    }

    setLoading(true);

    try {
      // Create order
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          total_amount: total,
          payment_method: paymentMethod,
          delivery_address: formData.address,
          phone: formData.phone,
          notes: formData.notes,
          status: 'pending',
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Create order items
      const orderItems = items.map(item => ({
        order_id: order.id,
        menu_item_id: item.id,
        quantity: item.quantity,
        price: item.price,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // Clear cart and redirect
      clearCart();
      toast.success('Order placed successfully!');
      router.push(`/orders/${order.id}`);
    } catch (error) {
      console.error('Error placing order:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Don't render during SSR
  if (!mounted) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <div className="pt-24 pb-16 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500" />
        </div>
        <Footer />
      </div>
    );
  }

  // Redirect if cart is empty
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <div className="pt-24 pb-16 min-h-[60vh] flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
          <p className="text-gray-400 mb-6">Add something delicious before checkout!</p>
          <Link href="/menu">
            <Button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold">
              Browse Menu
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
            <span className="text-orange-500">Checkout</span>
          </h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Details */}
                <Card className="bg-zinc-900/50 border-orange-500/10">
                  <CardContent className="p-6">
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <User className="w-5 h-5 text-orange-500" />
                      Personal Details
                    </h2>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-gray-400">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Enter your name"
                          className="bg-zinc-800 border-orange-500/20 text-white placeholder:text-gray-500 mt-1"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-gray-400">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="0300-1234567"
                          className="bg-zinc-800 border-orange-500/20 text-white placeholder:text-gray-500 mt-1"
                          required
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Delivery Address */}
                <Card className="bg-zinc-900/50 border-orange-500/10">
                  <CardContent className="p-6">
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-orange-500" />
                      Delivery Address
                    </h2>

                    <div>
                      <Label htmlFor="address" className="text-gray-400">Full Address *</Label>
                      <Input
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="House no, Street, Area, City"
                        className="bg-zinc-800 border-orange-500/20 text-white placeholder:text-gray-500 mt-1"
                        required
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card className="bg-zinc-900/50 border-orange-500/10">
                  <CardContent className="p-6">
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-orange-500" />
                      Payment Method
                    </h2>

                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="grid md:grid-cols-2 gap-3">
                        {paymentMethods.map(method => (
                          <label
                            key={method.id}
                            className={`flex gap-3 p-4 rounded-lg border cursor-pointer transition-all ${
                              paymentMethod === method.id
                                ? 'bg-orange-500/10 border-orange-500'
                                : 'bg-zinc-800 border-zinc-700 hover:border-orange-500/30'
                            }`}
                          >
                            <RadioGroupItem value={method.id} className="text-orange-500" />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 text-white font-medium">
                                <method.icon className="w-4 h-4 text-orange-500" />
                                {method.label}
                              </div>
                              <p className="text-xs text-gray-400 mt-1">{method.description}</p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </RadioGroup>
                  </CardContent>
                </Card>

                {/* Notes */}
                <Card className="bg-zinc-900/50 border-orange-500/10">
                  <CardContent className="p-6">
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-orange-500" />
                      Special Instructions
                    </h2>

                    <Input
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Any specific instructions for delivery..."
                      className="bg-zinc-800 border-orange-500/20 text-white placeholder:text-gray-500"
                    />
                  </CardContent>
                </Card>
              </form>
            </div>

            {/* Order Summary */}
            <div className="bg-zinc-900/50 border border-orange-500/10 rounded-xl p-6 h-fit sticky top-24">
              <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                {items.map(item => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-12 h-12 rounded overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image_url || 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg'}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm">{item.name}</p>
                      <p className="text-gray-400 text-xs">x{item.quantity}</p>
                    </div>
                    <p className="text-orange-500 text-sm">Rs {item.price * item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-orange-500/10 pt-4 space-y-2">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">Rs {total}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Delivery</span>
                  <span className="text-green-500">Free</span>
                </div>
                <div className="flex justify-between text-white font-bold text-lg pt-2 border-t border-orange-500/10">
                  <span>Total</span>
                  <span className="text-orange-500">Rs {total}</span>
                </div>
              </div>

              <Button
                className="w-full bg-orange-500 hover:bg-orange-600 text-black font-bold py-6 mt-6"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
