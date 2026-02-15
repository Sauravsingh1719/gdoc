'use client'

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useRouter, useParams } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { printRentAgreement } from '@/utils/printRentAgreement';
import { Save, Printer, ArrowLeft, Loader2, Trash2 } from 'lucide-react';

export default function EditRentAgreement() {
  const router = useRouter();
  const params = useParams();
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const { register, handleSubmit, watch, reset } = useForm({
    defaultValues: {
      executionPlace: '',
      executionDate: '',
      monthlyRent: 0,
      maintenanceFee: 0,
      securityAmount: 0,
      bedrooms: '2',
      fans: 0,
      lights: 0,
      geysers: 0,
      mirrors: 0,
      propertyAddress: '',
      startDate: '',
      endDate: '',
      chequeNo: '',
      chequeDate: '',
      owner: { name: '', fatherName: '', address: '' },
      tenant: { name: '', fatherName: '', officeAddress: '', permanentAddress: '' },
      witness1: { name: '', address: '' },
      witness2: { name: '', address: '' }
    }
  });

  const formData = watch();

  useEffect(() => {
    const loadData = async () => {
      try {
        const { data } = await axios.get(`/api/rent-agreements/${params.id}`);
        
        const dateFields = ['executionDate', 'startDate', 'endDate', 'chequeDate'];
        dateFields.forEach(field => {
            if (data[field]) data[field] = new Date(data[field]).toISOString().split('T')[0];
        });

        reset(data);
      } catch (error) {
        alert("Error loading agreement");
        router.push('/rent-agreement');
      } finally {
        setLoading(false);
      }
    };
    if (params.id) loadData();
  }, [params.id, reset, router]);

  const onSubmit = async (data: any) => {
    setSaving(true);
    try {
      await axios.put(`/api/rent-agreements/${params.id}`, data);
      alert('Updated Successfully!');
      router.push('/rent-agreement');
    } catch (e) {
      alert('Error updating');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this agreement?")) return;
    setDeleting(true);
    try {
        await axios.delete(`/api/rent-agreements/${params.id}`);
        router.push('/rent-agreement');
    } catch (error) {
        alert("Error deleting");
        setDeleting(false);
    }
  };

  if (loading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin mr-2"/> Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {}
        <div className="flex justify-between items-center bg-white p-4 rounded shadow sticky top-0 z-10">
           <Button variant="ghost" onClick={() => router.back()}><ArrowLeft className="mr-2 h-4 w-4"/> Back</Button>
           
           <div className="flex gap-3">
             <Button 
                variant="destructive" 
                size="icon" 
                onClick={handleDelete}
                disabled={deleting || saving}
                title="Delete"
             >
                {deleting ? <Loader2 className="h-4 w-4 animate-spin"/> : <Trash2 className="h-4 w-4"/>}
             </Button>

             <Button onClick={handleSubmit(onSubmit)} disabled={saving} className="bg-slate-900 text-white">
               {saving ? 'Saving...' : <><Save className="mr-2 h-4 w-4"/> Update</>}
             </Button>
             
             <Button variant="outline" onClick={() => printRentAgreement(formData)}>
               <Printer className="mr-2 h-4 w-4"/> Print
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
                 <div><Label>Cheque Date</Label><Input type="date" {...register('chequeDate')} /></div>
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

          {}
          <Card>
            <CardHeader><CardTitle>6. Witnesses</CardTitle></CardHeader>
            <CardContent className="grid gap-4">
               <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label className="font-bold">Witness 1 Name</Label>
                    <Input {...register('witness1.name')} />
                    <Label>Address</Label>
                    <Input {...register('witness1.address')} />
                 </div>
                 <div className="space-y-2">
                    <Label className="font-bold">Witness 2 Name</Label>
                    <Input {...register('witness2.name')} />
                    <Label>Address</Label>
                    <Input {...register('witness2.address')} />
                 </div>
               </div>
            </CardContent>
          </Card>

        </form>
      </div>
    </div>
  );
}