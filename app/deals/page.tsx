'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { FoodCard } from '@/components/food-card';
import { useCart } from '@/lib/cart-context';
import { supabase, type MenuItem } from '@/lib/supabase';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';

export default function DealsPage() {
  const [deals, setDeals] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    async function fetchDeals() {
      try {
        const { data } = await supabase
          .from('menu_items')
          .select('*')
          .eq('category', 'deals')
          .eq('is_available', true);
        setDeals(data || []);
      } catch (error) {
        console.error('Error fetching deals:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchDeals();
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
            <Badge className="bg-orange-500/20 text-orange-500 mb-4">Best Value</Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Special <span className="text-orange-500">Deals</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Save more when you order our specially curated combo packs and family meals
            </p>
          </div>

          {/* Deals Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-zinc-800 rounded-2xl h-80" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {deals.map(item => (
                <div key={item.id} className="relative">
                  <FoodCard item={item} onAddToCart={handleAddToCart} />
                </div>
              ))}
            </div>
          )}

          {/* Info Section */}
          <div className="mt-16 bg-gradient-to-r from-orange-500/10 to-orange-600/10 rounded-2xl p-8 border border-orange-500/20">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-orange-500 mb-2">Up to 25%</div>
                <p className="text-gray-400">Savings on combo deals</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-500 mb-2">Free Delivery</div>
                <p className="text-gray-400">On orders above Rs 2000</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-500 mb-2">Family Packs</div>
                <p className="text-gray-400">Perfect for sharing</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
