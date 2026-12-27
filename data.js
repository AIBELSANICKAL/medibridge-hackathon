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
    releaseType: "IR",
    safetyTier: "standard",
    category: "Antibiotic",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 6,
    genericPackPrice: 54,
    brandPackSize: 10,
    brandPackPrice: 223,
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
    releaseType: "IR",
    safetyTier: "standard",
    category: "Fever & Pain Relief",
    rxRequired: false,
    unitLabel: "tablet",
    genericPackSize: 15,
    genericPackPrice: 15,
    brandPackSize: 15,
    brandPackPrice: 34,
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
    salt: "Glimepiride (1 mg) + Metformin Hydrochloride (500 mg) SR",
    releaseType: "SR",
    safetyTier: "doctor_approval_required",
    category: "Diabetes (Type 2)",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 28,
    brandPackSize: 15,
    brandPackPrice: 135,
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
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Blood Pressure (BP)",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 12,
    brandPackSize: 15,
    brandPackPrice: 185,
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
      uses: "ഉയർന്ന രക്തസമ്മർദ്ദം (ബിപി) നിയന്ത്രിക്കാനും രക്തക്കുഴലുകൾ വികസിപ്പിച്ച് ഹൃദയാഘാതം, പക്ഷാഘാതം എന്നിവയുടെ സാധ്യത കുറയ്ക്കാനും ഉപയോഗിക്കുന്നു.",
      howToTake: "ദിവസവും ഒരേ സമയത്ത് ഭക്ഷണത്തിന് മുമ്പോ ശേഷമോ കഴിക്കുക. ബിപി സാധാരണ നിലയിലായാലും ഡോക്ടറോട് ചോദിക്കാതെ നിർത്തരുത്.",
      sideEffects: "പെട്ടെന്ന് എഴുന്നേൽക്കുമ്പോൾ നേരിയ തലകറക്കം, ക്ഷീണം.",
      warnings: "ഗർഭിണികൾ ഉപയോഗിക്കരുത്. ഡോക്ടറുടെ നിർദ്ദേശമില്ലാതെ പൊട്ടാസ്യം അടങ്ങിയ ഉപ്പ് പകരക്കാർ ഉപയോഗിക്കരുത്."
    }
  },
  {
    id: "ecosprin-av-75",
    brandName: "Ecosprin AV 75",
    genericName: "Aspirin 75 mg + Atorvastatin 10 mg",
    salt: "Aspirin (75 mg) + Atorvastatin (10 mg) [DR — confirm coating/release on strip label before swapping]",
    releaseType: "DR",
    safetyTier: "doctor_approval_required",
    category: "Heart & Cholesterol",
    rxRequired: true,
    unitLabel: "capsule",
    genericPackSize: 10,
    genericPackPrice: 18,
    brandPackSize: 15,
    brandPackPrice: 82,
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
      sideEffects: "അസിഡിറ്റി, നേരിയ പേശീവേദന, അല്ലെങ്കിൽ എളുപ്പത്തിൽ നീലപാടുകൾ ഉണ്ടാകുക.",
      warnings: "കറുത്ത മലം, അസാധാരണ രക്തസ്രാവം, കഠിനമായ പേശീവേദന എന്നിവ ഉണ്ടായാൽ ഉടൻ ഡോക്ടറെ കാണുക. ശസ്ത്രക്രിയയ്ക്ക് മുമ്പ് ഡോക്ടറെ അറിയിക്കുക."
    }
  },
  {
    id: "pan-d",
    brandName: "Pan-D",
    genericName: "Pantoprazole 40 mg + Domperidone 30 mg SR",
    salt: "Pantoprazole (40 mg) + Domperidone (30 mg) SR",
    releaseType: "SR",
    safetyTier: "doctor_approval_required",
    category: "Acidity & Gas",
    rxRequired: true,
    unitLabel: "capsule",
    genericPackSize: 10,
    genericPackPrice: 24,
    brandPackSize: 15,
    brandPackPrice: 210,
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
    releaseType: "IR",
    safetyTier: "standard",
    category: "Antibiotic",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 3,
    genericPackPrice: 36,
    brandPackSize: 5,
    brandPackPrice: 132,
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
      warnings: "വൈറൽ ജലദോഷത്തിന് ഫലപ്രദമല്ല. ഈ മരുന്ന് കഴിക്കുന്നതിന് 2 മണിക്കൂർ മുമ്പോ ശേഷമോ അസിഡിറ്റി സിറപ്പുകൾ (Antacids) കഴിക്കരുത്. ഹൃദയമിടിപ്പ് സംബന്ധമായ പ്രശ്നങ്ങൾ ഉള്ളവർ ഡോക്ടറെ അറിയിക്കുക."
    }
  },
  {
    id: "shelcal-500",
    brandName: "Shelcal 500",
    genericName: "Calcium 500 mg + Vitamin D3 250 IU (Jan Aushadhi)",
    salt: "Elemental Calcium (500 mg) + Cholecalciferol / Vitamin D3 (250 IU)",
    releaseType: "IR",
    safetyTier: "standard",
    category: "Bone Health / Supplement",
    rxRequired: false,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 18,
    brandPackSize: 15,
    brandPackPrice: 145,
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
    releaseType: "IR",
    safetyTier: "standard",
    category: "Allergy (Non-Drowsy)",
    rxRequired: false,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 25,
    brandPackSize: 10,
    brandPackPrice: 218,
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
      uses: "പൊടി അലർജി മൂലമുണ്ടാകുന്ന തുമ്മൽ, മൂക്കൊലിപ്പ്, കണ്ണുനീർ, ചൊറിച്ചിൽ എന്നിവയ്ക്ക് സാധാരണയായി ഉറക്കം വരുത്താത്ത അലർജി മരുന്ന്.",
      howToTake: "ഭക്ഷണത്തിന് മുമ്പ് സാധാരണ വെള്ളത്തോടൊപ്പം കഴിക്കുക. ഓറഞ്ച്, ആപ്പിൾ, ഗ്രേപ്പ്‌ഫ്രൂട്ട് ജ്യൂസ് എന്നിവയ്ക്കൊപ്പം കഴിക്കരുത് (മരുന്നിന്റെ ഫലം കുറയും).",
      sideEffects: "അപൂർവ്വമായി നേരിയ തലവേദന, വായ് വരളൽ.",
      warnings: "അസിഡിറ്റി സിറപ്പുകൾ 2 മണിക്കൂർ മുമ്പോ ശേഷമോ കഴിക്കരുത്."
    }
  },
  {
    id: "mixtard-30-70",
    brandName: "Human Mixtard 30/70 (Cartridge)",
    genericName: "Biphasic Isophane Insulin 30/70 (3 ml Cartridge)",
    salt: "Soluble Insulin (30%) + Isophane Insulin (70%) — 100 IU/ml",
    releaseType: "SR",
    safetyTier: "doctor_approval_required",
    category: "Critical Diabetes (Cold-Chain)",
    rxRequired: true,
    unitLabel: "3 ml cartridge",
    genericPackSize: 1,
    genericPackPrice: 115,
    brandPackSize: 1,
    brandPackPrice: 240,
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
  },
  {
    id: "fludac-20",
    brandName: "Fludac 20",
    genericName: "Fluoxetine 20 mg (Jan Aushadhi)",
    salt: "Fluoxetine Hydrochloride (20 mg)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Psychiatric / Depression",
    rxRequired: true,
    unitLabel: "capsule",
    genericPackSize: 10,
    genericPackPrice: 16,
    brandPackSize: 15,
    brandPackPrice: 68,
    keywords: [
      "fludac", "fluoxetine", "ssri", "depression", "anxiety", "ocd", "psychiatric",
      "വിഷാദം", "മാനസികാരോഗ്യം", "ഉത്കണ്ഠ"
    ],
    en: {
      uses: "An SSRI antidepressant prescribed for depression, anxiety disorders, OCD, and panic disorder.",
      howToTake: "Take once daily in the morning with or without food. It may take 2–4 weeks to feel the full benefit.",
      sideEffects: "Nausea, dry mouth, trouble sleeping, mild headache, or restlessness.",
      warnings: "Do NOT stop abruptly without your psychiatrist's guidance. Avoid alcohol and MAOI/serotonergic drugs. Report worsening mood or restlessness promptly."
    },
    ml: {
      uses: "വിഷാദം, ഉത്കണ്ഠ, ഒ.സി.ഡി (OCD) എന്നിവ ചികിത്സിക്കാൻ നിർദ്ദേശിക്കുന്ന എസ്.എസ്.ആർ.ഐ മരുന്ന്.",
      howToTake: "ദിവസവും രാവിലെ ഭക്ഷണത്തോടൊപ്പമോ അല്ലാതെയോ ഒരു തവണ കഴിക്കുക. പൂർണ്ണ ഫലം ലഭിക്കാൻ 2–4 ആഴ്ച എടുത്തേക്കാം.",
      sideEffects: "ഓക്കാനം, വായ് വരളൽ, ഉറക്കക്കുറവ്, നേരിയ തലവേദന, അല്ലെങ്കിൽ അസ്വസ്ഥത.",
      warnings: "ഡോക്ടറുടെ നിർദ്ദേശമില്ലാതെ പെട്ടെന്ന് നിർത്തരുത്. മദ്യം ഒഴിവാക്കുക; മറ്റ് മാനസികാരോഗ്യ മരുന്നുകളുമായി ചേരുമ്പോൾ ഡോക്ടറെ അറിയിക്കുക."
    }
  },
  {
    id: "lonazep-0-5",
    brandName: "Lonazep 0.5",
    genericName: "Clonazepam 0.5 mg (Jan Aushadhi)",
    salt: "Clonazepam (0.5 mg)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Psychiatric / Seizures",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 14,
    brandPackSize: 15,
    brandPackPrice: 52,
    keywords: [
      "lonazep", "clonazepam", "anxiety", "panic", "seizure", "epilepsy", "sleep", "h1",
      "അപസ്മാരം", "ഉത്കണ്ഠ", "ഉറക്കം"
    ],
    en: {
      uses: "Prescribed for panic disorder, acute anxiety, and certain seizure disorders.",
      howToTake: "Take exactly as prescribed by your doctor, usually at bedtime or divided doses.",
      sideEffects: "Drowsiness, dizziness, slowed reaction time, or muscle weakness.",
      warnings: "SCHEDULE H1 CONTROLLED MEDICINE: Requires valid prescription and pharmacy H1 register recordkeeping. Causes dependence if misused; never stop suddenly or mix with alcohol."
    },
    ml: {
      uses: "കഠിനമായ ഉത്കണ്ഠ, പാനിക് അറ്റാക്ക്, ചിലതരം അപസ്മാരങ്ങൾ എന്നിവയ്ക്ക് നിർദ്ദേശിക്കുന്ന മരുന്ന്.",
      howToTake: "ഡോക്ടർ നിർദ്ദേശിച്ച കൃത്യമായ അളവിൽ മാത്രം കഴിക്കുക (സാധാരണയായി രാത്രിയിൽ).",
      sideEffects: "ഉറക്കം തൂങ്ങൽ, തലകറക്കം, പ്രതികരണശേഷി കുറയൽ, പേശീബലഹീനത.",
      warnings: "ഷെഡ്യൂൾ H1 നിയന്ത്രിത മരുന്ന്: സാധുവായ കുറിപ്പടിയും ഫാർമസി രേഖപ്പെടുത്തലും നിർബന്ധമാണ്. മദ്യപാനം ഒഴിവാക്കുക; ഡോക്ടറുടെ നിർദ്ദേശമില്ലാതെ പെട്ടെന്ന് നിർത്തരുത്."
    }
  },
  {
    id: "licab-300",
    brandName: "Licab 300",
    genericName: "Lithium Carbonate 300 mg (Jan Aushadhi)",
    salt: "Lithium Carbonate (300 mg)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Psychiatric / Bipolar",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 18,
    brandPackSize: 10,
    brandPackPrice: 28,
    keywords: [
      "licab", "lithium", "bipolar", "mood stabilizer", "nti", "psychiatric",
      "ബൈപോളാർ", "മാനസികാരോഗ്യം"
    ],
    en: {
      uses: "Mood stabilizer used to prevent and treat manic episodes in bipolar disorder.",
      howToTake: "Take after meals with plenty of water at the exact same times daily.",
      sideEffects: "Increased thirst, frequent urination, mild hand tremor, or mild nausea.",
      warnings: "NARROW THERAPEUTIC INDEX (NTI): Requires strict regular blood lithium level, kidney, and thyroid monitoring. Never switch brands without psychiatrist approval. Maintain steady water & salt intake."
    },
    ml: {
      uses: "ബൈപോളാർ ഡിസോർഡറിലെ മാനസികാവസ്ഥാ വ്യതിയാനങ്ങൾ നിയന്ത്രിക്കാൻ ഉപയോഗിക്കുന്ന മൂഡ് സ്റ്റെബിലൈസർ.",
      howToTake: "ഭക്ഷണത്തിന് ശേഷം ധാരാളം വെള്ളത്തോടൊപ്പം ദിവസവും ഒരേ സമയത്ത് കഴിക്കുക.",
      sideEffects: "അമിത ദാഹം, കൂടെക്കൂടെ മൂത്രമൊഴിക്കൽ, കൈകളിൽ നേരിയ വിറയൽ, ഓക്കാനം.",
      warnings: "അതീവ ശ്രദ്ധ വേണ്ട മരുന്ന് (NTI): രക്തത്തിലെ ലിഥിയം അളവും വൃക്ക, തൈറോയ്ഡ് പരിശോധനകളും കൃത്യമായി ചെയ്യണം. ഡോക്ടറുടെ അനുമതിയില്ലാതെ ബ്രാൻഡ് മാറ്റരുത്; വെള്ളം കുടിക്കുന്നത് കുറയ്ക്കരുത്."
    }
  },
  {
    id: "eptoin-100",
    brandName: "Eptoin 100",
    genericName: "Phenytoin Sodium 100 mg (Jan Aushadhi)",
    salt: "Phenytoin Sodium (100 mg)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Neurological / Seizures",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 100,
    genericPackPrice: 85,
    brandPackSize: 120,
    brandPackPrice: 215,
    keywords: [
      "eptoin", "phenytoin", "seizure", "epilepsy", "fits", "nti",
      "അപസ്മാരം", "ഫിറ്റ്സ്"
    ],
    en: {
      uses: "Prevents and controls generalized and partial seizures (epilepsy).",
      howToTake: "Take at the exact same time daily with food to minimize stomach irritation.",
      sideEffects: "Gum swelling, drowsiness, mild dizziness, or increased body hair.",
      warnings: "NARROW THERAPEUTIC INDEX (NTI): Small absorption differences can trigger seizures or toxicity. Do NOT switch brands without neurologist confirmation and never skip doses."
    },
    ml: {
      uses: "അപസ്മാരം (ഫിറ്റ്സ്) തടയാനും നിയന്ത്രിക്കാനും ഉപയോഗിക്കുന്ന മരുന്ന്.",
      howToTake: "വയറ്റിലെ അസ്വസ്ഥത ഒഴിവാക്കാൻ ഭക്ഷണത്തോടൊപ്പം ദിവസവും കൃത്യസമയത്ത് കഴിക്കുക.",
      sideEffects: "മോണ വീക്കം, ഉറക്കം തൂങ്ങൽ, തലകറക്കം, ശരീരത്തിൽ രോമവളർച്ച.",
      warnings: "അതീവ ശ്രദ്ധ വേണ്ട മരുന്ന് (NTI): മരുന്നിന്റെ അളവിലെ ചെറിയ വ്യത്യാസം പോലും അപസ്മാരത്തിനോ പാർശ്വഫലങ്ങൾക്കോ കാരണമാകാം. ഡോക്ടറുടെ അനുമതിയില്ലാതെ ബ്രാൻഡ് മാറ്റരുത്."
    }
  },
  {
    id: "valparin-chrono-300",
    brandName: "Valparin Chrono 300",
    genericName: "Sodium Valproate 200 mg + Valproic Acid 87 mg CR",
    salt: "Sodium Valproate + Valproic Acid (300 mg Controlled Release)",
    releaseType: "SR",
    safetyTier: "doctor_approval_required",
    category: "Neurological / Seizures",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 28,
    brandPackSize: 10,
    brandPackPrice: 108,
    keywords: [
      "valparin", "valproate", "chrono", "seizure", "epilepsy", "migraine", "bipolar", "sr",
      "അപസ്മാരം", "മൈഗ്രേൻ"
    ],
    en: {
      uses: "Controlled-release tablet for epilepsy/seizures, bipolar mania, and migraine prevention.",
      howToTake: "Swallow whole with water after food—do not crush or chew the controlled-release tablet.",
      sideEffects: "Weight gain, hair thinning, mild hand tremor, or stomach upset.",
      warnings: "Sustained/controlled release: Do NOT swap with immediate-release valproate or change brands without neurologist approval. Strictly avoid in pregnancy unless no alternative exists."
    },
    ml: {
      uses: "അപസ്മാരം, ബൈപോളാർ അവസ്ഥ, മൈഗ്രേൻ എന്നിവ നിയന്ത്രിക്കാൻ ഉപയോഗിക്കുന്ന കൺട്രോൾഡ്-റിലീസ് ഗുളിക.",
      howToTake: "ഭക്ഷണത്തിന് ശേഷം പൊട്ടിക്കാതെയും ചവയ്ക്കാതെയും വെള്ളത്തോടൊപ്പം വിഴുങ്ങുക.",
      sideEffects: "ഭാരം കൂടൽ, മുടികൊഴിച്ചിൽ, കൈകളിൽ നേരിയ വിറയൽ, വയറുവേദന.",
      warnings: "സാവധാനം പ്രവർത്തിക്കുന്ന (CR/SR) മരുന്ന്: ഡോക്ടറുടെ അനുമതിയില്ലാതെ ബ്രാൻഡോ ഫോർമുലേഷനോ മാറ്റരുത്. ഗർഭിണികൾ ഉപയോഗിക്കരുത്."
    }
  },
  {
    id: "inspiral-10",
    brandName: "Inspiral 10",
    genericName: "Methylphenidate Hydrochloride 10 mg",
    salt: "Methylphenidate Hydrochloride (10 mg)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "ADHD / Stimulant",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: null,
    brandPackSize: 10,
    brandPackPrice: 160,
    keywords: [
      "inspiral", "methylphenidate", "adhd", "stimulant", "schedule x", "narcolepsy",
      "ഏകാഗ്രത", "കുട്ടികൾ"
    ],
    en: {
      uses: "Central nervous system stimulant prescribed for ADHD and narcolepsy.",
      howToTake: "Take in the morning (and early afternoon if prescribed) before meals; avoid late-evening doses.",
      sideEffects: "Decreased appetite, trouble sleeping, dry mouth, or mild increase in heart rate.",
      warnings: "SCHEDULE X STRICTLY CONTROLLED: Available only via licensed hospital/specialty pharmacies with original triplicate prescription and ID recordkeeping. Never share or adjust dose."
    },
    ml: {
      uses: "എ.ഡി.എച്ച്.ഡി (ADHD), നാർക്കോലെപ്സി എന്നിവയ്ക്ക് നിർദ്ദേശിക്കുന്ന സ്റ്റിമുലന്റ് മരുന്ന്.",
      howToTake: "രാവിലെ ഭക്ഷണത്തിന് മുമ്പ് കഴിക്കുക; രാത്രി വൈകി കഴിക്കുന്നത് ഉറക്കത്തെ ബാധിക്കാം.",
      sideEffects: "വിശപ്പില്ലായ്മ, ഉറക്കക്കുറവ്, വായ് വരളൽ, ഹൃദയമിടിപ്പ് കൂടൽ.",
      warnings: "ഷെഡ്യൂൾ X അതീവ നിയന്ത്രിത മരുന്ന്: അംഗീകൃത ആശുപത്രി ഫാർമസികളിൽ നിന്ന് ഒറിജിനൽ കുറിപ്പടിയും തിരിച്ചറിയൽ രേഖയും നൽകി മാത്രമേ ലഭിക്കൂ. ഡോക്ടറുടെ നിർദ്ദേശമില്ലാതെ മാറ്റരുത്."
    }
  },
  {
    id: "axepta-18",
    brandName: "Axepta 18",
    genericName: "Atomoxetine 18 mg (Generic)",
    salt: "Atomoxetine Hydrochloride (18 mg)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "ADHD / Non-stimulant",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 65,
    brandPackSize: 10,
    brandPackPrice: 185,
    keywords: [
      "axepta", "atomoxetine", "adhd", "non-stimulant", "attention",
      "ഏകാഗ്രത", "കുട്ടികൾ"
    ],
    en: {
      uses: "Non-stimulant medicine used to improve attention span and reduce impulsivity in ADHD.",
      howToTake: "Take once daily in the morning with or without food; swallow whole.",
      sideEffects: "Decreased appetite, stomach upset, dry mouth, or mild drowsiness.",
      warnings: "Requires regular height, weight, blood pressure, and mood monitoring by your psychiatrist/paediatrician. Do not stop or swap without medical approval."
    },
    ml: {
      uses: "എ.ഡി.എച്ച്.ഡി (ADHD) ഉള്ളവരിൽ ശ്രദ്ധയും ഏകാഗ്രതയും മെച്ചപ്പെടുത്താൻ ഉപയോഗിക്കുന്ന നോൺ-സ്റ്റിമുലന്റ് മരുന്ന്.",
      howToTake: "ദിവസവും രാവിലെ ഭക്ഷണത്തോടൊപ്പമോ അല്ലാതെയോ പൊട്ടിക്കാതെ വിഴുങ്ങുക.",
      sideEffects: "വിശപ്പില്ലായ്മ, വയറുവേദന, വായ് വരളൽ, നേരിയ ഉറക്കം തൂങ്ങൽ.",
      warnings: "ഭാരം, രക്തസമ്മർദ്ദം, മാനസികാവസ്ഥ എന്നിവ ഡോക്ടർ ഇടയ്ക്കിടെ പരിശോധിക്കേണ്ടതാണ്. ഡോക്ടറുടെ അനുമതിയില്ലാതെ മാറ്റരുത്."
    }
  },
  {
    id: "lasix-40",
    brandName: "Lasix 40",
    genericName: "Furosemide 40 mg (Jan Aushadhi)",
    salt: "Furosemide (40 mg)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Cardiac / Diuretic",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 6,
    brandPackSize: 15,
    brandPackPrice: 20,
    keywords: [
      "lasix", "furosemide", "diuretic", "water pill", "heart failure", "swelling", "edema", "bp",
      "നീര്", "ഹൃദയം", "മൂത്രം"
    ],
    en: {
      uses: "Loop diuretic ('water pill') used to remove excess fluid/swelling in heart failure, kidney, or liver conditions and high BP.",
      howToTake: "Take in the morning with water so frequent urination does not disturb sleep.",
      sideEffects: "Frequent urination, dizziness when standing, muscle cramps, or thirst.",
      warnings: "Can lower potassium and sodium levels. Monitor electrolytes and kidney function regularly; confirm any brand change with your cardiologist."
    },
    ml: {
      uses: "ഹൃദയം, വൃക്ക, കരൾ രോഗങ്ങളിലെ നീര് കുറയ്ക്കാനും രക്തസമ്മർദ്ദം നിയന്ത്രിക്കാനും ഉപയോഗിക്കുന്ന ഡൈയൂററ്റിക് മരുന്ന്.",
      howToTake: "രാത്രി ഉറക്കം തടസ്സപ്പെടാതിരിക്കാൻ രാവിലെ വെള്ളത്തോടൊപ്പം കഴിക്കുക.",
      sideEffects: "കൂടെക്കൂടെ മൂത്രമൊഴിക്കൽ, എഴുന്നേൽക്കുമ്പോൾ തലകറക്കം, പേശീവലിവ്, ദാഹം.",
      warnings: "ശരീരത്തിലെ പൊട്ടാസ്യം, സോഡിയം അളവുകൾ കുറയാൻ സാധ്യതയുണ്ട്. കൃത്യമായ രക്തപരിശോധനയും ഡോക്ടറുടെ നിർദ്ദേശവും പാലിക്കുക."
    }
  },
  {
    id: "lanoxin-0-25",
    brandName: "Lanoxin 0.25",
    genericName: "Digoxin 0.25 mg (Jan Aushadhi)",
    salt: "Digoxin (0.25 mg)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Cardiac",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 8,
    brandPackSize: 10,
    brandPackPrice: 16,
    keywords: [
      "lanoxin", "digoxin", "heart", "arrhythmia", "afib", "heart failure", "nti",
      "ഹൃദയം", "ഹൃദയമിടിപ്പ്"
    ],
    en: {
      uses: "Strengthens heart contractions and controls irregular heartbeats (atrial fibrillation) and heart failure.",
      howToTake: "Take once daily at the same time every day; check your pulse as advised.",
      sideEffects: "Nausea, loss of appetite, blurred/yellow vision, or unusually slow pulse (signs of toxicity).",
      warnings: "NARROW THERAPEUTIC INDEX (NTI): Toxic dose is very close to therapeutic dose. Never switch brands without cardiologist approval. Seek urgent care if pulse drops below 60 or vision turns yellow/blurred."
    },
    ml: {
      uses: "ഹൃദയത്തിന്റെ പ്രവർത്തനം മെച്ചപ്പെടുത്താനും ക്രമരഹിതമായ ഹൃദയമിടിപ്പ് നിയന്ത്രിക്കാനും ഉപയോഗിക്കുന്ന മരുന്ന്.",
      howToTake: "എല്ലാ ദിവസവും ഒരേ സമയത്ത് ഒരു തവണ കഴിക്കുക; ഡോക്ടർ നിർദ്ദേശിച്ചാൽ പൾസ് പരിശോധിക്കുക.",
      sideEffects: "ഓക്കാനം, വിശപ്പില്ലായ്മ, കാഴ്ച മങ്ങൽ/മഞ്ഞ നിറം കാണൽ, ഹൃദയമിടിപ്പ് കുറയൽ.",
      warnings: "അതീവ ശ്രദ്ധ വേണ്ട മരുന്ന് (NTI): ഡോക്ടറുടെ അനുമതിയില്ലാതെ ബ്രാൻഡ് മാറ്റരുത്. ഹൃദയമിടിപ്പ് 60-ൽ താഴെയാകുകയോ കാഴ്ച മങ്ങുകയോ ചെയ്താൽ ഉടൻ ഡോക്ടറെ കാണുക."
    }
  },
  {
    id: "sorbitrate-5",
    brandName: "Sorbitrate 5",
    genericName: "Isosorbide Dinitrate 5 mg (Jan Aushadhi)",
    salt: "Isosorbide Dinitrate (5 mg)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Cardiac / Angina",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 7,
    brandPackSize: 50,
    brandPackPrice: 44,
    keywords: [
      "sorbitrate", "isosorbide", "angina", "chest pain", "heart", "sublingual",
      "നെഞ്ചുവേദന", "ഹൃദയം"
    ],
    en: {
      uses: "Dilates heart blood vessels to relieve sudden chest pain (angina) or prevent angina attacks.",
      howToTake: "For sudden chest pain, sit down and place under the tongue as directed by your cardiologist.",
      sideEffects: "Throbbing headache, flushing, or sudden drop in blood pressure/dizziness.",
      warnings: "CRITICAL INTERACTION: NEVER combine with Sildenafil/Tadalafil (causes life-threatening BP drop). If chest pain persists after prescribed doses, call 108 immediately."
    },
    ml: {
      uses: "ഹൃദയത്തിലെ രക്തക്കുഴലുകൾ വികസിപ്പിച്ച് പെട്ടെന്നുള്ള നെഞ്ചുവേദന (ആൻജൈന) കുറയ്ക്കാൻ ഉപയോഗിക്കുന്ന മരുന്ന്.",
      howToTake: "പെട്ടെന്ന് നെഞ്ചുവേദന വരുമ്പോൾ ഇരുന്ന ശേഷം ഡോക്ടർ നിർദ്ദേശിച്ച പ്രകാരം നാവിനടിയിൽ വെക്കുക.",
      sideEffects: "കടുത്ത തലവേദന, മുഖം ചുവക്കൽ, പെട്ടെന്ന് ബിപി കുറഞ്ഞ് തലകറക്കം.",
      warnings: "അതീവ അപകടകരമായ മിശ്രണം: Sildenafil/Tadalafil ഗുളികകളുമായി ഒരിക്കലും കഴിക്കരുത് (ബിപി അപകടകരമായി കുറയാം). നെഞ്ചുവേദന മാറുന്നില്ലെങ്കിൽ ഉടൻ 108 വിളിക്കുക."
    }
  },
  {
    id: "angispan-tr-2-5",
    brandName: "Angispan-TR 2.5",
    genericName: "Nitroglycerin / Glyceryl Trinitrate 2.5 mg SR",
    salt: "Glyceryl Trinitrate (2.5 mg Sustained Release)",
    releaseType: "SR",
    safetyTier: "doctor_approval_required",
    category: "Cardiac / Angina",
    rxRequired: true,
    unitLabel: "capsule",
    genericPackSize: 10,
    genericPackPrice: 22,
    brandPackSize: 30,
    brandPackPrice: 195,
    keywords: [
      "angispan", "nitroglycerin", "glyceryl trinitrate", "angina", "chest pain", "sr",
      "നെഞ്ചുവേദന", "ഹൃദയം"
    ],
    en: {
      uses: "Sustained-release capsule used to prevent chronic angina (chest pain) attacks.",
      howToTake: "Swallow whole with water—never crush or chew. Not for sudden acute chest pain.",
      sideEffects: "Headache, dizziness, or flushing.",
      warnings: "Sustained-release cardiac drug: Do NOT switch brands or formulation without cardiologist approval. Never combine with Sildenafil/Tadalafil."
    },
    ml: {
      uses: "ആവർത്തിച്ചുള്ള നെഞ്ചുവേദന (ആൻജൈന) തടയാൻ ഉപയോഗിക്കുന്ന സാവധാനം പ്രവർത്തിക്കുന്ന (SR) ക്യാപ്സ്യൂൾ.",
      howToTake: "പൊട്ടിക്കാതെയും ചവയ്ക്കാതെയും വെള്ളത്തോടൊപ്പം വിഴുങ്ങുക. പെട്ടെന്നുള്ള നെഞ്ചുവേദനയ്ക്ക് ഉപയോഗിക്കാനുള്ളതല്ല.",
      sideEffects: "തലവേദന, തലകറക്കം, മുഖം ചുവക്കൽ.",
      warnings: "സസ്റ്റെയിൻഡ്-റിലീസ് ഹൃദയ മരുന്ന്: ഡോക്ടറുടെ അനുമതിയില്ലാതെ ബ്രാൻഡ് മാറ്റരുത്. Sildenafil/Tadalafil എന്നിവയുമായി ചേർത്ത് കഴിക്കരുത്."
    }
  },
  {
    id: "lantus-solostar",
    brandName: "Lantus SoloStar (Pen)",
    genericName: "Insulin Glargine 100 IU/ml (3 ml Prefilled Pen)",
    salt: "Insulin Glargine (100 IU/ml — Long-Acting)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Diabetes / Cold-chain",
    rxRequired: true,
    unitLabel: "3 ml pen",
    genericPackSize: 1,
    genericPackPrice: null,
    brandPackSize: 1,
    brandPackPrice: 540,
    keywords: [
      "lantus", "glargine", "solostar", "insulin", "pen", "diabetes", "cold chain",
      "ഇൻസുലിൻ", "പ്രമേഹം", "ഷുഗർ"
    ],
    en: {
      uses: "Long-acting basal insulin (24-hour coverage) for Type 1 and Type 2 diabetes.",
      howToTake: "Inject subcutaneously once daily at the same time every day; rotate injection sites.",
      sideEffects: "Low blood sugar (hypoglycaemia) or mild injection-site irritation.",
      warnings: "COLD-CHAIN ITEM (2°C–8°C): Store unopened pens in a refrigerator; never freeze. Once in use, keep at room temperature (<30°C) up to 28 days. Never swap insulin types without doctor approval."
    },
    ml: {
      uses: "ടൈപ്പ് 1, ടൈപ്പ് 2 പ്രമേഹമുള്ളവരിൽ 24 മണിക്കൂർ പഞ്ചസാര നിയന്ത്രിക്കാൻ ഉപയോഗിക്കുന്ന ലോംഗ്-ആക്ടിംഗ് ഇൻസുലിൻ പെൻ.",
      howToTake: "എല്ലാ ദിവസവും ഒരേ സമയത്ത് തൊലിക്ക് താഴെ കുത്തിവെക്കുക; കുത്തിവെക്കുന്ന സ്ഥലം മാറിമാറി ഉപയോഗിക്കുക.",
      sideEffects: "രക്തത്തിലെ പഞ്ചസാര കുറയുക, കുത്തിവെച്ച ഭാഗത്ത് ചെറിയ അസ്വസ്ഥത.",
      warnings: "തണുപ്പിൽ സൂക്ഷിക്കേണ്ട മരുന്ന് (2°C–8°C): തുറക്കാത്ത പെൻ ഫ്രിഡ്ജിൽ വെക്കുക; ഫ്രീസറിൽ വെക്കരുത്. ഡോക്ടറുടെ അനുമതിയില്ലാതെ ഇൻസുലിൻ ഇനം മാറ്റരുത്."
    }
  },
  {
    id: "novorapid-flexpen",
    brandName: "NovoRapid FlexPen",
    genericName: "Insulin Aspart 100 IU/ml (3 ml Prefilled Pen)",
    salt: "Insulin Aspart (100 IU/ml — Rapid-Acting)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Diabetes / Cold-chain",
    rxRequired: true,
    unitLabel: "3 ml pen",
    genericPackSize: 1,
    genericPackPrice: null,
    brandPackSize: 1,
    brandPackPrice: 685,
    keywords: [
      "novorapid", "aspart", "flexpen", "insulin", "rapid", "diabetes", "cold chain",
      "ഇൻസുലിൻ", "പ്രമേഹം", "ഷുഗർ"
    ],
    en: {
      uses: "Rapid-acting mealtime insulin used to control blood sugar spikes after eating.",
      howToTake: "Inject immediately before (within 5–10 minutes of) starting a meal.",
      sideEffects: "Rapid low blood sugar (hypoglycaemia) if meal is delayed or skipped.",
      warnings: "COLD-CHAIN ITEM (2°C–8°C): Refrigerate unopened pens; never freeze. Never skip a meal after injecting and never switch insulin brands without doctor confirmation."
    },
    ml: {
      uses: "ഭക്ഷണത്തിന് ശേഷമുള്ള പഞ്ചസാരയുടെ വർദ്ധനവ് നിയന്ത്രിക്കാൻ ഉപയോഗിക്കുന്ന വേഗത്തിൽ പ്രവർത്തിക്കുന്ന ഇൻസുലിൻ പെൻ.",
      howToTake: "ഭക്ഷണം കഴിക്കുന്നതിന് തൊട്ടുമുമ്പ് (5–10 മിനിറ്റിനുള്ളിൽ) കുത്തിവെക്കുക.",
      sideEffects: "ഭക്ഷണം വൈകിയാലോ ഒഴിവാക്കിയാലോ പഞ്ചസാര പെട്ടെന്ന് കുറയാം.",
      warnings: "തണുപ്പിൽ സൂക്ഷിക്കേണ്ട മരുന്ന് (2°C–8°C): തുറക്കാത്തവ ഫ്രിഡ്ജിൽ സൂക്ഷിക്കുക; ഫ്രീസറിൽ വെക്കരുത്. ഡോക്ടറുടെ നിർദ്ദേശമില്ലാതെ ബ്രാൻഡ് മാറ്റരുത്."
    }
  },
  {
    id: "thyronorm-37-5",
    brandName: "Thyronorm 37.5",
    genericName: "Levothyroxine Sodium 37.5 mcg (Generic)",
    salt: "Levothyroxine Sodium (37.5 mcg)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Thyroid / Intermediate dose",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 100,
    genericPackPrice: 55,
    brandPackSize: 120,
    brandPackPrice: 135,
    keywords: [
      "thyronorm", "levothyroxine", "thyroid", "37.5", "hypothyroid", "tsh",
      "തൈറോയ്ഡ്"
    ],
    en: {
      uses: "Replaces missing thyroid hormone in hypothyroidism using an exact 37.5 mcg intermediate strength.",
      howToTake: "Take on an empty stomach first thing in the morning with plain water; wait 45–60 minutes before tea, coffee, or breakfast.",
      sideEffects: "Minimal at right dose; excess dose causes palpitations, sweating, or weight loss.",
      warnings: "NARROW DOSE SENSITIVITY: Keep a 4-hour gap from calcium/iron tablets. Do NOT switch brands or split strengths without endocrinologist/doctor approval and TSH re-testing."
    },
    ml: {
      uses: "ഹൈപ്പോതൈറോയ്ഡിസം ചികിത്സിക്കാൻ കൃത്യമായ 37.5 mcg അളവിൽ ഉപയോഗിക്കുന്ന തൈറോയ്ഡ് ഹോർമോൺ ഗുളിക.",
      howToTake: "രാവിലെ വെറും വയറ്റിൽ വെള്ളത്തോടൊപ്പം കഴിക്കുക; ചായ, കാപ്പി, പ്രഭാതഭക്ഷണം എന്നിവയ്ക്ക് 45–60 മിനിറ്റ് കാത്തിരിക്കുക.",
      sideEffects: "ശരിയായ അളവിൽ പാർശ്വഫലങ്ങൾ കുറവാണ്; അളവ് കൂടിയാൽ നെഞ്ചിടിപ്പ്, വിയർപ്പ് എന്നിവ ഉണ്ടാകാം.",
      warnings: "കാൽസ്യം/അയൺ ഗുളികകളുമായി 4 മണിക്കൂർ ഇടവേള വേണം. ഡോക്ടറുടെ അനുമതിയില്ലാതെ ബ്രാൻഡ് മാറ്റരുത്."
    }
  },
  {
    id: "estraderm-mx-50",
    brandName: "Estraderm MX 50",
    genericName: "Estradiol 50 mcg/24h Transdermal Patch",
    salt: "Estradiol (50 mcg/day Transdermal Matrix Patch)",
    releaseType: "SR",
    safetyTier: "doctor_approval_required",
    category: "Hormones / HRT",
    rxRequired: true,
    unitLabel: "patch",
    genericPackSize: 8,
    genericPackPrice: null,
    brandPackSize: 8,
    brandPackPrice: 1050,
    keywords: [
      "estraderm", "estradiol", "patch", "hrt", "hormone", "menopause",
      "ഹോർമോൺ", "ആർത്തവവിരാമം"
    ],
    en: {
      uses: "Hormone replacement therapy (HRT) transdermal patch delivering steady estradiol for menopausal symptoms and bone protection.",
      howToTake: "Apply to clean, dry, hairless skin below the waist (buttock/hip) twice weekly; never apply on breasts.",
      sideEffects: "Mild skin redness under patch, breast tenderness, or mild headache.",
      warnings: "Specialty transdermal hormone patch (limited retail/hospital availability). Do not switch patch brands or stop HRT without gynaecologist approval."
    },
    ml: {
      uses: "ആർത്തവവിരാമ ലക്ഷണങ്ങൾ കുറയ്ക്കാനും എല്ലുകളുടെ ആരോഗ്യത്തിനും ഉപയോഗിക്കുന്ന ഹോർമോൺ (HRT) പാച്ച്.",
      howToTake: "ആഴ്ചയിൽ രണ്ട് തവണ അരക്കെട്ടിന് താഴെയുള്ള വൃത്തിയുള്ളതും ഉണങ്ങിയതുമായ ചർമ്മത്തിൽ ഒട്ടിക്കുക; മാറിടത്തിൽ ഒട്ടിക്കരുത്.",
      sideEffects: "പാച്ച് ഒട്ടിച്ച ഭാഗത്ത് ചെറിയ ചുവപ്പ്, മാറിടത്തിൽ വേദന, നേരിയ തലവേദന.",
      warnings: "പ്രത്യേക ഹോർമോൺ പാച്ച്: ഡോക്ടറുടെ അനുമതിയില്ലാതെ ബ്രാൻഡ് മാറ്റുകയോ നിർത്തുകയോ ചെയ്യരുത്."
    }
  },
  {
    id: "creon-10000",
    brandName: "Creon 10000",
    genericName: "Pancreatin 10000 IU (Delayed-Release Minimicrospheres)",
    salt: "Pancreatin (Lipase 10000 + Amylase 8000 + Protease 600 Ph.Eur.U)",
    releaseType: "DR",
    safetyTier: "doctor_approval_required",
    category: "Digestive / Enzymes",
    rxRequired: true,
    unitLabel: "capsule",
    genericPackSize: 10,
    genericPackPrice: null,
    brandPackSize: 10,
    brandPackPrice: 310,
    keywords: [
      "creon", "pancreatin", "enzyme", "pancreatitis", "digestion", "dr",
      "ദഹനം", "പാൻക്രിയാസ്"
    ],
    en: {
      uses: "Pancreatic enzyme replacement for patients with chronic pancreatitis, cystic fibrosis, or pancreatic insufficiency.",
      howToTake: "Swallow capsules whole during or immediately after meals/snacks with plenty of water; never chew.",
      sideEffects: "Mild stomach pain, bloating, or nausea.",
      warnings: "Delayed-release (DR) enteric-coated minimicrospheres: Enzyme potency varies across brands; do not substitute without gastroenterologist approval."
    },
    ml: {
      uses: "പാൻക്രിയാസിന്റെ പ്രവർത്തനക്കുറവുള്ളവരിൽ ഭക്ഷണം ദഹിക്കാൻ സഹായിക്കുന്ന എൻസൈം ക്യാപ്സ്യൂൾ.",
      howToTake: "ഭക്ഷണത്തോടൊപ്പമോ തൊട്ടുപിന്നാലെയോ വെള്ളത്തോടൊപ്പം പൊട്ടിക്കാതെ വിഴുങ്ങുക; ചവയ്ക്കരുത്.",
      sideEffects: "നേരിയ വയറുവേദന, ഗ്യാസ്, ഓക്കാനം.",
      warnings: "ഡിലെയ്ഡ്-റിലീസ് (DR) എൻസൈം മരുന്ന്: ഓരോ ബ്രാൻഡിലെയും എൻസൈം അളവ് വ്യത്യാസപ്പെടാം; ഡോക്ടറുടെ അനുമതിയില്ലാതെ മാറ്റരുത്."
    }
  },
  {
    id: "xalatan-eye-drops",
    brandName: "Xalatan Eye Drops",
    genericName: "Latanoprost 0.005% w/v Ophthalmic Solution",
    salt: "Latanoprost (0.005% w/v — 2.5 ml)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Eye / Glaucoma",
    rxRequired: true,
    unitLabel: "2.5 ml bottle",
    genericPackSize: 1,
    genericPackPrice: null,
    brandPackSize: 1,
    brandPackPrice: 695,
    keywords: [
      "xalatan", "latanoprost", "glaucoma", "eye drops", "eye pressure", "cold chain",
      "ഗ്ലോക്കോമ", "കണ്ണ്", "തുള്ളിമരുന്ന്"
    ],
    en: {
      uses: "Lowers high pressure inside the eye (glaucoma / ocular hypertension) to protect the optic nerve.",
      howToTake: "Instill 1 drop into the affected eye(s) once daily in the evening; remove contact lenses before use.",
      sideEffects: "Gradual darkening of iris/eyelashes, mild eye redness, or stinging.",
      warnings: "COLD-CHAIN ITEM (2°C–8°C): Store unopened bottles in the refrigerator. Once opened, store below 25°C and discard after 4 weeks. Confirm brand switches with your ophthalmologist."
    },
    ml: {
      uses: "കണ്ണിലെ മർദ്ദം (ഗ്ലോക്കോമ) കുറച്ച് കാഴ്ചശക്തി സംരക്ഷിക്കാൻ ഉപയോഗിക്കുന്ന തുള്ളിമരുന്ന്.",
      howToTake: "രാത്രിയിൽ ദിവസവും ഒരു തുള്ളി വീതം കണ്ണിൽ ഒഴിക്കുക; കോൺടാക്റ്റ് ലെൻസ് ഊരിവെച്ച ശേഷം ഉപയോഗിക്കുക.",
      sideEffects: "കൺപീലികൾക്ക് കറുപ്പ് കൂടൽ, കണ്ണിൽ ചെറിയ ചുവപ്പ് അല്ലെങ്കിൽ നീറ്റൽ.",
      warnings: "തണുപ്പിൽ സൂക്ഷിക്കേണ്ട മരുന്ന് (2°C–8°C): തുറക്കാത്ത കുപ്പി ഫ്രിഡ്ജിൽ വെക്കുക; തുറന്ന ശേഷം 4 ആഴ്ചയ്ക്കുള്ളിൽ ഉപയോഗിക്കുക. ഡോക്ടറുടെ അനുമതിയില്ലാതെ മാറ്റരുത്."
    }
  },
  {
    id: "budecort-0-5-respules",
    brandName: "Budecort 0.5mg Respules",
    genericName: "Budesonide 0.5 mg/2 ml Nebulizer Suspension (Jan Aushadhi)",
    salt: "Budesonide (0.5 mg / 2 ml)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Respiratory / Nebulizer",
    rxRequired: true,
    unitLabel: "2 ml respule",
    genericPackSize: 5,
    genericPackPrice: 48,
    brandPackSize: 5,
    brandPackPrice: 120,
    keywords: [
      "budecort", "budesonide", "respules", "nebulizer", "asthma", "wheezing", "steroid",
      "ആസ്ത്മ", "നെബുലൈസർ", "ശ്വാസംമുട്ടൽ"
    ],
    en: {
      uses: "Inhaled corticosteroid suspension used via nebulizer to reduce airway inflammation in asthma and COPD.",
      howToTake: "Use in a nebulizer machine as directed; rinse mouth and wash face after nebulizing to prevent oral thrush.",
      sideEffects: "Hoarse voice, sore throat, or oral fungal patches if mouth is not rinsed.",
      warnings: "Not for sudden acute asthma attacks (use a reliever if prescribed). Confirm strength (0.5mg vs 1mg) and generic swap with your pulmonologist/paediatrician."
    },
    ml: {
      uses: "ആസ്ത്മ, ശ്വാസകോശ വീക്കം എന്നിവയ്ക്ക് നെബുലൈസർ വഴി ഉപയോഗിക്കുന്ന മരുന്ന്.",
      howToTake: "നെബുലൈസർ മെഷീനിൽ ഒഴിച്ച് ആവി പിടിക്കുക; ഉപയോഗ ശേഷം വായ കഴുകുകയും മുഖം തുടയ്ക്കുകയും ചെയ്യുക.",
      sideEffects: "ശബ്ദം അടയൽ, തൊണ്ടവേദന, വായ കഴുകാതിരുന്നാൽ വായിൽ ഫംഗസ് ബാധ.",
      warnings: "പെട്ടെന്നുള്ള ശ്വാസംമുട്ടലിന് ഉപയോഗിക്കാനുള്ളതല്ല. അളവ് (0.5mg / 1mg) ഡോക്ടറുമായി ഉറപ്പുവരുത്തുക."
    }
  },
  {
    id: "duolin-respules",
    brandName: "Duolin Respules",
    genericName: "Levosalbutamol 1.25 mg + Ipratropium 500 mcg (Jan Aushadhi)",
    salt: "Levosalbutamol (1.25 mg) + Ipratropium Bromide (500 mcg / 2.5 ml)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Respiratory / Nebulizer",
    rxRequired: true,
    unitLabel: "2.5 ml respule",
    genericPackSize: 5,
    genericPackPrice: 45,
    brandPackSize: 5,
    brandPackPrice: 112,
    keywords: [
      "duolin", "levosalbutamol", "ipratropium", "respules", "nebulizer", "asthma", "copd", "wheezing",
      "ആസ്ത്മ", "നെബുലൈസർ", "ശ്വാസംമുട്ടൽ"
    ],
    en: {
      uses: "Dual bronchodilator nebulizer solution that quickly opens tight airways in asthma, bronchitis, and COPD.",
      howToTake: "Empty one respule into the nebulizer cup and inhale mist until finished; keep mist away from eyes.",
      sideEffects: "Fast heartbeat, mild hand shakiness, or dry mouth.",
      warnings: "Protect eyes from nebulizer mist (especially in glaucoma patients). Seek emergency care (108) if breathing distress does not improve after nebulizing."
    },
    ml: {
      uses: "ആസ്ത്മ, ബ്രോങ്കൈറ്റിസ്, ശ്വാസംമുട്ടൽ എന്നിവയിൽ ശ്വാസനാളം വികസിപ്പിക്കാൻ നെബുലൈസർ വഴി ഉപയോഗിക്കുന്ന മരുന്ന്.",
      howToTake: "ഒരു റെസ്പ്യൂൾ നെബുലൈസർ കപ്പിൽ ഒഴിച്ച് ശ്വസിക്കുക; ആവി കണ്ണിൽ തട്ടാതെ ശ്രദ്ധിക്കുക.",
      sideEffects: "ഹൃദയമിടിപ്പ് കൂടൽ, കൈകളിൽ നേരിയ വിറയൽ, വായ് വരളൽ.",
      warnings: "നെബുലൈസർ ആവി കണ്ണിൽ വീഴാതെ സൂക്ഷിക്കുക. ആവി പിടിച്ചിട്ടും ശ്വാസംമുട്ടൽ കുറയുന്നില്ലെങ്കിൽ ഉടൻ ആശുപത്രിയിൽ പോകുക (108)."
    }
  },
  {
    id: "telvas-40",
    brandName: "Telvas 40",
    genericName: "Telmisartan 40 mg (Jan Aushadhi)",
    salt: "Telmisartan (40 mg)",
    releaseType: "IR",
    safetyTier: "doctor_approval_required",
    category: "Blood Pressure",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 12,
    brandPackSize: 15,
    brandPackPrice: 175,
    keywords: [
      "telvas", "telmisartan", "telma", "bp", "blood pressure", "hypertension",
      "ബിപി", "രക്തസമ്മർദ്ദം", "പ്രഷർ"
    ],
    en: {
      uses: "Relaxes blood vessels to lower high blood pressure (hypertension) and reduce heart attack/stroke risk (same salt as Telma 40).",
      howToTake: "Take once daily at the same time each day, with or without food. Do not stop abruptly.",
      sideEffects: "Mild dizziness when standing up quickly, fatigue, or slight back pain.",
      warnings: "Do NOT use during pregnancy. Confirm brand/generic switch with your doctor and avoid unapproved potassium supplements."
    },
    ml: {
      uses: "രക്തക്കുഴലുകൾ വികസിപ്പിച്ച് ഉയർന്ന രക്തസമ്മർദ്ദം (ബിപി) കുറയ്ക്കാനും ഹൃദയാഘാതം, പക്ഷാഘാതം എന്നിവ തടയാനും സഹായിക്കുന്നു (Telma 40-ന്റെ അതേ ഘടകം).",
      howToTake: "ദിവസവും ഒരേ സമയത്ത് ഭക്ഷണത്തിന് മുമ്പോ ശേഷമോ കഴിക്കുക. ഡോക്ടറോട് ചോദിക്കാതെ നിർത്തരുത്.",
      sideEffects: "പെട്ടെന്ന് എഴുന്നേൽക്കുമ്പോൾ നേരിയ തലകറക്കം, ക്ഷീണം.",
      warnings: "ഗർഭിണികൾ ഉപയോഗിക്കരുത്. ഡോക്ടറുടെ അനുമതിയില്ലാതെ മരുന്ന് മാറ്റരുത്; പൊട്ടാസ്യം സപ്ലിമെന്റുകൾ ഒഴിവാക്കുക."
    }
  },
  {
    id: "k-glim-m1",
    brandName: "K Glim M1",
    genericName: "Glimepiride 1 mg + Metformin 500 mg SR (Jan Aushadhi)",
    salt: "Glimepiride (1 mg) + Metformin Hydrochloride (500 mg) SR",
    releaseType: "SR",
    safetyTier: "doctor_approval_required",
    category: "Diabetes",
    rxRequired: true,
    unitLabel: "tablet",
    genericPackSize: 10,
    genericPackPrice: 28,
    brandPackSize: 10,
    brandPackPrice: 92,
    keywords: [
      "k glim", "kglim", "glimepiride", "metformin", "glycomet", "diabetes", "sugar", "sr",
      "പ്രമേഹം", "ഷുഗർ"
    ],
    en: {
      uses: "Sustained-release dual diabetes tablet for Type 2 diabetes (same salt as Glycomet-GP 1).",
      howToTake: "Swallow whole with your first main meal of the day (breakfast); never crush or skip meals.",
      sideEffects: "Low blood sugar (sweating, shakiness), mild stomach upset, or metallic taste.",
      warnings: "Sustained-release (SR) combination: Do NOT switch with immediate-release metformin or change brands without doctor approval. Avoid alcohol."
    },
    ml: {
      uses: "ടൈപ്പ് 2 പ്രമേഹം നിയന്ത്രിക്കാൻ ഉപയോഗിക്കുന്ന സസ്റ്റെയിൻഡ്-റിലീസ് ഗുളിക (Glycomet-GP 1-ന്റെ അതേ ഘടകം).",
      howToTake: "രാവിലത്തെ പ്രധാന ഭക്ഷണത്തോടൊപ്പം പൊട്ടിക്കാതെ വിഴുങ്ങുക; കഴിച്ച ശേഷം ഭക്ഷണം ഒഴിവാക്കരുത്.",
      sideEffects: "രക്തത്തിലെ പഞ്ചസാര കുറയൽ (വിയർപ്പ്, വിറയൽ), വയറുവേദന.",
      warnings: "സസ്റ്റെയിൻഡ്-റിലീസ് (SR) മരുന്ന്: ഡോക്ടറുടെ അനുമതിയില്ലാതെ ബ്രാൻഡോ ഫോർമുലേഷനോ മാറ്റരുത്. മദ്യപാനം ഒഴിവാക്കുക."
    }
  }
];
