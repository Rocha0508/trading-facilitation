'use client';

import { Upload, Camera } from 'lucide-react';
import { useState, useRef } from 'react';

interface UploadZoneProps {
  onImageSelect: (base64: string) => void;
  isAnalyzing: boolean;
}

export function UploadZone({ onImageSelect, isAnalyzing }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione uma imagem válida');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      onImageSelect(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`
        relative border-2 border-dashed rounded-2xl p-12 
        transition-all duration-300 cursor-pointer
        ${isDragging 
          ? 'border-blue-500 bg-blue-500/10 scale-105' 
          : 'border-gray-700 hover:border-gray-600 hover:bg-gray-900/50'
        }
        ${isAnalyzing ? 'opacity-50 pointer-events-none' : ''}
      `}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="hidden"
        disabled={isAnalyzing}
      />
      
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="p-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full">
          {isAnalyzing ? (
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <Camera className="w-12 h-12 text-white" />
          )}
        </div>
        
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">
            {isAnalyzing ? 'Analisando gráfico...' : 'Capture seu gráfico'}
          </h3>
          <p className="text-gray-400 max-w-md">
            {isAnalyzing 
              ? 'Nossa IA está analisando padrões e tendências...'
              : 'Arraste uma imagem ou clique para selecionar do seu dispositivo'
            }
          </p>
        </div>

        {!isAnalyzing && (
          <div className="flex gap-2 text-sm text-gray-500">
            <Upload className="w-4 h-4" />
            <span>PNG, JPG ou JPEG</span>
          </div>
        )}
      </div>
    </div>
  );
}
