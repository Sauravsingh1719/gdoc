'use client'

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { Plus, Loader2, FilePenLine, Trash2, Home, IndianRupee } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function RentAgreementDashboard() {
  const router = useRouter();
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchDocs = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('/api/rent-agreements');
      setDocs(data);
    } catch (error) {
      console.error("Error fetching", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!window.confirm("Delete this Rent Agreement permanently?")) return;

    setDeletingId(id);
    try {
      await axios.delete(`/api/rent-agreements/${id}`);
      setDocs((prev: any) => prev.filter((d: any) => d._id !== id));
    } catch (error) {
      alert("Failed to delete.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-1 rounded bg-teal-100 text-teal-700 text-xs font-bold uppercase tracking-wider">Contracts</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Rent Agreements</h1>
            <p className="text-slate-500 mt-2">Manage residential and commercial rent contracts.</p>
          </div>
          <Button 
            size="lg" 
            onClick={() => router.push('/rent-agreement/new')}
            className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20 rounded-full px-6 transition-all hover:scale-105 active:scale-95"
          >
            <Plus className="mr-2 h-5 w-5" /> Create Agreement
          </Button>
        </div>

        {/* List Section */}
        <div className="space-y-4">
            {/* Header row */}
            <div className="hidden md:grid grid-cols-12 px-6 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <div className="col-span-4">Tenant Details</div>
                <div className="col-span-5">Property Address</div>
                <div className="col-span-2">Rent Amount</div>
                <div className="col-span-1 text-right">Action</div>
            </div>

          <div className="space-y-3">
            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center text-slate-400">
                <Loader2 className="animate-spin h-8 w-8 text-teal-600 mb-4" />
                <span className="text-sm font-medium">Loading agreements...</span>
              </div>
            ) : docs.length === 0 ? (
              <div className="py-20 bg-white rounded-2xl border border-dashed border-slate-300 text-center">
                <div className="mx-auto h-12 w-12 text-slate-300 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                    <Home className="h-6 w-6" />
                </div>
                <h3 className="text-slate-900 font-medium">No agreements found</h3>
                <p className="text-slate-500 text-sm mt-1">Create your first rent agreement.</p>
              </div>
            ) : (
              docs.map((doc: any) => (
                <div 
                  key={doc._id} 
                  onClick={() => router.push(`/rent-agreement/${doc._id}`)} 
                  className="group bg-white rounded-xl border border-slate-200 p-5 md:grid md:grid-cols-12 md:items-center hover:shadow-md hover:border-teal-200 transition-all cursor-pointer relative overflow-hidden"
                >
                   <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Tenant */}
                  <div className="col-span-4 mb-3 md:mb-0">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-teal-50 text-teal-600 rounded-full shrink-0">
                            <Home className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-slate-700 text-base">{doc.tenant?.name || 'Unknown'}</span>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="col-span-5 mb-3 md:mb-0 pr-4">
                      <p className="text-slate-500 text-sm truncate leading-relaxed">
                        {doc.propertyAddress || 'No Address Provided'}
                      </p>
                  </div>

                  {/* Rent */}
                  <div className="col-span-2 mb-3 md:mb-0">
                      <div className="flex items-center font-mono font-medium text-slate-700 bg-slate-50 w-fit px-3 py-1 rounded-md border border-slate-100">
                        <IndianRupee className="w-3 h-3 mr-1 text-slate-400" />
                        {doc.monthlyRent}
                        <span className="text-xs text-slate-400 ml-1">/mo</span>
                      </div>
                  </div>

                  {/* Actions */}
                  <div className="col-span-1 flex justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg">
                      <FilePenLine className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={(e) => handleDelete(e, doc._id)}
                      disabled={deletingId === doc._id}
                      className="h-9 w-9 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      {deletingId === doc._id ? <Loader2 className="h-4 w-4 animate-spin"/> : <Trash2 className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}