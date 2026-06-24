'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { useAuth } from '@/lib/auth-context';
import { supabase } from '@/lib/supabase';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Package,
  Clock,
  CheckCircle2,
  XCircle,
  ChefHat,
  Truck,
  MapPin,
  Phone,
  CreditCard,
  Calendar,
  ArrowLeft,
} from 'lucide-react';

type OrderDetails = {
  id: string;
  total_amount: number;
  status: string;
  payment_method: string;
  delivery_address: string;
  phone: string;
  notes: string;
  discount: number;
  created_at: string;
  order_items: {
    id: string;
    quantity: number;
    price: number;
    menu_items: {
      name: string;
      image_url: string;
    }[] | null;
  }[];
};

const statusConfig: Record<string, { label: string; color: string; icon: typeof Clock }> = {
  pending: { label: 'Pending', color: 'bg-yellow-500/20 text-yellow-500', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'bg-blue-500/20 text-blue-500', icon: CheckCircle2 },
  preparing: { label: 'Preparing', color: 'bg-orange-500/20 text-orange-500', icon: ChefHat },
  out_for_delivery: { label: 'Out for Delivery', color: 'bg-purple-500/20 text-purple-500', icon: Truck },
  delivered: { label: 'Delivered', color: 'bg-green-500/20 text-green-500', icon: Package },
  cancelled: { label: 'Cancelled', color: 'bg-red-500/20 text-red-500', icon: XCircle },
};

export default function OrderDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !id) return;

    async function fetchOrder() {
      try {
        const { data } = await supabase
          .from('orders')
          .select(`
            id,
            total_amount,
            status,
            payment_method,
            delivery_address,
            phone,
            notes,
            discount,
            created_at,
            order_items (
              id,
              quantity,
              price,
              menu_items (
                name,
                image_url
              )
            )
          `)
          .eq('id', id)
          .single();

        setOrder(data);
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchOrder();
  }, [user, id]);

  if (loading) {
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

  if (!order) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <div className="pt-24 pb-16 text-center">
          <h2 className="text-2xl font-bold text-white">Order not found</h2>
          <Button className="mt-4 bg-orange-500 text-black" onClick={() => router.push('/orders')}>
            Back to Orders
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const status = statusConfig[order.status] || statusConfig.pending;
  const StatusIcon = status.icon;

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            className="text-gray-400 hover:text-white mb-6"
            onClick={() => router.push('/orders')}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Orders
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Order Header */}
              <Card className="bg-zinc-900/50 border-orange-500/10">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h1 className="text-2xl font-bold text-white">
                        Order #{order.id.slice(0, 8).toUpperCase()}
                      </h1>
                      <p className="text-gray-400 flex items-center gap-2 mt-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(order.created_at).toLocaleDateString('en-PK', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <Badge className={`${status.color} flex items-center gap-1`}>
                      <StatusIcon className="w-4 h-4" />
                      {status.label}
                    </Badge>
                  </div>

                  {/* Order Progress */}
                  {order.status !== 'cancelled' && (
                    <div className="mt-6">
                      <div className="flex justify-between mb-2 relative">
                        {/* Progress Line */}
                        <div className="absolute top-4 left-0 right-0 h-0.5 bg-zinc-800" />
                        <div
                          className="absolute top-4 left-0 h-0.5 bg-orange-500 transition-all"
                          style={{
                            width: `${
                              (['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'].indexOf(order.status) /
                                4) *
                              100
                            }%`,
                          }}
                        />

                        {['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'].map((step, idx) => {
                          const stepConfig = statusConfig[step];
                          const StepIcon = stepConfig.icon;
                          const stepIndex = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'].indexOf(
                            order.status
                          );
                          const isComplete = idx <= stepIndex;

                          return (
                            <div key={step} className="relative flex flex-col items-center z-10">
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                                  isComplete ? 'bg-orange-500' : 'bg-zinc-800'
                                }`}
                              >
                                <StepIcon className={`w-4 h-4 ${isComplete ? 'text-black' : 'text-gray-500'}`} />
                              </div>
                              <span
                                className={`text-xs mt-2 text-center hidden md:block ${
                                  isComplete ? 'text-orange-500' : 'text-gray-500'
                                }`}
                              >
                                {stepConfig.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card className="bg-zinc-900/50 border-orange-500/10">
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold text-white mb-4">Order Items</h2>
                  <div className="space-y-4">
                    {order.order_items.map((item, idx) => {
                      const menuItem = item.menu_items?.[0];
                      return (
                        <div key={item.id || idx} className="flex items-center gap-4">
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                              src={
                                menuItem?.image_url ||
                                'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg'
                              }
                              alt={menuItem?.name || 'Item'}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <p className="text-white font-medium">{menuItem?.name || 'Item'}</p>
                            <p className="text-gray-400 text-sm">Quantity: {item.quantity}</p>
                          </div>
                          <p className="text-orange-500 font-semibold">Rs {item.price * item.quantity}</p>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Info */}
              <Card className="bg-zinc-900/50 border-orange-500/10">
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold text-white mb-4">Delivery Details</h2>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-orange-500 mt-0.5" />
                      <div>
                        <p className="text-gray-400 text-sm">Address</p>
                        <p className="text-white">{order.delivery_address}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-orange-500" />
                      <div>
                        <p className="text-gray-400 text-sm">Phone</p>
                        <p className="text-white">{order.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-orange-500" />
                      <div>
                        <p className="text-gray-400 text-sm">Payment Method</p>
                        <p className="text-white">{order.payment_method?.toUpperCase()}</p>
                      </div>
                    </div>
                    {order.notes && (
                      <div className="bg-zinc-800/50 p-3 rounded-lg mt-4">
                        <p className="text-gray-400 text-sm">Special Instructions:</p>
                        <p className="text-white text-sm">{order.notes}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="bg-zinc-900/50 border-orange-500/10 sticky top-24">
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold text-white mb-4">Order Summary</h2>
                  <div className="space-y-3">
                    <div className="flex justify-between text-gray-400">
                      <span>Subtotal</span>
                      <span className="text-white">Rs {order.total_amount + order.discount}</span>
                    </div>
                    {order.discount > 0 && (
                      <div className="flex justify-between text-green-500">
                        <span>Discount</span>
                        <span>-Rs {order.discount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-gray-400">
                      <span>Delivery</span>
                      <span className="text-green-500">Free</span>
                    </div>
                    <div className="h-px bg-orange-500/10" />
                    <div className="flex justify-between text-white font-bold text-lg">
                      <span>Total</span>
                      <span className="text-orange-500">Rs {order.total_amount}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-black font-semibold"
                    onClick={() => router.push('/menu')}
                  >
                    Order Again
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
