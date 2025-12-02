import React, { useRef, useState } from 'react';
import { Camera, Upload, X, AlertCircle } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
  onClear: () => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, onClear }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    setError(null);
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
       setError('Image size should be less than 5MB.');
       return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      // Extract base64 part only
      const base64Data = result.split(',')[1];
      setPreview(result);
      onImageSelected(base64Data);
    };
    reader.onerror = () => {
      setError('Failed to read file.');
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const clearImage = () => {
    setPreview(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClear();
  };

  return (
    <div className="mb-6">
       <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Ingredients Photo</h3>
      
      {!preview ? (
        <div 
          className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleChange} 
            accept="image/*" 
            className="hidden" 
          />
          <div className="mx-auto w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-4">
            <Camera size={24} />
          </div>
          <p className="text-gray-900 font-medium mb-1">Click to upload or drag and drop</p>
          <p className="text-sm text-gray-500">Upload a photo of available ingredients</p>
        </div>
      ) : (
        <div className="relative rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-gray-100">
          <img src={preview} alt="Ingredients Preview" className="w-full h-64 object-cover" />
          <button 
            onClick={clearImage}
            className="absolute top-2 right-2 bg-white/90 p-2 rounded-full text-gray-700 hover:text-red-600 shadow-sm backdrop-blur-sm transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      )}

      {error && (
        <div className="mt-2 flex items-center text-sm text-red-600">
          <AlertCircle size={16} className="mr-1.5" />
          {error}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;