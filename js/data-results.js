/**
 * ============================================================================
 *  RESULTS (परीक्षा परिणाम / मेरिट लिस्ट) - MANUAL DATA FILE
 * ============================================================================
 *  यहाँ से आप बिना बड़ी फाइल खोले नया Result आसानी से जोड़ सकते हैं।
 *
 *  [COPY-PASTE TEMPLATE] नया Result जोड़ने के लिए नीचे दिए गए { ... }, ब्लॉक को
 *  SARKARI_DATA.results = [ के ठीक बाद (सबसे ऊपर) पेस्ट करें:
 *
 *    {
 *      id: "my-new-result-2026",                   // यूनिक ID (बिना स्पेस के)
 *      title: "UP Police Constable Result 2026",   // पूरा नाम
 *      shortTitle: "UP Police Result 2026 (Out)",  // कॉलम में दिखने वाला छोटा नाम
 *      category: "results",                        // इसे "results" ही रहने दें
 *      organization: "UPPRPB Lucknow",             // विभाग / बोर्ड का नाम
 *      postDate: "26 Nov 2026",                    // रिजल्ट आने की तारीख
 *      lastDate: "Result Declared",                // स्थिति
 *      isOpen: true,
 *      totalVacancy: "Merit List / Score Card",    // पोस्ट या रिजल्ट का प्रकार
 *      badge: "Result Out",                        // छोटा टैग
 *      badgeType: "hot",
 *      qualification: "Exam Appeared Candidates",
 *      ageLimit: "As per Rules",
 *      applyLink: "https://uppbpb.gov.in",       // रिजल्ट चेक करने का लिंक
 *      officialWebsite: "https://uppbpb.gov.in", // आधिकारिक वेबसाइट
 *      description: "यहाँ रिजल्ट व कटऑफ से जुड़ी जानकारी लिखें।",
 *      links: [
 *        { title: "Download Result / Merit List", url: "https://uppbpb.gov.in", type: "primary" },
 *        { title: "Official Website", url: "https://uppbpb.gov.in", type: "outline" }
 *      ]
 *    },
 * ============================================================================
 */

SARKARI_DATA.results = [
    {
      id: "rrb-alp-final-result-2026",
      title: "Railway RRB ALP Final Result & CBAT Scorecard 2026 (CEN 01/2025)",
      shortTitle: "RRB ALP Final Result 2026 Declared (16 Dec)",
      category: "results",
      organization: "Railway Recruitment Board (RRB)",
      postDate: "16 Dec 2026",
      lastDate: "Result Declared: 16 Dec 2026",
      isOpen: true,
      totalVacancy: "Assistant Loco Pilot (ALP) DV & Medical List",
      badge: "Result Out",
      badgeType: "hot",
      qualification: "10th + ITI / Diploma",
      ageLimit: "18 to 33 Years",
      applyLink: "https://www.rrbapply.gov.in",
      officialWebsite: "https://indianrailways.gov.in",
      description: "रेलवे भर्ती बोर्ड (RRB) द्वारा असिस्टेंट लोको पायलट (ALP CEN 01/2025) का ज़ोन-वार फाइनल रिजल्ट और CBAT स्कोरकार्ड 16 दिसंबर 2026 को जारी कर दिया गया है।",
      links: [{ title: "RRB ALP Final Result देखें", url: "https://www.rrbapply.gov.in", type: "primary" }]
    },
    {
      id: "ibps-rrb-po-prelims-result-2026",
      title: "IBPS RRB Officer Scale-I (PO) Prelims Result & Scorecard 2026",
      shortTitle: "IBPS RRB PO Prelims Result 2026 (Declared)",
      category: "results",
      organization: "Institute of Banking Personnel Selection (IBPS)",
      postDate: "14 Dec 2026",
      lastDate: "Result Declared: 14 Dec 2026",
      isOpen: true,
      totalVacancy: "Officer Scale-I (PO) Posts",
      badge: "Result Out",
      badgeType: "hot",
      qualification: "Bachelor's Degree",
      ageLimit: "18 to 30 Years",
      applyLink: "https://ibpsonline.ibps.in",
      officialWebsite: "https://www.ibps.in",
      description: "बैंकिंग कार्मिक चयन संस्थान (IBPS) द्वारा आरआरबी ऑफिसर स्केल-I (PO) प्रारंभिक परीक्षा 2026 का परिणाम एवं स्कोरकार्ड जारी कर दिया गया है।",
      links: [{ title: "IBPS RRB PO Result देखें", url: "https://ibpsonline.ibps.in", type: "primary" }]
    },
    {
      id: "upsssc-excise-constable-result-2026",
      title: "UPSSSC Excise Constable (आबकारी सिपाही) 2026 Official Result & Physical Eligibility List",
      shortTitle: "UPSSSC Excise Constable 2026 Result Declared",
      category: "results",
      organization: "Uttar Pradesh Subordinate Services Selection Commission (UPSSSC Lucknow)",
      postDate: "24 Nov 2026",
      lastDate: "Result Declared on 24 Nov 2026",
      isOpen: true,
      totalVacancy: "Excise Constable (Abkari Sipahi) Vacancies",
      badge: "Result Declared",
      badgeType: "hot",
      qualification: "Qualified in Screening CBT Exam",
      ageLimit: "As per UPSSSC Rules",
      applyLink: "https://upsssc.gov.in",
      admitCardLink: "https://upsssc.gov.in",
      officialWebsite: "https://upsssc.gov.in",
      categoryVacancy: {
        ur: "Cutoff Released",
        obc: "Cutoff Released",
        ews: "Cutoff Released",
        sc: "Cutoff Released",
        st: "Cutoff Released",
        total: "Shortlisted for PET"
      },
      detailedFee: [
        {"category": "रिजल्ट व स्कोरकार्ड", "fee": "₹0/- (निशुल्क)", "note": "आधिकारिक वेबसाइट पर उपलब्ध"}
      ],
      timelineHub: {
        admitCardRelease: "PET हेतु एडमिट कार्ड दिसंबर 2026 में",
        examStartDate: "लिखित परीक्षा संपन्न",
        examEndDate: "शारीरिक दक्षता परीक्षा (PET) दिसंबर 2026",
        answerKeyDate: "अंतिम उत्तर कुंजी जारी",
        resultExpected: "परिणाम घोषित (Declared)"
      },
      importantDates: [
        {"label": "परिणाम एवं कटऑफ घोषणा", "value": "24 नवंबर 2026"},
        {"label": "शारीरिक परीक्षा (PET) संभावित", "value": "दिसंबर 2026"}
      ],
      selectionProcess: [
        "चरण 1: लिखित परीक्षा (परिणाम घोषित)",
        "चरण 2: शारीरिक मानक व दक्षता परीक्षण (PST/PET)",
        "चरण 3: मूल दस्तावेज सत्यापन"
      ],
      description: "उत्तर प्रदेश अधीनस्थ सेवा चयन आयोग (UPSSSC) द्वारा आबकारी सिपाही भर्ती परीक्षा का परिणाम एवं शारीरिक परीक्षण (PET) हेतु चयनित अभ्यर्थियों की कटऑफ सूची 24 नवंबर 2026 को आधिकारिक पोर्टल upsssc.gov.in पर जारी कर दी गई है।",
      links: [
        {"title": "UPSSSC आबकारी सिपाही रिजल्ट डाउनलोड लिंक", "url": "https://upsssc.gov.in", "type": "primary"},
        {"title": "UPSSSC आधिकारिक वेबसाइट", "url": "https://upsssc.gov.in", "type": "outline"}
      ]
    },
    {
      id: "upsssc-pet-result-2026",
      title: "UPSSSC Preliminary Eligibility Test (PET 2026) Official Result & Scorecard",
      shortTitle: "UPSSSC PET 2026 Result & Scorecard (Declared)",
      category: "results",
      organization: "Uttar Pradesh Subordinate Services Selection Commission (UPSSSC)",
      postDate: "21 Nov 2026",
      lastDate: "Result Declared on 21 Nov 2026",
      isOpen: true,
      totalVacancy: "Annual Eligibility Scorecard for Group C Posts",
      badge: "Result Live",
      badgeType: "hot",
      qualification: "10th / 12th / Graduation",
      ageLimit: "18 to 40 Years",
      applyLink: "https://upsssc.gov.in",
      officialWebsite: "https://upsssc.gov.in",
      timelineHub: {
        admitCardRelease: "परीक्षा पूर्व जारी",
        examStartDate: "परीक्षा संपन्न",
        examEndDate: "समाप्त",
        answerKeyDate: "जारी हो चुकी है",
        resultExpected: "21 नवंबर 2026 को परिणाम घोषित"
      },
      importantDates: [
        { label: "पीईटी रिजल्ट घोषित तिथि", value: "21 नवंबर 2026 (Live Now)" },
        { label: "स्कोरकार्ड वैधता", value: "घोषणा तिथि से 1 वर्ष तक मान्य" }
      ],
      selectionProcess: [
        "चरण 1: ऑफलाइन वस्तुनिष्ठ प्रारंभिक अर्हता परीक्षा (100 अंक)",
        "चरण 2: आगामी समूह 'ग' मुख्य परीक्षाओं (लेखपाल, कनिष्ठ सहायक, वीपीओ) हेतु शॉर्टलिस्टिंग"
      ],
      description: "उत्तर प्रदेश अधीनस्थ सेवा चयन आयोग (UPSSSC) द्वारा प्रारंभिक अर्हता परीक्षा (PET 2026) का आधिकारिक परिणाम एवं नॉर्मलाइज्ड स्कोरकार्ड जारी कर दिया गया है। अभ्यर्थी अपने रोल नंबर अथवा रजिस्ट्रेशन नंबर से स्कोरकार्ड डाउनलोड कर सकते हैं।",
      links: [
        { title: "UPSSSC PET 2026 रिजल्ट व स्कोरकार्ड देखें", url: "https://upsssc.gov.in", type: "primary" },
        { title: "UPSSSC आधिकारिक पोर्टल", url: "https://upsssc.gov.in", type: "outline" }
      ]
    },
    {
      id: "upsssc-veterinary-pharmacist-result-2026",
      title: "UPSSSC Result 2026: Veterinary Pharmacist, Computer Operator & Livestock Officer Out",
      shortTitle: "UPSSSC Technical Various Posts Result 2026 (Declared)",
      category: "results",
      organization: "Uttar Pradesh Subordinate Services Selection Commission (UPSSSC)",
      postDate: "20 Nov 2026",
      lastDate: "Result Declared on 20 Nov 2026",
      isOpen: true,
      totalVacancy: "Various Technical Posts",
      badge: "Result Out",
      badgeType: "hot",
      qualification: "Diploma in Pharmacy / Computer Science",
      ageLimit: "18 to 40 Years",
      applyLink: "https://upsssc.gov.in",
      officialWebsite: "https://upsssc.gov.in",
      timelineHub: {
        admitCardRelease: "समाप्त",
        examStartDate: "परीक्षा संपन्न",
        examEndDate: "समाप्त",
        answerKeyDate: "उपलब्ध",
        resultExpected: "घोषित (Direct Merit List PDF Out)"
      },
      importantDates: [
        { label: "रिजल्ट घोषित तिथि", value: "20 नवंबर 2026" },
        { label: "दस्तावेज सत्यापन (DV)", value: "दिसंबर 2026" }
      ],
      description: "यूपीएसएसएससी द्वारा पशु चिकित्सा फार्मासिस्ट, कंप्यूटर ऑपरेटर एवं पशुधन प्रसार अधिकारी भर्ती का अंतिम परिणाम घोषित।",
      links: [
        { title: "UPSSSC मेरिट सूची पीडीएफ डाउनलोड करें", url: "https://upsssc.gov.in", type: "primary" }
      ]
    },
    {
      id: "kpsc-kas-prelims-result-2026",
      title: "Karnataka PSC KAS Gazetted Probationers Preliminary Exam Result & Merit List 2026",
      shortTitle: "KPSC KAS Prelims Result 2026 (Declared)",
      category: "results",
      organization: "Karnataka Public Service Commission (KPSC)",
      postDate: "19 Nov 2026",
      lastDate: "Result Declared on 19 Nov 2026",
      isOpen: true,
      totalVacancy: "Gazetted Probationers Group A & B Posts",
      badge: "Merit Out",
      badgeType: "hot",
      qualification: "Bachelor's Degree in Any Discipline",
      ageLimit: "21 to 38 Years",
      applyLink: "https://kpsc.karnataka.gov.in",
      officialWebsite: "https://kpsc.karnataka.gov.in",
      timelineHub: {
        admitCardRelease: "मेन्स एडमिट कार्ड जनवरी 2027",
        examStartDate: "प्रीलिम्स परीक्षा संपन्न",
        examEndDate: "समाप्त",
        answerKeyDate: "जारी हो चुकी है",
        resultExpected: "घोषित (Mains Qualified List Out)"
      },
      importantDates: [
        { label: "प्रीलिम्स रिजल्ट घोषणा", value: "19 नवंबर 2026" },
        { label: "मुख्य परीक्षा (Mains Exam)", value: "फरवरी 2027" }
      ],
      description: "कर्नाटक लोक सेवा आयोग द्वारा केएएस राजपत्रित परिवीक्षाधीन प्रारंभिक परीक्षा 2026 का परिणाम घोषित। सफल अभ्यर्थी मुख्य परीक्षा हेतु योग्य हैं।",
      links: [
        { title: "KPSC KAS मेरिट लिस्ट पीडीएफ देखें", url: "https://kpsc.karnataka.gov.in", type: "primary" }
      ]
    },
    {
      id: "bfuhs-results-2026",
      title: "Baba Farid University of Health Sciences (BFUHS) UG & PG Medical Exam Results 2026",
      shortTitle: "BFUHS Medical Semester Result 2026 (Declared)",
      category: "results",
      organization: "BFUHS Punjab",
      postDate: "18 Nov 2026",
      lastDate: "Declared in Nov 2026",
      isOpen: true,
      totalVacancy: "B.Sc Nursing, BAMS, MBBS, MD/MS Courses",
      badge: "Result Out",
      badgeType: "trending",
      qualification: "Medical Enrolled Students",
      ageLimit: "All Students",
      applyLink: "https://bfuhs.ac.in",
      officialWebsite: "https://bfuhs.ac.in",
      timelineHub: {
        admitCardRelease: "समाप्त",
        examStartDate: "परीक्षा संपन्न",
        examEndDate: "समाप्त",
        answerKeyDate: "लागू नहीं",
        resultExpected: "मार्कशीट ऑनलाइन लाइव"
      },
      importantDates: [
        { label: "रिजल्ट स्टेटस", value: "ऑनलाइन स्कोरकार्ड लाइव (Active)" }
      ],
      description: "बाबा फरीद यूनिवर्सिटी ऑफ हेल्थ साइंसेज द्वारा विभिन्न मेडिकल एवं पैरामेडिकल पाठ्यक्रमों के वार्षिक व सेमेस्टर परीक्षा परिणाम घोषित।",
      links: [
        { title: "BFUHS स्कोरकार्ड डाउनलोड करें", url: "https://bfuhs.ac.in", type: "primary" }
      ]
    },
    {
      id: "ncvt-mis-iti-result-2026",
      title: "NCVT MIS ITI 1st & 2nd Year Annual CBT Exam Result & Marksheet 2026",
      shortTitle: "NCVT MIS ITI Annual Result & Marksheet 2026 (Live)",
      category: "results",
      organization: "National Council for Vocational Training (NCVT / DGT)",
      postDate: "22 Nov 2026",
      lastDate: "Result Live",
      isOpen: true,
      totalVacancy: "All ITI Trades (Electrician, Fitter, Welder, COPA)",
      badge: "Result Live",
      badgeType: "hot",
      qualification: "Enrolled ITI Trainees",
      ageLimit: "All Batches",
      applyLink: "https://www.ncvtmis.gov.in",
      officialWebsite: "https://www.ncvtmis.gov.in",
      timelineHub: {
        admitCardRelease: "जारी",
        examStartDate: "वार्षिक परीक्षा संपन्न",
        examEndDate: "समाप्त",
        answerKeyDate: "उपलब्ध",
        resultExpected: "मार्कशीट व ई-सर्टिफिकेट डाउनलोड एक्टिव"
      },
      importantDates: [
        { label: "रिजल्ट स्टेटस", value: "घोषित / लाइव है (Download Active)" },
        { label: "ई-सर्टिफिकेट", value: "ट्रेनी प्रोफाइल से प्राप्त करें" }
      ],
      description: "एनसीवीटी एमआईएस पोर्टल पर आईटीआई प्रथम एवं द्वितीय वर्ष के छात्रों का वार्षिक कंप्यूटर आधारित परीक्षा का परिणाम एवं मार्कशीट डाउनलोड के लिए उपलब्ध है।",
      links: [
        { title: "NCVT MIS मार्कशीट व रिजल्ट देखें", url: "https://www.ncvtmis.gov.in", type: "primary" }
      ]
    },
    {
      id: "ssc-gd-constable-result-2025",
      title: "SSC Constable GD 2025 Final Result & Merit List (CAPFs)",
      shortTitle: "SSC GD Constable Final Result 2025 (Oct 2025)",
      category: "results",
      organization: "Staff Selection Commission (SSC)",
      postDate: "15 Oct 2025",
      lastDate: "Result Declared: 15 Oct 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "46,617+ CAPF Constable Posts",
      badge: "Oct 2025",
      badgeType: "normal",
      qualification: "10th Pass",
      ageLimit: "18 to 23 Years",
      applyLink: "https://ssc.gov.in/login",
      officialWebsite: "https://ssc.gov.in",
      description: "कर्मचारी चयन आयोग (SSC) द्वारा कांस्टेबल (GD) भर्ती 2025 का अंतिम परिणाम एवं मेरिट सूची 15 अक्टूबर 2025 को घोषित की गई थी।",
      links: [{ title: "SSC आधिकारिक पोर्टल", url: "https://ssc.gov.in", type: "primary" }]
    },
    {
      id: "upsc-cse-final-result-2025",
      title: "UPSC Civil Services (IAS/IPS) 2024-25 Final Merit List & Result",
      shortTitle: "UPSC Civil Services Final Result 2025 (Apr 2025)",
      category: "results",
      organization: "Union Public Service Commission (UPSC)",
      postDate: "22 Apr 2025",
      lastDate: "Result Declared: 22 Apr 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "1,009+ All India Services Posts",
      badge: "Apr 2025",
      badgeType: "normal",
      qualification: "Bachelor's Degree",
      ageLimit: "21 to 32 Years",
      applyLink: "https://upsc.gov.in",
      officialWebsite: "https://upsc.gov.in",
      description: "संघ लोक सेवा आयोग (UPSC) द्वारा सिविल सेवा परीक्षा का अंतिम परिणाम एवं चयनित अभ्यर्थियों की सूची 22 अप्रैल 2025 को जारी की गई थी।",
      links: [{ title: "UPSC आधिकारिक वेबसाइट", url: "https://upsc.gov.in", type: "primary" }]
    },
    {
      id: "up-police-constable-60244-result-2025",
      title: "UP Police Constable 60,244 Posts Written & Final Result",
      shortTitle: "UP Police 60,244 Constable Result (Mar 2025)",
      category: "results",
      organization: "UPPRPB Lucknow",
      postDate: "13 Mar 2025",
      lastDate: "Result Declared: 13 Mar 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "60,244 Constable Posts",
      badge: "Mar 2025",
      badgeType: "normal",
      qualification: "12th Pass",
      ageLimit: "18 to 25 Years",
      applyLink: "https://uppbpb.gov.in",
      officialWebsite: "https://uppbpb.gov.in",
      description: "उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड (UPPRPB) द्वारा 60,244 कांस्टेबल पदों का अंतिम चयन परिणाम मार्च 2025 में घोषित किया गया था।",
      links: [{ title: "UPPRPB आधिकारिक पोर्टल", url: "https://uppbpb.gov.in", type: "primary" }]
    },
    {
      id: "ibps-clerk-xiv-final-result-2025",
      title: "IBPS Clerk XIV Provisional Allotment & Final Result 2025",
      shortTitle: "IBPS Clerk XIV Final Result 2025 (Apr 2025)",
      category: "results",
      organization: "Institute of Banking Personnel Selection (IBPS)",
      postDate: "01 Apr 2025",
      lastDate: "Result Declared: 01 Apr 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "6,128+ Clerical Cadre Posts",
      badge: "Apr 2025",
      badgeType: "normal",
      qualification: "Graduation",
      ageLimit: "20 to 28 Years",
      applyLink: "https://ibpsonline.ibps.in",
      officialWebsite: "https://www.ibps.in",
      description: "IBPS द्वारा क्लर्क (CSA-XIV) भर्ती का अंतिम परिणाम एवं प्रोविजनल अलॉटमेंट 01 अप्रैल 2025 को जारी किया गया था।",
      links: [{ title: "IBPS आधिकारिक पोर्टल", url: "https://www.ibps.in", type: "primary" }]
    },
    {
      id: "nta-ugc-net-dec-2024-result",
      title: "NTA UGC NET December 2024 Result, Scorecard & Cutoff",
      shortTitle: "NTA UGC NET Dec 2024 Result (Feb 2025)",
      category: "results",
      organization: "National Testing Agency (NTA)",
      postDate: "22 Feb 2025",
      lastDate: "Result Declared: 22 Feb 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "JRF & Assistant Professor",
      badge: "Feb 2025",
      badgeType: "normal",
      qualification: "Master's Degree",
      ageLimit: "JRF Max 30 Years",
      applyLink: "https://ugcnet.nta.ac.in",
      officialWebsite: "https://ugcnet.nta.ac.in",
      description: "नेशनल टेस्टिंग एजेंसी (NTA) द्वारा यूजीसी नेट दिसंबर 2024 सत्र का परिणाम और विषयवार कटऑफ फरवरी 2025 में जारी किया गया था।",
      links: [{ title: "UGC NET पोर्टल", url: "https://ugcnet.nta.ac.in", type: "primary" }]
    },
    {
      id: "ssc-cgl-2024-final-result-2025",
      title: "SSC CGL 2024 Final Result, Cutoff & Post Allotment (2025)",
      shortTitle: "SSC CGL 2024 Final Result (Mar 2025)",
      category: "results",
      organization: "Staff Selection Commission (SSC)",
      postDate: "12 Mar 2025",
      lastDate: "Result Declared: 12 Mar 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "18,174 Group B & C Posts",
      badge: "Mar 2025",
      badgeType: "normal",
      qualification: "Bachelor's Degree",
      ageLimit: "18 to 32 Years",
      applyLink: "https://ssc.gov.in/login",
      officialWebsite: "https://ssc.gov.in",
      description: "SSC द्वारा संयुक्त स्नातक स्तरीय परीक्षा (CGL 2024) का अंतिम चयन परिणाम एवं कटऑफ मार्च 2025 में घोषित किया गया था।",
      links: [{ title: "SSC आधिकारिक पोर्टल", url: "https://ssc.gov.in", type: "primary" }]
    },
    {
      id: "ssc-chsl-2024-final-result-2025",
      title: "SSC CHSL (10+2) 2024 Final Result & Merit List (2025)",
      shortTitle: "SSC CHSL 2024 Final Result (Feb 2025)",
      category: "results",
      organization: "Staff Selection Commission (SSC)",
      postDate: "18 Feb 2025",
      lastDate: "Result Declared: 18 Feb 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "3,433 LDC / DEO Posts",
      badge: "Feb 2025",
      badgeType: "normal",
      qualification: "12th Pass",
      ageLimit: "18 to 27 Years",
      applyLink: "https://ssc.gov.in/login",
      officialWebsite: "https://ssc.gov.in",
      description: "SSC द्वारा CHSL 2024 का अंतिम परिणाम एवं मेरिट लिस्ट फरवरी 2025 में जारी की गई थी।",
      links: [{ title: "SSC आधिकारिक पोर्टल", url: "https://ssc.gov.in", type: "primary" }]
    },
    {
      id: "rrb-alp-cbt1-result-2025",
      title: "Railway RRB Assistant Loco Pilot (ALP) CBT-1 Result 2025",
      shortTitle: "RRB ALP CBT-1 Result 2025 (Feb 2025)",
      category: "results",
      organization: "Railway Recruitment Board (RRB)",
      postDate: "26 Feb 2025",
      lastDate: "Result Declared: 26 Feb 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "18,799 ALP Posts",
      badge: "Feb 2025",
      badgeType: "normal",
      qualification: "10th + ITI / Diploma",
      ageLimit: "18 to 33 Years",
      applyLink: "https://www.rrbapply.gov.in",
      officialWebsite: "https://indianrailways.gov.in",
      description: "रेलवे भर्ती बोर्ड (RRB) द्वारा ALP CBT-1 परीक्षा का परिणाम एवं शॉर्टलिस्ट सूची फरवरी 2025 में जारी की गई थी।",
      links: [{ title: "RRB Apply पोर्टल", url: "https://www.rrbapply.gov.in", type: "primary" }]
    },
    {
      id: "sbi-po-final-result-2025",
      title: "SBI Probationary Officer (PO) Final Result & Merit List 2025",
      shortTitle: "SBI PO Final Result 2025 (Jun 2025)",
      category: "results",
      organization: "State Bank of India (SBI)",
      postDate: "13 Jun 2025",
      lastDate: "Result Declared: 13 Jun 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "600+ PO Posts",
      badge: "Jun 2025",
      badgeType: "normal",
      qualification: "Graduation",
      ageLimit: "21 to 30 Years",
      applyLink: "https://sbi.co.in/web/careers",
      officialWebsite: "https://sbi.co.in",
      description: "भारतीय स्टेट बैंक (SBI) द्वारा प्रोबेशनरी ऑफिसर (PO) भर्ती का अंतिम परिणाम जून 2025 में घोषित किया गया था।",
      links: [{ title: "SBI Careers पोर्टल", url: "https://sbi.co.in/web/careers", type: "primary" }]
    },
    {
      id: "ctet-dec-2024-result-2025",
      title: "CBSE CTET December 2024 Paper-1 & Paper-2 Result (Jan 2025)",
      shortTitle: "CBSE CTET Dec 2024 Result (Jan 2025)",
      category: "results",
      organization: "Central Board of Secondary Education (CBSE)",
      postDate: "09 Jan 2025",
      lastDate: "Result Declared: 09 Jan 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "Central Teacher Eligibility",
      badge: "Jan 2025",
      badgeType: "normal",
      qualification: "D.El.Ed / B.Ed",
      ageLimit: "No Age Limit",
      applyLink: "https://ctet.nic.in",
      officialWebsite: "https://ctet.nic.in",
      description: "CBSE द्वारा सीटेट दिसंबर 2024 परीक्षा का परिणाम 09 जनवरी 2025 को घोषित किया गया था।",
      links: [{ title: "CTET आधिकारिक पोर्टल", url: "https://ctet.nic.in", type: "primary" }]
    },
    {
      id: "bpsc-70th-prelims-result-2025",
      title: "BPSC 70th Integrated CCE Prelims Result & Cutoff 2025",
      shortTitle: "BPSC 70th Prelims Result 2025 (Jan 2025)",
      category: "results",
      organization: "Bihar Public Service Commission (BPSC)",
      postDate: "23 Jan 2025",
      lastDate: "Result Declared: 23 Jan 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "2,027+ Administrative Posts",
      badge: "Jan 2025",
      badgeType: "normal",
      qualification: "Graduation",
      ageLimit: "20 to 37 Years",
      applyLink: "https://www.bpsc.bih.nic.in",
      officialWebsite: "https://www.bpsc.bih.nic.in",
      description: "BPSC द्वारा 70वीं संयुक्त प्रारंभिक परीक्षा का परिणाम जनवरी 2025 में घोषित किया गया था।",
      links: [{ title: "BPSC आधिकारिक वेबसाइट", url: "https://www.bpsc.bih.nic.in", type: "primary" }]
    },
    {
      id: "ibps-po-xiv-final-result-2025",
      title: "IBPS PO / MT XIV Final Result & Allotment 2025",
      shortTitle: "IBPS PO XIV Final Result 2025 (Apr 2025)",
      category: "results",
      organization: "Institute of Banking Personnel Selection (IBPS)",
      postDate: "01 Apr 2025",
      lastDate: "Result Declared: 01 Apr 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "4,455+ PO Posts",
      badge: "Apr 2025",
      badgeType: "normal",
      qualification: "Graduation",
      ageLimit: "20 to 30 Years",
      applyLink: "https://ibpsonline.ibps.in",
      officialWebsite: "https://www.ibps.in",
      description: "IBPS द्वारा PO/MT-XIV का अंतिम चयन परिणाम 01 अप्रैल 2025 को जारी किया गया था।",
      links: [{ title: "IBPS आधिकारिक पोर्टल", url: "https://www.ibps.in", type: "primary" }]
    },
    {
      id: "ssc-mts-2024-final-result-2025",
      title: "SSC MTS & Havaldar 2024 Final Result & Cutoff (2025)",
      shortTitle: "SSC MTS & Havaldar Final Result (Mar 2025)",
      category: "results",
      organization: "Staff Selection Commission (SSC)",
      postDate: "12 Mar 2025",
      lastDate: "Result Declared: 12 Mar 2025",
      isOpen: false,
      isExpired: true,
      totalVacancy: "9,583+ MTS & Havaldar Posts",
      badge: "Mar 2025",
      badgeType: "normal",
      qualification: "10th Pass",
      ageLimit: "18 to 27 Years",
      applyLink: "https://ssc.gov.in/login",
      officialWebsite: "https://ssc.gov.in",
      description: "SSC द्वारा MTS एवं हवलदार 2024 का अंतिम परिणाम मार्च 2025 में घोषित किया गया था।",
      links: [{ title: "SSC आधिकारिक पोर्टल", url: "https://ssc.gov.in", type: "primary" }]
    }
  ];
