'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Clock, Mail, Send, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Contact <span className="text-orange-500">Us</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Have questions or need help with your order? We&apos;re here for you!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="bg-zinc-900/50 border-orange-500/10">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-orange-500/10 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">Our Location</h3>
                      <p className="text-gray-400">
                        49-A Muhafiz Town, beside Bank Alfalah,
                        <br />
                        Canal Road near EME Society, Lahore
                      </p>
                      <Button
                        variant="link"
                        className="text-orange-500 p-0 mt-2 hover:text-orange-400"
                        onClick={() => window.open('https://maps.google.com/?q=49-A+Muhafiz+Town+Canal+Road+Lahore', '_blank')}
                      >
                        View on Maps
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900/50 border-orange-500/10">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-orange-500/10 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">Phone Numbers</h3>
                      <p className="text-gray-400">
                        <a href="tel:0300-4519922" className="hover:text-orange-500 transition-colors">
                          0300-4519922
                        </a>
                        <br />
                        <a href="tel:0309-4562222" className="hover:text-orange-500 transition-colors">
                          0309-4562222
                        </a>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900/50 border-orange-500/10">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-orange-500/10 p-3 rounded-lg">
                      <Clock className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">Opening Hours</h3>
                      <div className="text-gray-400 space-y-1">
                        <p><span className="text-green-500 font-medium">Mon-Sun:</span> 11:00 AM - 11:00 PM</p>
                        <p className="text-sm">We are open 7 days a week!</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900/50 border-orange-500/10">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-orange-500/10 p-3 rounded-lg">
                      <MessageCircle className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">WhatsApp Support</h3>
                      <p className="text-gray-400 mb-3">
                        Chat with us directly for quick order support
                      </p>
                      <a
                        href="https://wa.me/923004519922"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button className="bg-green-600 hover:bg-green-700 text-white" size="sm">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Chat on WhatsApp
                        </Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map Image */}
              <div className="relative h-64 rounded-xl overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/26074641/pexels-photo-26074641.jpeg"
                  alt="Location Map"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">RICE BOX Lahore</p>
                  <p className="text-sm text-gray-300">Canal Road, EME Society</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-zinc-900/50 border-orange-500/10">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-orange-500/10 p-2 rounded-lg">
                    <Mail className="w-5 h-5 text-orange-500" />
                  </div>
                  <h2 className="text-xl font-bold text-white">Send us a Message</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm">Your Name</label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className="bg-zinc-800 border-orange-500/20 text-white placeholder:text-gray-500 mt-1"
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-400 text-sm">Email</label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        className="bg-zinc-800 border-orange-500/20 text-white placeholder:text-gray-500 mt-1"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm">Phone</label>
                      <Input
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="0300-1234567"
                        className="bg-zinc-800 border-orange-500/20 text-white placeholder:text-gray-500 mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-400 text-sm">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your message here..."
                      className="mt-1 w-full bg-zinc-800 border border-orange-500/20 rounded-md p-3 text-white placeholder:text-gray-500 min-h-32 focus:outline-none focus:ring-1 focus:ring-orange-500"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-black font-semibold py-6"
                    disabled={loading}
                  >
                    {loading ? (
                      'Sending...'
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
