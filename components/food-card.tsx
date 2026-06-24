'use client';

import Image from 'next/image';
import { Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useState } from 'react';
import type { MenuItem } from '@/lib/supabase';

interface FoodCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem, quantity: number) => void;
}

export function FoodCard({ item, onAddToCart }: FoodCardProps) {
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    onAddToCart(item, quantity);
    setQuantity(1);
  };

  return (
    <Card className="group bg-gradient-to-br from-zinc-900/90 to-black border border-orange-500/10 hover:border-orange-500/30 overflow-hidden transition-all duration-500 hover:shadow-lg hover:shadow-orange-500/10 hover:-translate-y-1">
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        <Image
          src={item.image_url || 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg'}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        {item.is_featured && (
          <div className="absolute top-3 left-3 bg-orange-500 text-black text-xs font-bold px-2 py-1 rounded-full">
            Featured
          </div>
        )}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-lg font-bold text-white truncate">{item.name}</h3>
          {item.description && (
            <p className="text-xs text-gray-400 line-clamp-2 mt-1">{item.description}</p>
          )}
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-orange-500">Rs {item.price}</span>
          <div className="flex items-center gap-2 bg-zinc-800/50 rounded-full p-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-full text-white hover:bg-orange-500/20 hover:text-orange-500"
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
            >
              <Minus className="w-3 h-3" />
            </Button>
            <span className="w-6 text-center text-white font-semibold">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-full text-white hover:bg-orange-500/20 hover:text-orange-500"
              onClick={() => setQuantity(q => q + 1)}
            >
              <Plus className="w-3 h-3" />
            </Button>
          </div>
        </div>
        <Button
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-black font-semibold transition-all duration-300"
          onClick={handleAdd}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}
