// Bilingual translations (English & Marathi)
const TRANSLATIONS = {
  en: {
    navHome: "Home",
    navBody: "Body",
    navProfile: "Profile",
    navServices: "Services",
    navWorks: "Works",
    navFarmers: "Farmers",
    navContact: "Contact",
    navAdmin: "Admin",
    heroBadge: "Nandura Taluka • Buldhana District",
    heroTitle: "Alampur (अलमपुर) Gram Panchayat Portal",
    heroDesc:
      "Official citizen information portal for Alampur Gram Panchayat (PIN 443404). Explore elected representatives, village demographics, citizen services, and public development works funded under eGramSwaraj & XV Finance Commission.",
    btnBody: "Panchayat Body",
    btnServices: "Citizen Services",
    btnWhatsapp: "Share on WhatsApp",
    slideTagGallery: "Panchayat Gallery",
    slideTagWorkJul30: "Work Progress • 30 Jul 2026",
    slideTagWorkJul24: "Work Progress • 24 Jul 2026",
    slideTagWorkMar27: "Work Progress • 27 Mar 2026",
    slide1Title: "Gram Panchayat Alampur — Front Elevation",
    slide2Title: "Gram Panchayat Alampur — Left Elevation",
    slide3Title: "Gram Panchayat Alampur — Right Elevation",
    slide4Title: "Road & Infrastructure Work (XV Finance Commission)",
    slide5Title: "Ground Verification — Alampur Development Work",
    slide6Title: "Village Electrical & School Infrastructure Work",
    slide7Title: "Water Supply & Civic Amenity Work",
    slide8Title: "Completed Public Asset Work — Alampur",
    noticesHeading: "Public Notices & Gram Sabha",
    noticesTag: "Live Updates",
    statPopLabel: "Population (Census 2011)",
    statPopSub: "Male: 1,715 | Female: 1,595",
    statHouseLabel: "Households",
    statHouseSub: "Census 2011 Count",
    statAreaLabel: "Geographical Area",
    statAreaSub: "Approx. 5.13 sq. km",
    statLitLabel: "Literacy Rate",
    statLitSub: "Male: 91.56% | Female: 81.62%",
    bodyHeading: "Panchayat Body & Officials",
    bodySub:
      "Elected representatives (Term: 01 Dec 2022 – 30 Nov 2027) and administrative officers from Meri Panchayat.",
    m1Name: "Nandatai Jagannath Thombe",
    m1Role: "Sarpanch (सरपंच)",
    m2Name: "Krushnkanth Rambhau Shushir",
    m2Role: "Up-Sarpanch (उप सरपंच)",
    m3Name: "Dyneshwari Shivshankar Dhole",
    m4Name: "Ramesh Namdev Hatalkar",
    m5Name: "Indrayani Shrikrushna Kalmeg",
    memberRole: "Gram Panchayat Member",
    memberMeta: "ग्रामपंचायत सदस्य • 2022 – 2027",
    termFull: "01 Dec 2022 – 30 Nov 2027",
    s1Name: "Pradip Madhukar Jadhao",
    s1Role: "Gram Sevak / Secretary",
    s1Meta: "Administrative Officer • Alampur GP",
    profileHeading: "Village Profile & Facilities",
    profileSub: "Administrative details and community infrastructure recorded for Alampur.",
    govHeading: "Administrative Hierarchy",
    gov1: "<strong>Gram Panchayat:</strong> Alampur (GP Code: 173113 | LGD: 528501)",
    gov2: "<strong>Panchayat Samiti (Taluka):</strong> Nandura (Code: 4706, ~10 km)",
    gov3: "<strong>Zilla Parishad (District):</strong> Buldhana (Code: 430, ~67 km)",
    gov4: "<strong>State &amp; PIN:</strong> Maharashtra – 443404",
    facHeading: "Schools & Village Facilities",
    fac1: "<strong>Education:</strong> 3 Anganwadi Centers, 1 Pre-Primary, 1 Primary, 1 Secondary &amp; 1 Higher Secondary School",
    fac2: "<strong>Community &amp; Banking:</strong> 1 Rural Library, 1 Bank / Cooperative Bank",
    fac3: "<strong>Self-Help &amp; Water:</strong> 22 Self-Help Groups (SHGs), 2 Drinking Water Sources",
    fac4: "<strong>Literate Residents (Census 2011):</strong> 2,536 (1,377 Male | 1,159 Female)",
    servicesHeading: "Citizen Services & Required Documents",
    servicesSub:
      'Tap "Documents Needed" on any service to see what to bring to the Gram Panchayat Karyalaya.',
    docsBtn: "Documents Needed",
    svc1Title: "Birth & Death Certificate",
    svc1Desc:
      "Registration and issuance of official birth and death records at the Gram Panchayat office.",
    svc1Doc1: "Hospital Discharge / Medical Slip (Form 1 or Form 2)",
    svc1Doc2: "Parents' / Informant's Aadhaar Card",
    svc1Doc3: "Ration Card or Address Proof of Alampur",
    svc2Title: "Residence & Namuna 8",
    svc2Desc:
      "Residence verification and house assessment extracts required for official applications.",
    svc2Doc1: "Aadhaar Card & Ration Card copy",
    svc2Doc2: "Latest House Tax Receipt (Namuna 8 reference)",
    svc2Doc3: "Electricity Bill or Property Record (if applicable)",
    svc3Title: "House & Water Tax",
    svc3Desc:
      "Annual property and water tax payments, receipts, and drinking water connection requests.",
    svc3Doc1: "Previous Year Tax Receipt / Property Number",
    svc3Doc2: "Owner's Aadhaar Card",
    svc3Doc3: "Written Application for new water tap connection",
    svc4Title: "MGNREGA Job Card",
    svc4Desc:
      "Rural employment guarantee card assistance and local public work registration.",
    svc4Doc1: "Aadhaar Card of adult household members",
    svc4Doc2: "Bank Passbook copy (DBT-linked account)",
    svc4Doc3: "2 Passport-size Photos & Ration Card copy",
    svc5Title: "Streetlight & Sanitation",
    svc5Desc:
      "Report non-working streetlights, drainage blockages, or cleanliness requests.",
    svc5Doc1: "Ward Number & Landmark / Pole Location",
    svc5Doc2: "Applicant Name & Mobile Number (optional)",
    svc5Doc3: "Submit via Inquiry Form below or at GP Office",
    svc6Title: "Citizen Grievances",
    svc6Desc:
      "Submit local requests or suggestions directly to the Gram Panchayat office.",
    svc6Doc1: "Written Application or Online Inquiry Form",
    svc6Doc2: "Supporting Photo or Document (if any)",
    svc6Doc3: "Full Name & Ward Number",
    worksHeading: "Development Works",
    worksSub: "Key XV Finance Commission works for Alampur Gram Panchayat.",
    recentWorksTitle: "Recent Works (XV Finance Commission)",
    work1:
      "<strong>Construction of Roads (2025–26):</strong> Est. ₹90,000 | Exp. ₹80,969 &amp; Est. ₹1,00,000 | Exp. ₹1,00,000",
    work2: "<strong>Drainage Construction (2025–26):</strong> Est. ₹4,00,000 | Exp. ₹3,94,724",
    work3: "<strong>Electric Connection (2025–26):</strong> Est. ₹3,03,855 | Exp. ₹3,01,313",
    work4: "<strong>Store Room in GP Bhawan (2024–25):</strong> Est. ₹3,64,626 | Exp. ₹3,60,444",
    work5: "<strong>Piped Water Supply &amp; Solar Lights (2024–25):</strong> Est. ₹2,75,000 &amp; ₹77,385",
    farmersHeading: "Farmer Corner: Crop Rates &amp; Agri News",
    farmersSub:
      "Official 2026–27 Govt MSP for Tur, Udid &amp; Kapas, live Maharashtra farmer news, and farming tips.",
    mspTag: "Govt MSP 2026–27",
    cropTurName: "Tur / Arhar (तूर)",
    cropUdidName: "Udid / Black Gram (उडीद)",
    cropKapasName: "Kapas / Cotton (कापूस)",
    perQuintal: "/ Quintal",
    mandiPrompt: "Check live Nandura / Buldhana mandi price on Agmarknet below.",
    mandiKapasSub: "Medium Staple Govt MSP • Check daily mandi rates on Agmarknet.",
    btnAgmarknet: "Live Mandi Rates (Agmarknet)",
    btnEnam: "e-NAM Market Portal",
    newsHeading: "Latest Marathi Agri News",
    btnRefresh: "Refresh",
    newsLoading: "Loading latest agriculture news...",
    contactHeading: "Panchayat Office Location",
    contactSub:
      "Reach out to the Gram Panchayat Karyalaya for local records and citizen assistance.",
    addrOffice:
      "<strong>Office:</strong> ALAMPUR GRAMPANCHAYAT OFFICE (VCXP+54Q), Alampur, Taluka Nandura, Dist. Buldhana, Maharashtra – 443404",
    addrTaluka: "<strong>Taluka Block:</strong> Panchayat Samiti Nandura (~10 km)",
    addrDistrict: "<strong>District HQ:</strong> Zilla Parishad Buldhana (~67 km)",
    mapTitle: "Map View — Alampur GP Office",
    openMaps: "Open in Maps",
    formTitle: "Submit a Citizen Inquiry",
    labelName: "Full Name",
    labelWard: "Ward Number",
    labelMsg: "Message / Request",
    btnSend: "Send Inquiry",
    footerCopy: "Alampur Gram Panchayat, Taluka Nandura, Dist. Buldhana.",
    footerSource: "Data sourced from Meri Panchayat, eGramSwaraj & Census 2011.",
    footerAdmin: "Admin"
  },
  mr: {
    navHome: "मुख्यपृष्ठ",
    navBody: "पदाधिकारी",
    navProfile: "गाव माहिती",
    navServices: "नागरिक सेवा",
    navWorks: "विकासकामे",
    navFarmers: "शेतकरी",
    navContact: "संपर्क",
    navAdmin: "अ‍ॅडमिन",
    heroBadge: "नांदुरा तालुका • बुलढाणा जिल्हा",
    heroTitle: "अलमपुर ग्रामपंचायत नागरिक पोर्टल",
    heroDesc:
      "अलमपुर ग्रामपंचायत (पिन ४४३४०४) चे अधिकृत माहिती पोर्टल. ग्रामपंचायत पदाधिकारी, जनगणना माहिती, नागरिक सेवा, कागदपत्रांची यादी आणि १५ वा वित्त आयोग विकासकामे येथे पहा.",
    btnBody: "ग्रामपंचायत पदाधिकारी",
    btnServices: "नागरिक सेवा",
    btnWhatsapp: "WhatsApp वर शेअर करा",
    slideTagGallery: "ग्रामपंचायत दालन",
    slideTagWorkJul30: "काम प्रगती • ३० जुलै २०२६",
    slideTagWorkJul24: "काम प्रगती • २४ जुलै २०२६",
    slideTagWorkMar27: "काम प्रगती • २७ मार्च २०२६",
    slide1Title: "ग्रामपंचायत अलमपुर — समोरील दर्शनी भाग",
    slide2Title: "ग्रामपंचायत अलमपुर — डावी बाजू",
    slide3Title: "ग्रामपंचायत अलमपुर — उजवी बाजू",
    slide4Title: "रस्ता व पायाभूत सुविधा काम (१५ वा वित्त आयोग)",
    slide5Title: "प्रत्यक्ष पाहणी — अलमपुर विकासकाम",
    slide6Title: "गाव विद्युत व शाळा पायाभूत काम",
    slide7Title: "पाणीपुरवठा व नागरी सुविधा काम",
    slide8Title: "पूर्ण झालेले सार्वजनिक काम — अलमपुर",
    noticesHeading: "जाहीर सूचना व ग्रामसभा",
    noticesTag: "ताज्या सूचना",
    statPopLabel: "एकूण लोकसंख्या (जनगणना २०११)",
    statPopSub: "पुरुष: १,७१५ | महिला: १,५९५",
    statHouseLabel: "एकूण कुटुंबे",
    statHouseSub: "जनगणना २०११ नोंद",
    statAreaLabel: "भौगोलिक क्षेत्रफळ",
    statAreaSub: "अंदाजे ५.१३ चौ. किमी",
    statLitLabel: "साक्षरता दर",
    statLitSub: "पुरुष: ९१.५६% | महिला: ८१.६२%",
    bodyHeading: "ग्रामपंचायत पदाधिकारी व अधिकारी",
    bodySub:
      "निवडून आलेले लोकप्रतिनिधी (कालावधी: ०१ डिसेंबर २०२२ – ३० नोव्हेंबर २०२७) आणि प्रशासकीय अधिकारी.",
    m1Name: "नंदाताई जगन्नाथ थोंबे",
    m1Role: "सरपंच",
    m2Name: "कृष्णकांत रामभाऊ सुशीर",
    m2Role: "उप सरपंच",
    m3Name: "ज्ञानेश्वरी शिवशंकर ढोले",
    m4Name: "रमेश नामदेव हाताळकर",
    m5Name: "इंद्रायणी श्रीकृष्ण काळमेघ",
    memberRole: "ग्रामपंचायत सदस्य",
    memberMeta: "कालावधी • २०२२ – २०२७",
    termFull: "०१ डिसेंबर २०२२ – ३० नोव्हेंबर २०२७",
    s1Name: "प्रदीप मधुकर जाधव",
    s1Role: "ग्रामसेवक / सचिव",
    s1Meta: "प्रशासकीय अधिकारी • अलमपुर ग्रामपंचायत",
    profileHeading: "गावाची माहिती व सुविधा",
    profileSub: "अलमपुर ग्रामपंचायतीची प्रशासकीय रचना आणि उपलब्ध सुविधा.",
    govHeading: "प्रशासकीय रचना",
    gov1: "<strong>ग्रामपंचायत:</strong> अलमपुर (GP कोड: 173113 | LGD: 528501)",
    gov2: "<strong>पंचायत समिती (तालुका):</strong> नांदुरा (कोड: 4706, ~१० किमी)",
    gov3: "<strong>जिल्हा परिषद (जिल्हा):</strong> बुलढाणा (कोड: 430, ~६७ किमी)",
    gov4: "<strong>राज्य व पिन कोड:</strong> महाराष्ट्र – ४४३४०४",
    facHeading: "शाळा व गावातील सुविधा",
    fac1: "<strong>शिक्षण:</strong> ३ अंगणवाडी केंद्रे, १ पूर्व-प्राथमिक, १ प्राथमिक, १ माध्यमिक व १ उच्च माध्यमिक शाळा",
    fac2: "<strong>सामुदायिक व बँकिंग:</strong> १ ग्रामीण ग्रंथालय, १ बँक / सहकारी बँक",
    fac3: "<strong>बचत गट व पाणी:</strong> २२ महिला बचत गट (SHGs), २ पिण्याच्या पाण्याचे स्रोत",
    fac4: "<strong>साक्षर लोकसंख्या (२०११):</strong> २,५३६ (पुरुष: १,३७७ | महिला: १,१५९)",
    servicesHeading: "नागरिक सेवा व आवश्यक कागदपत्रे",
    servicesSub:
      'ग्रामपंचायत कार्यालयात कोणती कागदपत्रे सोबत आणावीत हे पाहण्यासाठी "आवश्यक कागदपत्रे" वर क्लिक करा.',
    docsBtn: "आवश्यक कागदपत्रे",
    svc1Title: "जन्म व मृत्यू दाखला",
    svc1Desc: "ग्रामपंचायत कार्यालयातून अधिकृत जन्म आणि मृत्यू नोंदणी व दाखला वितरण.",
    svc1Doc1: "रुग्णालयाचा डिस्चार्ज / वैद्यकीय दाखला (नमुना १ किंवा २)",
    svc1Doc2: "आई-वडिलांचे / माहिती देणाऱ्याचे आधार कार्ड",
    svc1Doc3: "रेशन कार्ड किंवा अलमपुर रहिवासी पुरावा",
    svc2Title: "रहिवासी व नमुना ८ उतारा",
    svc2Desc: "शासकीय कामांसाठी आवश्यक रहिवासी दाखला व घरपट्टी उतारा.",
    svc2Doc1: "आधार कार्ड व रेशन कार्ड प्रत",
    svc2Doc2: "मागील घरपट्टी पावती (नमुना ८ संदर्भ)",
    svc2Doc3: "वीज बिल किंवा मालमत्ता कागदपत्र (लागू असल्यास)",
    svc3Title: "घरपट्टी व पाणीपट्टी",
    svc3Desc: "वार्षिक घरपट्टी व पाणीपट्टी भरणा, पावती आणि नवीन नळ जोडणी अर्ज.",
    svc3Doc1: "मागील वर्षाची कर पावती / मालमत्ता क्रमांक",
    svc3Doc2: "मालकाचे आधार कार्ड",
    svc3Doc3: "नवीन नळ जोडणीसाठी लेखी अर्ज",
    svc4Title: "मनरेगा जॉब कार्ड",
    svc4Desc: "ग्रामीण रोजगार हमी योजनेसाठी जॉब कार्ड नोंदणी व काम मागणी सहाय्य.",
    svc4Doc1: "कुटुंबातील प्रौढ सदस्यांचे आधार कार्ड",
    svc4Doc2: "बँक पासबुक प्रत (DBT संलग्न खाते)",
    svc4Doc3: "२ पासपोर्ट फोटो व रेशन कार्ड प्रत",
    svc5Title: "पथदिवे व स्वच्छता",
    svc5Desc: "बंद पडलेले पथदिवे, गटार स्वच्छता किंवा कचरा संकलन तक्रार नोंदवा.",
    svc5Doc1: "वॉर्ड क्रमांक व खांबाचे / जागेचे ठिकाण",
    svc5Doc2: "अर्जदाराचे नाव व मोबाईल क्रमांक (ऐच्छिक)",
    svc5Doc3: "खालील फॉर्मद्वारे किंवा ग्रामपंचायत कार्यालयात द्यावे",
    svc6Title: "नागरिक तक्रार निवारण",
    svc6Desc: "गावातील समस्या, मागण्या किंवा सूचना थेट ग्रामपंचायतीकडे नोंदवा.",
    svc6Doc1: "लेखी अर्ज किंवा ऑनलाइन तक्रार फॉर्म",
    svc6Doc2: "संबंधित फोटो किंवा कागदपत्र (असल्यास)",
    svc6Doc3: "पूर्ण नाव व वॉर्ड क्रमांक",
    worksHeading: "विकासकामे",
    worksSub: "अलमपुर ग्रामपंचायतीची प्रमुख १५ वा वित्त आयोग विकासकामे.",
    recentWorksTitle: "प्रमुख विकासकामे (१५ वा वित्त आयोग)",
    work1:
      "<strong>रस्ते बांधकाम (२०२५–२६):</strong> अंदाज ₹९०,००० | खर्च ₹८०,९६९ व अंदाज ₹१,००,००० | खर्च ₹१,००,०००",
    work2: "<strong>नाली बांधकाम (२०२५–२६):</strong> अंदाज ₹४,००,००० | खर्च ₹३,९४,७२४",
    work3: "<strong>विद्युत जोडणी (२०२५–२६):</strong> अंदाज ₹३,०३,८५५ | खर्च ₹३,०१,३१३",
    work4: "<strong>ग्रामपंचायत भवन स्टोअर रूम (२०२४–२५):</strong> अंदाज ₹३,६४,६२६ | खर्च ₹३,६०,४४४",
    work5: "<strong>नळ पाणीपुरवठा व सोलर लाईट (२०२४–२५):</strong> अंदाज ₹२,७५,००० व ₹७७,३८५",
    farmersHeading: "शेतकरी कोपरा: बाजारभाव व कृषी बातम्या",
    farmersSub:
      "तूर, उडीद आणि कापूस यासाठी २०२६–२७ शासन हमीभाव (MSP), ताज्या कृषी बातम्या आणि शेती सल्ला.",
    mspTag: "हमीभाव २०२६–२७",
    cropTurName: "तूर (Tur / Arhar)",
    cropUdidName: "उडीद (Udid / Black Gram)",
    cropKapasName: "कापूस (Kapas / Cotton)",
    perQuintal: "/ क्विंटल",
    mandiPrompt: "नांदुरा / बुलढाणा बाजार समितीचे थेट दर खालील Agmarknet वर पहा.",
    mandiKapasSub: "मध्यम धागा शासन हमीभाव • दैनंदिन बाजारभाव Agmarknet वर पहा.",
    btnAgmarknet: "थेट बाजारभाव (Agmarknet)",
    btnEnam: "e-NAM बाजार पोर्टल",
    newsHeading: "ताज्या मराठी कृषी बातम्या",
    btnRefresh: "रिफ्रेश",
    newsLoading: "ताज्या कृषी बातम्या लोड होत आहेत...",
    contactHeading: "ग्रामपंचायत कार्यालय ठिकाण",
    contactSub: "कागदपत्रे व मदतीसाठी अलमपुर ग्रामपंचायत कार्यालयाशी संपर्क साधा.",
    addrOffice:
      "<strong>कार्यालय:</strong> अलमपुर ग्रामपंचायत कार्यालय (VCXP+54Q), अलमपुर, ता. नांदुरा, जि. बुलढाणा, महाराष्ट्र – ४४३४०४",
    addrTaluka: "<strong>तालुका:</strong> पंचायत समिती नांदुरा (~१० किमी)",
    addrDistrict: "<strong>जिल्हा मुख्यालय:</strong> जिल्हा परिषद बुलढाणा (~६७ किमी)",
    mapTitle: "नकाशा — अलमपुर ग्रामपंचायत कार्यालय",
    openMaps: "Google Maps मध्ये उघडा",
    formTitle: "नागरिक अर्ज / तक्रार नोंदवा",
    labelName: "पूर्ण नाव",
    labelWard: "वॉर्ड क्रमांक",
    labelMsg: "संदेश / तक्रार",
    btnSend: "अर्ज पाठवा",
    footerCopy: "अलमपुर ग्रामपंचायत, ता. नांदुरा, जि. बुलढाणा.",
    footerSource: "माहिती स्रोत: Meri Panchayat, eGramSwaraj व जनगणना २०११.",
    footerAdmin: "अ‍ॅडमिन"
  }
};

// Language Toggle
const langToggleBtn = document.querySelector("#lang-toggle");
const langLabel = document.querySelector("#lang-label");
let currentLang = localStorage.getItem("alampur_lang") || "en";

function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "en";
  localStorage.setItem("alampur_lang", currentLang);
  document.documentElement.lang = currentLang;

  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  if (langLabel) {
    langLabel.textContent = currentLang === "en" ? "मराठी" : "English";
  }

  // Update form placeholders cleanly
  const nameInput = document.querySelector("#name");
  const wardInput = document.querySelector("#ward");
  const msgInput = document.querySelector("#message");
  if (nameInput && wardInput && msgInput) {
    if (currentLang === "mr") {
      nameInput.placeholder = "तुमचे पूर्ण नाव लिहा";
      wardInput.placeholder = "उदा. वॉर्ड ०१";
      msgInput.placeholder = "तुमची विनंती किंवा सूचना येथे लिहा...";
    } else {
      nameInput.placeholder = "Enter your full name";
      wardInput.placeholder = "e.g., Ward 01";
      msgInput.placeholder = "Write your request or suggestion...";
    }
  }
}

if (langToggleBtn) {
  langToggleBtn.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "mr" : "en");
  });
}

applyLanguage(currentLang);

// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (navToggle && primaryNav) {
  const toggleIcon = navToggle.querySelector("i");

  const setMenuOpen = (isOpen) => {
    primaryNav.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    if (toggleIcon) {
      toggleIcon.className = isOpen ? "bi bi-x-lg" : "bi bi-list";
    }
  };

  navToggle.addEventListener("click", () => {
    setMenuOpen(!primaryNav.classList.contains("is-open"));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });
}

// Documents Needed Checklist toggles inside Citizen Services
document.querySelectorAll(".doc-toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const list = btn.nextElementSibling;
    if (!list) return;
    const isExpanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!isExpanded));
    list.hidden = isExpanded;
  });
});

// Front-page photo sliding window + interactive lightbox
const sliderTrack = document.querySelector("#photo-slider-track");
const prevBtn = document.querySelector("#slider-prev");
const nextBtn = document.querySelector("#slider-next");
const dotsContainer = document.querySelector("#slider-dots");
const counterEl = document.querySelector("#slider-counter");
const sliderCard = document.querySelector(".slider-card");
const progressBar = document.querySelector("#slider-progress-bar");
const toggleBtn = document.querySelector("#slider-toggle");
const expandBtn = document.querySelector("#slider-expand");

const lightbox = document.querySelector("#photo-lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxClose = document.querySelector("#lightbox-close");
const lightboxPrev = document.querySelector("#lightbox-prev");
const lightboxNext = document.querySelector("#lightbox-next");

let sliderSlides = [];
let sliderDots = [];
let sliderIndex = 0;
let autoSlideTimer = null;
let isSliderPaused = false;

function restartProgressAnimation() {
  if (!progressBar) return;
  progressBar.classList.remove("is-animating");
  if (isSliderPaused) return;
  void progressBar.offsetWidth;
  progressBar.classList.add("is-animating");
}

function updateLightboxContent() {
  if (!lightbox || lightbox.hidden || !sliderSlides[sliderIndex]) return;
  const activeSlide = sliderSlides[sliderIndex];
  const img = activeSlide.querySelector("img");
  const titleEl = activeSlide.querySelector("figcaption strong");
  if (lightboxImg && img) {
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
  }
  if (lightboxCaption && titleEl) {
    lightboxCaption.textContent = titleEl.textContent;
  }
}

function goToSlide(index) {
  if (!sliderTrack || !sliderSlides.length) return;
  sliderIndex = (index + sliderSlides.length) % sliderSlides.length;
  sliderTrack.style.transform = `translateX(-${sliderIndex * 100}%)`;
  sliderDots.forEach((dot, i) => dot.classList.toggle("is-active", i === sliderIndex));
  if (counterEl) {
    counterEl.textContent = `${sliderIndex + 1} / ${sliderSlides.length}`;
  }
  updateLightboxContent();
}

function stopAutoSlide() {
  if (autoSlideTimer) {
    clearInterval(autoSlideTimer);
    autoSlideTimer = null;
  }
  if (progressBar) {
    progressBar.classList.remove("is-animating");
  }
}

function startAutoSlide() {
  stopAutoSlide();
  if (isSliderPaused || sliderSlides.length <= 1) return;
  restartProgressAnimation();
  autoSlideTimer = setInterval(() => {
    goToSlide(sliderIndex + 1);
    restartProgressAnimation();
  }, 4500);
}

function restartAutoSlide() {
  if (!isSliderPaused) startAutoSlide();
}

function bindSliderItems() {
  if (!sliderTrack || !dotsContainer) return;
  sliderSlides = Array.from(sliderTrack.querySelectorAll(".slide"));
  dotsContainer.innerHTML = "";

  sliderSlides.forEach((slide, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", `Show photo ${idx + 1}`);
    dot.addEventListener("click", () => {
      goToSlide(idx);
      restartAutoSlide();
    });
    dotsContainer.appendChild(dot);

    slide.addEventListener("click", () => {
      goToSlide(idx);
      openLightbox();
    });

    const img = slide.querySelector("img");
    if (img) {
      img.addEventListener("error", () => slide.classList.add("is-fallback"));
    }
  });

  sliderDots = Array.from(dotsContainer.querySelectorAll(".slider-dot"));
  goToSlide(0);
  startAutoSlide();
}

function updateToggleButton() {
  if (!toggleBtn) return;
  const icon = toggleBtn.querySelector("i");
  toggleBtn.setAttribute("aria-label", isSliderPaused ? "Play slideshow" : "Pause slideshow");
  if (icon) {
    icon.className = isSliderPaused ? "bi bi-play-fill" : "bi bi-pause-fill";
  }
}

function openLightbox() {
  if (!lightbox || !sliderSlides[sliderIndex] || sliderSlides[sliderIndex].classList.contains("is-fallback")) return;
  lightbox.hidden = false;
  updateLightboxContent();
  stopAutoSlide();
  if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  restartAutoSlide();
}

if (sliderTrack && dotsContainer) {
  let touchStartX = 0;

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(sliderIndex - 1);
      restartAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide(sliderIndex + 1);
      restartAutoSlide();
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      isSliderPaused = !isSliderPaused;
      updateToggleButton();
      if (isSliderPaused) stopAutoSlide();
      else startAutoSlide();
    });
  }

  if (expandBtn) {
    expandBtn.addEventListener("click", openLightbox);
  }

  if (sliderCard) {
    sliderCard.addEventListener("mouseenter", stopAutoSlide);
    sliderCard.addEventListener("mouseleave", () => {
      if (!lightbox || lightbox.hidden) restartAutoSlide();
    });

    sliderCard.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        goToSlide(sliderIndex - 1);
        restartAutoSlide();
      } else if (event.key === "ArrowRight") {
        goToSlide(sliderIndex + 1);
        restartAutoSlide();
      }
    });

    sliderCard.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );

    sliderCard.addEventListener(
      "touchend",
      (event) => {
        const diff = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 40) {
          goToSlide(diff > 0 ? sliderIndex - 1 : sliderIndex + 1);
          restartAutoSlide();
        }
      },
      { passive: true }
    );
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => goToSlide(sliderIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => goToSlide(sliderIndex + 1));

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") goToSlide(sliderIndex - 1);
    if (event.key === "ArrowRight") goToSlide(sliderIndex + 1);
  });

  bindSliderItems();
}

// Graceful initials fallback for Panchayat Body photos
document.querySelectorAll(".profile-photo-wrap").forEach((wrap) => {
  const img = wrap.querySelector("img");
  const initials = wrap.getAttribute("data-initials") || "GP";
  if (!img) {
    wrap.textContent = initials;
    return;
  }
  img.addEventListener("error", () => {
    wrap.textContent = initials;
  });
});

// WhatsApp Share
const whatsappShare = document.querySelector("#whatsapp-share");
const portalUrl = window.location.href.split("#")[0];

if (whatsappShare) {
  const shareText = encodeURIComponent(
    `Alampur Gram Panchayat Portal (Taluka Nandura, Dist. Buldhana): ${portalUrl}`
  );
  whatsappShare.href = `https://wa.me/?text=${shareText}`;
}

// Sticky Header Scroll Shadow + Active Navigation Scroll-Spy
const siteHeader = document.querySelector(".site-header");
const navLinks = Array.from(document.querySelectorAll('.main-nav a[href^="#"]'));
const trackedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateScrollNavigation() {
  if (siteHeader) {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  const scrollPos = window.scrollY + 130;
  let activeId = "#home";
  trackedSections.forEach((sec) => {
    if (sec.offsetTop <= scrollPos) {
      activeId = `#${sec.id}`;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === activeId);
  });
}

window.addEventListener("scroll", updateScrollNavigation, { passive: true });
updateScrollNavigation();

// Smooth Scroll-Reveal Animations for Cards & Headings (Desktop + Mobile)
const revealTargets = document.querySelectorAll(
  ".section-heading, .stat-box, .profile-card, .card, .service-card, .crop-card, .map-card, .contact-form, .portal-pill"
);

revealTargets.forEach((el, idx) => {
  el.classList.add("reveal-item");
  el.style.transitionDelay = `${(idx % 4) * 55}ms`;
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));

  // Trigger floating farm & crop icons when scrolling into Farmer Corner
  const farmersSection = document.querySelector("#farmers");
  if (farmersSection) {
    const farmersObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          farmersSection.classList.toggle("in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.08 }
    );
    farmersObserver.observe(farmersSection);
  }
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
  const farmersSection = document.querySelector("#farmers");
  if (farmersSection) farmersSection.classList.add("in-view");
}

// Escape HTML helper for dynamic notices/works
function escapeText(value) {
  const div = document.createElement("div");
  div.textContent = value || "";
  return div.innerHTML;
}

// Render Admin-managed Slider Photos, Suvichar, Crop Rates, Notices & Works
function renderDynamicSlides(slides) {
  if (!sliderTrack || !slides || !slides.length) return;
  sliderTrack.innerHTML = slides
    .map(
      (s) => `
      <figure class="slide">
        <img src="${escapeText(s.image_url)}" alt="${escapeText(s.title)}" loading="lazy" />
        <figcaption>
          <span class="slide-tag">${escapeText(s.tag)}</span>
          <strong>${escapeText(s.title)}</strong>
        </figcaption>
      </figure>`
    )
    .join("");
  bindSliderItems();
}

function renderDynamicSuvichar(items) {
  const track = document.querySelector("#suvichar-track");
  if (!track || !items || !items.length) return;
  const groupHtml = items
    .map(
      (item) =>
        `<span class="suvichar-item">${escapeText(item.text)}</span><span class="suvichar-sep" aria-hidden="true">•</span>`
    )
    .join("");
  track.innerHTML = `
    <div class="suvichar-group">${groupHtml}</div>
    <div class="suvichar-group" aria-hidden="true">${groupHtml}</div>
  `;
}

async function loadDynamicPortalData() {
  const supabaseClient = window.getSupabaseClient ? window.getSupabaseClient() : null;
  let notices = [];
  let works = [];
  let slides = [];
  let suvichar = [];

  if (supabaseClient) {
    const [noticesRes, worksRes, slidesRes, suvicharRes] = await Promise.all([
      supabaseClient.from("notices").select("*").order("notice_date", { ascending: false }).limit(5),
      supabaseClient.from("works").select("*").order("created_at", { ascending: false }).limit(10),
      supabaseClient.from("slider_photos").select("*").order("sort_order", { ascending: true }),
      supabaseClient.from("suvichar_items").select("*").order("sort_order", { ascending: true })
    ]);
    if (!noticesRes.error && noticesRes.data) notices = noticesRes.data;
    if (!worksRes.error && worksRes.data) works = worksRes.data;
    if (!slidesRes.error && slidesRes.data) slides = slidesRes.data;
    if (!suvicharRes.error && suvicharRes.data) suvichar = suvicharRes.data;
  } else {
    try {
      notices = JSON.parse(localStorage.getItem("alampur_notices") || "[]");
      works = JSON.parse(localStorage.getItem("alampur_works") || "[]");
      slides = JSON.parse(localStorage.getItem("alampur_slides") || "[]");
      suvichar = JSON.parse(localStorage.getItem("alampur_suvichar") || "[]");
    } catch {
      notices = [];
      works = [];
      slides = [];
      suvichar = [];
    }
  }

  if (slides.length > 0) renderDynamicSlides(slides);
  if (suvichar.length > 0) renderDynamicSuvichar(suvichar);

  const noticesSection = document.querySelector("#live-notices-section");
  const noticesList = document.querySelector("#public-notices-list");
  if (noticesSection && noticesList && notices.length > 0) {
    noticesList.innerHTML = notices
      .map(
        (n) => `
        <div class="live-notice-item">
          <strong>${escapeText(n.title)}</strong>
          <span class="tag">${escapeText(n.category)} • ${escapeText(n.notice_date)}</span>
          <p>${escapeText(n.details)}</p>
        </div>`
      )
      .join("");
    noticesSection.hidden = false;
  }

  const worksList = document.querySelector("#works-list");
  if (worksList && works.length > 0) {
    worksList.innerHTML = works
      .map(
        (w) => `
        <li>
          <strong>${escapeText(w.title)} (${escapeText(w.financial_year)}):</strong>
          ${escapeText(w.scheme)} — ${escapeText(w.estimated_cost)}
        </li>`
      )
      .join("");
  }
}

loadDynamicPortalData();

// Citizen inquiry form handler (Supabase -> Web3Forms -> Local Storage fallback)
const inquiryForm = document.querySelector("#inquiry-form");
const formFeedback = document.querySelector("#form-feedback");

if (inquiryForm && formFeedback) {
  inquiryForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = inquiryForm.querySelector("#name").value.trim();
    const ward = inquiryForm.querySelector("#ward").value.trim();
    const message = inquiryForm.querySelector("#message").value.trim();
    if (!name || !ward || !message) return;

    const supabaseClient = window.getSupabaseClient ? window.getSupabaseClient() : null;
    const cfg = window.ALAMPUR_CONFIG || {};
    let savedMode = "local";

    try {
      if (supabaseClient) {
        const { error } = await supabaseClient
          .from("inquiries")
          .insert([{ name, ward, message, status: "Pending" }]);
        if (!error) savedMode = "supabase";
      } else if (cfg.WEB3FORMS_ACCESS_KEY) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: cfg.WEB3FORMS_ACCESS_KEY,
            subject: `Alampur GP Inquiry - ${name} (${ward})`,
            name,
            ward,
            message
          })
        });
        if (res.ok) savedMode = "web3forms";
      }
    } catch {
      savedMode = "local";
    }

    if (savedMode === "local") {
      try {
        const existing = JSON.parse(localStorage.getItem("alampur_inquiries") || "[]");
        existing.unshift({ id: String(Date.now()), name, ward, message, status: "Pending" });
        localStorage.setItem("alampur_inquiries", JSON.stringify(existing));
      } catch {
        // Ignore storage quota issues
      }
    }

    if (currentLang === "mr") {
      formFeedback.textContent =
        savedMode === "local"
          ? `धन्यवाद, ${name} (${ward}). तुमचा अर्ज स्थानिक पातळीवर नोंदवला आहे (Admin डेमोमध्ये पाहता येईल).`
          : `धन्यवाद, ${name} (${ward}). तुमचा अर्ज यशस्वीरित्या पाठवला गेला आहे.`;
    } else {
      formFeedback.textContent =
        savedMode === "local"
          ? `Thank you, ${name} (${ward}). Inquiry saved locally (visible in Admin Demo Mode). Add Supabase or Web3Forms keys in supabase-config.js to receive submissions online.`
          : `Thank you, ${name} (${ward}). Your inquiry has been submitted successfully.`;
    }

    formFeedback.hidden = false;
    inquiryForm.reset();
  });
}

// Keep footer copyright year current
const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

// Minimal Marathi Suvichar ticker: pause on click/hover, resume when leaving
const suvicharCard = document.querySelector("#suvichar-card");

if (suvicharCard) {
  suvicharCard.addEventListener("click", () => {
    suvicharCard.classList.toggle("is-paused");
  });

  suvicharCard.addEventListener("mouseleave", () => {
    suvicharCard.classList.remove("is-paused");
  });

  document.addEventListener("click", (event) => {
    if (!suvicharCard.contains(event.target)) {
      suvicharCard.classList.remove("is-paused");
    }
  });
}

// Live Farmer & Agriculture News via Google News RSS -> rss2json (Marathi only)
const farmerNewsList = document.querySelector("#farmer-news-list");
const refreshNewsBtn = document.querySelector("#refresh-news-btn");
const toggleMoreNewsBtn = document.querySelector("#toggle-more-news-btn");
let newsExpanded = false;

async function loadFarmerNews() {
  if (!farmerNewsList) return;

  newsExpanded = false;
  if (toggleMoreNewsBtn) toggleMoreNewsBtn.hidden = true;
  if (refreshNewsBtn) refreshNewsBtn.classList.add("is-spinning");
  farmerNewsList.innerHTML = `<p class="news-status">ताज्या मराठी कृषी बातम्या लोड होत आहेत...</p>`;

  const rssUrl =
    "https://news.google.com/rss/search?q=%E0%A4%AE%E0%A4%B9%E0%A4%BE%E0%A4%B0%E0%A4%BE%E0%A4%B7%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0+%E0%A4%B6%E0%A5%87%E0%A4%A4%E0%A4%95%E0%A4%B0%E0%A5%80+%E0%A4%95%E0%A4%BE%E0%A4%AA%E0%A5%82%E0%A4%B8+%E0%A4%A4%E0%A5%82%E0%A4%B0+%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A5%80&hl=mr&gl=IN&ceid=IN:mr";

  const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("News fetch failed");
    const data = await response.json();
    const items = (Array.isArray(data.items) ? data.items : [])
      .slice()
      .sort((a, b) => new Date(b.pubDate || 0) - new Date(a.pubDate || 0))
      .slice(0, 8);

    if (!items.length) throw new Error("No items");

    farmerNewsList.innerHTML = items
      .map((item, idx) => {
        const dateStr = item.pubDate
          ? new Date(item.pubDate.replace(" ", "T")).toLocaleDateString("mr-IN", {
              day: "numeric",
              month: "short",
              year: "numeric"
            })
          : "";
        const extraAttr = idx >= 3 ? ' class="news-item is-extra-news" hidden' : ' class="news-item"';
        return `
          <article${extraAttr}>
            <a href="${escapeText(item.link)}" target="_blank" rel="noopener noreferrer">
              ${escapeText(item.title)}
            </a>
            <span class="news-meta">${escapeText(dateStr)}</span>
          </article>`;
      })
      .join("");

    if (toggleMoreNewsBtn && items.length > 3) {
      toggleMoreNewsBtn.hidden = false;
      toggleMoreNewsBtn.setAttribute("aria-expanded", "false");
      toggleMoreNewsBtn.innerHTML =
        '<span>अजून बातम्या पहा (More)</span> <i class="bi bi-chevron-down" aria-hidden="true"></i>';
    }
  } catch {
    const fallbackUrl =
      "https://news.google.com/search?q=%E0%A4%AE%E0%A4%B9%E0%A4%BE%E0%A4%B0%E0%A4%BE%E0%A4%B7%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0+%E0%A4%B6%E0%A5%87%E0%A4%A4%E0%A4%95%E0%A4%B0%E0%A5%80+%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A5%80&hl=mr&gl=IN&ceid=IN:mr";
    farmerNewsList.innerHTML = `
      <p class="news-status">
        थेट मराठी बातम्या लोड होऊ शकल्या नाहीत. ताज्या कृषी बातम्या थेट येथे पहा:
      </p>
      <a class="portal-pill" href="${fallbackUrl}" target="_blank" rel="noopener noreferrer">
        <i class="bi bi-newspaper" aria-hidden="true"></i>
        <span>Google मराठी कृषी बातम्या उघडा</span>
        <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
      </a>`;
  } finally {
    if (refreshNewsBtn) refreshNewsBtn.classList.remove("is-spinning");
  }
}

if (toggleMoreNewsBtn) {
  toggleMoreNewsBtn.addEventListener("click", () => {
    newsExpanded = !newsExpanded;
    document.querySelectorAll(".is-extra-news").forEach((el) => {
      el.hidden = !newsExpanded;
    });
    toggleMoreNewsBtn.setAttribute("aria-expanded", String(newsExpanded));
    toggleMoreNewsBtn.innerHTML = newsExpanded
      ? '<span>कमी बातम्या पहा (Less)</span> <i class="bi bi-chevron-up" aria-hidden="true"></i>'
      : '<span>अजून बातम्या पहा (More)</span> <i class="bi bi-chevron-down" aria-hidden="true"></i>';
  });
}

// Show more / less toggle for Marathi Farmer Tips
const toggleMoreTipsBtn = document.querySelector("#toggle-more-tips-btn");
if (toggleMoreTipsBtn) {
  toggleMoreTipsBtn.addEventListener("click", () => {
    const isExpanded = toggleMoreTipsBtn.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;
    document.querySelectorAll(".extra-tip").forEach((el) => {
      el.hidden = !nextState;
    });
    toggleMoreTipsBtn.setAttribute("aria-expanded", String(nextState));
    toggleMoreTipsBtn.innerHTML = nextState
      ? '<span>कमी टिप्स पहा (Less)</span> <i class="bi bi-chevron-up" aria-hidden="true"></i>'
      : '<span>अजून टिप्स पहा (More)</span> <i class="bi bi-chevron-down" aria-hidden="true"></i>';
  });
}

if (refreshNewsBtn) {
  refreshNewsBtn.addEventListener("click", loadFarmerNews);
}

loadFarmerNews();

// Daily Agmarknet Mandi Prices via data.gov.in (cached once per day when DATA_GOV_API_KEY is set)
async function loadMandiPrices() {
  const cfg = window.ALAMPUR_CONFIG || {};
  if (!cfg.DATA_GOV_API_KEY) return;

  const todayKey = `alampur_mandi_${new Date().toISOString().split("T")[0]}`;
  let cached = null;
  try {
    cached = JSON.parse(localStorage.getItem(todayKey) || "null");
  } catch {
    cached = null;
  }

  const targets = [
    { key: "tur", id: "#mandi-tur", commodity: "Arhar (Tur/Red Gram)(Whole)" },
    { key: "udid", id: "#mandi-udid", commodity: "Black Gram (Urd Beans)(Whole)" },
    { key: "kapas", id: "#mandi-kapas", commodity: "Cotton" }
  ];

  const nextCache = cached || {};
  let updatedCache = false;

  for (const target of targets) {
    const el = document.querySelector(target.id);
    if (!el) continue;

    let pick = nextCache[target.key];
    if (!pick) {
      try {
        const url = `https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=${encodeURIComponent(
          cfg.DATA_GOV_API_KEY
        )}&format=json&limit=40&filters[state]=Maharashtra&filters[commodity]=${encodeURIComponent(
          target.commodity
        )}`;
        const res = await fetch(url);
        if (!res.ok) continue;
        const json = await res.json();
        const records = Array.isArray(json.records) ? json.records : [];
        if (!records.length) continue;

        const nandura = records.find((r) =>
          String(r.market || "").toLowerCase().includes("nandura")
        );
        const buldhana = records.find((r) =>
          String(r.district || "").toLowerCase().includes("buld")
        );
        pick = nandura || buldhana || records[0];
        nextCache[target.key] = pick;
        updatedCache = true;
      } catch {
        continue;
      }
    }

    if (pick) {
      const range =
        pick.min_price && pick.max_price ? ` (₹${pick.min_price}–₹${pick.max_price})` : "";
      el.textContent = `Mandi (${pick.market}, ${pick.district}): ₹${pick.modal_price}/qtl${range} • ${pick.arrival_date}`;
    }
  }

  if (updatedCache) {
    try {
      localStorage.setItem(todayKey, JSON.stringify(nextCache));
    } catch {
      // Ignore storage quota issues
    }
  }
}

loadMandiPrices();
