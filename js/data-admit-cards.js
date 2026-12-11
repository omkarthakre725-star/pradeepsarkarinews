/**
 * ============================================================================
 *  ADMIT CARDS (एडमिट कार्ड / परीक्षा तिथि) - MANUAL DATA FILE
 * ============================================================================
 *  यहाँ से आप बिना बड़ी फाइल खोले नया Admit Card आसानी से जोड़ सकते हैं।
 *
 *  [COPY-PASTE TEMPLATE] नया Admit Card जोड़ने के लिए नीचे दिए गए { ... }, ब्लॉक को
 *  SARKARI_DATA.admitCards = [ के ठीक बाद (सबसे ऊपर) पेस्ट करें:
 *
 *    {
 *      id: "my-new-admit-card-2026",               // यूनिक ID (बिना स्पेस के)
 *      title: "SSC GD Constable Admit Card 2026",  // पूरा नाम
 *      shortTitle: "SSC GD Admit Card 2026 (Out)", // कॉलम में दिखने वाला छोटा नाम
 *      category: "admit-card",                     // इसे "admit-card" ही रहने दें
 *      organization: "Staff Selection Commission", // विभाग / बोर्ड का नाम
 *      postDate: "26 Nov 2026",                    // पोस्ट की तारीख
 *      lastDate: "Exam: 15 Dec 2026",              // परीक्षा की तारीख
 *      isOpen: true,
 *      totalVacancy: "Admit Card / City Slip",     // परीक्षा का विवरण
 *      badge: "Admit Card Out",                    // छोटा टैग
 *      badgeType: "hot",
 *      qualification: "Applied Candidates",
 *      ageLimit: "As per Notification",
 *      applyLink: "https://ssc.gov.in/login",          // एडमिट कार्ड डाउनलोड लिंक
 *      officialWebsite: "https://ssc.gov.in",    // आधिकारिक वेबसाइट
 *      description: "यहाँ एडमिट कार्ड व परीक्षा से जुड़ी जानकारी लिखें।",
 *      links: [
 *        { title: "Download Admit Card (डाउनलोड लिंक)", url: "https://ssc.gov.in", type: "primary" },
 *        { title: "Official Website", url: "https://ssc.gov.in", type: "outline" }
 *      ]
 *    },
 * ============================================================================
 */

SARKARI_DATA.admitCards = [
    {
      id: "mp-police-subedar-si-2026-admit",
      title: "MP Police Subedar & Sub-Inspector (SI) Recruitment Test 2026 Admit Card",
      shortTitle: "MP Police Subedar / SI Admit Card 2026 (Direct TAC Link)",
      category: "admit-card",
      organization: "Madhya Pradesh Employees Selection Board (MPESB)",
      postDate: "11 Dec 2026",
      lastDate: "Exam Date: Dec 2026",
      isOpen: true,
      totalVacancy: "MP Police Subedar & Sub-Inspector Test Admit Card (TAC)",
      badge: "Direct TAC Link",
      badgeType: "hot",
      qualification: "Applied Candidates of MP Police Subedar / SI 2026",
      ageLimit: "As per MPESB Rulebook",
      applyLink: "https://esb.mp.gov.in/tacs/tac_2026/SUBEDAR_SI_RES_TAC26/default_tac.htm",
      admitCardLink: "https://esb.mp.gov.in/tacs/tac_2026/SUBEDAR_SI_RES_TAC26/default_tac.htm",
      officialWebsite: "https://esb.mp.gov.in/e_default.html",
      importantDates: [
        { label: "एडमिट कार्ड स्थिति", value: "MPESB TAC पोर्टल पर डायरेक्ट लिंक सक्रिय" },
        { label: "डाउनलोड आवश्यक विवरण", value: "13 अंकों का Application No. व जन्मतिथि" }
      ],
      description: "मध्य प्रदेश कर्मचारी चयन मंडल (MPESB) द्वारा एमपी पुलिस सूबेदार एवं उप-निरीक्षक (SI) भर्ती परीक्षा 2026 का डायरेक्ट टेस्ट एडमिट कार्ड (TAC) लिंक सक्रिय कर दिया गया है। अभ्यर्थी नीचे दिए गए डायरेक्ट एडमिट कार्ड लिंक पर क्लिक करके अपना एप्लिकेशन नंबर और जन्मतिथि डालकर सीधे प्रवेश पत्र डाउनलोड कर सकते हैं।",
      links: [
        { title: "Download MP Police Subedar/SI Admit Card (Direct TAC)", url: "https://esb.mp.gov.in/tacs/tac_2026/SUBEDAR_SI_RES_TAC26/default_tac.htm", type: "primary" },
        { title: "MPESB Admit Card Portal", url: "https://esb.mp.gov.in/e_default.html", type: "outline" }
      ]
    },
    {
      id: "ugc-net-dec-2026-admit",
      title: "NTA UGC NET December 2026 Exam Schedule, City Intimation Slip & Admit Card",
      shortTitle: "NTA UGC NET Dec 2026 Exam (14-18 & 21 Dec 2026)",
      category: "admit-card",
      organization: "National Testing Agency (NTA)",
      postDate: "02 Dec 2026",
      lastDate: "Exam Date: 14-18 & 21 Dec 2026",
      isOpen: true,
      totalVacancy: "87 Subjects • JRF & Assistant Professor",
      badge: "Exam: 14-21 Dec",
      badgeType: "hot",
      qualification: "Master's Degree with 55% Marks (50% Reserved)",
      ageLimit: "JRF Max 30 Yrs, Assistant Professor No Age Limit",
      applyLink: "https://ugcnet.nta.nic.in",
      admitCardLink: "https://ugcnet.nta.nic.in",
      officialWebsite: "https://ugcnet.nta.nic.in",
      timelineHub: {
        admitCardRelease: "परीक्षा से 3-4 दिन पूर्व (10 दिसंबर 2026 से)",
        examStartDate: "14 से 18 दिसंबर एवं 21 दिसंबर 2026",
        examEndDate: "21 Dec 2026",
        answerKeyDate: "दिसंबर 2026 अंत",
        resultExpected: "जनवरी 2027"
      },
      importantDates: [
        { label: "CBT परीक्षा तिथियां", value: "14, 15, 16, 17, 18 व 21 दिसंबर 2026" },
        { label: "एग्जाम सिटी स्लिप", value: "ugcnet.nta.nic.in पर लाइव" },
        { label: "शिफ्ट समय", value: "Shift-1: 9 AM-12 PM | Shift-2: 3 PM-6 PM" }
      ],
      description: "नेशनल टेस्टिंग एजेंसी (NTA) द्वारा यूजीसी नेट दिसंबर 2026 की परीक्षा 14 से 18 दिसंबर और 21 दिसंबर 2026 को दो पालियों में आयोजित की जाएगी। विषयवार परीक्षा तिथि एवं सिटी स्लिप ugcnet.nta.nic.in पर जारी हो चुकी है।",
      links: [
        { title: "UGC NET एग्जाम सिटी व एडमिट कार्ड (NTA NIC)", url: "https://ugcnet.nta.nic.in", type: "primary" },
        { title: "UGC NET वैकल्पिक पोर्टल (NTA AC)", url: "https://ugcnet.nta.ac.in", type: "outline" }
      ]
    },
    {
      id: "rrb-ntpc-ug-cbtst-admit-card-2026",
      title: "Railway RRB NTPC Undergraduate (Level 2 & 3) CBTST Typing Skill Test Admit Card & City Slip 2026",
      shortTitle: "RRB NTPC UG CBTST Typing Admit Card & City Slip Out",
      category: "admit-card",
      organization: "Railway Recruitment Control Board (RRB Chandigarh / Central)",
      postDate: "25 Nov 2026",
      lastDate: "Exam: 29 Nov - 02 Dec 2026",
      isOpen: true,
      totalVacancy: "CEN 06/2026 Level-2 & Level-3 Typing Skill Test",
      badge: "City Slip Live",
      badgeType: "hot",
      qualification: "Qualified Candidates of RRB NTPC CBT-2 Exam",
      ageLimit: "As per RRB CEN 06/2026 Notification",
      applyLink: "https://www.rrbcdg.gov.in",
      admitCardLink: "https://www.rrbcdg.gov.in",
      officialWebsite: "https://www.rrbapply.gov.in",
      categoryVacancy: {
        ur: "All Qualified",
        obc: "All Qualified",
        ews: "All Qualified",
        sc: "All Qualified",
        st: "All Qualified",
        total: "Level 2 & 3 Posts"
      },
      detailedFee: [
        {"category": "प्रवेश पत्र डाउनलोड शुल्क", "fee": "₹0/- (निशुल्क)", "note": "रजिस्ट्रेशन नंबर व जन्मतिथि से डाउनलोड करें"}
      ],
      timelineHub: {
        admitCardRelease: "परीक्षा से 4 दिन पूर्व लाइव",
        examStartDate: "29 नवंबर 2026",
        examEndDate: "02 दिसंबर 2026",
        answerKeyDate: "कौशल परीक्षण (Skill Test) - कोई उत्तर कुंजी नहीं",
        resultExpected: "दिसंबर 2026 के अंतिम सप्ताह में"
      },
      importantDates: [
        {"label": "सिटी इंटिमेशन स्लिप जारी", "value": "24 नवंबर 2026"},
        {"label": "ई-कॉल लेटर डाउनलोड प्रारंभ", "value": "25 नवंबर 2026 (परीक्षा से 4 दिन पूर्व)"},
        {"label": "टाइपिंग टेस्ट (CBTST) परीक्षा तिथि", "value": "29 नवंबर से 02 दिसंबर 2026"}
      ],
      selectionProcess: [
        "चरण 1: कंप्यूटर आधारित टाइपिंग कौशल परीक्षण (CBTST - अंग्रेजी 30 WPM अथवा हिंदी 25 WPM)",
        "चरण 2: दस्तावेज सत्यापन (DV) एवं चिकित्सा परीक्षण"
      ],
      description: "रेलवे भर्ती बोर्ड (RRB) द्वारा गैर-तकनीकी लोकप्रिय श्रेणियां (NTPC Undergraduate) लेवल-2 व लेवल-3 के टाइपिंग स्किल टेस्ट (CBTST) का परीक्षा शहर एवं प्रवेश पत्र लिंक आधिकारिक वेबसाइट पर एक्टिव कर दिया गया है। अभ्यर्थी अपने आरआरबी पोर्टल से कॉल लेटर डाउनलोड करें।",
      links: [
        {"title": "RRB NTPC CBTST एडमिट कार्ड व सिटी स्लिप लिंक", "url": "https://www.rrbcdg.gov.in", "type": "primary"},
        {"title": "RRB Apply आधिकारिक पोर्टल", "url": "https://www.rrbapply.gov.in", "type": "outline"}
      ]
    },
    {
      id: "ssc-gd-constable-status-city-2026",
      title: "SSC GD Constable Recruitment 2026-27 Application Status & Exam City Slip (39,481 Posts)",
      shortTitle: "SSC GD 2026-27 Application Status & Exam City Out",
      category: "admit-card",
      organization: "Staff Selection Commission (SSC New Delhi)",
      postDate: "25 Nov 2026",
      lastDate: "Exam: Jan-Feb 2027",
      isOpen: true,
      totalVacancy: "39,481 Posts in BSF, CISF, CRPF, SSB, ITBP, AR, SSF",
      badge: "Status Out",
      badgeType: "hot",
      qualification: "Class 10th (Matriculation) Pass from Recognized Board",
      ageLimit: "18 to 23 Years as on 01/01/2026",
      applyLink: "https://ssc.gov.in/login",
      admitCardLink: "https://ssc.gov.in/login",
      officialWebsite: "https://ssc.gov.in",
      categoryVacancy: {
        ur: "All Candidates",
        obc: "All Candidates",
        ews: "All Candidates",
        sc: "All Candidates",
        st: "All Candidates",
        total: "39,481 Posts"
      },
      detailedFee: [
        {"category": "स्टेटस व एडमिट कार्ड", "fee": "₹0/- (निशुल्क)", "note": "लॉगिन कर स्टेटस चेक करें"}
      ],
      timelineHub: {
        admitCardRelease: "परीक्षा से 4 दिन पूर्व",
        examStartDate: "जनवरी 2027",
        examEndDate: "फरवरी 2027",
        answerKeyDate: "परीक्षा समाप्ति के 4 दिन बाद",
        resultExpected: "मार्च 2027"
      },
      importantDates: [
        {"label": "आवेदन स्थिति (Application Status)", "value": "25 नवंबर 2026 से जारी"},
        {"label": "परीक्षा शहर (Exam City Slip)", "value": "जनवरी 2027 प्रथम सप्ताह"},
        {"label": "लिखित परीक्षा (CBT) तिथि", "value": "जनवरी से फरवरी 2027"}
      ],
      selectionProcess: [
        "चरण 1: कंप्यूटर आधारित परीक्षा (CBT - 80 प्रश्न, 160 अंक, 60 मिनट)",
        "चरण 2: शारीरिक मानक परीक्षण (PST) व शारीरिक दक्षता परीक्षण (PET)",
        "चरण 3: विस्तृत चिकित्सा परीक्षण (DME) व मूल दस्तावेज सत्यापन"
      ],
      description: "कर्मचारी चयन आयोग (SSC) द्वारा अर्धसैनिक बलों (CAPFs) में 39,481 कांस्टेबल (GD) पदों की कंप्यूटर आधारित परीक्षा का रीजनल एप्लीकेशन स्टेटस व सिटी इंटिमेशन लिंक सक्रिय होना शुरू हो गया है। अभ्यर्थी अपना फॉर्म स्टेटस जांच सकते हैं।",
      links: [
        {"title": "SSC आधिकारिक नया पोर्टल (ssc.gov.in)", "url": "https://ssc.gov.in", "type": "primary"},
        {"title": "SSC GD एडमिट कार्ड व स्टेटस", "url": "https://ssc.gov.in", "type": "outline"}
      ]
    },
    {
      id: "bssc-steno-city-slip-2026",
      title: "Bihar BSSC Stenographer & Instructor-Steno 2026 Exam City Intimation Slip & Admit Card",
      shortTitle: "Bihar BSSC Steno 2026 Exam City Slip Live (Exam: 08 Dec)",
      category: "admit-card",
      organization: "Bihar Staff Selection Commission (BSSC Patna)",
      postDate: "24 Nov 2026",
      lastDate: "Exam Date: 08 Dec 2026",
      isOpen: true,
      totalVacancy: "Stenographer & Instructor Steno Vacancies",
      badge: "Exam: 08 Dec",
      badgeType: "hot",
      qualification: "10+2 Intermediate + Stenography & Typing Certification",
      ageLimit: "18 to 37 Years (Male), 18 to 40 Years (Female)",
      applyLink: "https://bssc.bihar.gov.in",
      admitCardLink: "https://bssc.bihar.gov.in",
      officialWebsite: "https://bssc.bihar.gov.in",
      categoryVacancy: {
        ur: "All Bihar & Other State",
        obc: "Bihar BC/EBC",
        ews: "Bihar EWS",
        sc: "Bihar SC",
        st: "Bihar ST",
        total: "Steno Posts"
      },
      detailedFee: [
        {"category": "प्रवेश पत्र डाउनलोड", "fee": "₹0/- (निशुल्क)", "note": "ऑनलाइन माध्यम"}
      ],
      timelineHub: {
        admitCardRelease: "01 दिसंबर 2026 से डाउनलोड शुरू",
        examStartDate: "08 दिसंबर 2026",
        examEndDate: "08 दिसंबर 2026",
        answerKeyDate: "परीक्षा के बाद",
        resultExpected: "जनवरी 2027"
      },
      importantDates: [
        {"label": "एग्जाम सिटी स्लिप जारी", "value": "24 नवंबर 2026"},
        {"label": "एडमिट कार्ड डाउनलोड प्रारंभ", "value": "01 दिसंबर 2026"},
        {"label": "लिखित एवं प्रायोगिक परीक्षा", "value": "08 दिसंबर 2026"}
      ],
      selectionProcess: [
        "चरण 1: वस्तुनिष्ठ लिखित परीक्षा (MCQ)",
        "चरण 2: आशुलिपि (Stenography) एवं हिंदी/अंग्रेजी टाइपिंग दक्षता परीक्षण",
        "चरण 3: प्रमाण पत्र सत्यापन (Counseling/DV)"
      ],
      description: "बिहार कर्मचारी चयन आयोग (BSSC पटना) द्वारा आशुलिपिक एवं अनुदेशक आशुलिपिक भर्ती परीक्षा 2026 का परीक्षा शहर लिंक जारी कर दिया गया है। परीक्षा 08 दिसंबर 2026 को आयोजित की जाएगी।",
      links: [
        {"title": "BSSC Stenographer सिटी स्लिप व एडमिट कार्ड लिंक", "url": "https://bssc.bihar.gov.in", "type": "primary"},
        {"title": "BSSC पटना आधिकारिक वेबसाइट", "url": "https://bssc.bihar.gov.in", "type": "outline"}
      ]
    },
    {
      id: "mp-police-constable-7500-admit-card",
      title: "MP Police Constable (GD) 7,500 Posts Revised Exam Date & Admit Card Notice 2026",
      shortTitle: "MP Police 7,500 Constable Exam Notice (Exam: 09 Dec 2026)",
      category: "admit-card",
      organization: "Madhya Pradesh Employees Selection Board (MPESB, Bhopal)",
      postDate: "23 Nov 2026",
      lastDate: "Exam Date: 09 Dec 2026",
      isOpen: true,
      totalVacancy: "7,500 Posts (Constable GD & Radio)",
      badge: "Exam: 09 Dec",
      badgeType: "hot",
      qualification: "10th Class (High School) Pass / 8th Pass for ST Candidates",
      ageLimit: "18 to 36 Years (MP Domicile Relaxation)",
      applyLink: "https://esb.mp.gov.in/e_default.html",
      admitCardLink: "https://esb.mp.gov.in/e_default.html",
      officialWebsite: "https://esb.mp.gov.in",
      timelineHub: {
        admitCardRelease: "दिसंबर 2026 प्रथम सप्ताह में MPESB पोर्टल पर",
        examStartDate: "09 दिसंबर 2026 से प्रारंभ",
        examEndDate: "दिसंबर 2026",
        answerKeyDate: "परीक्षा बाद",
        resultExpected: "जनवरी 2027"
      },
      importantDates: [
        { label: "संशोधित परीक्षा प्रारंभ तिथि", value: "09 दिसंबर 2026" },
        { label: "एडमिट कार्ड स्टेटस", value: "परीक्षा से 7 दिन पूर्व esb.mp.gov.in पर" }
      ],
      description: "मध्य प्रदेश कर्मचारी चयन मंडल (MPESB भोपाल) द्वारा पुलिस आरक्षक (जीडी) भर्ती परीक्षा 2026 की संशोधित परीक्षा तिथि 09 दिसंबर 2026 घोषित की गई है। अभ्यर्थी आधिकारिक वेबसाइट esb.mp.gov.in से प्रवेश पत्र डाउनलोड कर सकेंगे।",
      links: [
        { title: "MP Police Constable एडमिट कार्ड व नोटिस देखें", url: "https://esb.mp.gov.in", type: "primary" }
      ]
    },
    {
      id: "uppsc-pcs-2026-admit-card",
      title: "UPPSC Combined State / Upper Subordinate Services (PCS 2026) Prelims Admit Card",
      shortTitle: "UPPSC PCS Prelims Admit Card 2026 (Exam: 06 Dec 2026)",
      category: "admit-card",
      organization: "Uttar Pradesh Public Service Commission (UPPSC)",
      postDate: "20 Nov 2026",
      lastDate: "Exam Date: 06 Dec 2026",
      isOpen: true,
      totalVacancy: "State Administrative Posts (SDM, DSP, BDO)",
      badge: "Exam: 06 Dec",
      badgeType: "hot",
      qualification: "Graduation Degree",
      ageLimit: "21 to 40 Years",
      applyLink: "https://uppsc.up.nic.in/CandidatePages/AdmitCard/AdmitCard.aspx",
      admitCardLink: "https://uppsc.up.nic.in/CandidatePages/AdmitCard/AdmitCard.aspx",
      officialWebsite: "https://uppsc.up.nic.in",
      timelineHub: {
        admitCardRelease: "आधिकारिक पोर्टल पर लाइव",
        examStartDate: "06 दिसंबर 2026",
        examEndDate: "06 Dec 2026",
        answerKeyDate: "परीक्षा बाद",
        resultExpected: "जनवरी 2027"
      },
      importantDates: [
        { label: "प्रारंभिक परीक्षा तिथि (Prelims)", value: "06 दिसंबर 2026" },
        { label: "एडमिट कार्ड डाउनलोड", value: "UPPSC पोर्टल पर लाइव" }
      ],
      description: "उत्तर प्रदेश लोक सेवा आयोग द्वारा सम्मिलित राज्य / प्रवर अधीनस्थ सेवा (प्रारंभिक) परीक्षा 2026 का प्रवेश पत्र व परीक्षा केंद्र सूचना जारी। परीक्षा 06 दिसंबर 2026 को आयोजित होगी।",
      links: [
        { title: "UPPSC PCS एडमिट कार्ड डाउनलोड करें", url: "https://uppsc.up.nic.in", type: "primary" }
      ]
    },
    {
      id: "bsf-tradesman-2026-admit-card",
      title: "BSF Constable Tradesman Recruitment 2026 Computer Based Test (CBT) Call Letter",
      shortTitle: "BSF Tradesman CBT Admit Card 2026 (Exam: 02 Dec 2026)",
      category: "admit-card",
      organization: "Border Security Force (BSF / MHA)",
      postDate: "17 Nov 2026",
      lastDate: "Exam Date: 02 Dec 2026",
      isOpen: true,
      totalVacancy: "Constable Tradesman Posts",
      badge: "Exam: 02 Dec",
      badgeType: "hot",
      qualification: "10th High School + Trade Skill Certificate",
      ageLimit: "18 to 25 Years",
      applyLink: "https://rectt.bsf.gov.in/auth/login",
      admitCardLink: "https://rectt.bsf.gov.in/auth/login",
      officialWebsite: "https://rectt.bsf.gov.in",
      timelineHub: {
        admitCardRelease: "17 नवंबर से डाउनलोड शुरू",
        examStartDate: "02 दिसंबर 2026 (3 शिफ्ट)",
        examEndDate: "02 Dec 2026",
        answerKeyDate: "परीक्षा बाद",
        resultExpected: "जनवरी 2027"
      },
      importantDates: [
        { label: "सीबीटी परीक्षा तिथि", value: "02 दिसंबर 2026 (तीन पालियों में)" },
        { label: "कॉल लेटर स्टेटस", value: "उपलब्ध (17 Nov से 02 Dec तक डाउनलोड)" }
      ],
      description: "सीमा सुरक्षा बल (BSF) द्वारा कांस्टेबल ट्रेड्समैन भर्ती परीक्षा (द्वितीय चरण सीबीटी) 02 दिसंबर 2026 को 3 शिफ्टों में आयोजित की जाएगी। एडमिट कार्ड rectt.bsf.gov.in पर लाइव हैं।",
      links: [
        { title: "BSF एडमिट कार्ड डाउनलोड करें", url: "https://rectt.bsf.gov.in", type: "primary" }
      ]
    },
    {
      id: "rajasthan-cet-12th-2026-admit",
      title: "Rajasthan RSMSSB Common Eligibility Test (CET 12th Level) 2026 Admit Card & Center Slip",
      shortTitle: "Rajasthan CET 12th Level Admit Card 2026 (Exam: 01-03 Dec)",
      category: "admit-card",
      organization: "Rajasthan Staff Selection Board (RSMSSB)",
      postDate: "21 Nov 2026",
      lastDate: "Exam Date: 01, 02 & 03 Dec 2026",
      isOpen: true,
      totalVacancy: "Subordinate Services Eligibility",
      badge: "Exam: 01-03 Dec",
      badgeType: "hot",
      qualification: "10+2 Intermediate",
      ageLimit: "18 to 40 Years",
      applyLink: "https://recruitment.rajasthan.gov.in/rectlogingetadmitcard",
      admitCardLink: "https://recruitment.rajasthan.gov.in/rectlogingetadmitcard",
      officialWebsite: "https://rsmssb.rajasthan.gov.in",
      timelineHub: {
        admitCardRelease: "26 नवंबर 2026 से डाउनलोड शुरू",
        examStartDate: "01, 02 और 03 दिसंबर 2026",
        examEndDate: "03 Dec 2026",
        answerKeyDate: "दिसंबर 2026",
        resultExpected: "जनवरी 2027"
      },
      importantDates: [
        { label: "CET परीक्षा तिथि (Exam Date)", value: "01, 02 और 03 दिसंबर 2026 (प्रतिदिन 2 शिफ्ट)" },
        { label: "एग्जाम सिटी इंटिमेशन स्लिप", value: "21 नवंबर 2026 से जारी" },
        { label: "एडमिट कार्ड डाउनलोड", value: "26 नवंबर 2026 से लाइव" }
      ],
      description: "राजस्थान कर्मचारी चयन बोर्ड द्वारा समान पात्रता परीक्षा (सीनियर सेकेंडरी 12वीं स्तर) 2026 का आयोजन 01, 02 व 03 दिसंबर 2026 को दो पारियों में किया जाएगा। एडमिट कार्ड 26 नवंबर को एसएसओ पोर्टल पर लाइव होंगे।",
      links: [
        { title: "राजस्थान एसएसओ पोर्टल से एडमिट कार्ड निकालें", url: "https://sso.rajasthan.gov.in", type: "primary" }
      ]
    },
    {
      id: "uiic-ao-mains-2026-admit",
      title: "United India Insurance (UIIC) Administrative Officer (AO) Scale-I Mains Exam Admit Card 2026",
      shortTitle: "UIIC AO Mains Admit Card 2026 (Exam: 30 Nov 2026)",
      category: "admit-card",
      organization: "United India Insurance Company Limited (UIIC)",
      postDate: "20 Nov 2026",
      lastDate: "Exam Date: 30 Nov 2026",
      isOpen: false,
      isExpired: true,
      totalVacancy: "Administrative Officer Posts",
      badge: "Exam: 30 Nov",
      badgeType: "hot",
      qualification: "Graduation / Post Graduation Degree",
      ageLimit: "21 to 30 Years",
      applyLink: "https://uiic.co.in",
      admitCardLink: "https://uiic.co.in",
      officialWebsite: "https://uiic.co.in",
      timelineHub: {
        admitCardRelease: "20 नवंबर 2026 से डाउनलोड लाइव",
        examStartDate: "30 नवंबर 2026",
        examEndDate: "30 Nov 2026",
        answerKeyDate: "परीक्षा बाद",
        resultExpected: "दिसंबर 2026"
      },
      importantDates: [
        { label: "मेंस परीक्षा तिथि", value: "30 नवंबर 2026" },
        { label: "एडमिट कार्ड स्टेटस", value: "20 नवंबर 2026 से लाइव (Active)" }
      ],
      description: "यूनाइटेड इंडिया इंश्योरेंस कंपनी लिमिटेड द्वारा प्रशासनिक अधिकारी (AO स्केल-1) मुख्य परीक्षा 30 नवंबर 2026 को आयोजित की जाएगी। कॉल लेटर 20 नवंबर से uiic.co.in पर उपलब्ध हैं।",
      links: [
        { title: "UIIC AO एडमिट कार्ड डाउनलोड करें", url: "https://uiic.co.in", type: "primary" }
      ]
    },
    {
      id: "csir-ugc-net-dec-2026-admit",
      title: "Joint CSIR-UGC NET (Science) December 2026 Examination Schedule & City Slip",
      shortTitle: "CSIR NET (Science) Dec 2026 (19, 22 & 27 Dec 2026)",
      category: "admit-card",
      organization: "National Testing Agency (NTA / CSIR)",
      postDate: "21 Nov 2026",
      lastDate: "Exam Date: 19, 22 & 27 Dec 2026",
      isOpen: true,
      totalVacancy: "JRF & Assistant Professor Eligibility",
      badge: "Exam: 19, 22, 27 Dec",
      badgeType: "hot",
      qualification: "M.Sc / Integrated BS-MS with 55% Marks",
      ageLimit: "JRF Max 30 Yrs, LS No Upper Age Limit",
      applyLink: "https://csirnet.nta.nic.in",
      admitCardLink: "https://csirnet.nta.nic.in",
      officialWebsite: "https://csirnet.nta.nic.in",
      timelineHub: {
        admitCardRelease: "परीक्षा से 4 दिन पूर्व (15 दिसंबर 2026 से)",
        examStartDate: "19, 22 एवं 27 दिसंबर 2026",
        examEndDate: "27 Dec 2026",
        answerKeyDate: "दिसंबर 2026 अंत",
        resultExpected: "जनवरी 2027"
      },
      importantDates: [
        { label: "CBT परीक्षा तिथियां", value: "19, 22 व 27 दिसंबर 2026" },
        { label: "सिटी इंटिमेशन स्लिप", value: "पोर्टल पर लाइव" }
      ],
      description: "राष्ट्रीय परीक्षा एजेंसी द्वारा सीएसआईआर यूजीसी नेट दिसंबर 2026 परीक्षा 19, 22 एवं 27 दिसंबर 2026 को आयोजित की जाएगी। लाइफ साइंसेज 19 दिसंबर, केमिकल व अर्थ 22 दिसंबर और मैथ व फिजिक्स 27 दिसंबर को होगी।",
      links: [
        { title: "CSIR NET एग्जाम सिटी स्लिप चेक करें", url: "https://csirnet.nta.ac.in", type: "primary" }
      ]
    },
    {
      id: "htet-2026-admit-card",
      title: "Haryana Teacher Eligibility Test (HTET 2026) Official Admit Card & Center Notice",
      shortTitle: "HTET 2026 Admit Card (Exam: 26-27 Dec 2026)",
      category: "admit-card",
      organization: "Board of School Education Haryana (BSEH)",
      postDate: "22 Nov 2026",
      lastDate: "Exam Date: 26-27 Dec 2026",
      isOpen: true,
      totalVacancy: "Teacher Eligibility Exam",
      badge: "Exam: 26-27 Dec",
      badgeType: "hot",
      qualification: "D.El.Ed / B.Ed / Master Degree",
      ageLimit: "18 to 42 Years",
      applyLink: "https://bseh.org.in",
      admitCardLink: "https://bseh.org.in",
      officialWebsite: "https://bseh.org.in",
      timelineHub: {
        admitCardRelease: "18 दिसंबर 2026 से उपलब्ध होगा",
        examStartDate: "26 व 27 दिसंबर 2026",
        examEndDate: "27 Dec 2026",
        answerKeyDate: "परीक्षा बाद",
        resultExpected: "जनवरी 2027"
      },
      importantDates: [
        { label: "परीक्षा तिथि", value: "26 व 27 दिसंबर 2026" },
        { label: "एडमिट कार्ड डाउनलोड", value: "18 दिसंबर 2026 से लाइव" }
      ],
      description: "हरियाणा विद्यालय शिक्षा बोर्ड द्वारा एचटीईटी 2026 की परीक्षा 26 व 27 दिसंबर 2026 को आयोजित की जाएगी।",
      links: [
        { title: "HTET आधिकारिक पोर्टल", url: "https://bseh.org.in", type: "primary" }
      ]
    }
  ];
