'use client'

import React, { useCallback, useRef, useState, useEffect } from 'react';
import { Camera, Upload, Loader2, X, RefreshCw, AlertCircle, User } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

import { uploadImage } from '@/app/actions';

interface CameraCaptureProps {
  onCapture: (url: string) => void;
  label?: string;
  currentPhoto?: string;
}

export default function CameraCapture({ onCapture, label = "Photo", currentPhoto }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isOpen, setIsOpen] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    setError(null);
    try {
      const constraints = {
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "user"
        }
      };

      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(mediaStream);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      console.error("Camera Error:", err);
      if (err.name === 'NotAllowedError') {
        setError("Permission denied.");
      } else {
        setError("Camera error.");
      }
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  useEffect(() => {
    if (!isOpen) {
      stopCamera();
    } else {
      setTimeout(startCamera, 100);
    }
    return () => stopCamera();
  }, [isOpen]);

  const capture = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;

    const ASPECT_RATIO = 0.777;

    const videoW = video.videoWidth;
    const videoH = video.videoHeight;

    const cropH = videoH;
    const cropW = cropH * ASPECT_RATIO;

    const startX = (videoW - cropW) / 2;
    const startY = 0;

    canvas.width = 400;
    canvas.height = 515;

    const context = canvas.getContext('2d');
    if (context) {
      context.translate(canvas.width, 0);
      context.scale(-1, 1);
      
      context.drawImage(
        video, 
        startX, startY, cropW, cropH,
        0, 0, canvas.width, canvas.height
      );
      
      const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
      setImage(dataUrl);
      
      handleUpload(dataUrl);
    }
  };

  const handleUpload = async (base64Image: string) => {
    setUploading(true);
    try {
      const res = await fetch(base64Image);
      const blob = await res.blob();
      
      const formData = new FormData();
      formData.append('image', blob, 'camera-photo.jpg'); 

      const result: any = await uploadImage(formData);

      if (result && result.secure_url) {
        onCapture(result.secure_url);
        setIsOpen(false);
        setImage(null);
      } else {
        throw new Error("Upload failed - No URL returned");
      }

    } catch (error: any) {
      console.error("Upload Failed:", error);
      alert(`Upload Failed: ${error.message}`);
      setImage(null);
    } finally {
      setUploading(false);
    }
  };

  const triggerFileInput = () => fileInputRef.current?.click();
  
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
        const formData = new FormData();
        formData.append('image', file);

        const result: any = await uploadImage(formData);
        
        if (result && result.secure_url) {
            onCapture(result.secure_url);
        }
    } catch (error) {
        console.error(error);
        alert("Failed to upload local file.");
    } finally {
        setUploading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />

      {}
      <div className="w-24 h-[116px] border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center overflow-hidden bg-slate-50 relative">
        {uploading ? (
           <Loader2 className="h-6 w-6 text-indigo-600 animate-spin" />
        ) : currentPhoto ? (
          <img src={currentPhoto} alt="Preview" className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center text-slate-300">
             <User className="h-8 w-8 mb-1" />
             <span className="text-[9px] text-center">PASSPORT<br/>PHOTO</span>
          </div>
        )}
      </div>

      <div className="flex gap-2 w-full">
        {}
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
          <AlertDialogTrigger asChild>
            <Button variant="outline" size="sm" type="button" className="h-7 text-xs flex-1 bg-white hover:bg-slate-50">
              <Camera className="w-3 h-3 mr-1" /> Cam
            </Button>
          </AlertDialogTrigger>
          
          <AlertDialogContent className="sm:max-w-md w-auto p-4 flex flex-col items-center">
            <AlertDialogHeader className="flex flex-row items-center justify-between w-full pb-2">
              <AlertDialogTitle>Take Photo</AlertDialogTitle>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </AlertDialogHeader>
            
            {}
            <div className="relative w-[300px] h-[386px] bg-black rounded-lg overflow-hidden flex items-center justify-center border-4 border-slate-200 shadow-xl">
                {error ? (
                  <div className="text-center p-4 text-white">
                    <AlertCircle className="w-8 h-8 mx-auto mb-2 text-red-500"/>
                    <p className="text-xs text-red-400">{error}</p>
                  </div>
                ) : !image ? (
                  <>
                    <video 
                      ref={videoRef} 
                      autoPlay 
                      playsInline 
                      muted 
                      className="w-full h-full object-cover transform scale-x-[-1]" 
                    />
                    <div className="absolute top-[35%] w-full border-t border-white/20 border-dashed"></div>
                    <canvas ref={canvasRef} className="hidden" />
                  </>
                ) : (
                  <>
                    <img src={image} alt="Captured" className="w-full h-full object-cover" />
                    {uploading && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Loader2 className="animate-spin h-8 w-8 text-white" />
                      </div>
                    )}
                  </>
                )}
            </div>

            <div className="flex gap-4 w-[300px] justify-center mt-4">
              {!image ? (
                <Button 
                  onClick={capture} 
                  disabled={!!error || !stream}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                >
                  <Camera className="mr-2 h-4 w-4" /> Capture
                </Button>
              ) : (
                !uploading && (
                  <Button onClick={() => { setImage(null); startCamera(); }} variant="outline" className="w-full">
                    <RefreshCw className="mr-2 h-4 w-4" /> Retake
                  </Button>
                )
              )}
            </div>
          </AlertDialogContent>
        </AlertDialog>

        {}
        <Button 
          variant="outline" size="sm" type="button" 
          onClick={triggerFileInput} disabled={uploading}
          className="h-7 text-xs flex-1 bg-white hover:bg-slate-50"
        >
          {uploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3 mr-1" />}
          Upload
        </Button>
      </div>
    </div>
  );
}