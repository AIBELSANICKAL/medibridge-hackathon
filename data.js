// MediBridge Kottayam — Curated Medicines, Kottayam Hubs & Built-in Demo Pharmacies
// NOTE: All brand pack sizes/MRPs are intentionally null until verified against physical strips.
// Generic pack sizes match standard PMBI / Jan Aushadhi strip/cartridge counts.

export const KOTTAYAM_HUBS = [
  { id: "kottayam", name: "Kottayam Town", lat: 9.5916, lon: 76.5222 },
  { id: "pala", name: "Pala", lat: 9.7128, lon: 76.6828 },
  { id: "ettumanoor", name: "Ettumanoor", lat: 9.6708, lon: 76.5608 },
  { id: "changanassery", name: "Changanassery", lat: 9.4428, lon: 76.5368 },
  { id: "kanjirappally", name: "Kanjirappally", lat: 9.5572, lon: 76.7897 },
  { id: "vaikom", name: "Vaikom", lat: 9.7478, lon: 76.3961 }
];

export const BUILT_IN_PHARMACIES = [
  {
    id: "ktm-karunya-mch",
    name: "Karunya Community Pharmacy (Kottayam MCH)",
    town: "Gandhinagar, Kottayam",
    address: "Medical College Campus, Gandhinagar, Kottayam",
    lat: 9.6311,
    lon: 76.5318,
    phone: "0481-2597311",
    hours: "Open 24 Hours (verify locally)",
    type: "Government / Karunya",
    source: "builtin"
  },
  {
    id: "ktm-janaushadhi-baker",
    name: "PMBJP Jan Aushadhi Kendra — Baker Jn",
    town: "Kottayam Town",
    address: "Near Baker Junction, MC Road, Kottayam",
    lat: 9.5938,
    lon: 76.5204,
    phone: "0481-2561200",
    hours: "8:30 AM – 8:30 PM",
    type: "Jan Aushadhi",
    source: "builtin"
  },
  {
    id: "ktm-pala-janaushadhi",
    name: "Jan Aushadhi Medical Store — Pala",
    town: "Pala",
    address: "Near Kottaramattom Bus Stand, Pala",
    lat: 9.7135,
    lon: 76.6805,
    phone: "04822-212450",
    hours: "8:30 AM – 8:00 PM",
    type: "Jan Aushadhi",
    source: "builtin"
  },
  {
    id: "ktm-pala-stthomas",
    name: "Marian Care Pharmacy — Pala Town",
    town: "Pala",
    address: "Main Road, Near General Hospital, Pala",
    lat: 9.7112,
    lon: 76.6852,
    phone: "04822-214890",
    hours: "8:00 AM – 9:30 PM",
    type: "Retail Pharmacy",
    source: "builtin"
  },
  {
    id: "ktm-ettumanoor-neethi",
    name: "Neethi Medical Store — Ettumanoor",
    town: "Ettumanoor",
    address: "Temple Road, Ettumanoor",
    lat: 9.6695,
    lon: 76.5619,
    phone: "0481-2535400",
    hours: "8:30 AM – 8:30 PM",
    type: "Co-operative / Neethi",
    source: "builtin"
  },
  {
    id: "ktm-choondacherry-care",
    name: "Choondacherry Community Medicals",
    town: "Choondacherry / Bharananganam",
    address: "Palai–Thodupuzha Road, Choondacherry",
    lat: 9.7268,
    lon: 76.7261,
    phone: "04822-238110",
    hours: "8:00 AM – 9:00 PM",
    type: "Retail Pharmacy",
    source: "builtin"
  },
  {
    id: "ktm-changanassery-karunya",
    name: "Karunya Pharmacy — Changanassery",
    town: "Changanassery",
    address: "Near Taluk Hospital, Changanassery",
    lat: 9.4451,
    lon: 76.5392,
    phone: "0481-2420710",
    hours: "8:00 AM – 8:00 PM",
    type: "Government / Karunya",
    source: "builtin"
  },
  {
    id: "ktm-kanjirappally-janaushadhi",
    name: "Jan Aushadhi Kendra — Kanjirappally",
    town: "Kanjirappally",
    address: "NH 183, Near General Hospital, Kanjirappally",
    lat: 9.5561,
    lon: 76.7875,
    phone: "04828-202900",
    hours: "8:30 AM – 8:00 PM",
    type: "Jan Aushadhi",
    source: "builtin"
  },
  {
    id: "ktm-vaikom-neethi",
    name: "Neethi Medicals — Vaikom",
    town: "Vaikom",
    address: "Boat Jetty Road, Vaikom",
    lat: 9.7462,
    lon: 76.3948,
    phone: "04829-222340",
    hours: "8:30 AM – 8:30 PM",
    type: "Co-operative / Neethi",
    source: "builtin"
  },
  {
    id: "ktm-kottayam-medplus",
    name: "Kanjikuzhy 24x7 Care Pharmacy",
    town: "Kanjikuzhy, Kottayam",
    address: "KK Road, Kanjikuzhy, Kottayam",
    lat: 9.5892,
    lon: 76.5446,
    phone: "0481-2574411",
    hours: "Open 24 Hours (verify locally)",
    type: "Retail Pharmacy",
    source: "builtin"
  }
];

export const MEDICINES = [
  {
    id: "augmentin-625",
    brandName: "Augmentin 625 Duo",
    genericName: "Amoxycillin 500 mg + Clavulanic Acid 125 mg",
    salt: "Amoxycillin Trihydrate (500 mg) + Potassium Clavulanate (125 mg)",
    category: "Antibiotic",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 6,
    genericPackPrice: null, // VERIFY & FILL: PMBI Jan Aushadhi MRP for strip of 6
    brandPackSize: null,    // VERIFY & FILL: Retail strip size
    brandPackPrice: null,   // VERIFY & FILL: Retail strip MRP
    keywords: [
      "augmentin", "amoxycillin", "amoxicillin", "clavulanate", "antibiotic",
      "infection", "throat", "dental", "ear", "sinus",
      "അണുബാധ", "ആന്റിബയോട്ടിക്", "തൊണ്ടവേദന", "പല്ലുവേദന"
    ],
    en: {
      uses: "Treats bacterial infections of the throat, ear, sinuses, lungs, urinary tract, skin, and teeth.",
      howToTake: "Take at the start of a meal to reduce stomach upset. Complete the full prescribed course even if you feel better.",
      sideEffects: "Mild diarrhoea, nausea, stomach discomfort, or mild skin rash.",
      warnings: "Do NOT take if allergic to penicillin. Inform your doctor about liver or kidney problems. Never share or self-prescribe antibiotics."
    },
    ml: {
      uses: "തൊണ്ട, ചെവി, സൈനസ്, ശ്വാസകോശം, മൂത്രനാളി, പല്ല് എന്നിവയിലെ ബാക്ടീരിയൽ അണുബാധകൾക്ക് ഉപയോഗിക്കുന്നു.",
      howToTake: "വയറുവേദന കുറയ്ക്കാൻ ഭക്ഷണത്തോടൊപ്പം കഴിക്കുക. രോഗം ഭേദമായി തോന്നിയാലും ഡോക്ടർ നിർദ്ദേശിച്ച കോഴ്സ് മുഴുവൻ പൂർത്തിയാക്കുക.",
      sideEffects: "നേരിയ വയറിളക്കം, ഓക്കാനം, വയറിലെ അസ്വസ്ഥത, അല്ലെങ്കിൽ ചർമ്മത്തിൽ ചൊറിച്ചിൽ.",
      warnings: "പെനിസിലിൻ അലർജി ഉള്ളവർ കഴിക്കരുത്. കരൾ അല്ലെങ്കിൽ വൃക്ക രോഗമുള്ളവർ ഡോക്ടറെ അറിയിക്കുക. സ്വയം ചികിത്സ ഒഴിവാക്കുക."
    }
  },
  {
    id: "dolo-650",
    brandName: "Dolo 650",
    genericName: "Paracetamol 650 mg (Jan Aushadhi)",
    salt: "Paracetamol / Acetaminophen (650 mg)",
    category: "Fever & Pain Relief",
    rxRequired: false,
    unitLabel: "tablet",
    genericPackSize: 15,
    genericPackPrice: 12,   // VERIFY PMBI MRP: Reference strip of 15
    brandPackSize: null,    // VERIFY & FILL
    brandPackPrice: null,   // VERIFY & FILL
    keywords: [
      "dolo", "paracetamol", "acetaminophen", "fever", "headache", "body pain", "painkiller",
      "പനി", "തലവേദന", "വേദന", "ശരീരവേദന", "പാരസെറ്റമോൾ"
    ],
    en: {
      uses: "Reduces fever and relieves mild-to-moderate pain such as headache, body ache, or toothache.",
      howToTake: "Take after food with water. Keep at least 4–6 hours between doses and do not exceed the doctor's daily limit.",
      sideEffects: "Generally well tolerated at prescribed doses; rare nausea or allergic rash.",
      warnings: "Avoid combining with other cold/flu medicines that also contain paracetamol. Avoid alcohol; high doses can harm the liver."
    },
    ml: {
      uses: "പനി കുറയ്ക്കാനും തലവേദന, ശരീരവേദന, പല്ലുവേദന തുടങ്ങിയ നേരിയ വേദനകൾ മാറ്റാനും ഉപയോഗിക്കുന്നു.",
      howToTake: "ഭക്ഷണശേഷം വെള്ളത്തോടൊപ്പം കഴിക്കുക. രണ്ട് ഡോസുകൾക്കിടയിൽ കുറഞ്ഞത് 4 മുതൽ 6 മണിക്കൂർ ഇടവേള പാലിക്കുക.",
      sideEffects: "നിർദ്ദേശിച്ച അളവിൽ സാധാരണയായി സുരക്ഷിതമാണ്; അപൂർവ്വമായി ഓക്കാനം അല്ലെങ്കിൽ ചർമ്മത്തിൽ തടിപ്പ്.",
      warnings: "പാരസെറ്റമോൾ അടങ്ങിയ മറ്റ് ജലദോഷ മരുന്നുകളോടൊപ്പം കഴിക്കരുത്. മദ്യപാനം ഒഴിവാക്കുക; അമിത അളവ് കരളിന് ദോഷകരമാണ്."
    }
  },
  {
    id: "glycomet-gp1",
    brandName: "Glycomet-GP 1",
    genericName: "Glimepiride 1 mg + Metformin 500 mg SR",
    salt: "Glimepiride (1 mg) + Metformin Hydrochloride (500 mg)",
    category: "Diabetes (Type 2)",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: null, // VERIFY & FILL: PMBI MRP for strip of 10
    brandPackSize: null,    // VERIFY & FILL
    brandPackPrice: null,   // VERIFY & FILL
    keywords: [
      "glycomet", "glimepiride", "metformin", "sugar", "diabetes", "diabetic", "blood sugar",
      "പ്രമേഹം", "ഷുഗർ", "ഡയബറ്റിസ്"
    ],
    en: {
      uses: "Helps control high blood sugar levels in adults with Type 2 diabetes alongside diet and exercise.",
      howToTake: "Swallow whole with your first main meal of the day (usually breakfast). Do not skip meals after taking it.",
      sideEffects: "Low blood sugar (sweating, dizziness, shakiness), mild stomach upset, or metallic taste.",
      warnings: "Keep glucose/sugar handy in case of sudden low blood sugar. Avoid excess alcohol. Regular kidney & HbA1c checks are advised."
    },
    ml: {
      uses: "ടൈപ്പ് 2 പ്രമേഹമുള്ളവരിൽ രക്തത്തിലെ പഞ്ചസാരയുടെ അളവ് നിയന്ത്രിക്കാൻ ഭക്ഷണനിയന്ത്രണത്തോടൊപ്പം ഉപയോഗിക്കുന്നു.",
      howToTake: "ദിവസത്തിലെ പ്രധാന ഭക്ഷണത്തോടൊപ്പം (സാധാരണയായി പ്രഭാതഭക്ഷണം) പൊട്ടിക്കാതെ വിഴുങ്ങുക. മരുന്ന് കഴിച്ച ശേഷം ഭക്ഷണം ഒഴിവാക്കരുത്.",
      sideEffects: "രക്തത്തിലെ പഞ്ചസാര കുറയൽ (വിയർപ്പ്, തലകറക്കം, വിറയൽ), നേരിയ വയറുവേദന.",
      warnings: "പെട്ടെന്ന് ഷുഗർ കുറഞ്ഞാൽ കഴിക്കാൻ പഞ്ചസാരയോ ഗ്ലൂക്കോസോ കൈയിൽ കരുതുക. മദ്യപാനം ഒഴിവാക്കുക."
    }
  },
  {
    id: "telma-40",
    brandName: "Telma 40",
    genericName: "Telmisartan 40 mg (Jan Aushadhi)",
    salt: "Telmisartan (40 mg)",
    category: "Blood Pressure (BP)",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 12,   // VERIFY PMBI MRP: Reference strip of 10
    brandPackSize: null,    // VERIFY & FILL
    brandPackPrice: null,   // VERIFY & FILL
    keywords: [
      "telma", "telmisartan", "bp", "blood pressure", "hypertension", "pressure",
      "ബിപി", "രക്തസമ്മർദ്ദം", "പ്രഷർ"
    ],
    en: {
      uses: "Lowers high blood pressure (hypertension) and helps reduce long-term risk of stroke and heart attack.",
      howToTake: "Take once daily at the same time each day, with or without food. Do not stop suddenly even when BP reads normal.",
      sideEffects: "Mild dizziness when standing up quickly, fatigue, or slight back pain.",
      warnings: "Do NOT use during pregnancy. Avoid potassium supplements or salt substitutes unless approved by your doctor."
    },
    ml: {
      uses: "ഉയർന്ന രക്തസമ്മർദ്ദം (ബിപി) നിയന്ത്രിക്കാനും ഹൃദയാഘാതം, പക്ഷാഘാതം എന്നിവയുടെ സാധ്യത കുറയ്ക്കാനും ഉപയോഗിക്കുന്നു.",
      howToTake: "ദിവസവും ഒരേ സമയത്ത് ഭക്ഷണത്തിന് മുമ്പോ ശേഷമോ കഴിക്കുക. ബിപി സാധാരണ നിലയിലായാലും ഡോക്ടറോട് ചോദിക്കാതെ നിർത്തരുത്.",
      sideEffects: "പെട്ടെന്ന് എഴുന്നേൽക്കുമ്പോൾ നേരിയ തലകറക്കം, ക്ഷീണം.",
      warnings: "ഗർഭിണികൾ ഉപയോഗിക്കരുത്. ഡോക്ടറുടെ നിർദ്ദേശമില്ലാതെ പൊട്ടാസ്യം അടങ്ങിയ ഉപ്പ് പകരക്കാർ ഉപയോഗിക്കരുത്."
    }
  },
  {
    id: "ecosprin-av-75",
    brandName: "Ecosprin AV 75",
    genericName: "Aspirin 75 mg + Atorvastatin 10 mg",
    salt: "Aspirin (75 mg) + Atorvastatin (10 mg)",
    category: "Heart & Cholesterol",
    rxRequired: true,
    unitLabel: "capsule",
    genericPackSize: 10,
    genericPackPrice: null, // VERIFY & FILL: PMBI MRP for strip of 10
    brandPackSize: null,    // VERIFY & FILL
    brandPackPrice: null,   // VERIFY & FILL
    keywords: [
      "ecosprin", "aspirin", "atorvastatin", "cholesterol", "heart", "blood thinner", "cardiac",
      "ഹൃദയം", "കൊളസ്ട്രോൾ", "രക്തം നേർപ്പിക്കാൻ"
    ],
    en: {
      uses: "Combines a blood thinner (aspirin) and cholesterol-lowering statin (atorvastatin) to help prevent heart attacks and strokes.",
      howToTake: "Usually taken once daily after dinner to reduce acidity. Follow your cardiologist's exact schedule.",
      sideEffects: "Acidity, mild muscle aches, or easier bruising.",
      warnings: "Seek medical help immediately for black stools, unusual bleeding, or severe muscle pain. Inform doctors before any surgery or dental procedure."
    },
    ml: {
      uses: "രക്തം കട്ടപിടിക്കുന്നത് തടയാനും കൊളസ്ട്രോൾ കുറയ്ക്കാനും ഹൃദയാഘാതം തടയാനും സഹായിക്കുന്നു.",
      howToTake: "വയറ്റിലെ എരിച്ചിൽ കുറയ്ക്കാൻ സാധാരണയായി രാത്രി ഭക്ഷണത്തിന് ശേഷം ദിവസവും ഒരു തവണ കഴിക്കുന്നു.",
      sideEffects: "അസിഡിറ്റി, നേരിയ പേശീവേദന, എളുപ്പത്തിൽ ചതവ് ഉണ്ടാകൽ.",
      warnings: "കറുത്ത മലം, അസാധാരണ രക്തസ്രാവം, കഠിനമായ പേശീവേദന എന്നിവ ഉണ്ടായാൽ ഉടൻ ഡോക്ടറെ കാണുക. ശസ്ത്രക്രിയയ്ക്ക് മുമ്പ് ഡോക്ടറെ അറിയിക്കുക."
    }
  },
  {
    id: "pan-d",
    brandName: "Pan-D",
    genericName: "Pantoprazole 40 mg + Domperidone 30 mg SR",
    salt: "Pantoprazole (40 mg) + Domperidone (30 mg Sustained Release)",
    category: "Acidity & Gas",
    rxRequired: true,
    unitLabel: "capsule",
    genericPackSize: 10,
    genericPackPrice: null, // VERIFY & FILL: PMBI MRP for strip of 10
    brandPackSize: null,    // VERIFY & FILL
    brandPackPrice: null,   // VERIFY & FILL
    keywords: [
      "pan-d", "pand", "pantoprazole", "domperidone", "gas", "acidity", "gerd", "reflux", "stomach", "heartburn",
      "ഗ്യാസ്", "അസിഡിറ്റി", "നെഞ്ചെരിച്ചിൽ", "വയറുവേദന"
    ],
    en: {
      uses: "Relieves acid reflux (GERD), heartburn, bloating, and nausea by lowering stomach acid and aiding stomach emptying.",
      howToTake: "Swallow whole on an empty stomach, 30–60 minutes before breakfast. Do not chew or open the capsule.",
      sideEffects: "Dry mouth, mild headache, or mild diarrhoea.",
      warnings: "Avoid unsupervised long-term daily use (months/years) without medical review, as it can affect magnesium, B12, or heart rhythm."
    },
    ml: {
      uses: "ഗ്യാസ്, അസിഡിറ്റി, നെഞ്ചെരിച്ചിൽ, ഓക്കാനം എന്നിവ കുറയ്ക്കാൻ ഉപയോഗിക്കുന്നു.",
      howToTake: "പ്രഭാതഭക്ഷണത്തിന് 30–60 മിനിറ്റ് മുമ്പ് വെറും വയറ്റിൽ പൊട്ടിക്കാതെ വിഴുങ്ങുക.",
      sideEffects: "വായ് വരളൽ, നേരിയ തലവേദന, അല്ലെങ്കിൽ നേരിയ വയറിളക്കം.",
      warnings: "ഡോക്ടറുടെ നിർദ്ദേശമില്ലാതെ ദീർഘകാലം തുടർച്ചയായി കഴിക്കരുത്."
    }
  },
  {
    id: "azithral-500",
    brandName: "Azithral 500",
    genericName: "Azithromycin 500 mg (Jan Aushadhi)",
    salt: "Azithromycin (500 mg)",
    category: "Antibiotic",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 3,
    genericPackPrice: 30,   // VERIFY PMBI MRP: Reference strip of 3
    brandPackSize: null,    // VERIFY & FILL
    brandPackPrice: null,   // VERIFY & FILL
    keywords: [
      "azithral", "azithromycin", "antibiotic", "cough", "throat", "chest infection",
      "അണുബാധ", "ചുമ", "തൊണ്ടവേദന", "ആന്റിബയോട്ടിക്"
    ],
    en: {
      uses: "Antibiotic prescribed for bacterial throat, chest, ear, sinus, and certain skin infections.",
      howToTake: "Take once daily at the same time for the exact number of days prescribed (often 3 or 5 days).",
      sideEffects: "Stomach cramps, nausea, or loose stools.",
      warnings: "Does not work for viral colds or flu. Inform your doctor if you have heart rhythm (QT) issues or take antacids containing aluminium/magnesium."
    },
    ml: {
      uses: "തൊണ്ട, നെഞ്ച്, ചെവി, സൈനസ് എന്നിവയിലെ ബാക്ടീരിയൽ അണുബാധകൾക്ക് നിർദ്ദേശിക്കുന്ന ആന്റിബയോട്ടിക്.",
      howToTake: "ഡോക്ടർ നിർദ്ദേശിച്ച ദിവസങ്ങളിൽ (സാധാരണയായി 3 അല്ലെങ്കിൽ 5 ദിവസം) ദിവസവും ഒരേ സമയത്ത് കഴിക്കുക.",
      sideEffects: "വയറുവേദന, ഓക്കാനം, വയറിളക്കം.",
      warnings: "വൈറൽ ജലദോഷത്തിന് ഫലപ്രദമല്ല. ഹൃദയമിടിപ്പ് സംബന്ധമായ പ്രശ്നങ്ങൾ ഉള്ളവർ ഡോക്ടറെ അറിയിക്കുക."
    }
  },
  {
    id: "shelcal-500",
    brandName: "Shelcal 500",
    genericName: "Calcium 500 mg + Vitamin D3 250 IU (Jan Aushadhi)",
    salt: "Elemental Calcium (500 mg) + Cholecalciferol / Vitamin D3 (250 IU)",
    category: "Bone Health / Supplement",
    rxRequired: false,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 18,   // VERIFY PMBI MRP: Reference strip of 10
    brandPackSize: null,    // VERIFY & FILL
    brandPackPrice: null,   // VERIFY & FILL
    keywords: [
      "shelcal", "calcium", "vitamin d3", "bone", "joint", "supplement", "osteoporosis",
      "കാൽസ്യം", "എല്ല്", "സന്ധിവേദന", "വൈറ്റമിൻ ഡി"
    ],
    en: {
      uses: "Supports bone strength and helps prevent or treat calcium and Vitamin D deficiency.",
      howToTake: "Take right after a meal for best absorption.",
      sideEffects: "Mild constipation, bloating, or gas.",
      warnings: "Keep at least a 2-hour gap from thyroid pills (levothyroxine) or iron tablets. Consult a doctor if you have a history of kidney stones."
    },
    ml: {
      uses: "എല്ലുകളുടെ ബലം വർദ്ധിപ്പിക്കാനും കാൽസ്യം, വൈറ്റമിൻ ഡി കുറവ് പരിഹരിക്കാനും ഉപയോഗിക്കുന്നു.",
      howToTake: "നന്നായി ആഗിരണം ചെയ്യപ്പെടാൻ ഭക്ഷണത്തിന് തൊട്ടുപിന്നാലെ കഴിക്കുക.",
      sideEffects: "നേരിയ മലബന്ധം അല്ലെങ്കിൽ ഗ്യാസ്.",
      warnings: "തൈറോയ്ഡ് മരുന്നുകൾക്കും അയൺ ഗുളികകൾക്കും ഇടയിൽ കുറഞ്ഞത് 2 മണിക്കൂർ ഇടവേള പാലിക്കുക. വൃക്കയിൽ കല്ല് ഉള്ളവർ ഡോക്ടറോട് ചോദിക്കുക."
    }
  },
  {
    id: "allegra-120",
    brandName: "Allegra 120",
    genericName: "Fexofenadine Hydrochloride 120 mg",
    salt: "Fexofenadine Hydrochloride (120 mg)",
    category: "Allergy (Non-Drowsy)",
    rxRequired: false,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: null, // VERIFY & FILL: PMBI MRP for strip of 10
    brandPackSize: null,    // VERIFY & FILL
    brandPackPrice: null,   // VERIFY & FILL
    keywords: [
      "allegra", "fexofenadine", "allergy", "sneezing", "cold", "itching", "hives", "dust",
      "അലർജി", "തുമ്മൽ", "ചൊറിച്ചിൽ", "ജലദോഷം"
    ],
    en: {
      uses: "Relieves sneezing, runny nose, watery eyes, and skin itching caused by seasonal or dust allergies without causing strong drowsiness.",
      howToTake: "Take with plain water before a meal. Avoid taking with orange, apple, or grapefruit juice as fruit juices reduce absorption.",
      sideEffects: "Occasional mild headache, dry mouth, or slight tiredness.",
      warnings: "Avoid taking at the exact same time as aluminium/magnesium antacids (keep a 2-hour gap). Consult a doctor during pregnancy."
    },
    ml: {
      uses: "പൊടി അലർജി മൂലമുണ്ടാകുന്ന തുമ്മൽ, മൂക്കൊലിപ്പ്, കണ്ണുനീർ, ചൊറിച്ചിൽ എന്നിവയ്ക്ക് ഉറക്കം കുറഞ്ഞ മരുന്ന്.",
      howToTake: "ഭക്ഷണത്തിന് മുമ്പ് സാധാരണ വെള്ളത്തോടൊപ്പം കഴിക്കുക. ഓറഞ്ച്, ആപ്പിൾ ജ്യൂസുകളോടൊപ്പം കഴിക്കരുത് (മരുന്നിന്റെ ഫലം കുറയും).",
      sideEffects: "അപൂർവ്വമായി നേരിയ തലവേദന, വായ് വരളൽ.",
      warnings: "അസിഡിറ്റി സിറപ്പുകളോടൊപ്പം ഒരേ സമയം കഴിക്കരുത് (2 മണിക്കൂർ ഇടവേള വേണം)."
    }
  },
  {
    id: "mixtard-30-70",
    brandName: "Human Mixtard 30/70 (Cartridge)",
    genericName: "Biphasic Isophane Insulin 30/70 (3 ml Cartridge)",
    salt: "Soluble Insulin (30%) + Isophane Insulin (70%) — 100 IU/ml",
    category: "Critical Diabetes (Cold-Chain)",
    rxRequired: true,
    unitLabel: "3 ml cartridge",
    genericPackSize: 1,
    genericPackPrice: null, // VERIFY & FILL: PMBI MRP for one 3 ml cartridge
    brandPackSize: null,    // VERIFY & FILL
    brandPackPrice: null,   // VERIFY & FILL
    keywords: [
      "mixtard", "insulin", "30/70", "diabetes", "injection", "sugar", "cartridge",
      "ഇൻസുലിൻ", "പ്രമേഹം", "ഷുഗർ", "കുത്തിവെപ്പ്"
    ],
    en: {
      uses: "Premixed fast- and intermediate-acting insulin used to control blood sugar in insulin-dependent diabetes.",
      howToTake: "Inject subcutaneously (abdomen or thigh) about 30 minutes before meals as instructed. Gently roll the cartridge between palms before use—never shake.",
      sideEffects: "Low blood sugar (hypoglycaemia), mild redness or lumps at injection site if sites are not rotated.",
      warnings: "COLD-CHAIN ITEM: Store unopened cartridges in a refrigerator (2°C–8°C). Never freeze. Always confirm exact brand/concentration with your doctor before switching."
    },
    ml: {
      uses: "പ്രമേഹം നിയന്ത്രിക്കാൻ ഉപയോഗിക്കുന്ന 30/70 പ്രീമിക്സ്ഡ് ഇൻസുലിൻ കാട്രിഡ്ജ്.",
      howToTake: "ഭക്ഷണത്തിന് ഏകദേശം 30 മിനിറ്റ് മുമ്പ് ഡോക്ടർ നിർദ്ദേശിച്ച അളവിൽ കുത്തിവെക്കുക. ഉപയോഗിക്കുന്നതിന് മുമ്പ് കൈപ്പത്തികൾക്കിടയിൽ മൃദുവായി ഉരുട്ടുക; കുലുക്കരുത്.",
      sideEffects: "രക്തത്തിലെ പഞ്ചസാര പെട്ടെന്ന് കുറയൽ, ഒരേ സ്ഥലത്ത് കുത്തിവെച്ചാൽ ചെറിയ തടിപ്പ്.",
      warnings: "തണുപ്പിൽ സൂക്ഷിക്കേണ്ട മരുന്ന്: തുറക്കാത്ത കാട്രിഡ്ജുകൾ ഫ്രിഡ്ജിൽ (2°C–8°C) സൂക്ഷിക്കുക; ഫ്രീസറിൽ വെക്കരുത്. ഡോക്ടറുടെ നിർദ്ദേശമില്ലാതെ ബ്രാൻഡ് മാറ്റരുത്."
    }
  }
];
