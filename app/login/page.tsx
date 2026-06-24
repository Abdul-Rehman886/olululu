'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Utensils, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { toast } from 'sonner';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/menu';

  const [loading, setLoading] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ email: '', password: '', confirmPassword: '' });

  const { signIn, signUp } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await signIn(loginData.email, loginData.password);

    if (error) {
      toast.error(error.message || 'Failed to sign in');
      setLoading(false);
      return;
    }

    toast.success('Welcome back!');
    router.push(redirect);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (signupData.password !== signupData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (signupData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    const { error } = await signUp(signupData.email, signupData.password);

    if (error) {
      toast.error(error.message || 'Failed to create account');
      setLoading(false);
      return;
    }

    toast.success('Account created! Please check your email to verify.');
    setLoading(false);
  };

  return (
    <Card className="bg-zinc-900/50 border-orange-500/10">
      <CardContent className="p-6">
        <Tabs defaultValue="login">
          <TabsList className="grid w-full grid-cols-2 bg-zinc-800 mb-6">
            <TabsTrigger
              value="login"
              className="data-[state=active]:bg-orange-500 data-[state=active]:text-black"
            >
              Sign In
            </TabsTrigger>
            <TabsTrigger
              value="signup"
              className="data-[state=active]:bg-orange-500 data-[state=active]:text-black"
            >
              Sign Up
            </TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="login-email" className="text-gray-400">Email</Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="your@email.com"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    className="bg-zinc-800 border-orange-500/20 text-white pl-10 placeholder:text-gray-500"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="login-password" className="text-gray-400">Password</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    className="bg-zinc-800 border-orange-500/20 text-white pl-10 placeholder:text-gray-500"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-black font-semibold py-6"
                disabled={loading}
              >
                {loading ? 'Signing In...' : (
                  <>
                    Sign In
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup">
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <Label htmlFor="signup-email" className="text-gray-400">Email</Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="your@email.com"
                    value={signupData.email}
                    onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                    className="bg-zinc-800 border-orange-500/20 text-white pl-10 placeholder:text-gray-500"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="signup-password" className="text-gray-400">Password</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="Min. 6 characters"
                    value={signupData.password}
                    onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                    className="bg-zinc-800 border-orange-500/20 text-white pl-10 placeholder:text-gray-500"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="signup-confirm" className="text-gray-400">Confirm Password</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <Input
                    id="signup-confirm"
                    type="password"
                    placeholder="Confirm your password"
                    value={signupData.confirmPassword}
                    onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                    className="bg-zinc-800 border-orange-500/20 text-white pl-10 placeholder:text-gray-500"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-black font-semibold py-6"
                disabled={loading}
              >
                {loading ? 'Creating Account...' : (
                  <>
                    Create Account
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="pt-24 pb-16 min-h-[calc(100vh-200px)] flex items-center justify-center">
        <div className="container mx-auto px-4 max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2">
              <Utensils className="w-10 h-10 text-orange-500" />
              <span className="text-3xl font-bold text-white">
                RICE<span className="text-orange-500">BOX</span>
              </span>
            </Link>
            <p className="text-gray-400 mt-2">Welcome! Sign in to continue ordering</p>
          </div>

          <Suspense fallback={<div className="animate-pulse bg-zinc-900/50 h-96 rounded-xl" />}>
            <LoginForm />
          </Suspense>

          <p className="text-center text-gray-500 text-sm mt-6">
            By continuing, you agree to our{' '}
            <Link href="/terms" className="text-orange-500 hover:underline">Terms</Link>
            {' '}and{' '}
            <Link href="/privacy" className="text-orange-500 hover:underline">Privacy Policy</Link>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
