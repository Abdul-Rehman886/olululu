'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Star, MapPin, Phone, Utensils, Clock, Truck, Leaf, Award, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { FoodCard } from '@/components/food-card';
import { useCart } from '@/lib/cart-context';
import { supabase, type MenuItem, type Review } from '@/lib/supabase';
import { toast } from 'sonner';

const features = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Hot & fresh rice delivered within 30-45 minutes',
  },
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description: 'Premium quality rice and fresh ingredients daily',
  },
  {
    icon: Award,
    title: 'Authentic Taste',
    description: 'Traditional homemade recipes with love',
  },
  {
    icon: Clock,
    title: 'Open Daily',
    description: '11:00 AM to 11:00 PM, 7 days a week',
  },
];

export default function HomePage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [deals, setDeals] = useState<MenuItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    async function fetchData() {
      try {
        const [menuRes, dealsRes, reviewsRes] = await Promise.all([
          supabase.from('menu_items').select('*').eq('is_featured', true).eq('category', 'rice_boxes').limit(4),
          supabase.from('menu_items').select('*').eq('is_featured', true).eq('category', 'deals').limit(4),
          supabase.from('reviews').select('*').eq('is_approved', true).limit(5),
        ]);

        setMenuItems(menuRes.data || []);
        setDeals(dealsRes.data || []);
        setReviews(reviewsRes.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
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

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg"
            alt="Hero background"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
        </div>

        {/* Animated circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl animate-pulse-slow" />

        <div className="relative z-10 container mx-auto px-4 py-20 text-center">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="bg-orange-500/20 p-6 rounded-full animate-float">
              <Utensils className="w-16 h-16 text-orange-500" />
            </div>
          </div>

          {/* Brand Name */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-4 tracking-tighter">
            RICE<span className="text-orange-500">BOX</span>
          </h1>

          {/* Slogan */}
          <p className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-2">
            Lahore&apos;s Premium Rice Delivery
          </p>
          <p className="text-orange-400 text-lg md:text-xl font-medium mb-8">
            Taste the Magic of Rice with Fresh Homemade Goodness
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/menu">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-black font-bold text-lg px-8 py-6 rounded-full glow-orange glow-orange-hover transition-all duration-300">
                Order Now
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/menu">
              <Button size="lg" variant="outline" className="border-orange-500/50 text-orange-500 hover:bg-orange-500/10 font-semibold text-lg px-8 py-6 rounded-full transition-all duration-300">
                View Menu
              </Button>
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-16">
            {[
              { value: '500+', label: 'Happy Customers' },
              { value: '20+', label: 'Menu Items' },
              { value: '45', label: 'Min Delivery' },
              { value: '4.9', label: 'Rating' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center px-6">
                <div className="text-3xl md:text-4xl font-bold text-orange-500">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-orange-500/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-zinc-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {features.map((feature, idx) => (
              <Card key={idx} className="bg-zinc-900/50 border-orange-500/10 hover:border-orange-500/30 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-500/10 mb-4 group-hover:bg-orange-500/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-orange-500 text-sm font-medium uppercase tracking-wider">Our Specialties</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">Featured Rice Boxes</h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Discover our most loved rice boxes, prepared with authentic recipes and premium ingredients
            </p>
          </div>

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
              {menuItems.map(item => (
                <FoodCard key={item.id} item={item} onAddToCart={handleAddToCart} />
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Link href="/menu">
              <Button size="lg" variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-500/10 font-semibold">
                View Full Menu
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Deals */}
      <section className="py-16 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-orange-500 text-sm font-medium uppercase tracking-wider">Best Value</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">Popular Deals</h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Save more with our special combo deals and family packs
            </p>
          </div>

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
                <FoodCard key={item.id} item={item} onAddToCart={handleAddToCart} />
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Link href="/deals">
              <Button size="lg" variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-500/10 font-semibold">
                View All Deals
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-orange-500 text-sm font-medium uppercase tracking-wider">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">What Customers Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.length > 0 ? reviews.map(review => (
              <Card key={review.id} className="bg-zinc-900/50 border-orange-500/10 hover:border-orange-500/30 transition-all duration-300">
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-orange-500/30 mb-4" />
                  <p className="text-gray-300 mb-4">{review.comment}</p>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'text-orange-500 fill-orange-500' : 'text-gray-600'}`}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )) : (
              <div className="col-span-3 text-center text-gray-400">
                No reviews yet. Be the first to share your experience!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact / Location */}
      <section className="py-16 bg-zinc-950">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-orange-500 text-sm font-medium uppercase tracking-wider">Visit Us</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-6">Find Us Here</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-500/10 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Address</h4>
                    <p className="text-gray-400">49-A Muhafiz Town, beside Bank Alfalah,</p>
                    <p className="text-gray-400">Canal Road near EME Society, Lahore</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-500/10 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Phone</h4>
                    <p className="text-gray-400">0300-4519922</p>
                    <p className="text-gray-400">0309-4562222</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-500/10 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Hours</h4>
                    <p className="text-gray-400">Daily: 11:00 AM - 11:00 PM</p>
                  </div>
                </div>
              </div>

              <Link href="/contact">
                <Button className="mt-8 bg-orange-500 hover:bg-orange-600 text-black font-semibold">
                  Get Directions
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/26074641/pexels-photo-26074641.jpeg"
                alt="Restaurant Location"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
