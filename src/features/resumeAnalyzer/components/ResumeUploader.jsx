import React, { useRef } from 'react';
import { UploadCloud, FileText, Loader2 } from 'lucide-react';

export const ResumeUploader = ({ onUpload, isScanning }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-8 md:p-12 border border-ui-border border-dashed shadow-sm flex flex-col items-center justify-center text-center">
      
      {isScanning ? (
        <div className="flex flex-col items-center">
           <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 relative">
             <div className="absolute inset-0 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
             <FileText className="w-8 h-8 text-primary animate-pulse" />
           </div>
           <h3 className="text-xl font-bold text-slate-800 mb-2">Scanning Document</h3>
           <p className="text-slate-500 max-w-md">Our engine is extracting skills, calculating your ATS score, and generating personalized recommendations.</p>
        </div>
      ) : (
        <>
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
            <UploadCloud className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Upload your Resume</h3>
          <p className="text-slate-500 mb-8 max-w-md">Upload your latest PDF or DOCX resume to get instant ATS feedback and target role recommendations.</p>
          
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx"
            className="hidden" 
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="bg-primary text-white font-bold px-8 py-3.5 rounded-xl hover:bg-primary-dark transition-colors shadow-lg shadow-primary/30 flex items-center gap-2">
            <FileText className="w-5 h-5" /> Select File
          </button>
        </>
      )}

    </div>
  );
};
