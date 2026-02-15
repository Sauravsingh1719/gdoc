'use client'

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { printRentAgreement } from '@/utils/printRentAgreement';
import { Save, Printer, ArrowLeft } from 'lucide-react';

export default function NewRentAgreement() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  
  const { register, handleSubmit, watch } = useForm({
    defaultValues: {
      executionPlace: 'New Delhi',
      executionDate: new Date().toISOString().split('T')[0],
      monthlyRent: 0,
      maintenanceFee: 0,
      securityAmount: 0,
      bedrooms: '2',
      fans: 0,
      lights: 0,
      owner: { name: '', fatherName: '', address: '' },
      tenant: { name: '', fatherName: '', officeAddress: '', permanentAddress: '' },
      witness1: { name: '', address: '' },
      witness2: { name: '', address: '' }
    }
  });

  const formData = watch();

  const onSubmit = async (data: any) => {
    setSaving(true);
    try {
      await axios.post('/api/rent-agreements', data);
      alert('Saved!');
      router.push('/rent-agreement');
    } catch (e) {
      alert('Error saving');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {}
        <div className="flex justify-between items-center bg-white p-4 rounded shadow">
           <Button variant="ghost" onClick={() => router.back()}><ArrowLeft className="mr-2 h-4 w-4"/> Back</Button>
           <div className="flex gap-3">
             <Button onClick={handleSubmit(onSubmit)} disabled={saving} className="bg-slate-900 text-white">
               <Save className="mr-2 h-4 w-4"/> Save Record
             </Button>
             <Button variant="outline" onClick={() => printRentAgreement(formData)}>
               <Printer className="mr-2 h-4 w-4"/> Print Agreement
             </Button>
           </div>
        </div>

        <form className="space-y-6">
          
          {}
          <Card>
            <CardHeader><CardTitle>1. Execution Details</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div><Label>Place</Label><Input {...register('executionPlace')} /></div>
              <div><Label>Date</Label><Input type="date" {...register('executionDate')} /></div>
            </CardContent>
          </Card>

          {}
          <Card>
            <CardHeader><CardTitle>2. Landlord / Owner Details</CardTitle></CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                 <div><Label>Full Name</Label><Input {...register('owner.name')} /></div>
                 <div><Label>Father's Name</Label><Input {...register('owner.fatherName')} /></div>
              </div>
              <div><Label>Permanent Address</Label><Input {...register('owner.address')} /></div>
            </CardContent>
          </Card>

          {}
          <Card>
            <CardHeader><CardTitle>3. Tenant Details</CardTitle></CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                 <div><Label>Full Name</Label><Input {...register('tenant.name')} /></div>
                 <div><Label>Father's Name</Label><Input {...register('tenant.fatherName')} /></div>
              </div>
              <div><Label>Office / College Address</Label><Input {...register('tenant.officeAddress')} /></div>
              <div><Label>Permanent Address</Label><Input {...register('tenant.permanentAddress')} /></div>
            </CardContent>
          </Card>

          {}
          <Card>
            <CardHeader><CardTitle>4. Property & Financials</CardTitle></CardHeader>
            <CardContent className="grid gap-4">
              <div><Label>Rented Property Address</Label><Input {...register('propertyAddress')} /></div>
              <div className="grid grid-cols-3 gap-4">
                 <div><Label>Agreement Start</Label><Input type="date" {...register('startDate')} /></div>
                 <div><Label>Agreement End</Label><Input type="date" {...register('endDate')} /></div>
                 <div><Label>Monthly Rent (₹)</Label><Input type="number" {...register('monthlyRent')} /></div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                 <div><Label>Maintenance (₹)</Label><Input type="number" {...register('maintenanceFee')} /></div>
                 <div><Label>Security Deposit (₹)</Label><Input type="number" {...register('securityAmount')} /></div>
                 <div><Label>Cheque No.</Label><Input {...register('chequeNo')} /></div>
              </div>
            </CardContent>
          </Card>

          {}
          <Card>
            <CardHeader><CardTitle>5. Inventory (Annexure I)</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-4 gap-4">
               <div><Label>Bedrooms</Label><Input {...register('bedrooms')} /></div>
               <div><Label>Fans</Label><Input type="number" {...register('fans')} /></div>
               <div><Label>Lights</Label><Input type="number" {...register('lights')} /></div>
               <div><Label>Geysers</Label><Input type="number" {...register('geysers')} /></div>
               <div><Label>Mirrors</Label><Input type="number" {...register('mirrors')} /></div>
            </CardContent>
          </Card>

        </form>
      </div>
    </div>
  );
}