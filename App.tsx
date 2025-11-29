import React, { useState, useEffect, useRef } from 'react';
import { Search, Printer, Download, CheckCircle, AlertTriangle, Globe, Trash2, Bot, Calendar, FileText, UserCheck, Users, Siren, Cpu, Save, Upload } from 'lucide-react';
import { JOBS_DATABASE, analyzeJobRisks, TRANSLATIONS } from './data';
import { SITES, PROJECTS, JOB_CATEGORIES, FormData, JobData, Language } from './types';

export default function App() {
  // Initialize state with the SPECIFIC USER DATA as default
  const [formData, setFormData] = useState<FormData>(() => {
    try {
      const savedData = localStorage.getItem('jesa-spa-form-data');
      if (savedData) {
        const parsed = JSON.parse(savedData);
        // Ensure data integrity for saved items
        if (!parsed.emergency) parsed.emergency = { number: '1900 / 0522...', musterPoint: '', firstAider: '', fireExtinguisher: '' };
        if (!parsed.workParty) parsed.workParty = Array(6).fill('');
        if (parsed.steps && parsed.steps.length !== 12) {
            const needed = 12 - parsed.steps.length;
            parsed.steps = [...parsed.steps, ...Array(Math.max(0, needed)).fill({ description: '', hazard: '', control: '', risk: '', completed: false })].slice(0, 12);
        }
        parsed.steps = parsed.steps.map((s: any) => ({...s, completed: s.completed || false}));
        if (!parsed.supervisor || parsed.supervisor.trim() === '') parsed.supervisor = 'Field Supervisor';
        return parsed;
      }
    } catch (e) {
      console.error("Failed to load saved form data", e);
    }
    
    // DEFAULT DATA MATCHING USER'S "ANALYZER TECHNICIAN" EXAMPLE
    return {
      fullName: 'rdssdfg',
      employeeId: 'rgfdg',
      date: '2025-11-29',
      site: 'Jorf Lasfar - JFC1 (DAP)',
      project: 'Civil Infrastructure',
      category: 'Electrical',
      jobTitle: 'Analyzer Technician',
      permitNumber: 'rryk',
      supervisor: 'rr;liu',
      selectedPPE: ["Helmet", "Safety Shoes", "Glasses", "Hi-Vis Vest", "Gloves", "Face Shield", "Respirator"],
      steps: [
        { description: "Task Preparation & Authorization.", hazard: "Unplanned work, Lack of competency, Conflicting activites.", risk: "M", control: "Obtain valid PTW. Conduct TBT with team. Verify worker training/credentials.", completed: true },
        { description: "Access to Process Area (Jorf Lasfar - JFC1 (DAP)).", hazard: "Toxic Gas Release (NH3/SO2/H2S), Chemical Burns.", risk: "H", control: "Wear Personal Gas Monitor. Carry Escape Mask. Identify Safety Showers & Windsock.", completed: true },
        { description: "Inspect Tools: Standard PPE, Communication Radio, Gas Monitor (Multi-gas), Escape Mask...", hazard: "Defective tools, Wrong tool for job, Electric shock.", risk: "M", control: "Visual inspection tag check. Remove damaged tools. Ensure guards are in place.", completed: true },
        { description: "Work Area Establishment & Isolation.", hazard: "Unauthorized entry, Struck-by vehicle, Energy release.", risk: "M", control: "Install hard barricades & signage. Verify isolation (LOTO) points. Check lighting levels.", completed: true },
        { description: "Isolation of Energy Source.", hazard: "Electrocution, Unexpected Start-up, Arc Flash.", risk: "C", control: "Apply LOTO (Lock & Tag). Identify correct isolation point. Wear Arc Flash PPE.", completed: true },
        { description: "Verify Dead (Zero Energy).", hazard: "Residual energy, False reading.", risk: "H", control: "Test-Before-Touch. Use calibrated voltage detector. Prove-Test-Prove method.", completed: true },
        { description: "Perform Termination / Repair.", hazard: "Sharp edges, Tight spaces, Wire strands.", risk: "M", control: "Use insulated tools. Good lighting. Ergonomic positioning.", completed: true },
        { description: "Manual Handling & Ergonomics.", hazard: "Back injury, Pinch points, Musculoskeletal strain.", risk: "M", control: "Use team lift for >25kg. Keep back straight. Use mechanical aids (trolleys/hoists).", completed: true },
        { description: "Co-activity & Communication.", hazard: "Miscommunication, Interaction with other work groups.", risk: "L", control: "Inform nearby work parties. Agree on priority. Use hand signals.", completed: true },
        { description: "Waste Management & Environment.", hazard: "Spills, Contamination, Fire risk.", risk: "L", control: "Segregate waste (Hazardous/General). Use drip trays. No burning on site.", completed: true },
        { description: "Dynamic Risk Assessment (Ongoing).", hazard: "Changing weather, Fatigue, Gas leaks, New hazards.", risk: "H", control: "Stop Work Authority if conditions change. Periodic gas tests. Hydration breaks.", completed: true },
        { description: "Job Completion & Demobilization.", hazard: "Leftover hazards, Tools left behind, Unsafe condition.", risk: "L", control: "Housekeeping. Remove LOTO. Return PTW to issuer. Debrief team.", completed: true }
      ],
      emergency: {
        number: '1900 / 0522...',
        musterPoint: 'ryuer',
        firstAider: 'derfgvsdfgh',
        fireExtinguisher: 'rtgfhgfd'
      },
      workParty: ["trfdg", "rtgg", "rtrt", "rtsdfsg", "rtdfg", "rtdfsg"]
    };
  });

  const [language, setLanguage] = useState<Language>('en');
  const [searchTerm, setSearchTerm] = useState(formData.jobTitle || '');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredJobs, setFilteredJobs] = useState<JobData[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isPdfGenerating, setIsPdfGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-save effect
  useEffect(() => {
    localStorage.setItem('jesa-spa-form-data', JSON.stringify(formData));
  }, [formData]);

  // Enforce Supervisor Default on Load if empty
  useEffect(() => {
    if (!formData.supervisor || formData.supervisor.trim() === '') {
      setFormData(prev => ({ ...prev, supervisor: 'Field Supervisor' }));
    }
  }, []);

  // Search Logic
  useEffect(() => {
    if (searchTerm.length >= 1) {
      const results = JOBS_DATABASE.filter(job => 
        job.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredJobs(results);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [searchTerm]);

  const handleJobSelect = (job: JobData) => {
    const { steps, ppe } = analyzeJobRisks(job.title, job.category, formData.site, formData.project);

    setFormData(prev => ({
      ...prev,
      jobTitle: job.title,
      category: job.category || prev.category,
      steps: [
        ...steps,
        ...Array(12 - steps.length).fill({ description: '', hazard: '', control: '', risk: '', completed: false })
      ],
      selectedPPE: ppe
    }));
    setSearchTerm(job.title);
    setShowSuggestions(false);
  };

  const handleAIAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const { steps, ppe } = analyzeJobRisks(formData.jobTitle, formData.category, formData.site, formData.project);
      
      setFormData(prev => ({
        ...prev,
        steps: [
          ...steps,
          ...Array(12 - steps.length).fill({ description: '', hazard: '', control: '', risk: '', completed: false })
        ],
        selectedPPE: ppe
      }));
      setIsAnalyzing(false);
    }, 800);
  };

  const handleStepChange = (index: number, field: string, value: any) => {
    const newSteps = [...formData.steps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setFormData({ ...formData, steps: newSteps });
  };
  
  const toggleStepComplete = (index: number) => {
    const newSteps = [...formData.steps];
    newSteps[index] = { ...newSteps[index], completed: !newSteps[index].completed };
    setFormData({ ...formData, steps: newSteps });
  };

  const togglePPE = (item: string) => {
    setFormData(prev => {
      const ppe = prev.selectedPPE.includes(item)
        ? prev.selectedPPE.filter(i => i !== item)
        : [...prev.selectedPPE, item];
      return { ...prev, selectedPPE: ppe };
    });
  };

  const handleWorkPartyChange = (index: number, value: string) => {
    const newParty = [...formData.workParty];
    newParty[index] = value;
    setFormData({ ...formData, workParty: newParty });
  };

  const handleEmergencyChange = (field: keyof typeof formData.emergency, value: string) => {
    setFormData({
      ...formData,
      emergency: { ...formData.emergency, [field]: value }
    });
  };

  const handleClearForm = () => {
    if (window.confirm("Are you sure you want to clear the form? This action cannot be undone.")) {
      const defaultData = {
        fullName: '',
        employeeId: '',
        date: new Date().toISOString().split('T')[0],
        site: SITES[0],
        project: PROJECTS[0],
        category: JOB_CATEGORIES[0],
        jobTitle: '',
        permitNumber: '',
        supervisor: 'Field Supervisor',
        selectedPPE: [],
        steps: Array(12).fill({ description: '', hazard: '', control: '', risk: '', completed: false }),
        emergency: { number: '1900 / 0522...', musterPoint: '', firstAider: '', fireExtinguisher: '' },
        workParty: Array(6).fill('')
      };
      setFormData(defaultData);
      setSearchTerm('');
      localStorage.removeItem('jesa-spa-form-data');
    }
  };

  const handlePrint = () => {
    document.title = `SPA_${formData.jobTitle.replace(/\s+/g, '_') || 'Task'}_${formData.fullName.replace(/\s+/g, '_') || 'Employee'}_${formData.date}`;
    window.print();
    setTimeout(() => { document.title = 'JESA HSE SPA System'; }, 1000);
  };

  const handleDownloadPDF = () => {
    setIsPdfGenerating(true);
    
    window.scrollTo(0, 0);

    setTimeout(() => {
      const originalElement = document.getElementById('spa-document');
      if (!originalElement) {
        setIsPdfGenerating(false);
        return;
      }

      // 1. CLONE
      const clone = originalElement.cloneNode(true) as HTMLElement;

      Object.assign(clone.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        zIndex: '-9999',
        width: '210mm',
        minHeight: '297mm',
        height: 'auto',
        margin: '0',
        padding: '10mm',
        backgroundColor: '#ffffff',
        color: '#000000',
        boxShadow: 'none',
        transform: 'none',
        printColorAdjust: 'exact', 
        webkitPrintColorAdjust: 'exact'
      });

      // 2. INPUT FREEZING (Data Preservation)
      const originalInputs = originalElement.querySelectorAll('textarea, input:not([type="checkbox"]), select');
      const cloneInputs = clone.querySelectorAll('textarea, input:not([type="checkbox"]), select');

      originalInputs.forEach((orig, index) => {
        const cloneInput = cloneInputs[index] as HTMLElement;
        const origEl = orig as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
        
        const textSpan = document.createElement('div');
        
        let value = origEl.value;
        if (origEl.tagName === 'SELECT') {
           const sel = origEl as HTMLSelectElement;
           if (sel.options.length > 0 && sel.selectedIndex >= 0) {
             value = sel.options[sel.selectedIndex].text;
           }
        }
        textSpan.textContent = value;

        const computedStyle = window.getComputedStyle(origEl);
        textSpan.style.fontFamily = computedStyle.fontFamily;
        textSpan.style.fontSize = computedStyle.fontSize;
        textSpan.style.fontWeight = computedStyle.fontWeight;
        textSpan.style.textAlign = computedStyle.textAlign;
        textSpan.style.lineHeight = computedStyle.lineHeight;
        textSpan.style.color = '#000000';
        
        textSpan.style.whiteSpace = 'pre-wrap';
        textSpan.style.overflowWrap = 'break-word';
        textSpan.style.width = '100%';
        textSpan.style.minHeight = `${origEl.getBoundingClientRect().height}px`; 
        textSpan.style.display = 'flex';
        textSpan.style.alignItems = computedStyle.textAlign === 'center' ? 'center' : 'flex-start';
        textSpan.style.justifyContent = computedStyle.textAlign === 'center' ? 'center' : 'flex-start';
        textSpan.style.padding = computedStyle.padding;
        textSpan.style.boxSizing = 'border-box';

        if (cloneInput.parentNode) {
            cloneInput.parentNode.replaceChild(textSpan, cloneInput);
        }
      });

      // 3. CHECKBOX VECTORIZATION
      const originalCheckboxes = originalElement.querySelectorAll('input[type="checkbox"]');
      const cloneCheckboxes = clone.querySelectorAll('input[type="checkbox"]');
      
      originalCheckboxes.forEach((origCb, index) => {
          const cloneCb = cloneCheckboxes[index];
          const isChecked = (origCb as HTMLInputElement).checked;
          
          const visualBox = document.createElement('div');
          Object.assign(visualBox.style, {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '10px',
            height: '10px',
            border: '1px solid #333',
            marginRight: '4px',
            backgroundColor: isChecked ? '#333' : '#fff'
          });
          
          if (isChecked) {
            visualBox.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="width: 8px; height: 8px;"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
          }

          if (cloneCb && cloneCb.parentNode) {
            cloneCb.parentNode.insertBefore(visualBox, cloneCb);
            cloneCb.parentNode.removeChild(cloneCb);
          }
      });

      // 4. CLEANUP
      const hiddenElements = clone.querySelectorAll('.print\\:hidden');
      hiddenElements.forEach(el => el.remove());
      
      const printBlocks = clone.querySelectorAll('.hidden.print\\:block');
      printBlocks.forEach(el => el.classList.remove('hidden'));

      document.body.appendChild(clone);

      // 5. CAPTURE
      const cleanName = formData.jobTitle.replace(/[^a-z0-9]/gi, '_').substring(0, 30);
      const filename = `SPA_${cleanName || 'Job'}_${formData.date}.pdf`;

      const opt = {
        margin: 0,
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
            scale: 3, 
            useCORS: true, 
            logging: false,
            scrollY: 0,
            windowWidth: 1280 
        },
        jsPDF: { 
            unit: 'mm', 
            format: 'a4', 
            orientation: 'portrait' 
        }
      };

      // @ts-ignore
      if (window.html2pdf) {
        // @ts-ignore
        window.html2pdf().set(opt).from(clone).save()
        .then(() => {
          document.body.removeChild(clone);
          setIsPdfGenerating(false);
        }).catch((err: any) => {
          console.error("PDF Generation Error:", err);
          if (document.body.contains(clone)) document.body.removeChild(clone);
          setIsPdfGenerating(false);
          alert("Error generating PDF. Please check console for details.");
        });
      } else {
        alert("PDF generator library is missing. Please refresh the page.");
        if (document.body.contains(clone)) document.body.removeChild(clone);
        setIsPdfGenerating(false);
      }
    }, 600);
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(formData, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `JESA_SPA_${formData.jobTitle.replace(/\s+/g, '_') || 'Task'}_${formData.date}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target?.result as string);
        if (importedData.steps && Array.isArray(importedData.steps)) {
           const filledSteps = [
             ...importedData.steps,
             ...Array(Math.max(0, 12 - importedData.steps.length)).fill({ description: '', hazard: '', control: '', risk: '', completed: false })
           ].slice(0, 12);
           
           setFormData({...importedData, steps: filledSteps});
           setSearchTerm(importedData.jobTitle || '');
           localStorage.setItem('jesa-spa-form-data', JSON.stringify(importedData));
        } else {
           alert("Invalid file format. Please upload a valid JESA SPA JSON file.");
        }
      } catch (error) {
        console.error("Error parsing file:", error);
        alert("Error loading file. Please check the file format.");
      }
    };
    reader.readAsText(file);
    e.target.value = ''; 
  };

  const autoResize = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    e.target.style.height = 'auto';
    e.target.style.height = e.target.scrollHeight + 'px';
  };
  
  const resizeRef = (el: HTMLTextAreaElement | null) => {
      if (el) {
          el.style.height = 'auto';
          el.style.height = el.scrollHeight + 'px';
      }
  };

  const ALL_PPE_OPTIONS = [
    "Helmet", "Safety Shoes", "Glasses", "Hi-Vis Vest", 
    "Gloves", "Ear Plugs", "Face Shield", "Harness", 
    "Respirator", "Goggles", "Welding Mask", "Tyvek Suit"
  ];

  const t = TRANSLATIONS[language];
  const isRTL = language === 'ar';

  return (
    <div className={`min-h-screen bg-gray-100 flex flex-col lg:flex-row font-sans ${isRTL ? 'text-right' : 'text-left'} print:block print:h-auto print:overflow-visible`} dir={isRTL ? 'rtl' : 'ltr'}>
      
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
        accept=".json"
      />

      {/* GLOBAL PRINT BUTTON - FLOATING */}
      <button 
        id="globalPdfBtn" 
        onClick={handlePrint}
        className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-full shadow-2xl flex items-center gap-3 transition-all transform hover:scale-105 z-50 print:hidden border-4 border-white active:scale-95"
        title={t.printAction}
      >
        <Printer className="w-6 h-6" />
        <span className="text-lg">{t.printAction}</span>
      </button>

      {/* LEFT PANEL: INPUT FORM */}
      <div className="w-full lg:w-1/3 p-4 lg:p-6 overflow-y-auto h-screen bg-white shadow-xl z-10 no-print">
        <div className="mb-6 border-b pb-4 flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 text-[#005E87] font-bold text-2xl">
              <Globe className="w-6 h-6" />
              <span>{t.appTitle}</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">{t.appSubtitle}</p>
          </div>
          <div className="relative">
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="text-xs border p-1 rounded bg-gray-50"
            >
              <option value="en">🇺🇸 EN</option>
              <option value="fr">🇫🇷 FR</option>
              <option value="ar">🇲🇦 AR</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {/* Job Search Section */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700 mb-1">{t.jobLabel}</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  className={`w-full p-2 border rounded focus:ring-2 focus:ring-[#00A651] outline-none ${isRTL ? 'pr-9 pl-2' : 'pl-9 pr-2'}`}
                  placeholder={t.searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setFormData({...formData, jobTitle: e.target.value});
                  }}
                />
                <Search className={`w-4 h-4 absolute top-3 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
              </div>
              <button 
                onClick={handleAIAnalysis}
                disabled={!formData.jobTitle}
                className={`bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded flex items-center gap-2 transition-all shadow-md font-bold ${isAnalyzing ? 'opacity-70 cursor-wait' : ''}`}
                title={t.aiButton}
              >
                {isAnalyzing ? (
                  <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                ) : (
                  <Cpu className="w-4 h-4" />
                )}
                <span className="text-sm whitespace-nowrap hidden sm:inline">{t.aiButton}</span>
              </button>
            </div>
            
            {showSuggestions && (
              <ul className="absolute z-50 w-full bg-white border mt-1 max-h-60 overflow-y-auto shadow-lg rounded">
                {filteredJobs.map((job, idx) => (
                  <li 
                    key={idx} 
                    className="p-2 hover:bg-gray-100 cursor-pointer text-sm border-b"
                    onClick={() => handleJobSelect(job)}
                  >
                    <span className="font-bold text-gray-800">{job.title}</span>
                    <span className="text-xs text-gray-500 mx-2">({job.category})</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Basic Info Fields Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600">{t.fullName}</label>
              <input 
                className="w-full p-2 border rounded text-sm" 
                value={formData.fullName}
                onChange={e => setFormData({...formData, fullName: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600">{t.idNumber}</label>
              <input 
                className="w-full p-2 border rounded text-sm" 
                value={formData.employeeId}
                onChange={e => setFormData({...formData, employeeId: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600">{t.permitNumber}</label>
              <div className="relative">
                <input 
                  className={`w-full p-2 border rounded text-sm ${isRTL ? 'pr-8 pl-2' : 'pl-8 pr-2'}`}
                  value={formData.permitNumber}
                  onChange={e => setFormData({...formData, permitNumber: e.target.value})}
                  placeholder="PTW-XXXX"
                />
                <FileText className={`w-3.5 h-3.5 absolute top-2.5 text-gray-400 ${isRTL ? 'right-2.5' : 'left-2.5'}`} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600">{t.date}</label>
              <div className="relative">
                <input 
                  type="date"
                  className={`w-full p-2 border rounded text-sm ${isRTL ? 'pr-8 pl-2' : 'pl-8 pr-2'}`}
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                />
                <Calendar className={`w-3.5 h-3.5 absolute top-2.5 text-gray-400 ${isRTL ? 'right-2.5' : 'left-2.5'}`} />
              </div>
            </div>
          </div>

          <div>
             <label className="block text-xs font-semibold text-gray-600">{t.supervisor}</label>
             <div className="relative">
               <input 
                 className={`w-full p-2 border rounded text-sm bg-gray-50 ${isRTL ? 'pr-8 pl-2' : 'pl-8 pr-2'}`}
                 value={formData.supervisor}
                 onChange={e => setFormData({...formData, supervisor: e.target.value})}
                 placeholder={t.supervisorPlaceholder}
               />
               <UserCheck className={`w-3.5 h-3.5 absolute top-2.5 text-gray-400 ${isRTL ? 'right-2.5' : 'left-2.5'}`} />
             </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600">{t.site}</label>
            <select 
              className="w-full p-2 border rounded text-sm bg-white"
              value={formData.site}
              onChange={e => setFormData({...formData, site: e.target.value})}
            >
              {SITES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
             <label className="block text-xs font-semibold text-gray-600">{t.project}</label>
             <select 
               className="w-full p-2 border rounded text-sm bg-white"
               value={formData.project}
               onChange={e => setFormData({...formData, project: e.target.value})}
             >
               {PROJECTS.map(p => <option key={p} value={p}>{p}</option>)}
             </select>
          </div>

          <div>
             <label className="block text-xs font-semibold text-gray-600">{t.category}</label>
             <select 
               className="w-full p-2 border rounded text-sm bg-white"
               value={formData.category}
               onChange={e => setFormData({...formData, category: e.target.value})}
             >
               {JOB_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
             </select>
          </div>

          {/* Emergency Section Input */}
          <div className="border rounded p-3 bg-red-50">
            <div className="flex items-center gap-2 mb-2 text-red-800 font-semibold text-xs">
              <Siren className="w-4 h-4" /> {t.emergencyHeader}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input 
                className="p-1.5 border rounded text-xs w-full" 
                placeholder={t.emergNumber}
                value={formData.emergency.number}
                onChange={e => handleEmergencyChange('number', e.target.value)}
              />
              <input 
                className="p-1.5 border rounded text-xs w-full" 
                placeholder={t.musterPoint}
                value={formData.emergency.musterPoint}
                onChange={e => handleEmergencyChange('musterPoint', e.target.value)}
              />
              <input 
                className="p-1.5 border rounded text-xs w-full" 
                placeholder={t.firstAider}
                value={formData.emergency.firstAider}
                onChange={e => handleEmergencyChange('firstAider', e.target.value)}
              />
              <input 
                className="p-1.5 border rounded text-xs w-full" 
                placeholder={t.fireExt}
                value={formData.emergency.fireExtinguisher}
                onChange={e => handleEmergencyChange('fireExtinguisher', e.target.value)}
              />
            </div>
          </div>

          {/* Work Party Input */}
          <div className="border rounded p-3 bg-gray-50">
             <div className="flex items-center gap-2 mb-2 text-gray-700 font-semibold text-xs">
               <Users className="w-4 h-4" /> {t.workParty}
             </div>
             <div className="grid grid-cols-2 gap-2">
               {formData.workParty.map((member, i) => (
                 <input 
                   key={i}
                   className="p-1.5 border rounded text-xs w-full"
                   placeholder={`${t.workerPlaceholder} ${i+1}`}
                   value={member}
                   onChange={e => handleWorkPartyChange(i, e.target.value)}
                 />
               ))}
             </div>
          </div>

          <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-bold text-[#005E87] flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> {t.quickActions}
              </h3>
              <span className="text-[10px] text-green-600 flex items-center gap-1 font-medium bg-white px-2 py-0.5 rounded-full shadow-sm border border-green-100" title="Data is saved locally">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                {t.autoSaved}
              </span>
            </div>
            
            <div className="flex flex-col gap-2">
              <div className="flex gap-2">
                 <button 
                  onClick={handleImportClick}
                  className="flex-1 bg-white hover:bg-gray-100 text-gray-700 border border-gray-300 font-bold py-2 px-2 rounded flex items-center justify-center gap-1.5 text-xs transition-colors"
                  title={t.loadProject}
                >
                  <Upload className="w-4 h-4" />
                  {t.loadProject}
                </button>
                <button 
                  onClick={handleExportData}
                  className="flex-1 bg-white hover:bg-gray-100 text-gray-700 border border-gray-300 font-bold py-2 px-2 rounded flex items-center justify-center gap-1.5 text-xs transition-colors"
                  title={t.saveProject}
                >
                  <Save className="w-4 h-4" />
                  {t.saveProject}
                </button>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={handleDownloadPDF}
                  disabled={isPdfGenerating}
                  className="flex-grow bg-[#00A651] hover:bg-green-700 disabled:opacity-70 disabled:cursor-wait text-white font-bold py-2 px-4 rounded flex items-center justify-center gap-2 transition-colors"
                  title={t.downloadPdf}
                >
                  {isPdfGenerating ? (
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  {t.downloadPdf}
                </button>
                <button
                  onClick={handleClearForm}
                  className="bg-white hover:bg-red-50 text-red-600 border border-red-200 font-bold py-2 px-3 rounded flex items-center justify-center transition-colors"
                  title={t.clearForm}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* RIGHT PANEL: LIVE PREVIEW (Becomes Print Output) */}
      <div className="w-full lg:w-2/3 bg-gray-500 p-4 lg:p-8 overflow-y-auto print:p-0 print:m-0 print:bg-white print:w-full print:absolute print:top-0 print:left-0 print:overflow-visible">
        
        {/* A4 CONTAINER */}
        <div id="spa-document" className="bg-white mx-auto shadow-2xl print:shadow-none print:w-full print:m-0" style={{ width: '210mm', minHeight: '297mm', padding: '10mm' }}>
          
          {/* HEADER */}
          <header className="border-b-2 border-[#005E87] pb-2 mb-2 flex justify-between items-end">
            <div>
               <div className="flex items-center gap-4 mb-1">
                 <div className="text-2xl font-black text-[#005E87] tracking-tighter">JESA</div>
                 <div className="h-6 w-px bg-gray-400"></div>
                 <div className="text-2xl font-black text-[#00A651] tracking-tighter">OCP</div>
               </div>
               <h1 className="text-xl font-bold uppercase tracking-wide text-gray-800">{t.printTitle}</h1>
            </div>
            <div className={`${isRTL ? 'text-left' : 'text-right'}`}>
              <div className="text-[10px] text-gray-500">{t.printRef}</div>
              <div className="text-[10px] text-gray-500">{t.printDate}: {new Date().toLocaleDateString()}</div>
            </div>
          </header>

          {/* INFO GRID - ULTRA COMPACT */}
          <div className="bg-slate-50 border border-slate-200 p-2 mb-2 grid grid-cols-5 gap-2 text-[10px]">
            <div>
              <span className="block font-bold text-slate-500">{t.labelSite}</span>
              <div className="font-bold text-slate-900 uppercase truncate">{formData.site}</div>
            </div>
            <div>
              <span className="block font-bold text-slate-500">{t.labelProject}</span>
              <div className="font-bold text-slate-900 uppercase truncate">{formData.project}</div>
            </div>
            <div>
              <span className="block font-bold text-slate-500">{t.labelCategory}</span>
              <div className="font-bold text-slate-900 uppercase truncate">{formData.category}</div>
            </div>
            <div>
              <span className="block font-bold text-slate-500">{t.labelPermit}</span>
              <div className="font-bold text-slate-900 uppercase truncate">{formData.permitNumber || '_________'}</div>
            </div>
            <div>
              <span className="block font-bold text-slate-500">{t.labelDate}</span>
              <div className="font-bold text-slate-900">{formData.date}</div>
            </div>
            <div className="col-span-2">
              <span className="block font-bold text-slate-500">{t.labelTask}</span>
              <div className="font-bold text-slate-900 uppercase">{formData.jobTitle || '_______________________'}</div>
            </div>
            <div className="col-span-2">
              <span className="block font-bold text-slate-500">{t.labelEmp}</span>
              <div className="font-bold text-slate-900">{formData.fullName || '_______________________'}</div>
            </div>
            <div>
              <span className="block font-bold text-slate-500">{t.labelId}</span>
              <div className="font-bold text-slate-900">{formData.employeeId || '___________'}</div>
            </div>
          </div>

          {/* MAIN TABLE */}
          <div className="mb-2">
            <table className="w-full border-collapse border border-slate-300 text-[9px]">
              <thead>
                <tr className="bg-[#005E87] text-white">
                  <th className="border border-slate-300 p-1 w-8 text-center">#</th>
                  <th className={`border border-slate-300 p-1 w-1/4 ${isRTL ? 'text-right' : 'text-left'}`}>{t.thStep}</th>
                  <th className={`border border-slate-300 p-1 w-1/4 ${isRTL ? 'text-right' : 'text-left'}`}>{t.thHazard}</th>
                  <th className="border border-slate-300 p-1 w-8 text-center">{t.thRisk}</th>
                  <th className={`border border-slate-300 p-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t.thControl}</th>
                  <th className="border border-slate-300 p-1 w-8 text-center">✓</th>
                </tr>
              </thead>
              <tbody>
                {formData.steps.map((step, i) => (
                  <tr key={i} className="even:bg-slate-50 break-inside-avoid">
                    <td className="border border-slate-300 p-1 text-center font-bold align-middle">{i + 1}</td>
                    <td className="border border-slate-300 p-1 align-top">
                      <textarea 
                        ref={resizeRef}
                        className="w-full h-full bg-transparent outline-none resize-none hover:bg-yellow-50 focus:bg-white focus:ring-1 focus:ring-blue-300 rounded px-1 transition-colors overflow-hidden text-[9px] leading-tight"
                        rows={1}
                        value={step.description}
                        onChange={(e) => {
                           handleStepChange(i, 'description', e.target.value);
                           autoResize(e);
                        }}
                        placeholder="..."
                      />
                    </td>
                    <td className="border border-slate-300 p-1 align-top">
                       <textarea 
                        ref={resizeRef}
                        className="w-full h-full bg-transparent outline-none resize-none hover:bg-yellow-50 focus:bg-white focus:ring-1 focus:ring-blue-300 rounded px-1 transition-colors overflow-hidden text-[9px] leading-tight"
                        rows={1}
                        value={step.hazard}
                        onChange={(e) => {
                            handleStepChange(i, 'hazard', e.target.value);
                            autoResize(e);
                        }}
                        placeholder="..."
                      />
                    </td>
                    <td className={`border border-slate-300 p-0 align-middle text-center font-bold ${step.risk === 'H' ? 'bg-red-100' : step.risk === 'M' ? 'bg-yellow-100' : step.risk === 'C' ? 'bg-purple-100 text-white' : ''}`}>
                      <select
                        className="bg-transparent w-full h-full text-center outline-none cursor-pointer appearance-none font-bold hover:bg-black/5"
                        value={step.risk}
                        onChange={(e) => handleStepChange(i, 'risk', e.target.value)}
                      >
                         <option value=""></option>
                         <option value="L">L</option>
                         <option value="M">M</option>
                         <option value="H">H</option>
                         <option value="C">C</option>
                      </select>
                    </td>
                    <td className="border border-slate-300 p-1 align-top">
                       <textarea 
                        ref={resizeRef}
                        className="w-full h-full bg-transparent outline-none resize-none hover:bg-yellow-50 focus:bg-white focus:ring-1 focus:ring-blue-300 rounded px-1 transition-colors overflow-hidden text-[9px] leading-tight"
                        rows={1}
                        value={step.control}
                        onChange={(e) => {
                            handleStepChange(i, 'control', e.target.value);
                            autoResize(e);
                        }}
                        placeholder="..."
                      />
                    </td>
                    <td className="border border-slate-300 p-1 text-center align-middle cursor-pointer hover:bg-green-50" onClick={() => toggleStepComplete(i)}>
                       {step.completed ? (
                         <span className="text-green-600 font-bold text-lg">✓</span>
                       ) : (
                         <div className="w-3 h-3 border border-gray-400 mx-auto"></div>
                       )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* LOWER SECTION GRID */}
          <div className="grid grid-cols-2 gap-2 mb-2">
            
            {/* LEFT: RISK MATRIX & PPE */}
            <div className="border border-slate-300 p-2">
               <h3 className="text-[9px] font-bold bg-slate-100 p-1 mb-1 border-b">{t.ppeHeader}</h3>
               <div className="grid grid-cols-4 gap-1 text-[8px] mb-2">
                  {ALL_PPE_OPTIONS.map(ppe => (
                    <label key={ppe} className="flex items-center gap-1 cursor-pointer hover:bg-blue-50">
                      <input 
                        type="checkbox" 
                        checked={formData.selectedPPE.includes(ppe)} 
                        onChange={() => togglePPE(ppe)}
                      /> 
                      {ppe}
                    </label>
                  ))}
               </div>
               
               {/* RISK MATRIX TABLE */}
               <div className="pt-2 border-t border-slate-200">
                 <h4 className="text-[8px] font-bold mb-1">{t.riskMatrixTitle}</h4>
                 <table className="w-full text-[7px] text-center border-collapse">
                   <thead>
                     <tr>
                       <th className="border p-0.5 bg-gray-100">L \ S</th>
                       <th className="border p-0.5 bg-gray-50">{t.matrixLow}</th>
                       <th className="border p-0.5 bg-gray-50">{t.matrixMed}</th>
                       <th className="border p-0.5 bg-gray-50">{t.matrixHigh}</th>
                       <th className="border p-0.5 bg-gray-50">{t.matrixCrit}</th>
                     </tr>
                   </thead>
                   <tbody>
                     <tr>
                       <td className="border p-0.5 font-bold bg-gray-50">{t.matrixLow}</td>
                       <td className="border p-0.5 bg-green-200">{t.matrixLow}</td>
                       <td className="border p-0.5 bg-green-200">{t.matrixLow}</td>
                       <td className="border p-0.5 bg-yellow-200">{t.matrixMed}</td>
                       <td className="border p-0.5 bg-yellow-200">{t.matrixMed}</td>
                     </tr>
                     <tr>
                       <td className="border p-0.5 font-bold bg-gray-50">{t.matrixMed}</td>
                       <td className="border p-0.5 bg-green-200">{t.matrixLow}</td>
                       <td className="border p-0.5 bg-yellow-200">{t.matrixMed}</td>
                       <td className="border p-0.5 bg-red-200">{t.matrixHigh}</td>
                       <td className="border p-0.5 bg-red-200">{t.matrixHigh}</td>
                     </tr>
                     <tr>
                       <td className="border p-0.5 font-bold bg-gray-50">{t.matrixHigh}</td>
                       <td className="border p-0.5 bg-yellow-200">{t.matrixMed}</td>
                       <td className="border p-0.5 bg-red-200">{t.matrixHigh}</td>
                       <td className="border p-0.5 bg-red-200">{t.matrixHigh}</td>
                       <td className="border p-0.5 bg-purple-300 text-white">{t.matrixCrit}</td>
                     </tr>
                     <tr>
                       <td className="border p-0.5 font-bold bg-gray-50">{t.matrixCrit}</td>
                       <td className="border p-0.5 bg-yellow-200">{t.matrixMed}</td>
                       <td className="border p-0.5 bg-red-200">{t.matrixHigh}</td>
                       <td className="border p-0.5 bg-purple-300 text-white">{t.matrixCrit}</td>
                       <td className="border p-0.5 bg-purple-300 text-white">{t.matrixCrit}</td>
                     </tr>
                   </tbody>
                 </table>
               </div>
            </div>

            {/* RIGHT: EMERGENCY */}
            <div className="border border-slate-300 p-2">
               <h3 className="text-[9px] font-bold bg-slate-100 p-1 mb-1 border-b">{t.emergencyHeader}</h3>
               <div className="grid grid-cols-2 gap-2 text-[8px]">
                 <div>
                   <span className="block font-bold">{t.emergNumber}:</span>
                   <span className="text-red-600 font-bold text-sm truncate">{formData.emergency.number || '1900'}</span>
                 </div>
                 <div>
                   <span className="block font-bold">{t.musterPoint}:</span>
                   <span className="border-b border-dotted w-full block h-3 font-mono">{formData.emergency.musterPoint}</span>
                 </div>
                 <div>
                   <span className="block font-bold">{t.firstAider}:</span>
                   <span className="border-b border-dotted w-full block h-3 font-mono">{formData.emergency.firstAider}</span>
                 </div>
                 <div>
                   <span className="block font-bold">{t.fireExt}:</span>
                   <span className="border-b border-dotted w-full block h-3 font-mono">{formData.emergency.fireExtinguisher}</span>
                 </div>
               </div>
            </div>
          </div>

          {/* SIGNATURES - COMPACT */}
          <div className="border border-slate-300 mb-2">
             <h3 className="text-[9px] font-bold bg-slate-100 p-1 border-b text-center">{t.ackHeader}</h3>
             <div className="grid grid-cols-3 text-[9px]">
                {/* 6 Worker Slots from State */}
                {formData.workParty.map((workerName, i) => (
                  <div key={i} className={`border-b border-slate-200 p-1 h-8 ${isRTL ? 'border-l' : 'border-r'}`}>
                    <div className="text-gray-400 text-[7px] mb-1">{t.ackWorkerName} {i+1}:</div>
                    <div className="font-bold truncate">{workerName}</div>
                  </div>
                ))}
             </div>
             <div className="grid grid-cols-2 text-[9px] border-t border-slate-300">
                <div className={`p-2 border-slate-300 ${isRTL ? 'border-l' : 'border-r'}`}>
                   <div className="font-bold mb-4">{t.ackIssuer}</div>
                   <div className="flex justify-between items-end">
                      <span className="truncate max-w-[120px] font-bold">{formData.supervisor || '________________'}</span>
                      <span>{t.sign} ________________</span>
                   </div>
                </div>
                <div className="p-2">
                   <div className="font-bold mb-4">{t.ackHse}</div>
                   <div className="flex justify-between items-end">
                      <span>________________</span>
                      <span>{t.sign} ________________</span>
                   </div>
                </div>
             </div>
          </div>

          {/* CHIEF SUPERVISOR / FINAL AUTHORITY */}
          <div className="border border-[#005E87] bg-blue-50 p-2 mb-2">
             <div className="flex justify-between items-center text-[9px]">
                <div>
                   <span className="block font-bold text-[#005E87] uppercase tracking-wider">{t.chiefHeader}</span>
                   <span className="block font-bold text-lg mt-1">BIROUK Salima</span>
                   <span className="block text-gray-500">{t.chiefTitle}</span>
                </div>
                <div className={`${isRTL ? 'text-left' : 'text-right'}`}>
                   <div className="h-10 w-40 border-b-2 border-[#005E87] mb-1 relative inline-block flex items-end justify-center">
                      <div className="signature-font text-[#005E87] text-2xl absolute bottom-0 left-0 right-0 text-center transform -rotate-2">
                        Birouk Salima
                      </div>
                   </div>
                   <span className="block text-[#005E87] font-bold">{t.authSign}</span>
                </div>
             </div>
          </div>

          {/* FOOTER */}
          <div className="mt-2 text-[8px] text-center text-gray-500 flex justify-between">
            <span>{t.footerPowered}</span>
            <span>{t.footerSwa}</span>
            <span>{t.page}</span>
          </div>

        </div>
      </div>
    </div>
  );
}