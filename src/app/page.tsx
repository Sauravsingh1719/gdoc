'use client'

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { Search, Plus, Loader2, FilePenLine, Trash2, Calendar, FileText } from 'lucide-react';
import debounce from 'debounce';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const router = useRouter();
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchDocs = async (searchTerm = '') => {
    setLoading(true);
    try {
      const { data } = await axios.get(`/api/documents?q=${searchTerm}`);
      setDocs(data);
    } catch (error) {
      console.error("Error fetching", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure? This will delete the record AND all associated photos permanently.")) return;

    setDeletingId(id);
    try {
      await axios.delete(`/api/documents/${id}`);
      setDocs((prev: any) => prev.filter((doc: any) => doc._id !== id));
    } catch (error) {
      alert("Failed to delete record.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSearch = debounce((e: any) => {
    fetchDocs(e.target.value);
  }, 300);

  useEffect(() => {
    fetchDocs();
  }, []);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Doc Registration</h1>
            <p className="text-slate-500 mt-2 text-sm md:text-base">Manage property records and legal entries.</p>
          </div>
          <Button 
            size="lg" 
            onClick={() => router.push('/document/new')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20 rounded-full px-6 transition-all hover:scale-105 active:scale-95"
          >
            <Plus className="mr-2 h-5 w-5" /> New Entry
          </Button>
        </div>

        {/* Search Bar */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          </div>
          <Input 
            placeholder="Search by Entry No, Name, or Date..." 
            onChange={handleSearch}
            className="pl-11 h-12 text-base bg-white border-slate-200 shadow-sm rounded-xl focus-visible:ring-indigo-500 focus-visible:border-indigo-500 transition-all hover:border-slate-300"
          />
        </div>

        {/* Data List */}
        <div className="space-y-4">
           {/* Table Header - Only visible on Desktop */}
          <div className="hidden md:grid grid-cols-12 px-6 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <div className="col-span-4">Entry Details</div>
            <div className="col-span-6">Parties Involved</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          <div className="space-y-3">
            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center text-slate-400">
                <Loader2 className="animate-spin h-8 w-8 text-indigo-500 mb-4" /> 
                <span className="text-sm font-medium">Loading records...</span>
              </div>
            ) : docs.length === 0 ? (
              <div className="py-20 bg-white rounded-2xl border border-dashed border-slate-300 text-center">
                <div className="mx-auto h-12 w-12 text-slate-300 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                    <FileText className="h-6 w-6" />
                </div>
                <h3 className="text-slate-900 font-medium">No records found</h3>
                <p className="text-slate-500 text-sm mt-1">Start by creating a new document entry.</p>
              </div>
            ) : (
              docs.map((doc: any) => (
                <div 
                  key={doc._id} 
                  onClick={() => router.push(`/document/${doc._id}`)} 
                  className="group bg-white rounded-xl border border-slate-200 p-5 md:grid md:grid-cols-12 md:items-center hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Column 1: Entry Info */}
                  <div className="col-span-4 mb-4 md:mb-0">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm shrink-0">
                            {doc.entryNo}
                        </div>
                        <div>
                            <p className="font-bold text-slate-800">Ref #{doc.entryNo}</p>
                            <p className="text-xs text-slate-500 flex items-center mt-1">
                                <Calendar className="w-3 h-3 mr-1" />
                                {formatDate(doc.registrationDate)}
                            </p>
                        </div>
                    </div>
                  </div>

                  {/* Column 2: Parties */}
                  <div className="col-span-6 mb-4 md:mb-0 pl-0 md:pl-2">
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-0 text-sm">
                        <span className="font-medium text-slate-700">{doc.sellers?.[0]?.name || 'Unknown'}</span>
                        <span className="md:mx-3 text-[10px] font-bold uppercase text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full w-fit">VS</span>
                        <span className="font-medium text-slate-700">{doc.buyers?.[0]?.name || 'Unknown'}</span>
                    </div>
                  </div>

                  {/* Column 3: Actions */}
                  <div className="col-span-2 flex justify-end gap-1 relative z-10">
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-9 w-9 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
                    >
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