'use client'

import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, Upload, X, Loader2 } from 'lucide-react';
import { uploadImage } from '@/app/actions';
import { Button } from './ui/button';

interface PhotoInputProps {
  label: string;
  onImageChange: (url: string) => void;
  currentImage?: string;
}

const PhotoInput: React.FC<PhotoInputProps> = ({ label, onImageChange, currentImage }) => {
  const [mode, setMode] = useState<'view' | 'webcam' | 'upload'>('view');
  const webcamRef = useRef<Webcam>(null);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      // Assuming uploadImage returns { secure_url: string }
      const result: any = await uploadImage(formData); 
      onImageChange(result.secure_url);
      setMode('view');
    } catch (err) {
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const capture = useCallback(async () => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setLoading(true);
      try {
        const res = await fetch(imageSrc);
        const blob = await res.blob();
        const file = new File([blob], "webcam.jpg", { type: "image/jpeg" });
        const formData = new FormData();
        formData.append('image', file);
        const result: any = await uploadImage(formData);
        onImageChange(result.secure_url);
        setMode('view');
      } catch (err) {
        alert("Capture failed");
      } finally {
        setLoading(false);
      }
    }
  }, [webcamRef, onImageChange]);

  return (
    <div className="border rounded-md p-2 bg-slate-50">
      <label className="text-[10px] font-bold uppercase text-slate-500 mb-2 block">{label}</label>
      
      {mode === 'view' && (
        <div className="flex flex-col items-center">
          {currentImage ? (
            <div className="relative w-20 h-24 mb-2 group">
              <img src={currentImage} alt="Preview" className="w-full h-full object-cover rounded border border-slate-300 shadow-sm" />
              <button onClick={() => onImageChange('')} className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1 shadow hover:bg-red-600 transition-colors">
                <X size={10} />
              </button>
            </div>
          ) : (
            <div className="w-20 h-24 mb-2 border-2 border-dashed border-slate-300 rounded flex items-center justify-center bg-white">
              <span className="text-[10px] text-slate-400">No Photo</span>
            </div>
          )}
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-7 text-[10px] px-2" onClick={() => setMode('webcam')}>
              <Camera className="w-3 h-3 mr-1" /> Cam
            </Button>
            <Button variant="outline" size="sm" className="h-7 text-[10px] px-2" onClick={() => setMode('upload')}>
              <Upload className="w-3 h-3 mr-1" /> File
            </Button>
          </div>
        </div>
      )}

      {mode === 'webcam' && (
        <div className="text-center">
          <div className="mb-2 rounded overflow-hidden border border-slate-300">
             <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" className="w-full" videoConstraints={{ facingMode: "user" }} />
          </div>
          <div className="flex gap-2 justify-center">
            <Button size="sm" className="h-7 text-xs bg-red-600 hover:bg-red-700 text-white" onClick={capture} disabled={loading}>
              {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Capture'}
            </Button>
            <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => setMode('view')}>Cancel</Button>
          </div>
        </div>
      )}

      {mode === 'upload' && (
        <div className="text-center">
          <input type="file" accept="image/*" onChange={handleFileUpload} disabled={loading} className="text-[10px] w-full mb-2 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-[10px] file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200" />
          {loading && <Loader2 className="w-4 h-4 animate-spin mx-auto text-blue-500" />}
          <Button variant="link" size="sm" className="h-6 text-[10px]" onClick={() => setMode('view')}>Cancel</Button>
        </div>
      )}
    </div>
  );
};

export default PhotoInput;