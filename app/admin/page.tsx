'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { useAuth } from '@/lib/auth-context';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Package,
  DollarSign,
  Users,
  TrendingUp,
  Plus,
  Pencil,
  Trash2,
  Eye,
  CheckCircle2,
  XCircle,
  ChefHat,
  Truck,
  Clock,
  Search,
  Tag,
} from 'lucide-react';
import { toast } from 'sonner';

type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string;
  image_url: string | null;
  is_available: boolean;
  is_featured: boolean;
};

type Order = {
  id: string;
  total_amount: number;
  status: string;
  payment_method: string;
  delivery_address: string;
  phone: string;
  created_at: string;
};

type CouponData = {
  id: string;
  code: string;
  discount_type: string;
  discount_value: number;
  min_order: number;
  max_uses: number | null;
  used_count: number;
  is_active: boolean;
};

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: 'Pending', color: 'bg-yellow-500/20 text-yellow-500' },
  confirmed: { label: 'Confirmed', color: 'bg-blue-500/20 text-blue-500' },
  preparing: { label: 'Preparing', color: 'bg-orange-500/20 text-orange-500' },
  out_for_delivery: { label: 'Out for Delivery', color: 'bg-purple-500/20 text-purple-500' },
  delivered: { label: 'Delivered', color: 'bg-green-500/20 text-green-500' },
  cancelled: { label: 'Cancelled', color: 'bg-red-500/20 text-red-500' },
};

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<CouponData[]>([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    todayOrders: 0,
    todayRevenue: 0,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.push('/login?redirect=/admin');
      return;
    }

    fetchAllData();
  }, [user, authLoading, router]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const [menuRes, ordersRes, couponsRes] = await Promise.all([
        supabase.from('menu_items').select('*').order('created_at', { ascending: false }),
        supabase.from('orders').select('*').order('created_at', { ascending: false }),
        supabase.from('coupons').select('*').order('created_at', { ascending: false }),
      ]);

      const allOrders = ordersRes.data || [];
      const deliveredOrders = allOrders.filter((o: Order) => o.status === 'delivered');
      const todayOrders = allOrders.filter(
        (o: Order) => new Date(o.created_at) >= today
      );

      setMenuItems(menuRes.data || []);
      setOrders(allOrders);
      setCoupons(couponsRes.data || []);

      setStats({
        totalOrders: allOrders.length,
        totalRevenue: deliveredOrders.reduce((sum: number, o: Order) => sum + o.total_amount, 0),
        todayOrders: todayOrders.length,
        todayRevenue: todayOrders
          .filter((o: Order) => o.status === 'delivered')
          .reduce((sum: number, o: Order) => sum + o.total_amount, 0),
      });
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId);

      if (error) throw error;

      toast.success(`Order status updated to ${newStatus}`);
      fetchAllData();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const toggleItemAvailability = async (itemId: string, isAvailable: boolean) => {
    try {
      const { error } = await supabase
        .from('menu_items')
        .update({ is_available: isAvailable })
        .eq('id', itemId);

      if (error) throw error;

      toast.success(`Item ${isAvailable ? 'enabled' : 'disabled'}`);
      fetchAllData();
    } catch (error) {
      toast.error('Failed to update item');
    }
  };

  const deleteMenuItem = async (itemId: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      const { error } = await supabase.from('menu_items').delete().eq('id', itemId);

      if (error) throw error;

      toast.success('Item deleted');
      fetchAllData();
    } catch (error) {
      toast.error('Failed to delete item');
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch =
      searchQuery === '' ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.phone.includes(searchQuery);
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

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
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Admin <span className="text-orange-500">Dashboard</span>
              </h1>
              <p className="text-gray-400 mt-1">Manage your restaurant operations</p>
            </div>
            <Button
              className="bg-orange-500 hover:bg-orange-600 text-black font-semibold"
              onClick={() => router.push('/admin/menu/new')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Item
            </Button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-zinc-900/50 border-orange-500/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-500/10 p-3 rounded-lg">
                    <Package className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Total Orders</p>
                    <p className="text-2xl font-bold text-white">{stats.totalOrders}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-zinc-900/50 border-orange-500/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-green-500/10 p-3 rounded-lg">
                    <DollarSign className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Total Revenue</p>
                    <p className="text-2xl font-bold text-white">Rs {stats.totalRevenue}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-zinc-900/50 border-orange-500/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-500/10 p-3 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Today&#201;s Orders</p>
                    <p className="text-2xl font-bold text-white">{stats.todayOrders}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-zinc-900/50 border-orange-500/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-500/10 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Today&#201;s Revenue</p>
                    <p className="text-2xl font-bold text-white">Rs {stats.todayRevenue}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="orders">
            <TabsList className="bg-zinc-900 border border-orange-500/20 mb-6">
              <TabsTrigger
                value="orders"
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-black"
              >
                Orders
              </TabsTrigger>
              <TabsTrigger
                value="menu"
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-black"
              >
                Menu Items
              </TabsTrigger>
              <TabsTrigger
                value="coupons"
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-black"
              >
                Coupons
              </TabsTrigger>
            </TabsList>

            {/* Orders Tab */}
            <TabsContent value="orders">
              <Card className="bg-zinc-900/50 border-orange-500/10">
                <CardHeader className="flex flex-col md:flex-row justify-between gap-4">
                  <CardTitle className="text-white">Orders Management</CardTitle>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <Input
                        placeholder="Search orders..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-zinc-800 border-orange-500/20 text-white pl-9"
                      />
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="bg-zinc-800 border border-orange-500/20 text-white rounded-md px-3"
                    >
                      <option value="all">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="preparing">Preparing</option>
                      <option value="out_for_delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-orange-500/10">
                          <th className="text-left text-gray-400 font-medium pb-3 px-2">Order ID</th>
                          <th className="text-left text-gray-400 font-medium pb-3 px-2">Phone</th>
                          <th className="text-left text-gray-400 font-medium pb-3 px-2">Amount</th>
                          <th className="text-left text-gray-400 font-medium pb-3 px-2">Payment</th>
                          <th className="text-left text-gray-400 font-medium pb-3 px-2">Status</th>
                          <th className="text-left text-gray-400 font-medium pb-3 px-2">Date</th>
                          <th className="text-left text-gray-400 font-medium pb-3 px-2">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredOrders.map(order => {
                          const status = statusConfig[order.status] || statusConfig.pending;
                          return (
                            <tr key={order.id} className="border-b border-zinc-800 hover:bg-zinc-800/30">
                              <td className="py-3 px-2 text-white text-sm">#{order.id.slice(0, 8)}</td>
                              <td className="py-3 px-2 text-gray-400 text-sm">{order.phone}</td>
                              <td className="py-3 px-2 text-orange-500 font-medium">Rs {order.total_amount}</td>
                              <td className="py-3 px-2 text-gray-400 text-sm">{order.payment_method?.toUpperCase()}</td>
                              <td className="py-3 px-2">
                                <Badge className={status.color}>{status.label}</Badge>
                              </td>
                              <td className="py-3 px-2 text-gray-400 text-sm">
                                {new Date(order.created_at).toLocaleDateString()}
                              </td>
                              <td className="py-3 px-2">
                                <div className="flex items-center gap-1">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-green-500 hover:bg-green-500/10"
                                    onClick={() => updateOrderStatus(order.id, 'confirmed')}
                                    title="Confirm"
                                  >
                                    <CheckCircle2 className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-orange-500 hover:bg-orange-500/10"
                                    onClick={() => updateOrderStatus(order.id, 'preparing')}
                                    title="Mark Preparing"
                                  >
                                    <ChefHat className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-purple-500 hover:bg-purple-500/10"
                                    onClick={() => updateOrderStatus(order.id, 'out_for_delivery')}
                                    title="Out for Delivery"
                                  >
                                    <Truck className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-blue-500 hover:bg-blue-500/10"
                                    onClick={() => updateOrderStatus(order.id, 'delivered')}
                                    title="Mark Delivered"
                                  >
                                    <Package className="w-4 h-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Menu Tab */}
            <TabsContent value="menu">
              <Card className="bg-zinc-900/50 border-orange-500/10">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {menuItems.map(item => (
                      <div
                        key={item.id}
                        className="bg-zinc-800/50 rounded-xl border border-orange-500/10 overflow-hidden"
                      >
                        <div className="relative aspect-video">
                          <Image
                            src={item.image_url || 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg'}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                          <Badge
                            className={`absolute top-2 right-2 ${
                              item.is_available ? 'bg-green-500' : 'bg-red-500'
                            } text-white`}
                          >
                            {item.is_available ? 'Active' : 'Disabled'}
                          </Badge>
                        </div>
                        <div className="p-4">
                          <h3 className="text-white font-semibold truncate">{item.name}</h3>
                          <p className="text-orange-500 font-bold">Rs {item.price}</p>
                          <p className="text-gray-500 text-xs uppercase mt-1">{item.category}</p>

                          <div className="flex items-center gap-2 mt-4">
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1 border-orange-500/30 text-orange-500"
                              onClick={() => toggleItemAvailability(item.id, !item.is_available)}
                            >
                              {item.is_available ? 'Disable' : 'Enable'}
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-gray-400 hover:text-orange-500"
                              onClick={() => router.push(`/admin/menu/${item.id}`)}
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-gray-400 hover:text-red-500"
                              onClick={() => deleteMenuItem(item.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Coupons Tab */}
            <TabsContent value="coupons">
              <Card className="bg-zinc-900/50 border-orange-500/10">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-white">Discount Coupons</CardTitle>
                    <Button
                      className="bg-orange-500 hover:bg-orange-600 text-black"
                      onClick={() => toast.info('Coupon creation form coming soon!')}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Coupon
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {coupons.map(coupon => (
                      <div
                        key={coupon.id}
                        className="bg-zinc-800/50 rounded-xl border border-orange-500/10 p-4"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Tag className="w-5 h-5 text-orange-500" />
                            <span className="text-white font-mono font-bold">{coupon.code}</span>
                          </div>
                          <Badge
                            className={coupon.is_active ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}
                          >
                            {coupon.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                        <p className="text-2xl font-bold text-orange-500 mb-2">
                          {coupon.discount_type === 'percentage'
                            ? `${coupon.discount_value}% OFF`
                            : `Rs ${coupon.discount_value} OFF`}
                        </p>
                        <p className="text-gray-400 text-sm">Min order: Rs {coupon.min_order}</p>
                        <p className="text-gray-500 text-xs mt-1">
                          Used {coupon.used_count} times
                          {coupon.max_uses && ` / ${coupon.max_uses}`}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
}
