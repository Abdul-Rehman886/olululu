'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Save, Utensils } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

const categories = [
  { value: 'rice_boxes', label: 'Rice Boxes' },
  { value: 'add_ons', label: 'Add-ons' },
  { value: 'deals', label: 'Deals' },
];

export default function NewMenuItemPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'rice_boxes',
    image_url: '',
    is_featured: false,
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.price) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.from('menu_items').insert({
        name: formData.name,
        description: formData.description,
        price: parseInt(formData.price),
        category: formData.category,
        image_url: formData.image_url || null,
        is_featured: formData.is_featured,
        is_available: true,
      });

      if (error) throw error;

      toast.success('Menu item created successfully!');
      router.push('/admin');
    } catch (error) {
      console.error('Error creating item:', error);
      toast.error('Failed to create menu item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <Button
            variant="ghost"
            className="text-gray-400 hover:text-white mb-6"
            onClick={() => router.push('/admin')}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>

          <Card className="bg-zinc-900/50 border-orange-500/10">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-orange-500/10 p-2 rounded-lg">
                  <Utensils className="w-5 h-5 text-orange-500" />
                </div>
                <h1 className="text-2xl font-bold text-white">Add New Menu Item</h1>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-gray-400">
                    Item Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Chicken Biryani"
                    className="bg-zinc-800 border-orange-500/20 text-white placeholder:text-gray-500 mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="description" className="text-gray-400">
                    Description
                  </Label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe the dish..."
                    className="mt-1 w-full bg-zinc-800 border border-orange-500/20 rounded-md p-3 text-white placeholder:text-gray-500 min-h-24 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <Label htmlFor="price" className="text-gray-400">
                    Price (Rs) *
                  </Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="500"
                    className="bg-zinc-800 border-orange-500/20 text-white placeholder:text-gray-500 mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="category" className="text-gray-400">
                    Category
                  </Label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="mt-1 w-full bg-zinc-800 border border-orange-500/20 rounded-md p-2.5 text-white"
                  >
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="image_url" className="text-gray-400">
                    Image URL
                  </Label>
                  <Input
                    id="image_url"
                    name="image_url"
                    type="url"
                    value={formData.image_url}
                    onChange={handleInputChange}
                    placeholder="https://..."
                    className="bg-zinc-800 border-orange-500/20 text-white placeholder:text-gray-500 mt-1"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="is_featured"
                    name="is_featured"
                    checked={formData.is_featured}
                    onChange={handleInputChange}
                    className="w-4 h-4 rounded border-orange-500/20 bg-zinc-800 text-orange-500 focus:ring-orange-500"
                  />
                  <Label htmlFor="is_featured" className="text-gray-400">
                    Featured item (shown on homepage)
                  </Label>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-black font-semibold py-6"
                  disabled={loading}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {loading ? 'Creating...' : 'Create Menu Item'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
