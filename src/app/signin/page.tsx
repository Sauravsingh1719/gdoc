'use client'

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import { Loader2, Mail, Lock, KeyRound, ArrowRight, CheckCircle2, ChevronLeft, ShieldCheck } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

export default function SignIn() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';

  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axios.post('/api/auth/send-otp', { email, password });
      setStep(2); 
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || "Invalid credentials provided.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await signIn('credentials', {
        redirect: false,
        email,
        password,
        otp,
      });

      if (result?.error) {
        setError("Invalid OTP Code. Please try again.");
        setLoading(false);
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch (err) {
      setError("An unexpected error occurred.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
      
      {}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] rounded-full bg-indigo-100/50 blur-3xl opacity-60" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-blue-100/50 blur-3xl opacity-60" />
      </div>

      <div className="z-10 w-full max-w-md">
        
        {}
        <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-2">
                <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-200">
                    <span className="text-white font-bold text-xs">GD</span>
                </div>
                <span className="font-bold text-slate-800 tracking-tight text-lg">GAURAV DOCS</span>
            </div>
        </div>

        <Card className="border-white/50 bg-white/80 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden ring-1 ring-slate-100">
          <CardHeader className="space-y-1 text-center pb-2 pt-8">
            <CardTitle className="text-2xl font-bold tracking-tight text-slate-900">
              {step === 1 ? "Admin Portal" : "Security Verification"}
            </CardTitle>
            <CardDescription className="text-slate-500">
              {step === 1 ? "Please sign in to continue" : "Enter the code sent to your device"}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            {error && (
              <Alert variant="destructive" className="mb-6 bg-red-50 border-red-200 text-red-600 rounded-xl">
                <AlertDescription className="font-medium flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 shrink-0"/>
                    {error}
                </AlertDescription>
              </Alert>
            )}

            {}
            {step === 1 && (
              <form onSubmit={handleSendOtp} className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-600 font-medium">Email Address</Label>
                    <div className="relative group">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="admin@gauravdocs.com" 
                        className="pl-10 h-11 bg-slate-50 border-slate-200 focus-visible:ring-indigo-500 focus-visible:border-indigo-500 transition-all hover:bg-white"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password"  className="text-slate-600 font-medium">Password</Label>
                    <div className="relative group">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                      <Input 
                        id="password" 
                        type="password" 
                        placeholder="••••••••" 
                        className="pl-10 h-11 bg-slate-50 border-slate-200 focus-visible:ring-indigo-500 focus-visible:border-indigo-500 transition-all hover:bg-white"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>
                
                <Button 
                    type="submit" 
                    className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]" 
                    disabled={loading}
                >
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <span className="flex items-center">Verify Credentials <ArrowRight className="ml-2 h-4 w-4"/></span>}
                </Button>
              </form>
            )}

            {}
            {step === 2 && (
              <form onSubmit={handleLogin} className="space-y-6 animate-in slide-in-from-right-8 duration-500">
                 
                 <div className="flex flex-col items-center justify-center space-y-2 mb-6">
                    <div className="p-3 bg-indigo-50 rounded-full text-indigo-600 mb-2">
                        <ShieldCheck className="w-8 h-8" />
                    </div>
                    <div className="text-sm text-center bg-slate-50 border border-slate-200 px-4 py-2 rounded-full text-slate-600">
                        Code sent to <span className="font-bold text-slate-900">{email}</span>
                    </div>
                 </div>

                <div className="space-y-2">
                  <Label htmlFor="otp" className="text-center block text-slate-600 font-medium">One-Time Password</Label>
                  <div className="relative">
                    <KeyRound className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
                    <Input 
                      id="otp" 
                      type="text" 
                      placeholder="000000" 
                      className="pl-10 h-12 bg-white border-slate-200 focus-visible:ring-indigo-500 focus-visible:border-indigo-500 tracking-[0.5em] font-mono text-center text-lg shadow-sm"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                      autoFocus
                      maxLength={6}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                    <Button 
                        type="submit" 
                        className="w-full h-11 bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]" 
                        disabled={loading}
                    >
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <span className="flex items-center">Authenticate Access <CheckCircle2 className="ml-2 h-4 w-4"/></span>}
                    </Button>
                    
                    <button 
                    type="button"
                    onClick={() => { setStep(1); setError(''); }}
                    className="w-full text-xs text-slate-400 hover:text-indigo-600 transition-colors flex items-center justify-center gap-1 py-2"
                    >
                    <ChevronLeft className="w-3 h-3"/> Back to login details
                    </button>
                </div>
              </form>
            )}
          </CardContent>
          
          <CardFooter className="justify-center border-t border-slate-100 bg-slate-50/50 pt-6 pb-6">
            <p className="text-xs text-slate-400 font-medium flex items-center gap-1">
              <Lock className="w-3 h-3" /> Secure Admin Environment
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}