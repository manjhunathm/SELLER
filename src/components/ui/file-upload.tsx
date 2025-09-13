import React, { useCallback, useState } from 'react';
import { Upload, FileText, CheckCircle, X, AlertCircle } from 'lucide-react';
import { cn } from './utils';

export type FileUploadState = 'idle' | 'uploading' | 'success' | 'error';

interface FileUploadProps {
  onFileSelect?: (file: File) => void;
  onFileRemove?: () => void;
  accept?: string;
  maxSize?: number; // in MB
  label?: string;
  description?: string;
  required?: boolean;
  state?: FileUploadState;
  error?: string;
  className?: string;
  disabled?: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelect,
  onFileRemove,
  accept,
  maxSize = 5,
  label,
  description,
  required = false,
  state = 'idle',
  error,
  className,
  disabled = false
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileSelect = useCallback((file: File) => {
    if (file.size > maxSize * 1024 * 1024) {
      return;
    }
    setSelectedFile(file);
    onFileSelect?.(file);
  }, [maxSize, onFileSelect]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (disabled || state === 'uploading') return;

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [disabled, state, handleFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);

  const handleRemove = useCallback(() => {
    setSelectedFile(null);
    onFileRemove?.();
  }, [onFileRemove]);

  const getStateIcon = () => {
    switch (state) {
      case 'uploading':
        return <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600" />;
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Upload className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStateColor = () => {
    switch (state) {
      case 'uploading':
        return 'border-blue-300 bg-blue-50';
      case 'success':
        return 'border-green-300 bg-green-50';
      case 'error':
        return 'border-red-300 bg-red-50';
      default:
        return dragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300 bg-gray-50';
    }
  };

  if (selectedFile && state !== 'idle') {
    return (
      <div className={cn("w-full", className)}>
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <div className={cn(
          "relative rounded-lg border-2 border-dashed p-4",
          getStateColor()
        )}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="h-8 w-8 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">{selectedFile.name}</p>
                <p className="text-xs text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {getStateIcon()}
              {state !== 'uploading' && (
                <button
                  onClick={handleRemove}
                  className="text-gray-400 hover:text-gray-600"
                  disabled={disabled}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
          {state === 'uploading' && (
            <p className="text-xs text-blue-600 mt-2">Uploading...</p>
          )}
          {state === 'success' && (
            <p className="text-xs text-green-600 mt-2">Upload successful</p>
          )}
          {state === 'error' && (
            <p className="text-xs text-red-600 mt-2">{error || 'Upload failed'}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div
        className={cn(
          "relative rounded-lg border-2 border-dashed p-8 text-center transition-colors",
          getStateColor(),
          disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:border-gray-400"
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !disabled && document.getElementById('file-input')?.click()}
      >
        <input
          id="file-input"
          type="file"
          className="hidden"
          accept={accept}
          onChange={handleFileInput}
          disabled={disabled}
        />
        <div className="space-y-2">
          {getStateIcon()}
          <div>
            <p className="text-sm font-medium text-gray-900">
              {state === 'uploading' ? 'Uploading...' : 'Upload a file'}
            </p>
            <p className="text-xs text-gray-500">
              {description || `Drag and drop or click to browse (max ${maxSize}MB)`}
            </p>
          </div>
        </div>
      </div>
      {error && state === 'error' && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
};