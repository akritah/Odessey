import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Eye, EyeOff, Rocket, Shield } from 'lucide-react';
import ThreeDMarqueeDemo from './3d-marquee-demo';

export default function OdysseyLogin() {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A192F] via-[#121212] to-[#0A192F] flex">
      {/* Left Side - Login/Signup Form */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        {/* Background glow effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00F5D4] opacity-10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#3D5AFE] opacity-10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#9D4EDD] opacity-10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="w-full max-w-md relative z-10">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#00F5D4] to-[#3D5AFE] rounded-2xl mb-4 shadow-lg shadow-[#00F5D4]/25">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-transparent bg-gradient-to-r from-[#00F5D4] via-[#3D5AFE] to-[#9D4EDD] bg-clip-text mb-2 tracking-tight">
              Odyssey
            </h1>
            <p className="text-gray-400 text-sm">Travel India ,fearlessly.</p>
          </div>

          {/* Form Card with Glassmorphism */}
          <Card className="bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl shadow-[#00F5D4]/10">
            <CardHeader className="space-y-4">
              {/* Login/Signup Toggle */}
              <div className="flex items-center justify-center space-x-4 p-1 bg-white/5 rounded-lg backdrop-blur-sm">
                <Label 
                  htmlFor="mode-switch" 
                  className={`px-4 py-2 rounded-md transition-all duration-300 cursor-pointer ${
                    !isSignup 
                      ? 'bg-gradient-to-r from-[#00F5D4] to-[#3D5AFE] text-white shadow-lg shadow-[#00F5D4]/25' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Login
                </Label>
                <Switch
                  id="mode-switch"
                  checked={isSignup}
                  onCheckedChange={setIsSignup}
                  className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-[#9D4EDD] data-[state=checked]:to-[#3D5AFE]"
                />
                <Label 
                  htmlFor="mode-switch" 
                  className={`px-4 py-2 rounded-md transition-all duration-300 cursor-pointer ${
                    isSignup 
                      ? 'bg-gradient-to-r from-[#9D4EDD] to-[#3D5AFE] text-white shadow-lg shadow-[#9D4EDD]/25' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Sign Up
                </Label>
              </div>

              <div className="text-center">
                <CardTitle className="text-2xl text-white">
                  {isSignup ? 'Create Account' : 'Welcome Back'}
                </CardTitle>
                <CardDescription className="text-gray-400 mt-2">
                  {isSignup 
                    ? 'Join the odyssey and start your journey'
                    : 'Continue your digital odyssey'
                  }
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-300">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-white/5 border-white/20 text-white placeholder-gray-400 focus:border-[#00F5D4] focus:ring-2 focus:ring-[#00F5D4]/25 backdrop-blur-sm h-12 transition-all duration-300"
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium text-gray-300">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                      className="bg-white/5 border-white/20 text-white placeholder-gray-400 focus:border-[#00F5D4] focus:ring-2 focus:ring-[#00F5D4]/25 backdrop-blur-sm h-12 pr-12 transition-all duration-300"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 text-gray-400 hover:text-white hover:bg-white/10"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                {/* Confirm Password Field (Sign Up only) */}
                {isSignup && (
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-300">
                      Confirm Password
                    </Label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required
                      className="bg-white/5 border-white/20 text-white placeholder-gray-400 focus:border-[#00F5D4] focus:ring-2 focus:ring-[#00F5D4]/25 backdrop-blur-sm h-12 transition-all duration-300"
                    />
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-[#00F5D4] via-[#3D5AFE] to-[#9D4EDD] hover:from-[#00F5D4]/80 hover:via-[#3D5AFE]/80 hover:to-[#9D4EDD]/80 text-white font-semibold rounded-lg shadow-lg shadow-[#00F5D4]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[#00F5D4]/40 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  {isSignup ? 'Begin Journey' : 'Continue Journey'}
                </Button>

                {/* Forgot Password Link (Login only) */}
                {!isSignup && (
                  <div className="text-center">
                    <button
                      type="button"
                      className="text-sm text-gray-400 hover:text-[#00F5D4] transition-colors duration-300"
                    >
                      Forgot your password?
                    </button>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Bottom Text */}
          <div className="text-center mt-6">
            <p className="text-xs text-gray-500">
              Secure • Private • Encrypted
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - 3D Marquee Placeholder */}
      <div className="flex-1 relative overflow-hidden hidden lg:block">
        {/* 3D Marquee Component */}
        <div className="relative z-10 h-full flex items-center justify-center p-4">
          <ThreeDMarqueeDemo />
        </div>
      </div>
    </div>
  );
}