'use client'

import React, { useState, Suspense } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import { Loader2, Mail, Lock, KeyRound, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

function SignInForm() {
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
      setError(err.response?.data?.message || "Failed to send OTP. Check credentials.");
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
        setError(result.error);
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
    <Card className="w-full max-w-md border-slate-800 bg-slate-950 text-slate-200 shadow-2xl">
      <CardHeader className="space-y-1 text-center">
        <div className="mx-auto bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-lg shadow-blue-900/20">
          <ShieldCheck className="w-6 h-6 text-white" />
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight text-white">
          Admin Portal
        </CardTitle>
        <CardDescription className="text-slate-400">
          {step === 1 ? "Enter your credentials to continue" : "Enter the OTP sent to your email"}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {error && (
          <Alert variant="destructive" className="mb-6 bg-red-900/20 border-red-900 text-red-300">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {step === 1 && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="admin@example.com" 
                  className="pl-10 bg-slate-900 border-slate-800 focus:border-blue-600 transition-colors"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  className="pl-10 bg-slate-900 border-slate-800 focus:border-blue-600 transition-colors"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white" disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <>Verify & Send OTP <ArrowRight className="ml-2 h-4 w-4"/></>}
            </Button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleLogin} className="space-y-4 animate-in slide-in-from-right-4 duration-300">
             <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-900/50 text-sm text-blue-200 mb-4 text-center">
               OTP sent to <span className="font-bold text-white">{email}</span>
             </div>

            <div className="space-y-2">
              <Label htmlFor="otp">One-Time Password (OTP)</Label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <Input 
                  id="otp" 
                  type="text" 
                  placeholder="123456" 
                  className="pl-10 bg-slate-900 border-slate-800 focus:border-blue-600 tracking-widest font-mono text-center text-lg"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                  autoFocus
                />
              </div>
            </div>

            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white" disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Authenticate & Login"}
            </Button>
            
            <button 
              type="button"
              onClick={() => { setStep(1); setError(''); }}
              className="w-full text-xs text-slate-500 hover:text-slate-300 mt-4 underline"
            >
              Use different email?
            </button>
          </form>
        )}
      </CardContent>
      
      <CardFooter className="justify-center border-t border-slate-900 pt-6">
        <p className="text-xs text-slate-600">
          Protected by Gaurav Documentation Security
        </p>
      </CardFooter>
    </Card>
  );
}

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <Suspense fallback={<div className="text-white">Loading Login...</div>}>
        <SignInForm />
      </Suspense>
    </div>
  );
}