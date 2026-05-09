/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  FileText, 
  CreditCard, 
  User, 
  MapPin, 
  Globe, 
  BadgeCheck, 
  Upload, 
  Download, 
  Printer, 
  ChevronLeft,
  Search,
  PlusCircle,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type DocType = 'aadhaar' | 'pan' | 'caste' | 'domicile' | 'passport' | 'idcard';

interface DocTemplate {
  id: DocType;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const TEMPLATES: DocTemplate[] = [
  { id: 'aadhaar', title: 'Aadhaar Card', description: 'Personal identity placeholder with 12-digit UID style.', icon: <User className="w-6 h-6" />, color: 'bg-blue-600' },
  { id: 'pan', title: 'PAN Card', description: 'Income Tax department style identifier placeholder.', icon: <CreditCard className="w-6 h-6" />, color: 'bg-emerald-600' },
  { id: 'caste', title: 'Caste Certificate', description: 'Official style certificate for community verification.', icon: <BadgeCheck className="w-6 h-6" />, color: 'bg-amber-600' },
  { id: 'domicile', title: 'Domicile (Mul)', description: 'Residential proof document style placeholder.', icon: <MapPin className="w-6 h-6" />, color: 'bg-indigo-600' },
  { id: 'passport', title: 'Passport', description: 'International travel document style template.', icon: <Globe className="w-6 h-6" />, color: 'bg-slate-800' },
  { id: 'idcard', title: 'Generic ID Card', description: 'Standard employee or student ID card layout.', icon: <PlusCircle className="w-6 h-6" />, color: 'bg-rose-600' },
];

export default function App() {
  const [view, setView] = useState<'dashboard' | 'editor'>('dashboard');
  const [selectedDoc, setSelectedDoc] = useState<DocType | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [photo, setPhoto] = useState<string | null>(null);
  const printRef = useRef<HTMLDivElement>(null);

  const handleSelectDoc = (id: DocType) => {
    setSelectedDoc(id);
    setView('editor');
    // Reset form for new doc
    setFormData({});
    setPhoto(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const [searchTerm, setSearchTerm] = useState('');

  const filteredTemplates = TEMPLATES.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F5F5F4] text-[#1A1A1A] font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#E5E5E0] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('dashboard')}>
          <div className="w-10 h-10 bg-[#1A1A1A] rounded-xl flex items-center justify-center text-white shadow-lg">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight">DocPro</h1>
            <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest leading-none">Template Engine v1.0</p>
          </div>
        </div>
        
        {view === 'editor' && (
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setView('dashboard')}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium hover:bg-[#F5F5F4] rounded-full transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Templates
            </button>
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] text-white text-sm font-medium rounded-full shadow-md hover:opacity-90 transition-opacity"
            >
              <Printer className="w-4 h-4" />
              Save/Print
            </button>
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto p-6 md:p-12">
        <AnimatePresence mode="wait">
          {view === 'dashboard' ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="max-w-2xl space-y-4">
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1A1A1A]">
                    Choose a document <span className="text-blue-600">template</span> to begin.
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Select from professional layouts to generate mock placeholders for your identity cards, 
                    certificates, and official documents.
                  </p>
                </div>
                
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input 
                    type="text"
                    placeholder="Search templates..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-[#E5E5E0] rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTemplates.map((template) => (
                  <motion.div
                    key={template.id}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectDoc(template.id)}
                    className="group bg-white p-8 rounded-[32px] border border-[#E5E5E0] shadow-sm hover:shadow-xl hover:border-blue-200 transition-all cursor-pointer flex flex-col justify-between aspect-square md:aspect-auto md:h-[280px]"
                  >
                    <div className="space-y-6">
                      <div className={`w-14 h-14 ${template.color} rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:rotate-6`}>
                        {template.icon}
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold">{template.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{template.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-[#F5F5F4]">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Standard Layout</span>
                      <PlusCircle className="w-5 h-5 text-muted-foreground group-hover:text-blue-600 transition-colors" />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Disclaimer */}
              <div className="p-8 bg-blue-50 border border-blue-100 rounded-[32px] flex flex-col md:flex-row gap-6 items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-blue-900 uppercase text-[10px] tracking-widest">Important Disclaimer</p>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    This tool is for personal use, educational purposes, and creating mock placeholders only. 
                    These are NOT official documents and should NOT be used for legal identification, fraud, 
                    or misrepresentation. Always include a watermark for safety.
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="editor"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
            >
              {/* Form Section */}
              <div className="bg-white p-8 md:p-10 rounded-[40px] border border-[#E5E5E0] shadow-sm space-y-8 h-fit lg:sticky lg:top-24">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-blue-600 uppercase tracking-widest font-bold">Step 01</span>
                    <h2 className="text-3xl font-bold tracking-tight">Enter Details</h2>
                  </div>
                  <button 
                    onClick={() => setView('dashboard')}
                    className="p-2 hover:bg-[#F5F5F4] rounded-full transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Common Fields */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Full Name</label>
                        <input 
                          type="text" 
                          name="fullName"
                          placeholder="EX: RAHUL KUMAR"
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-[#E5E5E0] focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow uppercase font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Father's Name</label>
                        <input 
                          type="text" 
                          name="fatherName"
                          placeholder="EX: SUNIL KUMAR"
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-[#E5E5E0] focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow uppercase font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Date of Birth</label>
                        <input 
                          type="text" 
                          name="dob"
                          placeholder="DD/MM/YYYY"
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-[#E5E5E0] focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Document ID #</label>
                        <input 
                          type="text" 
                          name="docId"
                          placeholder="EX: 1234 5678 9012"
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-[#E5E5E0] focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow uppercase font-medium"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Address / Details</label>
                      <textarea 
                        name="address"
                        placeholder="Complete residential address or other details..."
                        rows={3}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-[#E5E5E0] focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow uppercase font-medium"
                      />
                    </div>
                  </div>

                  {/* Photo Upload */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">Profile Photo</label>
                    <div className="relative group">
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <div className="border-2 border-dashed border-[#E5E5E0] group-hover:border-blue-400 p-8 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors">
                        <Upload className="w-6 h-6 text-muted-foreground group-hover:text-blue-600 transition-colors" />
                        <span className="text-sm font-medium text-muted-foreground group-hover:text-blue-600">Click to upload photo</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview Section */}
              <div className="space-y-8">
                <div className="flex items-center justify-between px-4">
                  <div>
                    <span className="text-[10px] font-mono text-blue-600 uppercase tracking-widest font-bold">Step 02</span>
                    <h2 className="text-3xl font-bold tracking-tight">Live Preview</h2>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-widest rounded-full">High Fidelity</span>
                  </div>
                </div>

                <div className="print-area" id="printable-doc">
                  <DocPreview type={selectedDoc!} data={formData} photo={photo} />
                </div>

                {/* Print Warning */}
                <div className="p-6 bg-amber-50 border border-amber-100 rounded-3xl flex gap-4">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-800 leading-relaxed italic">
                    Note: For best results, use the "Save as PDF" option in the print dialog. 
                    Set background graphics to "On" in your browser print settings.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-7xl mx-auto p-12 border-t border-[#E5E5E0] mt-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3 grayscale">
          <div className="w-8 h-8 bg-[#1A1A1A] rounded-lg flex items-center justify-center text-white">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">DocPro</h1>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">© 2026 DocPro Systems. Developed for personal organization and recovery aids.</p>
        <div className="flex gap-6">
          <a href="#" className="text-sm font-medium hover:text-blue-600 transition-colors">Privacy</a>
          <a href="#" className="text-sm font-medium hover:text-blue-600 transition-colors">Terms</a>
          <a href="#" className="text-sm font-medium hover:text-blue-600 transition-colors">Support</a>
        </div>
      </footer>

      {/* Global CSS for Print */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-area, .print-area * {
            visibility: visible;
          }
          .print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          header, footer, .lg\\:sticky, .bg-white, .p-12 {
            display: none !important;
          }
          .min-h-screen {
            background: white !important;
          }
        }
      `}</style>
    </div>
  );
}

// --- Preview Components ---

function DocPreview({ type, data, photo }: { type: DocType, data: any, photo: string | null }) {
  const renderTemplate = () => {
    switch (type) {
      case 'aadhaar': return <AadhaarTemplate data={data} photo={photo} />;
      case 'pan': return <PANTemplate data={data} photo={photo} />;
      case 'caste': return <CertificateTemplate title="Caste Certificate" data={data} photo={photo} color="border-t-amber-600" />;
      case 'domicile': return <CertificateTemplate title="Domicile Certificate" data={data} photo={photo} color="border-t-indigo-600" />;
      case 'passport': return <PassportTemplate data={data} photo={photo} />;
      case 'idcard': return <GenericIDTemplate data={data} photo={photo} />;
      default: return null;
    }
  };

  return (
    <div className="flex justify-center">
      <div className="bg-white shadow-2xl rounded-2xl overflow-hidden overflow-x-auto max-w-full p-4 md:p-0">
        {renderTemplate()}
      </div>
    </div>
  );
}

// --- Sub-templates (Re-designed for maximum realism) ---

function Emblem() {
  return (
    <div className="flex flex-col items-center justify-center scale-90">
      <div className="flex flex-col items-center">
        <div className="w-5 h-7 border-2 border-gray-600 rounded-t-full relative">
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-gray-600"></div>
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-[1px] bg-gray-600"></div>
        </div>
        <div className="w-6 h-1.5 bg-gray-600 rounded-sm -mt-0.5"></div>
      </div>
      <div className="text-[5px] font-black text-gray-700 uppercase tracking-tighter text-center leading-[1] mt-1">
        सत्यमेव जयते<br/>GOVT OF INDIA
      </div>
    </div>
  );
}

function SecurityStamp() {
  return (
    <div className="w-24 h-24 border-4 border-blue-600/30 rounded-full flex items-center justify-center relative rotate-[-15deg] grayscale opacity-40">
       <div className="absolute inset-2 border border-blue-600/30 rounded-full"></div>
       <div className="text-center text-[7px] font-black text-blue-600/40 uppercase tracking-tighter">
          DIGITALLY SIGNED<br/>BY DOCPRO<br/>09-MAY-2026
       </div>
    </div>
  );
}

function AadhaarTemplate({ data, photo }: any) {
  return (
    <div className="w-[480px] aspect-[1.6/1] bg-white border border-gray-300 shadow-2xl flex flex-col relative overflow-hidden font-sans">
      {/* Guilloche Pattern (CSS simulation) */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{
        backgroundImage: `radial-gradient(circle at 20px 20px, #2563eb 1px, transparent 0)`,
        backgroundSize: '24px 24px'
      }}></div>

      {/* Top Banner */}
      <div className="h-14 border-b border-gray-200 flex items-center justify-between px-5 bg-gradient-to-r from-[#eff6ff] via-white to-white">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full border-2 border-orange-500 relative flex items-center justify-center p-0.5">
                   <div className="w-8 h-8 rounded-full border-2 border-blue-600 flex items-center justify-center relative">
                      <div className="w-6 h-0.5 bg-green-600"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                         <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                   </div>
                </div>
             </div>
             <div className="flex flex-col">
                <span className="text-[10px] font-bold text-[#c2410c] leading-none">भारत सरकार</span>
                <span className="text-[11px] font-black text-blue-900 leading-tight uppercase font-sans">GOVERNMENT OF INDIA</span>
             </div>
          </div>
          <div className="text-right">
             <p className="text-[9px] font-bold text-[#c2410c] leading-none">भारतीय विशिष्ट पहचान प्राधिकरण</p>
             <p className="text-[8px] font-bold text-gray-500 leading-none uppercase">Unique Identification Authority of India</p>
          </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex p-6 gap-6 relative z-10">
        <div className="flex flex-col gap-3 shrink-0">
          <div className="w-[115px] h-[145px] border border-gray-300 bg-gray-100 rounded shadow-lg flex items-center justify-center overflow-hidden relative">
            {photo ? (
              <img src={photo} className="w-full h-full object-cover grayscale contrast-[1.1] brightness-[1.05]" />
            ) : (
              <User className="w-16 h-16 text-gray-300" />
            )}
            {/* Security ghosting overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(37,99,235,0.05)_50%,transparent_75%)] bg-[length:200%_200%] animate-[shimmer_5s_infinite_linear]"></div>
          </div>
        </div>

        <div className="flex-1 space-y-5">
          <div className="space-y-1">
             <p className="text-[11px] font-bold text-gray-800 leading-none">नाम / Name:</p>
             <h4 className="text-2xl font-black text-gray-900 uppercase tracking-tight">{data.fullName || 'HOLDER NAME'}</h4>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
             <div className="flex gap-6 items-baseline">
                <div>
                   <p className="text-[10px] font-bold text-gray-800 leading-none">जन्म तिथि / DOB:</p>
                   <p className="text-base font-black text-gray-800">{data.dob || 'DD/MM/YYYY'}</p>
                </div>
                <div>
                   <p className="text-[10px] font-bold text-gray-800 leading-none">लिंग / Gender:</p>
                   <p className="text-base font-black text-gray-800">पुरुष / MALE</p>
                </div>
             </div>
             
             <div className="pt-3 border-t border-gray-200">
                <p className="text-[9px] font-bold text-gray-600 leading-none mb-1.5 uppercase">Address (C/O {data.fatherName || '...'}):</p>
                <p className="text-[11px] font-bold text-gray-700 leading-tight uppercase line-clamp-3 italic tracking-tight">
                   {data.address || 'COMPLETE RESIDENTIAL ADDRESS DETAILS WILL APPEAR HERE'}
                </p>
             </div>
          </div>
        </div>

        {/* QR Code */}
        <div className="absolute right-8 bottom-6 w-20 h-20 border border-gray-200 p-1.5 bg-white shadow-sm">
           <div className="grid grid-cols-10 gap-0.5 h-full opacity-90">
             {Array.from({length: 100}).map((_, i) => <div key={i} className={`bg-black ${Math.random() > 0.45 ? 'opacity-100' : 'opacity-0'}`}></div>)}
           </div>
        </div>
      </div>

      {/* ID Number Section */}
      <div className="h-16 bg-white border-t border-gray-100 flex flex-col items-center justify-center relative">
         <p className="text-4xl font-black tracking-[0.18em] text-gray-900 font-mono drop-shadow-sm">{data.docId || '0000 0000 0000'}</p>
         <div className="w-full h-1 bg-gradient-to-r from-orange-400 via-[#eff6ff] to-green-500 opacity-60 absolute bottom-0"></div>
         <p className="text-[8px] font-black text-gray-500 uppercase tracking-[0.6em] mt-1">आधार - आम आदमी का अधिकार</p>
      </div>

      {/* Official Emblem Watermark */}
      <div className="absolute right-2 bottom-16 opacity-5 pointer-events-none scale-50">
        <Emblem />
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
}

function PANTemplate({ data, photo }: any) {
  return (
    <div className="w-[480px] aspect-[1.6/1] bg-[#f0f9f6] border border-[#a8d1c7] shadow-2xl flex flex-col relative overflow-hidden font-sans">
      {/* Wave Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `repeating-linear-gradient(45deg, #1e5c4d 0, #1e5c4d 1px, transparent 0, transparent 50%)`,
        backgroundSize: '10px 10px'
      }}></div>

      {/* Header */}
      <div className="bg-[#1e5c4d] text-white px-6 py-3 flex justify-between items-center relative z-10 shadow-lg">
        <div className="flex flex-col">
          <span className="text-[9px] font-bold uppercase tracking-tight leading-none mb-1">आयकर विभाग</span>
          <span className="text-[11px] font-black uppercase tracking-widest leading-none">INCOME TAX DEPARTMENT</span>
        </div>
        <div className="flex items-center gap-3">
           <div className="text-right flex flex-col">
              <span className="text-[9px] font-bold leading-none">भारत सरकार</span>
              <span className="text-[9px] font-bold uppercase leading-none">GOVT. OF INDIA</span>
           </div>
           <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden scale-110 border-2 border-[#1e5c4d]">
              <Emblem />
           </div>
        </div>
      </div>

      <div className="flex-1 flex p-6 pt-5 gap-10 relative z-10">
         {/* Left Side: Text Details */}
         <div className="flex-1 flex flex-col justify-between">
            <div className="space-y-1">
               <p className="text-[9px] text-[#1e5c4d] font-black uppercase leading-none tracking-tight">स्थायी खाता संख्या / PERMANENT ACCOUNT NUMBER</p>
               <p className="text-3xl font-black text-[#1e5c4d] tracking-[0.2em] uppercase font-mono">{data.docId || 'ABCDE1234F'}</p>
            </div>
            
            <div className="space-y-4">
               <div>
                 <p className="text-[9px] text-[#2d7a68] font-bold uppercase leading-none mb-0.5">नाम / NAME</p>
                 <p className="text-base font-black text-gray-900 uppercase leading-none font-serif italic tracking-tight">{data.fullName || 'FULL NAME'}</p>
               </div>
               <div>
                 <p className="text-[9px] text-[#2d7a68] font-bold uppercase leading-none mb-0.5">पिता का नाम / FATHER'S NAME</p>
                 <p className="text-base font-black text-gray-900 uppercase leading-none font-serif italic tracking-tight">{data.fatherName || 'FATHERS NAME'}</p>
               </div>
               <div>
                 <p className="text-[9px] text-[#2d7a68] font-bold uppercase leading-none mb-0.5">जन्म तिथि / DATE OF BIRTH</p>
                 <p className="text-base font-black text-gray-900 uppercase leading-none font-sans tracking-tight">{data.dob || 'DD/MM/YYYY'}</p>
               </div>
            </div>
         </div>

         {/* Right Side: Visual Components */}
         <div className="w-[140px] flex flex-col gap-5">
            <div className="w-[115px] aspect-[4/5] bg-white border border-[#a8d1c7] rounded-md p-1.5 shadow-md overflow-hidden ml-auto">
               {photo ? (
                 <img src={photo} className="w-full h-full object-cover saturate-[0.8] contrast-[1.1] brightness-[1.02]" />
               ) : (
                 <User className="w-20 h-20 text-[#a8d1c7] m-auto mt-8" />
               )}
            </div>
            {/* Holographic Signal Placeholder */}
            <div className="h-10 bg-gradient-to-r from-white/30 to-white/60 border-b-2 border-dashed border-[#1e5c4d] rounded flex items-center justify-center relative">
               <span className="text-[8px] uppercase font-bold text-[#1e5c4d]/40 absolute top-1 left-1">हस्ताक्षर / SIGNATURE</span>
               <div className="absolute inset-0 bg-blue-400/5 animate-pulse"></div>
            </div>
         </div>
      </div>

      {/* Security Hologram Deco */}
      <div className="absolute right-6 top-20 w-12 h-10 bg-gradient-to-br from-yellow-200 via-yellow-500 to-yellow-700 rounded-sm border border-yellow-800/20 shadow-xl flex items-center justify-center overflow-hidden">
         <div className="absolute inset-0 bg-white/20 rotate-45 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
         <div className="grid grid-cols-4 gap-0.5 w-8 h-8 opacity-40">
            {Array.from({length: 16}).map((_, i) => <div key={i} className="border-[0.5px] border-yellow-900"></div>)}
         </div>
      </div>

      <div className="h-4 bg-[#1e5c4d]/5 border-t border-[#94c3b8]/20 flex items-center justify-center">
        <p className="text-[7px] font-black text-[#1e5c4d]/30 uppercase tracking-[1.5em]">GOVT OF INDIA ID RECOVERY AID</p>
      </div>
    </div>
  );
}

function CertificateTemplate({ title, data, photo, color }: any) {
  return (
    <div className={`w-[595px] aspect-[1/1.41] bg-[#fffefa] border-[16px] border-double border-[#e2d6c8] p-16 flex flex-col shadow-2xl relative border-t-[20px] ${color} font-serif overflow-hidden`}>
       {/* Micro-printed Border Detail */}
       <div className="absolute inset-4 border border-[#e2d6c8] opacity-30 pointer-events-none"></div>

       {/* Emblem Area */}
       <div className="flex flex-col items-center space-y-5 mb-14 relative z-10">
          <div className="w-24 h-24 opacity-90 drop-shadow-lg flex items-center justify-center">
             <Emblem />
          </div>
          <div className="text-center">
             <h3 className="text-lg font-black uppercase tracking-[0.25em] text-[#452b21] leading-none mb-1">संबंधित डिजिटल प्राधिकरण का कार्यालय</h3>
             <p className="text-[13px] font-black text-[#6d4c41] uppercase tracking-[0.15em]">Office of the Digital Competent Authority</p>
             <div className="w-32 h-[3px] bg-gradient-to-r from-transparent via-[#8d6e63] to-transparent mx-auto mt-4"></div>
          </div>
       </div>

       <div className="text-center space-y-10 flex-1 relative z-10">
          <div className="space-y-3">
             <h2 className="text-5xl font-black uppercase tracking-tight text-[#2d1b16] decoration-[#8d6e63] underline underline-offset-8 decoration-double">{title}</h2>
             <p className="text-base font-bold text-[#8d6e63] italic mt-4 tracking-wide">प्रमाणित किया जाता है / TO WHOM IT MAY CONCERN</p>
          </div>

          <div className="space-y-12 text-left pt-14 px-4 overflow-hidden">
             <p className="text-xl leading-[2.2] text-[#2d1b16]">
                प्रमाणित किया जाता है कि श्री/श्रीमती/कुमारी <span className="font-bold border-b-2 border-[#5d4037] inline-block min-w-[240px] text-center px-4 bg-white/40">{data.fullName || '...'}</span> 
                {' '}पुत्र/पुत्री श्री <span className="font-bold border-b-2 border-[#5d4037] inline-block min-w-[180px] text-center px-4 bg-white/40">{data.fatherName || '...'}</span>
                {' '}निवास <span className="font-bold border-b-2 border-[#5d4037] inline-block min-w-full mt-6 pb-2 bg-white/40">{data.address || '...'}</span>
                {' '}को इस प्राधिकरण द्वारा पूर्णतः प्रमाणित पहचान के आधार पर यह आधिकारिक दस्तावेज प्रदान किया जाता है |
             </p>

             <div className="bg-[#fdf9f3] p-8 rounded-xl border-l-[6px] border-[#8d6e63] shadow-sm italic text-[#5d4037] text-lg leading-relaxed">
                "Verified institutional recovery data indicates that the above mentioned person is an authentic resident of the state domain and holds the valid system identification number: <span className="font-bold text-black border-b border-black">{data.docId || 'DOC-ID-VERIFIED'}</span>."
             </div>
          </div>

          <div className="flex justify-between items-end pt-32 px-4">
             <div className="flex flex-col items-center gap-3">
                <div className="w-32 h-36 bg-white border-2 border-[#d9c5b2] rounded-xl shadow-xl flex items-center justify-center overflow-hidden p-1.5 relative">
                   {photo ? (
                     <img src={photo} className="w-full h-full object-cover grayscale brightness-[1.05] contrast-[1.1]" />
                   ) : (
                     <User className="w-16 h-16 text-[#d9c5b2]" />
                   )}
                   <div className="absolute top-0 right-0 w-8 h-8 bg-blue-500/10 rounded-bl-full flex items-center justify-center">
                     <BadgeCheck className="w-3 h-3 text-blue-500" />
                   </div>
                </div>
                <p className="text-[11px] font-black uppercase text-[#8d6e63] tracking-[0.2em]">HOLDER PHOTO</p>
             </div>

             <div className="relative flex flex-col items-center gap-2">
                <div className="absolute -top-16 left-1/2 -translate-x-1/2">
                   <SecurityStamp />
                </div>
                <div className="h-[2px] w-56 bg-[#5d4037] mt-8"></div>
                <h4 className="text-base font-black uppercase tracking-widest text-[#2d1b16] leading-none mt-2">सक्षम अधिकारी</h4>
                <p className="text-[13px] font-bold text-[#6d4c41] uppercase leading-none">Authority Commissioner</p>
                <div className="h-6 w-full flex gap-1 items-center justify-center opacity-30 mt-2">
                   {Array.from({length: 12}).map((_, i) => <div key={i} className="w-1 bg-[#5d4037] h-4"></div>)}
                </div>
             </div>
          </div>
       </div>

       {/* Guilloche Security Patterns */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[1px] border-[#8d6e63]/5 rounded-full pointer-events-none rotate-45 scale-150"></div>
    </div>
  );
}

function PassportTemplate({ data, photo }: any) {
  return (
    <div className="w-[540px] aspect-[1.41/1] bg-[#10192D] border-4 border-[#1e2a4a] shadow-[0_0_50px_rgba(0,0,0,0.3)] flex relative overflow-hidden rounded-xl font-sans">
       {/* Binding Margin Detail */}
       <div className="w-16 bg-[#080d1a] border-r border-white/5 flex flex-col items-center py-6 gap-4">
          <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
             <Globe className="w-4 h-4 text-yellow-500/40" />
          </div>
          <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-yellow-500/20 to-transparent"></div>
          <div className="text-[8px] font-bold text-yellow-500/20 rotate-180 [writing-mode:vertical-lr] tracking-[1em]">PASSPORT</div>
       </div>

       <div className="flex-1 flex flex-col p-8 text-gray-400">
          <div className="flex justify-between items-start mb-8 pb-4 border-b border-white/10 relative">
             <div className="flex gap-4 items-center">
                <div className="w-10 h-10 opacity-30 grayscale brightness-200">
                   <Emblem />
                </div>
                <div className="space-y-0.5">
                   <h3 className="text-xs font-black text-white uppercase tracking-[0.3em]">पासपोर्ट / PASSPORT</h3>
                   <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest leading-none">भारत गणराज्य / REPUBLIC OF INDIA</p>
                </div>
             </div>
             <div className="text-right">
                <span className="text-[9px] text-gray-500 uppercase font-black block leading-none">पासपोर्ट नं. / Passport No.</span>
                <span className="text-lg font-mono text-yellow-500 font-black tracking-tighter">{data.docId || 'Z0000000'}</span>
             </div>
          </div>

          <div className="flex gap-10 relative z-10">
             <div className="space-y-6">
                <div className="w-[140px] aspect-[3.5/4.5] bg-[#070b14] border-2 border-white/10 rounded-lg p-2 shadow-[0_10px_20px_rgba(0,0,0,0.4)] relative group overflow-hidden">
                   {photo ? (
                     <img src={photo} className="w-full h-full object-cover saturate-0 contrast-125 brightness-110" />
                   ) : (
                     <User className="w-20 h-20 text-gray-800 m-auto mt-12" />
                   )}
                   {/* Holographic Shift */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-500/20 to-transparent opacity-50 group-hover:opacity-80 transition-opacity duration-700 pointer-events-none"></div>
                   <div className="absolute top-2 right-2 w-4 h-4 rounded-full border border-yellow-500/20 bg-yellow-500/5"></div>
                </div>
                <div className="space-y-3">
                   <div>
                      <span className="text-[8px] uppercase font-black text-gray-500 block leading-none">उपनाम / SURNAME</span>
                      <span className="text-sm font-black text-white uppercase tracking-tight">{data.fullName?.split(' ').pop() || 'SURNAME'}</span>
                   </div>
                   <div>
                      <span className="text-[8px] uppercase font-black text-gray-500 block leading-none">दिया गया नाम / GIVEN NAMES</span>
                      <span className="text-sm font-black text-white uppercase tracking-tight">{data.fullName?.split(' ').slice(0, -1).join(' ') || 'GIVEN NAMES'}</span>
                   </div>
                </div>
             </div>

             <div className="flex-1 grid grid-cols-2 gap-y-5 gap-x-4">
                <div>
                   <span className="text-[8px] uppercase font-black text-gray-500 block leading-none">राष्ट्रीयता / NATIONALITY</span>
                   <span className="text-sm font-black text-white uppercase tracking-tighter">INDIAN</span>
                </div>
                <div>
                   <span className="text-[8px] uppercase font-black text-gray-500 block leading-none">लिंग / SEX</span>
                   <span className="text-sm font-black text-white uppercase">M / F</span>
                </div>
                <div className="col-span-2">
                   <span className="text-[8px] uppercase font-black text-gray-500 block leading-none">जन्म तिथि / DATE OF BIRTH</span>
                   <span className="text-sm font-black text-white uppercase">{data.dob || 'DD/MM/YYYY'}</span>
                </div>
                <div>
                   <span className="text-[8px] uppercase font-black text-gray-500 block leading-none">जारी करने की तिथि / ISSUE DATE</span>
                   <span className="text-sm font-black text-white uppercase">01/05/2026</span>
                </div>
                <div>
                   <span className="text-[8px] uppercase font-black text-gray-500 block leading-none">समाप्ति की तिथि / EXPIRY DATE</span>
                   <span className="text-sm font-black text-white uppercase">30/04/2036</span>
                </div>
                <div className="col-span-2 pt-4 border-t border-white/5 bg-white/5 p-3 rounded-lg">
                   <p className="text-[9px] uppercase font-black text-gray-500 mb-1 leading-none">प्राधिकारी / Authority</p>
                   <p className="text-[10px] font-black text-white/80 uppercase">REGIONAL PASSPORT OFFICE, INDIA</p>
                </div>
             </div>
          </div>

          {/* MRZ Area */}
          <div className="mt-8 pt-6 border-t-[2px] border-dashed border-white/10 font-mono text-[11px] tracking-[0.4em] leading-normal text-gray-500 overflow-hidden relative">
             <p className="truncate">P&lt;IND{data.fullName?.replace(/\s/g, '&lt;').toUpperCase() || 'HOLDER&lt;NAME'}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</p>
             <p className="truncate">{data.docId || 'Z1234567'}&lt;0IND{data.dob?.replace(/\//g, '') || '000000'}M3604301&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;6</p>
          </div>
       </div>

       {/* Guilloche Pattern Watermark Overlay */}
       <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] [filter:invert(1)]"></div>
    </div>
  );
}

function GenericIDTemplate({ data, photo }: any) {
  return (
    <div className="w-[340px] aspect-[1/1.58] bg-white border border-gray-200 shadow-2xl flex flex-col relative overflow-hidden rounded-[32px] font-sans">
       {/* Decorative Header */}
       <div className="h-44 bg-[#e11d48] flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-[60px]"></div>
          <div className="absolute top-2 left-4 opacity-30 text-white flex flex-col items-start gap-1">
             <div className="w-8 h-0.5 bg-white"></div>
             <div className="w-4 h-0.5 bg-white"></div>
          </div>
          
          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl relative z-10 mb-3 rotate-3 transition-transform hover:rotate-0">
             <CreditCard className="w-8 h-8 text-[#e11d48]" />
          </div>
          <h3 className="text-white font-black uppercase text-xs tracking-[0.3em] relative z-10">Identity Provider</h3>
          <p className="text-rose-200 text-[8px] font-bold uppercase tracking-widest relative z-10 mt-1 opacity-80">Professional Credential</p>
       </div>

       {/* Profile Area */}
       <div className="flex-1 flex flex-col items-center pt-10 px-8 space-y-8">
          <div className="w-[130px] h-[155px] bg-white border-[6px] border-white shadow-[0_15px_35px_rgba(0,0,0,0.1)] rounded-3xl overflow-hidden -mt-24 relative z-20 group">
             {photo ? (
               <img src={photo} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
             ) : (
               <User className="w-16 h-16 text-gray-200 m-auto mt-12" />
             )}
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10"></div>
          </div>

          <div className="text-center space-y-2">
             <h4 className="text-2xl font-black text-gray-900 uppercase tracking-tight font-serif italic">{data.fullName || 'YOUR FULL NAME'}</h4>
             <div className="inline-flex gap-2 items-center px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-black uppercase tracking-widest">Active Member</span>
             </div>
          </div>

          <div className="w-full space-y-4 pt-4 border-t border-gray-100">
             <div className="flex justify-between items-center group cursor-default">
                <span className="text-[8px] uppercase font-black text-gray-400 tracking-widest group-hover:text-rose-500 transition-colors">Credential ID</span>
                <span className="text-[11px] font-black text-gray-800 font-mono tracking-tighter">{data.docId || 'DOC-998877'}</span>
             </div>
             <div className="flex justify-between items-center group cursor-default">
                <span className="text-[8px] uppercase font-black text-gray-400 tracking-widest group-hover:text-rose-500 transition-colors">Valid Till</span>
                <span className="text-[11px] font-black text-gray-800 uppercase">APRIL 2030</span>
             </div>
             <div className="flex justify-between items-center group cursor-default">
                <span className="text-[8px] uppercase font-black text-gray-400 tracking-widest group-hover:text-rose-500 transition-colors">Assigned To</span>
                <span className="text-[11px] font-black text-gray-800 uppercase truncate max-w-[150px]">{data.fatherName || 'DEPARTMENT'}</span>
             </div>
          </div>

          <div className="pt-4 w-full flex flex-col items-center gap-2">
             <div className="h-10 w-full bg-[#f8fafc] rounded-xl border border-gray-100 flex items-center justify-center gap-1 overflow-hidden">
                {Array.from({length: 40}).map((_, i) => (
                  <div key={i} className={`w-[1px] bg-black/20 ${Math.random() > 0.5 ? 'h-6' : 'h-4'}`}></div>
                ))}
             </div>
             <span className="text-[7px] font-mono text-gray-400 tracking-[0.5em] uppercase">SYSTEM AUTO-AUTH</span>
          </div>
       </div>

       {/* Security Footer */}
       <div className="h-2 bg-gradient-to-r from-rose-600 via-rose-400 to-rose-600"></div>
    </div>
  );
}

