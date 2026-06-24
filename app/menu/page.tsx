'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { FoodCard } from '@/components/food-card';
import { useCart } from '@/lib/cart-context';
import { supabase, type MenuItem } from '@/lib/supabase';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function MenuPage() {
  const [riceBoxes, setRiceBoxes] = useState<MenuItem[]>([]);
  const [addons, setAddons] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    async function fetchMenu() {
      try {
        const [riceRes, addonsRes] = await Promise.all([
          supabase.from('menu_items').select('*').eq('category', 'rice_boxes').eq('is_available', true),
          supabase.from('menu_items').select('*').eq('category', 'add_ons').eq('is_available', true),
        ]);

        setRiceBoxes(riceRes.data || []);
        setAddons(addonsRes.data || []);
      } catch (error) {
        console.error('Error fetching menu:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchMenu();
  }, []);

  const handleAddToCart = (item: MenuItem, quantity: number) => {
    for (let i = 0; i < quantity; i++) {
      addItem(item);
    }
    toast.success(`${item.name} x${quantity} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Our <span className="text-orange-500">Menu</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Explore our delicious selection of authentic rice dishes, freshly prepared with premium ingredients
            </p>
          </div>

          {/* Menu Tabs */}
          <Tabs defaultValue="rice" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 bg-zinc-900 border border-orange-500/20 mb-8">
              <TabsTrigger
                value="rice"
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-black text-white"
              >
                Rice Boxes
              </TabsTrigger>
              <TabsTrigger
                value="addons"
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-black text-white"
              >
                Add-ons
              </TabsTrigger>
            </TabsList>

            <TabsContent value="rice">
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="bg-zinc-800 rounded-2xl h-80" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {riceBoxes.map(item => (
                    <FoodCard key={item.id} item={item} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="addons">
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="bg-zinc-800 rounded-2xl h-80" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {addons.map(item => (
                    <FoodCard key={item.id} item={item} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
}
