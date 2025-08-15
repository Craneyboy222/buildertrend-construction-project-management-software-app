import React from 'react';
import { useDropzone } from 'react-dropzone';

interface FileUploadProps {
  onDrop: (acceptedFiles: File[]) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onDrop, className }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div {...getRootProps()} className={`border-dashed border-2 p-4 ${className}`} aria-label="File upload">
      <input {...getInputProps()} />
      {isDragActive ? (
        <p>Drop the files here ...</p>
      ) : (
        <p>Drag 'n' drop some files here, or click to select files</p>
      )}
    </div>
  );
};

export default FileUpload;
