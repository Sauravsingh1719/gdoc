'use client'

import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Printer, Save, ArrowLeft, User, Users, Loader2 } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import axios from 'axios';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import CameraCapture from '@/components/CameraCapture';
import PrintableDocument from '@/components/PrintableDocument';
import { handlePrint } from '@/utils/printHandler';

export default function EditDocument() {
  const router = useRouter();
  const params = useParams(); 
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const { control, register, handleSubmit, watch, reset } = useForm({
    defaultValues: {
      entryNumber: '',
      registrationYear: new Date().getFullYear().toString(),
      bookNumber: '1',
      registrationDate: new Date().toISOString().split('T')[0],
      sellers: [],
      buyers: [],
      witnesses: []
    }
  });

  const formData = watch();

  const { fields: sellers, append: addSeller, remove: removeSeller } = useFieldArray({ control, name: "sellers" });
  const { fields: buyers, append: addBuyer, remove: removeBuyer } = useFieldArray({ control, name: "buyers" });
  const { fields: witnesses, append: addWitness, remove: removeWitness } = useFieldArray({ control, name: "witnesses" });

  useEffect(() => {
    const loadData = async () => {
      try {
        const { data } = await axios.get(`/api/documents/${params.id}`);
        if (data.registrationDate) {
          data.registrationDate = new Date(data.registrationDate).toISOString().split('T')[0];
        }
        reset(data);
      } catch (error) {
        alert("Error loading document.");
        router.push('/');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) loadData();
  }, [params.id, reset, router]);

  const onSubmit = async (data: any) => {
    setSaving(true);

    const isNotEmpty = (person: any) => person.name?.trim() || person.fatherName?.trim() || person.uid?.trim() || person.photoUrl;

    const cleanedData = {
        ...data,
        sellers: data.sellers.filter(isNotEmpty),
        buyers: data.buyers.filter(isNotEmpty),
        witnesses: data.witnesses.filter(isNotEmpty),
    };

    try {
      await axios.put(`/api/documents/${params.id}`, cleanedData);
      alert("Document Updated Successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to update document.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin mr-2"/> Loading Record...</div>;

  return (
    <div className="flex flex-col xl:flex-row h-screen overflow-hidden bg-slate-100 font-sans">
      
      {}
      <div className="w-full xl:w-[480px] h-full flex flex-col bg-white border-r border-slate-200 shadow-xl z-10">
        
        {}
        <div className="p-4 border-b bg-white flex justify-between items-center sticky top-0 z-20">
          <Button variant="ghost" size="icon" onClick={() => router.push('/')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex gap-2">
             <Button onClick={handleSubmit(onSubmit)} disabled={saving} className="bg-slate-900 hover:bg-slate-800 text-white">
               {saving ? 'Saving...' : <><Save className="mr-2 h-4 w-4" /> Update Record</>}
             </Button>
             <Button variant="outline" onClick={() => handlePrint(formData)} className="border-slate-300">
               <Printer className="mr-2 h-4 w-4" /> Print PDF
             </Button>
          </div>
        </div>

        {}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth">
          
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="p-4 grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs uppercase text-slate-500 font-bold">Entry No.</Label>
                <Input {...register('entryNumber')} className="font-mono bg-slate-50" />
              </div>

            <div className="grid gap-2">
                <Label htmlFor="bookNumber" className="text-slate-600 font-semibold text-xs uppercase font-bold">Book Number</Label>
                <Input 
                  id="bookNumber" 
                  {...register("bookNumber")} 
                  defaultValue="1"
                  placeholder="e.g. 4" 
                  className="bg-slate-50"
                />
            </div>

              <div className="space-y-1.5">
                <Label className="text-xs uppercase text-slate-500 font-bold">Date</Label>
                <Input type="date" {...register('registrationDate')} className="bg-slate-50" />
              </div>
            </CardContent>
          </Card>

          <PartySection 
            title="Sellers (Party 1)" 
            icon={<User className="h-4 w-4" />}
            fields={sellers} 
            onAdd={() => addSeller({ name: '', fatherName: '', address: '', uid: '', photoUrl: '' })}
            onRemove={removeSeller}
            register={register}
            control={control}
            type="sellers"
            color="text-blue-600"
          />

          <Separator className="bg-slate-200" />

          <PartySection 
            title="Purchasers (Party 2)" 
            icon={<User className="h-4 w-4" />}
            fields={buyers} 
            onAdd={() => addBuyer({ name: '', fatherName: '', address: '', uid: '', photoUrl: '' })}
            onRemove={removeBuyer}
            register={register}
            control={control}
            type="buyers"
            color="text-green-600"
          />

          <Separator className="bg-slate-200" />

          <PartySection 
            title="Witnesses" 
            icon={<Users className="h-4 w-4" />}
            fields={witnesses} 
            onAdd={() => addWitness({ name: '', fatherName: '', address: '', uid: '', photoUrl: '' })}
            onRemove={removeWitness}
            register={register}
            control={control}
            type="witnesses"
            color="text-purple-600"
          />
          
          <div className="h-12" />
        </div>
      </div>

      {}
      <div className="flex-1 bg-slate-500/10 overflow-y-auto p-8 flex justify-center items-start">
        <div className="shadow-2xl origin-top scale-[0.8] xl:scale-90 2xl:scale-100 transition-all duration-300">
          <PrintableDocument data={formData} />
        </div>
      </div>
    </div>
  );
}

const PartySection = ({ title, icon, fields, onAdd, onRemove, register, control, type, color }: any) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className={`font-bold flex items-center gap-2 ${color}`}>
          {icon} {title}
        </h3>
        <Button variant="secondary" size="sm" onClick={onAdd} className="h-7 text-xs bg-slate-200 hover:bg-slate-300 text-slate-700">
          <Plus className="h-3 w-3 mr-1" /> Add Person
        </Button>
      </div>

      <AnimatePresence initial={false}>
        {fields.map((field: any, index: number) => (
          <motion.div
            key={field.id}
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-4 mb-3 relative group hover:border-slate-400 transition-colors">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 h-6 w-6 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => onRemove(index)}
              >
                <Trash2 className="h-3 w-3" />
              </Button>
              
              <div className="flex gap-4">
                
                {}
                <div className="w-[120px] flex-shrink-0 flex flex-col items-center pt-1">
                   <Label className="text-[10px] uppercase text-slate-500 font-bold mb-2">Photo</Label>
                   <Controller
                    control={control}
                    name={`${type}.${index}.photoUrl`}
                    render={({ field }) => (
                      <CameraCapture 
                        currentPhoto={field.value} 
                        onCapture={field.onChange} 
                      />
                    )}
                  />
                </div>

                <div className="flex-1 grid gap-3">
                  <div className="grid gap-1">
                    <Label className="text-[10px] uppercase text-slate-500 font-bold">Full Name</Label>
                    <Input {...register(`${type}.${index}.name`)} className="h-8 text-sm" placeholder="Name" />
                  </div>
                  
                  {}
                  <div className="grid gap-1">
                    <Label className="text-[10px] uppercase text-slate-500 font-bold">Relation (e.g. S/O Name)</Label>
                    <Input {...register(`${type}.${index}.fatherName`)} className="h-8 text-sm" placeholder="S/O... or W/O..." />
                  </div>

                  <div className="grid gap-1">
                    <Label className="text-[10px] uppercase text-slate-500 font-bold">Address</Label>
                    <Input {...register(`${type}.${index}.address`)} className="h-8 text-sm" placeholder="R/O..." />
                  </div>
                  <div className="grid gap-1">
                    <Label className="text-[10px] uppercase text-slate-500 font-bold">UID / Aadhaar</Label>
                    <Input {...register(`${type}.${index}.uid`)} className="h-8 text-sm font-mono" placeholder="XXXX-XXXX-XXXX" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};