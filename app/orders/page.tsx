'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { useAuth } from '@/lib/auth-context';
import { supabase } from '@/lib/supabase';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Package, Clock, CheckCircle2, XCircle, ChefHat, Truck } from 'lucide-react';

type OrderWithItems = {
  id: string;
  total_amount: number;
  status: string;
  payment_method: string;
  created_at: string;
  order_items: {
    quantity: number;
    price: number;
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

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.push('/login?redirect=/orders');
      return;
    }

    async function fetchOrders() {
      if (!user) return;
      try {
        const { data } = await supabase
          .from('orders')
          .select(`
            id,
            total_amount,
            status,
            payment_method,
            created_at,
            order_items (
              quantity,
              price
            )
          `)
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        setOrders(data || []);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [user, authLoading, router]);

  if (loading || authLoading) {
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

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-8">
            My <span className="text-orange-500">Orders</span>
          </h1>

          {orders.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag className="w-20 h-20 text-gray-700 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-white mb-2">No orders yet</h2>
              <p className="text-gray-400 mb-6">Start ordering delicious rice boxes!</p>
              <Link href="/menu">
                <Button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold">
                  Browse Menu
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map(order => {
                const status = statusConfig[order.status] || statusConfig.pending;
                const StatusIcon = status.icon;
                const totalItems = order.order_items.reduce((sum, item) => sum + item.quantity, 0);

                return (
                  <Link key={order.id} href={`/orders/${order.id}`}>
                    <Card className="bg-zinc-900/50 border-orange-500/10 hover:border-orange-500/30 transition-all cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div className="bg-orange-500/10 p-3 rounded-lg">
                              <Package className="w-6 h-6 text-orange-500" />
                            </div>
                            <div>
                              <p className="text-white font-semibold">
                                Order #{order.id.slice(0, 8).toUpperCase()}
                              </p>
                              <p className="text-gray-400 text-sm">
                                {new Date(order.created_at).toLocaleDateString('en-PK', {
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </p>
                              <p className="text-gray-500 text-sm mt-1">
                                {totalItems} item{totalItems > 1 ? 's' : ''} • {order.payment_method?.toUpperCase()}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <Badge className={`${status.color} flex items-center gap-1`}>
                              <StatusIcon className="w-3 h-3" />
                              {status.label}
                            </Badge>
                            <div className="text-right">
                              <p className="text-orange-500 font-bold text-lg">
                                Rs {order.total_amount}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Order Progress */}
                        {order.status !== 'cancelled' && (
                          <div className="mt-6">
                            <div className="flex justify-between mb-2">
                              {['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'].map((step, idx) => {
                                const stepConfig = statusConfig[step];
                                const StepIcon = stepConfig.icon;
                                const stepIndex = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'].indexOf(order.status);
                                const isComplete = idx <= stepIndex;

                                return (
                                  <div key={step} className="flex flex-col items-center">
                                    <div
                                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                        isComplete ? 'bg-orange-500' : 'bg-zinc-800'
                                      }`}
                                    >
                                      <StepIcon className={`w-4 h-4 ${isComplete ? 'text-black' : 'text-gray-500'}`} />
                                    </div>
                                    <span className={`text-xs mt-1 ${isComplete ? 'text-orange-500' : 'text-gray-500'}`}>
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
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
