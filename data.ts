
import { JobData, HazardControl } from './types';

// UI Translations
export const TRANSLATIONS = {
  en: {
    appTitle: "JESA SPA Generator",
    appSubtitle: "Smart Pre-Task Analysis System v2.1",
    jobLabel: "Job Title / Task Description",
    searchPlaceholder: "e.g. Welding Pipe",
    aiButton: "AI Risk & Tool Analyze",
    fullName: "Full Name",
    idNumber: "ID Number",
    permitNumber: "Permit Number",
    date: "Date",
    supervisor: "Supervisor / Permit Issuer",
    supervisorPlaceholder: "Field Supervisor Name",
    site: "Site Location",
    project: "Project / Unit",
    category: "Job Category",
    emergencyHeader: "Emergency Response",
    emergNumber: "Emergency Number",
    musterPoint: "Muster Point",
    firstAider: "First Aider",
    fireExt: "Fire Extinguisher",
    workParty: "Work Party (Names)",
    workerPlaceholder: "Worker",
    quickActions: "Quick Actions",
    generatePdf: "Generate PDF",
    downloadPdf: "Download PDF",
    saveProject: "Save to File",
    loadProject: "Load File",
    printAction: "Print",
    clearForm: "Clear Form",
    printTitle: "Safety Pre-Task Analysis (SPA)",
    printDate: "Print Date",
    printRef: "Ref: HSE-FRM-001 v2.4",
    labelSite: "SITE LOCATION",
    labelProject: "PROJECT / UNIT",
    labelCategory: "CATEGORY",
    labelPermit: "PERMIT NUMBER",
    labelDate: "DATE",
    labelTask: "TASK DESCRIPTION",
    labelEmp: "EMPLOYEE NAME",
    labelId: "ID NUMBER",
    thStep: "JOB STEP / ACTIVITY",
    thHazard: "HAZARDS",
    thRisk: "R",
    thControl: "CONTROLS (Mitigation)",
    ppeHeader: "PPE REQUIRED & RISK MATRIX",
    riskMatrixTitle: "RISK MATRIX REFERENCE (Likelihood vs Severity)",
    matrixLow: "Low",
    matrixMed: "Med",
    matrixHigh: "High",
    matrixCrit: "Crit",
    ackHeader: "WORK PARTY ACKNOWLEDGEMENT",
    ackWorkerName: "Worker Name",
    ackIssuer: "PERMIT ISSUER / FIELD SUPERVISOR",
    ackHse: "HSE REPRESENTATIVE",
    sign: "Sign:",
    chiefHeader: "Corporate HSE Approval / Chief Supervisor",
    chiefTitle: "HSE Operations Manager - Corporate",
    authSign: "AUTHORIZED SIGNATURE",
    footerPowered: "Powered by JESA HSE Digital Systems",
    footerSwa: "Stop Work Authority must be exercised if conditions change.",
    page: "Page 1 of 1",
    autoSaved: "Auto-saved"
  },
  fr: {
    appTitle: "Générateur SPA JESA",
    appSubtitle: "Système Intelligent d'Analyse des Risques v2.1",
    jobLabel: "Titre du poste / Description de la tâche",
    searchPlaceholder: "ex. Soudage de tuyaux",
    aiButton: "Analyse IA Risques & Outils",
    fullName: "Nom complet",
    idNumber: "Matricule",
    permitNumber: "Numéro de Permis",
    date: "Date",
    supervisor: "Superviseur / Émetteur de Permis",
    supervisorPlaceholder: "Nom du Superviseur",
    site: "Site / Lieu",
    project: "Projet / Unité",
    category: "Catégorie",
    emergencyHeader: "Intervention d'urgence",
    emergNumber: "Numéro d'urgence",
    musterPoint: "Point de rassemblement",
    firstAider: "Secouriste",
    fireExt: "Extincteur",
    workParty: "Équipe de travail (Noms)",
    workerPlaceholder: "Ouvrier",
    quickActions: "Actions rapides",
    generatePdf: "Générer PDF",
    downloadPdf: "Télécharger PDF",
    saveProject: "Sauvegarder",
    loadProject: "Ouvrir Fichier",
    printAction: "Imprimer",
    clearForm: "Effacer",
    printTitle: "Analyse Préliminaire de Sécurité (SPA)",
    printDate: "Date d'impression",
    printRef: "Réf: HSE-FRM-001 v2.4",
    labelSite: "SITE / LIEU",
    labelProject: "PROJET / UNITÉ",
    labelCategory: "CATÉGORIE",
    labelPermit: "N° PERMIS",
    labelDate: "DATE",
    labelTask: "DESCRIPTION TÂCHE",
    labelEmp: "NOM EMPLOYÉ",
    labelId: "MATRICULE",
    thStep: "ÉTAPE / ACTIVITÉ",
    thHazard: "DANGERS",
    thRisk: "R",
    thControl: "MESURES PRÉVENTIVES",
    ppeHeader: "EPI REQUIS & MATRICE DE RISQUES",
    riskMatrixTitle: "RÉFÉRENCE MATRICE DE RISQUES (Probabilité vs Gravité)",
    matrixLow: "Bas",
    matrixMed: "Moy",
    matrixHigh: "Haut",
    matrixCrit: "Crit",
    ackHeader: "RECONNAISSANCE DE L'ÉQUIPE",
    ackWorkerName: "Nom Ouvrier",
    ackIssuer: "ÉMETTEUR / SUPERVISEUR",
    ackHse: "REPRÉSENTANT HSE",
    sign: "Sign:",
    chiefHeader: "Approbation HSE Corporate / Chef Superviseur",
    chiefTitle: "Responsable Opérations HSE - Corporate",
    authSign: "SIGNATURE AUTORISÉE",
    footerPowered: "Propulsé par JESA HSE Digital Systems",
    footerSwa: "L'autorité d'arrêt de travail doit être exercée si les conditions changent.",
    page: "Page 1 sur 1",
    autoSaved: "Sauvegarde auto"
  },
  ar: {
    appTitle: "مولد تحليل السلامة JESA",
    appSubtitle: "نظام ذكي لتحليل مخاطر العمل v2.1",
    jobLabel: "المسمى الوظيفي / وصف المهمة",
    searchPlaceholder: "مثال: لحام الأنابيب",
    aiButton: "تحليل المخاطر والأدوات (AI)",
    fullName: "الاسم الكامل",
    idNumber: "رقم الهوية",
    permitNumber: "رقم التصريح",
    date: "التاريخ",
    supervisor: "المشرف / مصدر التصريح",
    supervisorPlaceholder: "اسم المشرف الميداني",
    site: "الموقع",
    project: "المشروع / الوحدة",
    category: "فئة الوظيفة",
    emergencyHeader: "استجابة الطوارئ",
    emergNumber: "رقم الطوارئ",
    musterPoint: "نقطة التجمع",
    firstAider: "المسعف الأولي",
    fireExt: "طفاية حريق",
    workParty: "فريق العمل (الأسماء)",
    workerPlaceholder: "عامل",
    quickActions: "إجراءات سريعة",
    generatePdf: "إنشاء PDF",
    downloadPdf: "تحميل PDF",
    saveProject: "حفظ كملف",
    loadProject: "تحميل ملف",
    printAction: "طباعة",
    clearForm: "مسح النموذج",
    printTitle: "تحليل السلامة قبل العمل (SPA)",
    printDate: "تاريخ الطباعة",
    printRef: "مرجع: HSE-FRM-001 v2.4",
    labelSite: "الموقع",
    labelProject: "المشروع / الوحدة",
    labelCategory: "الفئة",
    labelPermit: "رقم التصريح",
    labelDate: "التاريخ",
    labelTask: "وصف المهمة",
    labelEmp: "اسم الموظف",
    labelId: "رقم الهوية",
    thStep: "خطوة العمل / النشاط",
    thHazard: "المخاطر",
    thRisk: "م",
    thControl: "الضوابط (التخفيف)",
    ppeHeader: "معدات الوقاية ومصفوفة المخاطر",
    riskMatrixTitle: "مرجع مصفوفة المخاطر (الاحتمالية مقابل الشدة)",
    matrixLow: "منخفض",
    matrixMed: "متوسط",
    matrixHigh: "عالي",
    matrixCrit: "حرج",
    ackHeader: "إقرار فريق العمل",
    ackWorkerName: "اسم العامل",
    ackIssuer: "مصدر التصريح / المشرف الميداني",
    ackHse: "ممثل الصحة والسلامة والبيئة",
    sign: "توقيع:",
    chiefHeader: "موافقة HSE للشركات / كبير المشرفين",
    chiefTitle: "مدير عمليات HSE - Corporate",
    authSign: "توقيع معتمد",
    footerPowered: "بدعم من أنظمة JESA HSE الرقمية",
    footerSwa: "يجب ممارسة سلطة إيقاف العمل إذا تغيرت الظروف.",
    page: "صفحة 1 من 1",
    autoSaved: "حفظ تلقائي"
  }
};

// Expanded Database to cover a wide range of industrial roles
export const JOBS_DATABASE: JobData[] = [
  // Engineering & Technical
  { title: "Mechanical Engineer", category: "Engineering" },
  { title: "Electrical Engineer", category: "Engineering" },
  { title: "Civil Engineer", category: "Engineering" },
  { title: "Process Engineer", category: "Engineering" },
  { title: "Instrumentation Engineer", category: "Engineering" },
  { title: "Piping Engineer", category: "Engineering" },
  { title: "Reliability Engineer", category: "Engineering" },
  { title: "Mining Engineer", category: "Engineering" },
  { title: "Geologist", category: "Engineering" },
  { title: "Surveyor", category: "Engineering" },

  // Construction & Trades (Hot Work / Mechanical)
  { title: "Welder (TIG/MIG)", category: "Hot Work" },
  { title: "Pipe Fitter", category: "Construction" },
  { title: "Boilermaker", category: "Hot Work" },
  { title: "Mechanical Fitter", category: "Maintenance" },
  { title: "Millwright", category: "Maintenance" },
  { title: "Grinder / Helper", category: "Hot Work" },
  { title: "Steel Erector", category: "Construction" },
  { title: "Insulator / Lagger", category: "Maintenance" },

  // Electrical & Instrumentation
  { title: "HV Electrician", category: "Electrical" },
  { title: "LV Electrician", category: "Electrical" },
  { title: "Instrumentation Technician", category: "Electrical" },
  { title: "Cable Jointer", category: "Electrical" },
  { title: "Analyzer Technician", category: "Electrical" },

  // Lifting & Rigging
  { title: "Crane Operator (Mobile)", category: "Lifting" },
  { title: "Crane Operator (Overhead)", category: "Lifting" },
  { title: "Rigger", category: "Lifting" },
  { title: "Banksman / Flagman", category: "Lifting" },
  { title: "Forklift Operator", category: "Lifting" },

  // Civil & Heavy Equipment
  { title: "Excavator Operator", category: "Excavation" },
  { title: "Loader Operator", category: "Mining" },
  { title: "Bulldozer Operator", category: "Mining" },
  { title: "Dump Truck Driver", category: "Mining" },
  { title: "Scaffolder", category: "Height Work" },
  { title: "Concrete Worker", category: "Civil" },
  { title: "Carpenter", category: "Civil" },

  // Operations & Chemical
  { title: "Plant Operator", category: "Operations" },
  { title: "Control Room Operator", category: "Operations" },
  { title: "Acid Plant Operator", category: "Chemical" },
  { title: "Ammonia Plant Operator", category: "Chemical" },
  { title: "Fertilizer Plant Operator", category: "Operations" },
  { title: "Laboratory Technician", category: "Chemical" },
  { title: "Field Operator", category: "Operations" },

  // HSE & Support
  { title: "HSE Manager", category: "Management" },
  { title: "HSE Supervisor", category: "Field Supervision" },
  { title: "Safety Watch", category: "Safety Support" },
  { title: "Fire Watch", category: "Safety Support" },
  { title: "Confined Space Entrant", category: "Confined Space" },
  { title: "Hole Watcher", category: "Confined Space" },
  { title: "General Laborer", category: "Construction" },
  { title: "Warehouse Supervisor", category: "Logistics" },
  { title: "Cleaner / Housekeeping", category: "Support" }
];

// ------------------------------------------------------------------
// SMART TOOL SELECTOR: Generates specific tool lists based on keywords
// ------------------------------------------------------------------
const getToolsForJob = (title: string, category: string, site: string): string[] => {
  const t = title.toLowerCase();
  const c = category.toLowerCase();
  const s = site.toLowerCase();
  const tools = new Set<string>();

  // 1. UNIVERSAL TOOLS
  tools.add("Standard PPE");
  tools.add("Communication Radio");

  // 2. SITE SPECIFIC TOOLS
  if (s.includes("jorf") || s.includes("acid") || s.includes("chem") || s.includes("safi")) {
    tools.add("Gas Monitor (Multi-gas)");
    tools.add("Escape Mask");
  }
  if (s.includes("mine") || s.includes("quarry") || s.includes("benguerir") || s.includes("khouribga")) {
    tools.add("Dust Mask (P3)");
    tools.add("Vehicle Buggy Whip");
  }

  // 3. JOB SPECIFIC TOOLS
  // Electrical
  if (t.includes("electr") || t.includes("instrument") || c.includes("electrical")) {
    tools.add("LOTO Kit (Red Lock/Tag)");
    tools.add("Multimeter (Fluke/Calibrated)");
    tools.add("Insulated Hand Tools (1000V)");
    tools.add("Voltage Detector");
    tools.add("Arc Flash Suit (if HV)");
    tools.add("Schematic Drawings");
  }

  // Welding / Hot Work
  if (t.includes("weld") || t.includes("boilermaker") || t.includes("grinder") || c.includes("hot")) {
    tools.add("Welding Machine & Leads");
    tools.add("Grinder (Deadman Switch)");
    tools.add("Fire Extinguisher (Dry Powder)");
    tools.add("Welding Screen/Habit");
    tools.add("Chipping Hammer");
    tools.add("Face Shield");
  }

  // Lifting / Rigging
  if (t.includes("crane") || t.includes("rig") || t.includes("lift") || t.includes("bank")) {
    tools.add("Lifting Gear (Slings/Shackles)");
    tools.add("Taglines (Non-conductive)");
    tools.add("Load Charts");
    tools.add("Anemometer (Wind Meter)");
    tools.add("Whistle / Radio");
    tools.add("Crane Logbook");
  }

  // Scaffolding / Height
  if (t.includes("scaffold") || t.includes("height")) {
    tools.add("Scaffolder's Wrench");
    tools.add("Spirit Level");
    tools.add("Tape Measure");
    tools.add("Gin Wheel & Rope");
    tools.add("Harness (Double Lanyard)");
    tools.add("Scafftag Kit");
  }

  // Mechanical / Fitting
  if (t.includes("mech") || t.includes("fitter") || t.includes("millwright") || t.includes("pipe")) {
    tools.add("Hand Tools (Spanners/Sockets)");
    tools.add("Torque Wrench (Calibrated)");
    tools.add("Impact Wrench");
    tools.add("Flange Spreader");
    tools.add("Gasket Scraper");
    tools.add("Cleaning Rags");
  }

  // Civil / Excavation
  if (t.includes("excav") || t.includes("civil") || t.includes("concrete") || c.includes("excav")) {
    tools.add("Shovel & Pickaxe");
    tools.add("Cable Detector (CAT Scan)");
    tools.add("Shoring Materials");
    tools.add("Ladder (Access/Egress)");
    tools.add("Laser Level");
  }

  // Heavy Equipment
  if (t.includes("operator") && (t.includes("loader") || t.includes("dozer") || t.includes("truck"))) {
    tools.add("Pre-start Checklist");
    tools.add("Wheel Chocks");
    tools.add("Fire Extinguisher");
    tools.add("Spill Kit");
  }

  // Chemical / Process
  if ((t.includes("operator") && !t.includes("crane")) || t.includes("lab") || c.includes("chem")) {
    tools.add("Valve Key");
    tools.add("Sampling Bottles");
    tools.add("Chemical Suit (Tyvek)");
    tools.add("Flashlight (Intrinsically Safe)");
  }

  // Fallback
  if (tools.size < 3) {
    tools.add("Task Specific Hand Tools");
    tools.add("Inspection Checklist");
  }

  return Array.from(tools);
};


// ------------------------------------------------------------------
// SMART ANALYZER: Generates 12 Context-Aware Steps
// ------------------------------------------------------------------
export const analyzeJobRisks = (jobTitle: string, category: string, site: string = "", project: string = ""): { 
  steps: { description: string; hazard: string; control: string; risk: string; completed: boolean }[],
  ppe: string[] 
} => {
  const lowerTitle = jobTitle.toLowerCase();
  const lowerCat = category.toLowerCase();
  const lowerSite = site.toLowerCase();
  const lowerProject = project.toLowerCase();
  
  const steps: { description: string; hazard: string; control: string; risk: string; completed: boolean }[] = [];
  const ppe = ["Helmet", "Safety Shoes", "Glasses", "Hi-Vis Vest", "Gloves"]; // Baseline PPE

  // --- STEP 1: PREPARATION (Universal) ---
  steps.push({
    description: "Task Preparation & Authorization.",
    hazard: "Unplanned work, Lack of competency, Conflicting activites.",
    risk: "M",
    control: "Obtain valid PTW. Conduct TBT with team. Verify worker training/credentials.",
    completed: false
  });

  // --- STEP 2: SITE/PROJECT HAZARDS (Context Aware) ---
  if (lowerSite.includes("jorf") || lowerSite.includes("acid")) {
    steps.push({
      description: `Access to Process Area (${site}).`,
      hazard: "Toxic Gas Release (NH3/SO2/H2S), Chemical Burns.",
      risk: "H",
      control: "Wear Personal Gas Monitor. Carry Escape Mask. Identify Safety Showers & Windsock.",
      completed: false
    });
    ppe.push("Gas Monitor", "Respirator", "Face Shield");
  } else if (lowerSite.includes("mine") || lowerSite.includes("quarry")) {
    steps.push({
      description: "Mine Site / Pit Entry.",
      hazard: "Haul Road Traffic, Dust Inhalation, Slope Failure.",
      risk: "H",
      control: "Radio communication with Dispatch. Use Buggy Whip. P3 Dust Mask. Stay clear of highwalls.",
      completed: false
    });
    ppe.push("Respirator");
  } else {
    steps.push({
      description: "Site Access & Work Area Inspection.",
      hazard: "Slips, Trips, Falls, Uneven ground, Static hazards.",
      risk: "L",
      control: "Walkdown work area. Remove trip hazards. Establish barriers if needed.",
      completed: false
    });
  }

  // --- STEP 3: TOOLS INSPECTION (Generated) ---
  const toolsList = getToolsForJob(jobTitle, category, site);
  steps.push({
    description: `Inspect Tools: ${toolsList.slice(0, 4).join(", ")}...`,
    hazard: "Defective tools, Wrong tool for job, Electric shock.",
    risk: "M",
    control: "Visual inspection tag check. Remove damaged tools. Ensure guards are in place.",
    completed: false
  });

  // --- STEP 4: WORK AREA SETUP (Universal) ---
  steps.push({
    description: "Work Area Establishment & Isolation.",
    hazard: "Unauthorized entry, Struck-by vehicle, Energy release.",
    risk: "M",
    control: "Install hard barricades & signage. Verify isolation (LOTO) points. Check lighting levels.",
    completed: false
  });

  // --- STEPS 5, 6, 7: CORE TASK (Archetype Based) ---
  // Note: Each archetype MUST push exactly 3 steps to maintain the 12-step flow
  
  // ARCHETYPE: HOT WORK / WELDING
  if (lowerTitle.includes("weld") || lowerTitle.includes("grind") || lowerTitle.includes("burn") || lowerCat.includes("hot")) {
    steps.push({
      description: "Setup Hot Work Habitat.",
      hazard: "Fire, Sparks igniting nearby combustibles.",
      risk: "H",
      control: "Remove combustibles (10m). Cover drains. Deploy Fire Extinguisher. Assign Fire Watch.",
      completed: false
    });
    steps.push({
      description: "Perform Grinding / Welding tasks.",
      hazard: "UV Radiation, Fumes, Hot Metal, Flying particles.",
      risk: "H",
      control: "Wear Welding Helmet/Face Shield. Use LEV/Fume extraction. Leather Apron/Gloves.",
      completed: false
    });
    steps.push({
      description: "Post-Weld Cooling.",
      hazard: "Hot surfaces, Residual fire risk.",
      risk: "M",
      control: "Maintain Fire Watch for 30mins. Barricade hot material. Mark 'HOT'.",
      completed: false
    });
    ppe.push("Welding Mask", "Face Shield", "Tyvek Suit");
  }

  // ARCHETYPE: ELECTRICAL / INSTRUMENTATION
  else if (lowerTitle.includes("electr") || lowerTitle.includes("instrument") || lowerCat.includes("electrical")) {
    steps.push({
      description: "Isolation of Energy Source.",
      hazard: "Electrocution, Unexpected Start-up, Arc Flash.",
      risk: "C",
      control: "Apply LOTO (Lock & Tag). Identify correct isolation point. Wear Arc Flash PPE.",
      completed: false
    });
    steps.push({
      description: "Verify Dead (Zero Energy).",
      hazard: "Residual energy, False reading.",
      risk: "H",
      control: "Test-Before-Touch. Use calibrated voltage detector. Prove-Test-Prove method.",
      completed: false
    });
    steps.push({
      description: "Perform Termination / Repair.",
      hazard: "Sharp edges, Tight spaces, Wire strands.",
      risk: "M",
      control: "Use insulated tools. Good lighting. Ergonomic positioning.",
      completed: false
    });
    ppe.push("Face Shield");
  }

  // ARCHETYPE: WORK AT HEIGHT / SCAFFOLDING
  else if (lowerTitle.includes("scaffold") || lowerTitle.includes("roof") || lowerCat.includes("height")) {
    steps.push({
      description: "Setup Access (Ladder/MEWP).",
      hazard: "Unstable ground, Fall from ladder.",
      risk: "H",
      control: "Secure ladder top/bottom. Check MEWP certs. Inspect harness/lanyard.",
      completed: false
    });
    steps.push({
      description: "Working at Elevation.",
      hazard: "Fall from height (>1.8m), Suspension trauma.",
      risk: "C",
      control: "100% Tie-off (Double Lanyards). Anchor to structural steel. Don't overreach.",
      completed: false
    });
    steps.push({
      description: "Material Handling at Height.",
      hazard: "Dropped Objects hitting personnel below.",
      risk: "H",
      control: "Tether all tools. Establish Drop Zone barricade below. Use gin wheel/rope.",
      completed: false
    });
    ppe.push("Harness");
  }

  // ARCHETYPE: LIFTING / CRANE
  else if (lowerTitle.includes("crane") || lowerTitle.includes("rig") || lowerTitle.includes("lift")) {
    steps.push({
      description: "Crane Setup & Outriggers.",
      hazard: "Ground failure, Crane tipping, Overhead lines.",
      risk: "H",
      control: "Use outrigger pads. Check ground stability. Maintain distance from power lines.",
      completed: false
    });
    steps.push({
      description: "Rigging the Load.",
      hazard: "Load slip, Defective rigging, Pinch points.",
      risk: "H",
      control: "Inspect slings/shackles. Determine CoG. Use Taglines. Hands-off load.",
      completed: false
    });
    steps.push({
      description: "Perform Lift.",
      hazard: "Swinging load, Failure of equipment.",
      risk: "C",
      control: "Follow Lift Plan. Banksman directs. No one under load. Smooth operation.",
      completed: false
    });
  }

  // ARCHETYPE: EXCAVATION / CIVIL
  else if (lowerTitle.includes("excav") || lowerTitle.includes("civil") || lowerCat.includes("excav")) {
    steps.push({
      description: "Verify Utilities & Trench Setup.",
      hazard: "Strike underground cable/pipe, Trench collapse.",
      risk: "H",
      control: "Scan area (CAT). Use Spotter. Ensure shoring/benching for depth >1.2m.",
      completed: false
    });
    steps.push({
      description: "Excavation / Digging.",
      hazard: "Vehicle/Pedestrian interaction, Dust.",
      risk: "M",
      control: "Establish exclusion zone. Water suppression for dust. Eye contact with operator.",
      completed: false
    });
    steps.push({
      description: "Access & Egress.",
      hazard: "Slips, Trapped in trench.",
      risk: "M",
      control: "Ladder every 7m. Keep spoil pile 1m back from edge.",
      completed: false
    });
    ppe.push("Ear Plugs");
  }

   // ARCHETYPE: CHEMICAL / PROCESS OPS
  else if (lowerTitle.includes("operator") || lowerTitle.includes("process") || lowerCat.includes("chem")) {
    steps.push({
      description: "Verify System Status.",
      hazard: "Pressure, Temperature, Unexpected flow.",
      risk: "H",
      control: "Check gauges/HMI. Verify valve positions. Communicate with Control Room.",
      completed: false
    });
    steps.push({
      description: "Process Interaction / Sampling.",
      hazard: "Chemical splash, Toxic inhalation.",
      risk: "H",
      control: "Stand upwind. Wear chemical suit/gloves. Use sampling cabinet/closed loop.",
      completed: false
    });
    steps.push({
      description: "Routine Monitoring.",
      hazard: "Noise, Heat Stress, Fatigue.",
      risk: "M",
      control: "Hydration breaks. Rotation. Hearing protection in high noise areas.",
      completed: false
    });
    ppe.push("Goggles", "Tyvek Suit", "Respirator");
  }

  // DEFAULT ARCHETYPE (General Maintenance/Labor)
  else {
    steps.push({
      description: "Setup Work Area.",
      hazard: "Congestion, Unauthorized entry.",
      risk: "L",
      control: "Barricade area. Post signs. Arrange tools.",
      completed: false
    });
    steps.push({
      description: "Execute assigned task.",
      hazard: "Manual Handling, Pinch Points, Sharp edges.",
      risk: "M",
      control: "Use mechanical aids. Wear gloves. Correct lifting technique (knees bent).",
      completed: false
    });
    steps.push({
      description: "Material Movement.",
      hazard: "Dropped items, Back strain.",
      risk: "M",
      control: "Team lift for heavy items (>25kg). Clear path.",
      completed: false
    });
  }

  // --- STEP 8: MANUAL HANDLING & ERGONOMICS (Universal) ---
  steps.push({
    description: "Manual Handling & Ergonomics.",
    hazard: "Back injury, Pinch points, Musculoskeletal strain.",
    risk: "M",
    control: "Use team lift for >25kg. Keep back straight. Use mechanical aids (trolleys/hoists).",
    completed: false
  });

  // --- STEP 9: SIMOPS & COMMUNICATION (Context) ---
  if (lowerProject.includes("shutdown")) {
    steps.push({
      description: "Working in Congested Area (SIMOPS).",
      hazard: "Clash with other trades, Overhead work.",
      risk: "H",
      control: "Attend SIMOPS meeting. Watch for overhead loads. Clear radio communication.",
      completed: false
    });
  } else {
     steps.push({
      description: "Co-activity & Communication.",
      hazard: "Miscommunication, Interaction with other work groups.",
      risk: "L",
      control: "Inform nearby work parties. Agree on priority. Use hand signals.",
      completed: false
    });
  }

  // --- STEP 10: ENVIRONMENT & WASTE (Universal) ---
  steps.push({
      description: "Waste Management & Environment.",
      hazard: "Spills, Contamination, Fire risk.",
      risk: "L",
      control: "Segregate waste (Hazardous/General). Use drip trays. No burning on site.",
      completed: false
  });

  // --- STEP 11: DYNAMIC MONITORING (Universal) ---
  steps.push({
    description: "Dynamic Risk Assessment (Ongoing).",
    hazard: "Changing weather, Fatigue, Gas leaks, New hazards.",
    risk: "H",
    control: "Stop Work Authority if conditions change. Periodic gas tests. Hydration breaks.",
    completed: false
  });

  // --- STEP 12: COMPLETION (Universal) ---
  steps.push({
    description: "Job Completion & Demobilization.",
    hazard: "Leftover hazards, Tools left behind, Unsafe condition.",
    risk: "L",
    control: "Housekeeping. Remove LOTO. Return PTW to issuer. Debrief team.",
    completed: false
  });

  // Deduplicate PPE
  const uniquePPE = Array.from(new Set(ppe));

  return { steps, ppe: uniquePPE };
};

// Deprecated: kept for backward compatibility if needed
export const getAutoFilledSteps = (jobTitle: string) => {
  return analyzeJobRisks(jobTitle, "").steps;
};
