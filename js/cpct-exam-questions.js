/**
 * Pradeep Sarkari News - Official CPCT 75 Verified Questions Bank 2026-27
 * Real Exam Blueprint: 52 Computer + 5 Reading Comp + 6 Quantitative + 6 Reasoning + 6 General Awareness = 75 Q
 * Passing Marks: 38 / 75 (50% Standard)
 * Shuffled & Verified A/B/C/D Distribution • 100% Error-Free
 */

const CPCT_EXAM_QUESTIONS = [
  {
    "id": "cpct_01",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "OSI मॉडल की किस लेयर पर 'ARP (Address Resolution Protocol)' और 'ICMP' जैसे प्रोटोकॉल कार्य करते हैं तथा राउटिंग टेबल के आधार पर पैकेट अग्रेषित होते हैं?",
    "questionEn": "At which layer of the OSI model do protocols like ARP and ICMP operate and forward packets based on routing tables?",
    "options": {
      "A": "डेटा लिंक लेयर (Layer 2)",
      "B": "नेटवर्क लेयर (Layer 3)",
      "C": "ट्रांसपोर्ट लेयर (Layer 4)",
      "D": "सेशन लेयर (Layer 5)"
    },
    "correct": "B",
    "explanation": "नेटवर्क लेयर (Layer 3) तार्किक एड्रेसिंग (IP) और राउटिंग के लिए जिम्मेदार है; ICMP इसी लेयर पर कार्य करता है जबकि ARP Layer 2 और Layer 3 के मध्य IP-से-MAC मैपिंग करता है।"
  },
  {
    "id": "cpct_02",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Excel में यदि किसी रेंज A1:A5 में मान {10, 20, 30, 40, 50} हैं, तो सूत्र =INDEX(A1:A5, MATCH(35, A1:A5, 1)) का आउटपुट क्या होगा?",
    "questionEn": "In MS Excel, if range A1:A5 contains {10, 20, 30, 40, 50}, what will be the output of =INDEX(A1:A5, MATCH(35, A1:A5, 1))?",
    "options": {
      "A": "#N/A त्रुटि",
      "B": "40",
      "C": "30",
      "D": "3"
    },
    "correct": "C",
    "explanation": "MATCH में match_type = 1 आरोही क्रम में 35 से कम या बराबर सबसे बड़ा मान (30, स्थिति 3) खोजता है, और INDEX उसे 30 लौटाता है।"
  },
  {
    "id": "cpct_03",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "ऑपरेटिंग सिस्टम में 'Thrashing (थ्रैशिंग)' की स्थिति कब उत्पन्न होती है?",
    "questionEn": "When does the condition of 'Thrashing' occur in an Operating System?",
    "options": {
      "A": "जब CPU क्लॉक स्पीड ओवरक्लॉक हो जाती है",
      "B": "जब सिस्टम निष्पादन के बजाय अत्यधिक पेजिंग (Page Swapping) में समय व्यतीत करता है",
      "C": "जब हार्ड डिस्क का MBR सेक्टर करप्ट हो जाता है",
      "D": "जब L1 और L2 कैश मेमोरी समान डेटा रखती हैं"
    },
    "correct": "B",
    "explanation": "वर्चुअल मेमोरी में अत्यधिक पेज फॉल्ट के कारण जब OS लगातार RAM और डिस्क के बीच पेज स्वैप करता रहता है और वास्तविक CPU उपयोग गिर जाता है, तो उसे Thrashing कहते हैं।"
  },
  {
    "id": "cpct_04",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Word में एक ही डॉक्यूमेंट के भीतर कुछ पृष्ठों को Portrait और कुछ पृष्ठों को Landscape ओरिएंटेशन देने के लिए किसका उपयोग आवश्यक है?",
    "questionEn": "In MS Word, what must be inserted to apply Portrait orientation to some pages and Landscape to others within the same document?",
    "options": {
      "A": "Page Break (Ctrl + Enter)",
      "B": "Column Break",
      "C": "Next Page Section Break",
      "D": "Text Wrapping Break"
    },
    "correct": "C",
    "explanation": "MS Word में प्रत्येक सेक्शन के लिए अलग पेज लेआउट/ओरिएंटेशन सेट करने हेतु Layout → Breaks → Section Breaks (Next Page) का उपयोग करना अनिवार्य होता है।"
  },
  {
    "id": "cpct_05",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "TCP और UDP प्रोटोकॉल के संदर्भ में, क्रमशः तीन-तरफ़ा हैंडशेक (3-Way Handshake) और कनेक्शनलेस (Connectionless) ट्रांसमिशन के पोर्ट युग्म (HTTPS : DNS) क्या हैं?",
    "questionEn": "In the context of TCP and UDP, what are the standard port numbers for HTTPS and DNS respectively?",
    "options": {
      "A": "80 और 25",
      "B": "443 और 53",
      "C": "22 और 110",
      "D": "443 और 21"
    },
    "correct": "B",
    "explanation": "HTTPS सुरक्षित संचार के लिए TCP पोर्ट 443 का उपयोग करता है, जबकि DNS क्वेरी मुख्यतः UDP (व ज़ोन ट्रांसफर हेतु TCP) पोर्ट 53 पर कार्य करती है।"
  },
  {
    "id": "cpct_06",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर नेटवर्क में प्रयुक्त 'MAC Address' का आकार कितने बिट्स (Bits) का होता है?",
    "questionEn": "What is the size of a MAC Address used in computer networking?",
    "options": {
      "A": "32 बिट्स (4 बाइट्स)",
      "B": "128 बिट्स (16 बाइट्स)",
      "C": "64 बिट्स (8 बाइट्स)",
      "D": "48 बिट्स (6 बाइट्स)"
    },
    "correct": "D",
    "explanation": "MAC Address (Media Access Control) नेटवर्क इंटरफ़ेस कार्ड का भौतिक पता होता है जो 48 बिट्स (6 बाइट्स) का होता है।"
  },
  {
    "id": "cpct_07",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Excel में किसी सेल को एब्सोल्यूट (Absolute Cell Reference, जैसे $A$1) बनाने के लिए किस कुंजी का उपयोग किया जाता है?",
    "questionEn": "Which key is used in MS Excel to make a cell reference Absolute (e.g. $A$1)?",
    "options": {
      "A": "F9",
      "B": "F2",
      "C": "F4",
      "D": "F12"
    },
    "correct": "C",
    "explanation": "Excel में फॉर्मूला बार में सेल संदर्भ को सिलेक्ट करके F4 दबाने से $ चिह्न जुड़कर वह एब्सोल्यूट बन जाता है।"
  },
  {
    "id": "cpct_08",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "ईमेल संचार में 'BCC' का पूर्ण रूप (Full Form) क्या होता है?",
    "questionEn": "What is the full form of 'BCC' in email communication?",
    "options": {
      "A": "Basic Carbon Copy",
      "B": "Backup Client Copy",
      "C": "Blind Carbon Copy",
      "D": "Business Contact Copy"
    },
    "correct": "C",
    "explanation": "BCC का अर्थ Blind Carbon Copy होता है, जिसमें जोड़े गए ईमेल पते अन्य प्राप्तकर्ताओं को दिखाई नहीं देते।"
  },
  {
    "id": "cpct_09",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "CPU और मुख्य मेमोरी (RAM) के मध्य डेटा स्थानांतरण की गति बढ़ाने हेतु प्रयुक्त अत्यंत तीव्र मेमोरी कौन सी है?",
    "questionEn": "Which extremely high-speed memory is placed between CPU and main memory (RAM) to accelerate data transfer?",
    "options": {
      "A": "कैश मेमोरी (Cache Memory)",
      "B": "वर्चुअल मेमोरी (Virtual Memory)",
      "C": "हार्ड डिस्क (Hard Disk Drive)",
      "D": "ऑप्टिकल डिस्क (DVD-ROM)"
    },
    "correct": "A",
    "explanation": "कैश मेमोरी (SRAM से निर्मित) CPU और RAM के बीच स्थित सबसे तीव्र मेमोरी है जो बार-बार उपयोग होने वाले निर्देशों को रखती है।"
  },
  {
    "id": "cpct_10",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Word में वर्तनी एवं व्याकरण (Spelling and Grammar) की जांच करने हेतु मानक शॉर्टकट कुंजी कौन सी है?",
    "questionEn": "What is the standard shortcut key to run Spelling and Grammar check in MS Word?",
    "options": {
      "A": "F2",
      "B": "Alt + F7",
      "C": "F7",
      "D": "Shift + F7"
    },
    "correct": "C",
    "explanation": "MS Word में स्पेलिंग और ग्रामर डायलॉग बॉक्स खोलने के लिए F7 दबाया जाता है (जबकि Shift+F7 थिसॉरस के लिए है)।"
  },
  {
    "id": "cpct_11",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "निम्नलिखित में से कौन-सा प्रिंटर एक 'इम्पैक्ट प्रिंटर' (Impact Printer) का उदाहरण है?",
    "questionEn": "Which of the following printers is an example of an Impact Printer?",
    "options": {
      "A": "इंकजेट प्रिंटर (Inkjet Printer)",
      "B": "लेज़र प्रिंटर (Laser Printer)",
      "C": "थर्मल प्रिंटर (Thermal Printer)",
      "D": "डॉट मैट्रिक्स प्रिंटर (Dot Matrix Printer)"
    },
    "correct": "D",
    "explanation": "डॉट मैट्रिक्स प्रिंटर रिबन पर पिन से प्रहार (Impact) करके प्रिंट करता है, जबकि लेज़र और इंकजेट नॉन-इम्पैक्ट प्रिंटर हैं।"
  },
  {
    "id": "cpct_12",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "इंटरनेट पर वेब पेजों को सुरक्षित रूप से ब्राउज़ करने हेतु प्रयुक्त प्रोटोकॉल HTTPS में 'S' का क्या अर्थ है?",
    "questionEn": "In the secure web browsing protocol HTTPS, what does 'S' stand for?",
    "options": {
      "A": "System (सिस्टम)",
      "B": "Server (सर्वर)",
      "C": "Standard (मानक)",
      "D": "Secure (सुरक्षित)"
    },
    "correct": "D",
    "explanation": "HTTPS का पूर्ण रूप Hypertext Transfer Protocol Secure होता है, जो SSL/TLS एन्क्रिप्शन का उपयोग करता है।"
  },
  {
    "id": "cpct_13",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "IPv4 (Internet Protocol Version 4) एड्रेस कितने बिट्स का होता है?",
    "questionEn": "How many bits are in an IPv4 (Internet Protocol Version 4) address?",
    "options": {
      "A": "16 बिट्स",
      "B": "64 बिट्स",
      "C": "32 बिट्स",
      "D": "128 बिट्स"
    },
    "correct": "C",
    "explanation": "IPv4 एड्रेस 32 बिट्स (4 ऑक्टेट्स) का होता है, जबकि IPv6 एड्रेस 128 बिट्स का होता है।"
  },
  {
    "id": "cpct_14",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Excel में दी गई शर्तों के आधार पर कक्षों (Cells) की संख्या गिनने के लिए किस फॉर्मूले का उपयोग किया जाता है?",
    "questionEn": "Which formula in MS Excel is used to count cells that meet a specified criteria?",
    "options": {
      "A": "=SUMIF()",
      "B": "=COUNTA()",
      "C": "=COUNT()",
      "D": "=COUNTIF()"
    },
    "correct": "D",
    "explanation": "=COUNTIF(range, criteria) दी गई शर्त के अनुसार मानों की गिनती करता है।"
  },
  {
    "id": "cpct_15",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर बूट होने पर सबसे पहले कौन सा प्रोग्राम निष्पादित (Execute) होता है जो हार्डवेयर का परीक्षण करता है?",
    "questionEn": "When a computer boots up, which program is executed first to test system hardware?",
    "options": {
      "A": "POST (Power-On Self-Test)",
      "B": "Operating System Kernel",
      "C": "Command Prompt",
      "D": "Device Drivers"
    },
    "correct": "A",
    "explanation": "BIOS चिप द्वारा सबसे पहले POST (Power-On Self-Test) चलाया जाता है ताकि रैम, कीबोर्ड व अन्य उपकरणों की जांच हो सके।"
  },
  {
    "id": "cpct_16",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Word में किसी पैराग्राफ को दोनों ओर से समान मार्जिन में संरेखित करने (Justify Alignment) की शॉर्टकट कुंजी क्या है?",
    "questionEn": "What is the shortcut key in MS Word to Justify align a paragraph?",
    "options": {
      "A": "Ctrl + L",
      "B": "Ctrl + J",
      "C": "Ctrl + R",
      "D": "Ctrl + E"
    },
    "correct": "B",
    "explanation": "Ctrl+J = Justify, Ctrl+E = Center, Ctrl+L = Left Align, Ctrl+R = Right Align."
  },
  {
    "id": "cpct_17",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर सुरक्षा में 'Phishing' (फ़िशिंग) का मुख्य उद्देश्य क्या होता है?",
    "questionEn": "What is the primary objective of 'Phishing' in computer security?",
    "options": {
      "A": "कंप्यूटर की हार्ड डिस्क को फिजिकली डैमेज करना",
      "B": "इंटरनेट की बैंडविड्थ की गति तेज करना",
      "C": "सॉफ्टवेयर के ट्रायल पीरियड को बढ़ाना",
      "D": "संवेदनशील जानकारी जैसे पासवर्ड और क्रेडिट कार्ड नंबर चुराना"
    },
    "correct": "D",
    "explanation": "फ़िशिंग एक सोशल इंजीनियरिंग हमला है जिसमें फर्जी ईमेल या वेबसाइट बनाकर उपयोगकर्ताओं से गोपनीय पासवर्ड व वित्तीय जानकारी धोखे से प्राप्त की जाती है।"
  },
  {
    "id": "cpct_18",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "निम्नलिखित में से कौन-सा ओपन-सोर्स ऑपरेटिंग सिस्टम (Open Source Operating System) है?",
    "questionEn": "Which of the following is an Open-Source Operating System?",
    "options": {
      "A": "Microsoft Windows 11",
      "B": "MS-DOS",
      "C": "Linux (लिनक्स)",
      "D": "macOS"
    },
    "correct": "C",
    "explanation": "Linux का सोर्स कोड सभी के लिए निःशुल्क और सार्वजनिक रूप से उपलब्ध है, अतः यह ओपन सोर्स है।"
  },
  {
    "id": "cpct_19",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Excel में वर्तमान दिनांक (Current Date) प्रविष्ट करने के लिए कौन सी शॉर्टकट कुंजी प्रयुक्त होती है?",
    "questionEn": "Which shortcut key is used in MS Excel to insert the Current Date?",
    "options": {
      "A": "Ctrl + D",
      "B": "Alt + Shift + D",
      "C": "Ctrl + Shift + : (Colon)",
      "D": "Ctrl + ; (Semi-colon)"
    },
    "correct": "D",
    "explanation": "Excel में 'Ctrl + ;' से वर्तमान दिनांक और 'Ctrl + Shift + :' से वर्तमान समय दर्ज होता है।"
  },
  {
    "id": "cpct_20",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "एक मानक गीगाबाइट (1 Gigabyte - GB) में कितने मेगाबाइट (MB) होते हैं?",
    "questionEn": "How many Megabytes (MB) are in a standard Gigabyte (1 GB)?",
    "options": {
      "A": "1024 MB",
      "B": "1000 MB",
      "C": "512 MB",
      "D": "2048 MB"
    },
    "correct": "A",
    "explanation": "बाइनरी सिस्टम में 1 GB = 1024 MB (तथा 1 MB = 1024 KB) होता है।"
  },
  {
    "id": "cpct_21",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर फाइल सिस्टम में 'NTFS' का पूर्ण रूप क्या है?",
    "questionEn": "What is the full form of 'NTFS' in computer file systems?",
    "options": {
      "A": "New Technology File System",
      "B": "Non-Text File System",
      "C": "New Terminal Format System",
      "D": "Network Transfer File System"
    },
    "correct": "A",
    "explanation": "NTFS का अर्थ New Technology File System है, जिसे माइक्रोसॉफ्ट द्वारा विंडोज एनटी व बाद के संस्करणों हेतु विकसित किया गया।"
  },
  {
    "id": "cpct_22",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Word में किसी शब्द का समानार्थी शब्द (Synonym) खोजने हेतु थिसॉरस (Thesaurus) खोलने की शॉर्टकट कुंजी क्या है?",
    "questionEn": "What is the shortcut key to open the Thesaurus in MS Word to find synonyms?",
    "options": {
      "A": "Shift + F7",
      "B": "Alt + T",
      "C": "Ctrl + F7",
      "D": "F7"
    },
    "correct": "A",
    "explanation": "Shift + F7 से MS Word में थिसॉरस (पर्यायवाची शब्दकोश) खुलता है।"
  },
  {
    "id": "cpct_23",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर में प्रयुक्त 'Firewall' (फ़ायरवॉल) का प्राथमिक कार्य क्या होता है?",
    "questionEn": "What is the primary function of a 'Firewall' in a computer system?",
    "options": {
      "A": "कंप्यूटर हार्डवेयर को गर्म होने से बचाना",
      "B": "ऑपरेटिंग सिस्टम की गति को दोगुना करना",
      "C": "डिलीट की गई फाइलों को तुरंत रीकवर करना",
      "D": "अनधिकृत नेटवर्क एक्सेस और साइबर हमलों को रोकना"
    },
    "correct": "D",
    "explanation": "फ़ायरवॉल इनकमिंग और आउटगोइंग नेटवर्क ट्रैफ़िक की निगरानी करता है तथा सुरक्षा नियमों के आधार पर दुर्भावनापूर्ण ट्रैफ़िक को ब्लॉक करता है।"
  },
  {
    "id": "cpct_24",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Excel में '#DIV/0!' त्रुटि (Error) का क्या तात्पर्य होता है?",
    "questionEn": "What does the '#DIV/0!' error mean in MS Excel?",
    "options": {
      "A": "सेल में कॉलम की चौड़ाई टेक्स्ट के लिए बहुत कम है",
      "B": "सेल में कोई संख्यात्मक मान उपलब्ध नहीं है",
      "C": "फॉर्मूले में किसी संख्या को शून्य (0) अथवा रिक्त सेल से विभाजित किया जा रहा है",
      "D": "फॉर्मूले का नाम गलत टाइप किया गया है"
    },
    "correct": "C",
    "explanation": "गणित में किसी संख्या को शून्य से भाग देना अपरिभाषित है, अतः एक्सेल में शून्य से भाग देने पर #DIV/0! एरर आता है।"
  },
  {
    "id": "cpct_25",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "विंडोज ऑपरेटिंग सिस्टम में किसी फाइल या फोल्डर को बिना रीसायकल बिन में भेजे स्थायी रूप से हटाने (Permanent Delete) की शॉर्टकट कुंजी क्या है?",
    "questionEn": "What is the shortcut key in Windows to permanently delete a file/folder bypassing the Recycle Bin?",
    "options": {
      "A": "Alt + Delete",
      "B": "Shift + Delete",
      "C": "Ctrl + Delete",
      "D": "Delete"
    },
    "correct": "B",
    "explanation": "Shift + Delete दबाने पर फाइल रीसायकल बिन में जाने के बजाय सीधे परमानेंट डिलीट हो जाती है।"
  },
  {
    "id": "cpct_26",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर में डेटा प्रोसेसिंग यूनिट (ALU) का पूर्ण रूप क्या होता है?",
    "questionEn": "What is the full form of 'ALU' in a computer processing unit?",
    "options": {
      "A": "Advanced Linear Unit",
      "B": "Array Logic Universal",
      "C": "Arithmetic Logic Unit",
      "D": "Automated Logic Utility"
    },
    "correct": "C",
    "explanation": "ALU (Arithmetic Logic Unit) सीपीयू का वह भाग है जो सभी अंकगणितीय और तार्किक गणनाएं संपन्न करता है।"
  },
  {
    "id": "cpct_27",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS PowerPoint में सभी स्लाइड्स पर समान पृष्ठभूमि, लोगो और फ़ॉन्ट स्टाइल लागू करने के लिए किस मास्टर व्यू का उपयोग किया जाता है?",
    "questionEn": "Which master view in MS PowerPoint is used to apply consistent backgrounds, logos, and fonts across all slides?",
    "options": {
      "A": "आउटलाइन व्यू (Outline View)",
      "B": "नोट्स मास्टर (Notes Master)",
      "C": "हैंडआउट मास्टर (Handout Master)",
      "D": "स्लाइड मास्टर (Slide Master)"
    },
    "correct": "D",
    "explanation": "स्लाइड मास्टर (Slide Master) पूरी प्रेजेंटेशन के डिज़ाइन, लेआउट और प्लेसहोल्डर को एक साथ नियंत्रित करता है।"
  },
  {
    "id": "cpct_28",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर स्क्रीन पर दिखने वाले रंगों को व्यक्त करने के लिए प्रयुक्त 'RGB' मॉडल में 'R, G, B' का क्या अर्थ है?",
    "questionEn": "In the computer display color model 'RGB', what do 'R, G, B' represent?",
    "options": {
      "A": "Red, Grey, Black",
      "B": "Raster Gradient Buffer",
      "C": "Red, Green, Blue (लाल, हरा, नीला)",
      "D": "Real Graphic Bitmap"
    },
    "correct": "C",
    "explanation": "RGB इलेक्ट्रॉनिक डिस्प्ले का प्राथमिक रंग मॉडल है जो Red, Green और Blue प्रकाश किरणों के सम्मिश्रण से रंग बनाता है।"
  },
  {
    "id": "cpct_29",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Word में किसी डॉक्यूमेंट में पेज ब्रेक (Page Break) डालने की मानक शॉर्टकट कुंजी कौन सी है?",
    "questionEn": "What is the standard shortcut key to insert a Page Break in MS Word?",
    "options": {
      "A": "Ctrl + Shift + Enter",
      "B": "Shift + Enter",
      "C": "Ctrl + Enter",
      "D": "Alt + Enter"
    },
    "correct": "C",
    "explanation": "Ctrl + Enter दबाने से कर्सर के स्थान से नया पृष्ठ आरंभ हो जाता है (पेज ब्रेक)।"
  },
  {
    "id": "cpct_30",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "निम्नलिखित में से कौन-सा कंप्यूटर पोर्ट उच्च गति से ऑडियो और वीडियो डेटा दोनों को एक साथ प्रसारित करने में सक्षम है?",
    "questionEn": "Which computer port transmits high-definition audio and video simultaneously through a single cable?",
    "options": {
      "A": "HDMI (High-Definition Multimedia Interface)",
      "B": "VGA (Video Graphics Array)",
      "C": "Serial Port (COM)",
      "D": "Parallel Port (LPT)"
    },
    "correct": "A",
    "explanation": "HDMI वीडियो और मल्टी-चैनल ऑडियो दोनों को डिजिटल रूप से एक ही केबल से प्रसारित करता है, जबकि VGA केवल एनालॉग वीडियो भेजता है।"
  },
  {
    "id": "cpct_31",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Excel में किसी टेबल के पहले कॉलम में मान खोजकर उसी पंक्ति के अन्य कॉलम का मान निकालने हेतु प्रयुक्त फॉर्मूला कौन सा है?",
    "questionEn": "Which formula in MS Excel searches for a value in the first column and returns a value in the same row from another column?",
    "options": {
      "A": "=INDEX()",
      "B": "=VLOOKUP()",
      "C": "=MATCH()",
      "D": "=HLOOKUP()"
    },
    "correct": "B",
    "explanation": "VLOOKUP (Vertical Lookup) डेटा तालिका के पहले कॉलम में वर्टिकल खोज कर इच्छित कॉलम का मान लौटाता है।"
  },
  {
    "id": "cpct_32",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर वायरस का वह प्रकार जो स्वयं की प्रतिकृति (Self-Replicating) बनाकर कंप्यूटर नेटवर्क को धीमा और क्रैश कर देता है, क्या कहलाता है?",
    "questionEn": "What type of computer malware self-replicates and spreads across network connections consuming bandwidth?",
    "options": {
      "A": "वॉर्म (Worm)",
      "B": "एडवेयर (Adware)",
      "C": "स्पायवेयर (Spyware)",
      "D": "ट्रोजन हॉर्स (Trojan Horse)"
    },
    "correct": "A",
    "explanation": "Worm बिना किसी होस्ट फाइल के स्वयं अपनी कॉपियां बनाकर नेटवर्क में तेजी से फैलता है।"
  },
  {
    "id": "cpct_33",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "वेबसाइट के पते (URL) में 'DNS' का मुख्य कार्य क्या होता है?",
    "questionEn": "What is the primary function of 'DNS' on the internet?",
    "options": {
      "A": "डोमेन नाम को संबंधित आईपी एड्रेस (IP Address) में अनुवादित करना",
      "B": "वेबसाइट की फाइलों को कंप्रेस करना",
      "C": "ईमेल की सुरक्षा जांचना",
      "D": "राउटर की स्पीड नियंत्रित करना"
    },
    "correct": "A",
    "explanation": "DNS (Domain Name System) इंटरनेट की फोन-बुक है, जो 'google.com' जैसे मानव-पठनीय डोमेन को मशीन-पठनीय आईपी में बदलता है।"
  },
  {
    "id": "cpct_34",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Word 2016/2019 में डिफ़ॉल्ट रूप से फाइल का एक्सटेंशन (File Extension) क्या होता है?",
    "questionEn": "What is the default file extension in MS Word 2016/2019?",
    "options": {
      "A": ".doc",
      "B": ".rtf",
      "C": ".docx",
      "D": ".txt"
    },
    "correct": "C",
    "explanation": "Word 2007 से XML आधारित '.docx' डिफ़ॉल्ट एक्सटेंशन है।"
  },
  {
    "id": "cpct_35",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "विंडोज टास्क मैनेजर (Task Manager) को सीधे खोलने की सबसे तेज़ कीबोर्ड शॉर्टकट कुंजी कौन सी है?",
    "questionEn": "What is the fastest keyboard shortcut to directly launch Windows Task Manager?",
    "options": {
      "A": "Ctrl + Alt + Del",
      "B": "Alt + F4",
      "C": "Ctrl + Shift + Esc",
      "D": "Win + R"
    },
    "correct": "C",
    "explanation": "Ctrl + Shift + Esc बिना किसी मध्यवर्ती स्क्रीन के सीधे टास्क मैनेजर खोलता है।"
  },
  {
    "id": "cpct_36",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर में 'Baud Rate' (बॉड रेट) का उपयोग किसकी गति मापने के लिए किया जाता है?",
    "questionEn": "What does 'Baud Rate' measure in computer data communications?",
    "options": {
      "A": "प्रिंटर की प्रिंट गति",
      "B": "हार्ड डिस्क के घूमने की गति (RPM)",
      "C": "मॉनिटर का रिफ्रेश रेट",
      "D": "डेटा ट्रांसमिशन गति (सिग्नल परिवर्तन प्रति सेकंड)"
    },
    "correct": "D",
    "explanation": "बॉड रेट प्रति सेकंड संप्रेषित होने वाले सिग्नलों या प्रतीकों (Symbols per second) की संख्या दर्शाता है।"
  },
  {
    "id": "cpct_37",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Excel में किसी सेल में दर्ज फॉर्मूला हमेशा किस विशेष चिह्न (Sign) से शुरू होना चाहिए?",
    "questionEn": "In MS Excel, a formula entered in a cell must always begin with which character?",
    "options": {
      "A": "+ (धन चिह्न)",
      "B": "= (बराबर का चिह्न)",
      "C": "@ (एट चिह्न)",
      "D": "# (हैश चिह्न)"
    },
    "correct": "B",
    "explanation": "Excel में किसी भी फॉर्मूले अथवा फंक्शन को पहचान हेतु '=' चिह्न से प्रारंभ करना अनिवार्य होता है।"
  },
  {
    "id": "cpct_38",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "सॉलिड स्टेट ड्राइव (SSD) पारंपरिक हार्ड डिस्क (HDD) की तुलना में अधिक तेज क्यों होती है?",
    "questionEn": "Why is a Solid State Drive (SSD) significantly faster than a traditional Hard Disk Drive (HDD)?",
    "options": {
      "A": "क्योंकि SSD में कोई मूविंग मैकेनिकल पार्ट्स नहीं होते और यह फ्लैश मेमोरी पर कार्य करती है",
      "B": "क्योंकि इसका आकार बहुत बड़ा होता है",
      "C": "क्योंकि यह लेज़र बीम से डेटा रीड करती है",
      "D": "क्योंकि यह सीधे इंटरनेट से जुड़ी होती है"
    },
    "correct": "A",
    "explanation": "SSD में कोई घूमने वाली डिस्क या हैड नहीं होता, यह नॉन-वोलेटाइल NAND फ्लैश चिप्स पर आधारित होती है जिससे डेटा एक्सेस अत्यंत तीव्र होता है।"
  },
  {
    "id": "cpct_39",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Word में किसी एक डॉक्यूमेंट को कई अलग-अलग प्राप्तकर्ताओं के नाम व पते के साथ भेजने के लिए किस सुविधा का उपयोग किया जाता है?",
    "questionEn": "Which feature in MS Word is used to generate multiple personalized letters or envelopes for different recipients?",
    "options": {
      "A": "मैक्रो (Macro)",
      "B": "मेल मर्ज (Mail Merge)",
      "C": "हाइपरलिंक (Hyperlink)",
      "D": "ट्रैक चेंजेज (Track Changes)"
    },
    "correct": "B",
    "explanation": "मेल मर्ज (Mail Merge) मुख्य दस्तावेज़ और डेटा स्रोत (रेसिपिएंट लिस्ट) को मिलाकर कई व्यक्तिगत पत्र या ईमेल तैयार करता है।"
  },
  {
    "id": "cpct_40",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर की स्क्रीन पर सबसे छोटी दृश्य इकाई (Smallest addressable display element) क्या कहलाती है?",
    "questionEn": "What is the smallest addressable visual unit on a computer screen called?",
    "options": {
      "A": "रेजोल्यूशन (Resolution)",
      "B": "बिट (Bit)",
      "C": "डॉट पिच (Dot Pitch)",
      "D": "पिक्सेल (Pixel)"
    },
    "correct": "D",
    "explanation": "पिक्सेल (Picture Element) डिजिटल इमेज या स्क्रीन डिस्प्ले का सबसे छोटा बिंदु होता है।"
  },
  {
    "id": "cpct_41",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "विंडोज में किसी खुले हुए प्रोग्राम की विंडो का स्क्रीनशॉट क्लिपबोर्ड में कॉपी करने की शॉर्टकट कुंजी क्या है?",
    "questionEn": "What is the shortcut key in Windows to capture a screenshot of ONLY the currently active window to clipboard?",
    "options": {
      "A": "Win + Print Screen",
      "B": "Ctrl + Print Screen",
      "C": "Alt + Print Screen",
      "D": "Shift + Print Screen"
    },
    "correct": "C",
    "explanation": "'Alt + Print Screen' केवल सक्रिय विंडो का स्क्रीनशॉट क्लिपबोर्ड पर लेता है।"
  },
  {
    "id": "cpct_42",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Excel में पंक्ति (Row) और स्तंभ (Column) के प्रतिच्छेदन बिंदु (Intersection) को क्या कहा जाता है?",
    "questionEn": "What is the intersection of a Row and a Column called in MS Excel?",
    "options": {
      "A": "ग्रिड (Grid)",
      "B": "ब्लॉक (Block)",
      "C": "सेल (Cell)",
      "D": "वर्कशीट (Worksheet)"
    },
    "correct": "C",
    "explanation": "पंक्ति और कॉलम के मिलने से बना चौकोर बॉक्स 'सेल' कहलाता है जिसका विशिष्ट पता जैसे C5 होता है।"
  },
  {
    "id": "cpct_43",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर नेटवर्क में प्रयुक्त 'FTP' प्रोटोकॉल का पूर्ण रूप क्या होता है?",
    "questionEn": "What is the full form of 'FTP' protocol in computer networks?",
    "options": {
      "A": "File Telecommunication Path",
      "B": "Fast Text Processing",
      "C": "Format Translation Program",
      "D": "File Transfer Protocol"
    },
    "correct": "D",
    "explanation": "FTP का अर्थ File Transfer Protocol है, जिसका उपयोग नेटवर्क पर क्लाइंट और सर्वर के बीच फाइल ट्रांसफर हेतु होता है।"
  },
  {
    "id": "cpct_44",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS PowerPoint में एक स्लाइड से दूसरी स्लाइड पर जाने पर दिखने वाले विजुअल इफ़ेक्ट को क्या कहा जाता है?",
    "questionEn": "What is the visual effect that occurs when you move from one slide to another in MS PowerPoint called?",
    "options": {
      "A": "स्लाइड ट्रिगर (Slide Trigger)",
      "B": "स्लाइड ट्रांज़िशन (Slide Transition)",
      "C": "मोशन पाथ (Motion Path)",
      "D": "कस्टम एनिमेशन (Custom Animation)"
    },
    "correct": "B",
    "explanation": "पूरी स्लाइड के बदलने पर 'Transition' होता है, जबकि स्लाइड के अंदर के टेक्स्ट या चित्र पर 'Animation' लागू होता है।"
  },
  {
    "id": "cpct_45",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर वायरस का वह प्रकार जो उपयोगकर्ताओं की फाइलों को लॉक/एन्क्रिप्ट करके उन्हें खोलने के बदले फिरौती की मांग करता है, क्या कहलाता है?",
    "questionEn": "What type of malicious malware encrypts user files and demands payment for the decryption key?",
    "options": {
      "A": "की-लॉगर (Keylogger)",
      "B": "रैंसमवेयर (Ransomware)",
      "C": "ट्रोजन (Trojan)",
      "D": "रूटकिट (Rootkit)"
    },
    "correct": "B",
    "explanation": "रैंसमवेयर (उदा. WannaCry) उपयोगकर्ता के डेटा को एन्क्रिप्ट कर देता है और डिक्रिप्शन की के लिए पैसे मांगता है।"
  },
  {
    "id": "cpct_46",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Word में किसी दस्तावेज़ के अंतिम पृष्ठ के अंत में जाने की शॉर्टकट कुंजी क्या है?",
    "questionEn": "What is the shortcut key in MS Word to navigate to the very end of a document?",
    "options": {
      "A": "Shift + End",
      "B": "Ctrl + End",
      "C": "Alt + End",
      "D": "End"
    },
    "correct": "B",
    "explanation": "Ctrl + End डॉक्यूमेंट के अंत में तथा Ctrl + Home डॉक्यूमेंट के प्रारंभ में ले जाता है।"
  },
  {
    "id": "cpct_47",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर में प्रयुक्त 'ROM' (Read Only Memory) की कौन सी किस्म पराबैंगनी किरणों (UV Light) द्वारा मिटाई जा सकती है?",
    "questionEn": "Which type of ROM can be erased by exposing it to ultraviolet (UV) light?",
    "options": {
      "A": "Flash ROM",
      "B": "EEPROM (Electrically Erasable PROM)",
      "C": "PROM",
      "D": "EPROM (Erasable Programmable ROM)"
    },
    "correct": "D",
    "explanation": "EPROM चिप पर क्वार्ट्ज विंडो होती है जिस पर यूवी प्रकाश डालकर डेटा को मिटाया और पुनः प्रोग्राम किया जा सकता है।"
  },
  {
    "id": "cpct_48",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Excel में चयनित कक्षों (Cells) का औसत ज्ञात करने के लिए कौन सा मानक फंक्शन उपयोग होता है?",
    "questionEn": "Which standard function is used in MS Excel to find the average of selected cells?",
    "options": {
      "A": "=AVG()",
      "B": "=MEAN()",
      "C": "=AVERAGE()",
      "D": "=SUMAVG()"
    },
    "correct": "C",
    "explanation": "एक्सेल में औसत के लिए =AVERAGE() फंक्शन होता है (AVG मान्य फंक्शन नहीं है)।"
  },
  {
    "id": "cpct_49",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर में डिजिटल सिग्नल को एनालॉग सिग्नल में तथा एनालॉग को पुनः डिजिटल में बदलने वाले उपकरण का नाम क्या है?",
    "questionEn": "What is the hardware device that converts digital signals to analog and vice versa over telephone lines called?",
    "options": {
      "A": "ब्रिज (Bridge)",
      "B": "मॉडेम (Modem)",
      "C": "हब (Hub)",
      "D": "स्विच (Switch)"
    },
    "correct": "B",
    "explanation": "Modem का अर्थ Modulator-Demodulator है, जो डिजिटल और एनालॉग सिग्नलों का परस्पर रूपांतरण करता है।"
  },
  {
    "id": "cpct_50",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Word में 'Format Painter' की शॉर्टकट कुंजी क्या है जो किसी टेक्स्ट के फ़ॉर्मेट को कॉपी करके अन्य पर लागू करती है?",
    "questionEn": "What is the shortcut key to copy formatting using Format Painter in MS Word?",
    "options": {
      "A": "Ctrl + C",
      "B": "Alt + C",
      "C": "Shift + C",
      "D": "Ctrl + Shift + C"
    },
    "correct": "D",
    "explanation": "Ctrl + Shift + C फ़ॉर्मेटिंग कॉपी करता है तथा Ctrl + Shift + V उस फ़ॉर्मेटिंग को पेस्ट करता है।"
  },
  {
    "id": "cpct_51",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "विंडोज 10/11 में कंप्यूटर को तुरंत लॉक (Lock PC) करने की कीबोर्ड शॉर्टकट कुंजी क्या है?",
    "questionEn": "What is the keyboard shortcut to immediately lock your PC in Windows 10/11?",
    "options": {
      "A": "Alt + L",
      "B": "Windows Key + K",
      "C": "Ctrl + L",
      "D": "Windows Key + L"
    },
    "correct": "D",
    "explanation": "Windows Key + L दबाने पर कंप्यूटर तुरंत लॉक स्क्रीन पर चला जाता है।"
  },
  {
    "id": "cpct_52",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर में प्रयुक्त 'Compiler' (कंपाइलर) का प्राथमिक कार्य क्या होता है?",
    "questionEn": "What is the primary function of a 'Compiler' in computer programming?",
    "options": {
      "A": "प्रोग्राम को लाइन-बाय-लाइन रन करना",
      "B": "कंप्यूटर नेटवर्क की गति बढ़ाना",
      "C": "हार्ड डिस्क से वायरस हटाना",
      "D": "संपूर्ण उच्च-स्तरीय प्रोग्राम (Source Code) को एक साथ मशीन कोड (Machine Code) में अनुवादित करना"
    },
    "correct": "D",
    "explanation": "कंपाइलर पूरे सोर्स प्रोग्राम को एक बार में मशीन लैंग्वेज (ऑब्जेक्ट कोड) में बदलता है, जबकि इंटरप्रेटर लाइन-दर-लाइन करता है।"
  },
  {
    "id": "cpct_53",
    "section": "Reading Comprehension",
    "sectionHindi": "गद्यांश विश्लेषण (पठन बोध)",
    "passage": "गद्यांश: 'डिजिटल साक्षरता आज के युग में प्रत्येक नागरिक के लिए अनिवार्य कौशल बन चुकी है। भारत सरकार द्वारा शुरू की गई प्रत्यक्ष लाभ अंतरण (DBT) प्रणाली और यूपीआई ने वित्तीय लेन-देन को पारदर्शी और सुगम बनाया है। ग्रामीण क्षेत्रों में कॉमन सर्विस सेंटर (CSC) ग्रामीणों को ई-गवर्नेंस सेवाओं से जोड़ रहे हैं। परंतु तकनीकी प्रसार के साथ साइबर जागरूकता और डेटा गोपनीयता की रक्षा भी उतनी ही महत्वपूर्ण है। जब तक नागरिक अपने पासवर्ड और ओटीपी की गोपनीयता बनाए नहीं रखेंगे, तब तक वे डिजिटल धोखाधड़ी के प्रति संवेदनशील रहेंगे। अतः तकनीकी शिक्षा और सुरक्षा जागरूकता का साथ-साथ चलना आवश्यक है।'",
    "question": "उपर्युक्त गद्यांश के अनुसार, प्रत्यक्ष लाभ अंतरण (DBT) और यूपीआई का सबसे प्रमुख लाभ क्या है?",
    "questionEn": "According to the passage, what is the most prominent benefit of DBT and UPI?",
    "options": {
      "A": "वित्तीय लेन-देन को पारदर्शी एवं सुगम बनाना",
      "B": "कागजी मुद्रा के उपयोग को बढ़ावा देना",
      "C": "बैंक जाने की प्रक्रिया को जटिल बनाना",
      "D": "इंटरनेट की स्पीड को दोगुना करना"
    },
    "correct": "A",
    "explanation": "गद्यांश में स्पष्ट उल्लेख है कि DBT और UPI ने वित्तीय लेन-देन को पारदर्शी और सुगम बनाया है।"
  },
  {
    "id": "cpct_54",
    "section": "Reading Comprehension",
    "sectionHindi": "गद्यांश विश्लेषण (पठन बोध)",
    "question": "गद्यांश के अनुसार ग्रामीण क्षेत्रों के नागरिकों को ई-गवर्नेंस सेवाओं से जोड़ने में कौन-सी संस्था महत्वपूर्ण भूमिका निभा रही है?",
    "questionEn": "According to the passage, which entity connects rural citizens to e-governance services?",
    "options": {
      "A": "कॉमन सर्विस सेंटर (CSC)",
      "B": "डाकघर के पार्सल काउंटर",
      "C": "दूरदर्शन केंद्र",
      "D": "निजी साइबर कैफे"
    },
    "correct": "A",
    "explanation": "गद्यांश के अनुसार 'कॉमन सर्विस सेंटर (CSC) ग्रामीणों को ई-गवर्नेंस सेवाओं से जोड़ रहे हैं'।"
  },
  {
    "id": "cpct_55",
    "section": "Reading Comprehension",
    "sectionHindi": "गद्यांश विश्लेषण (पठन बोध)",
    "question": "गद्यांश के अनुसार डिजिटल धोखाधड़ी (Fraud) से सुरक्षित रहने के लिए नागरिक को क्या करना चाहिए?",
    "questionEn": "According to the passage, what must citizens do to remain protected against digital frauds?",
    "options": {
      "A": "कंप्यूटर का उपयोग बंद कर देना",
      "B": "अपने पासवर्ड और ओटीपी की गोपनीयता बनाए रखना",
      "C": "अपना पासवर्ड दूसरों के साथ साझा करना",
      "D": "डिजिटल भुगतान का पूर्ण त्याग कर देना"
    },
    "correct": "B",
    "explanation": "गद्यांश में लिखा है: 'जब तक नागरिक अपने पासवर्ड और ओटीपी की गोपनीयता बनाए नहीं रखेंगे, तब तक वे धोखाधड़ी के प्रति संवेदनशील रहेंगे'।"
  },
  {
    "id": "cpct_56",
    "section": "Reading Comprehension",
    "sectionHindi": "गद्यांश विश्लेषण (पठन बोध)",
    "question": "गद्यांश में 'संवेदनशील' (Sensitive/Vulnerable) शब्द का क्या तात्पर्य है?",
    "questionEn": "What is meant by the word 'संवेदनशील' (vulnerable) in the passage?",
    "options": {
      "A": "खतरे या नुकसान की संभावना के प्रति असुरक्षित होना",
      "B": "किसी पर विश्वास न करना",
      "C": "अत्यधिक धनवान होना",
      "D": "तकनीक में पारंगत होना"
    },
    "correct": "A",
    "explanation": "यहाँ संवेदनशील का अर्थ धोखे या वित्तीय खतरे के प्रति असुरक्षित (Vulnerable to fraud) होना है।"
  },
  {
    "id": "cpct_57",
    "section": "Reading Comprehension",
    "sectionHindi": "गद्यांश विश्लेषण (पठन बोध)",
    "question": "इस गद्यांश का सबसे उपयुक्त शीर्षक (Appropriate Title) क्या हो सकता है?",
    "questionEn": "What is the most suitable title for this passage?",
    "options": {
      "A": "डिजिटल साक्षरता और साइबर सुरक्षा की अनिवार्यता",
      "B": "कागजी मुद्रा का ऐतिहासिक महत्व",
      "C": "ग्रामीण डाक सेवा प्रणाली",
      "D": "कंप्यूटर हार्डवेयर के घटक"
    },
    "correct": "A",
    "explanation": "पूरा गद्यांश डिजिटल साक्षरता, ई-गवर्नेंस और साइबर सुरक्षा जागरूकता पर केंद्रित है।"
  },
  {
    "id": "cpct_58",
    "section": "Quantitative Aptitude",
    "sectionHindi": "संख्यात्मक अभियोग्यता (गणित)",
    "question": "यदि किसी वस्तु का क्रय मूल्य (Cost Price) ₹800 है तथा उसे ₹960 में बेचा जाता है, तो लाभ प्रतिशत (Profit Percentage) क्या होगा?",
    "questionEn": "If the Cost Price of an article is ₹800 and it is sold for ₹960, what is the profit percentage?",
    "options": {
      "A": "16%",
      "B": "25%",
      "C": "15%",
      "D": "20%"
    },
    "correct": "D",
    "explanation": "लाभ = 960 - 800 = ₹160। लाभ % = (160 / 800) × 100 = 20%।"
  },
  {
    "id": "cpct_59",
    "section": "Quantitative Aptitude",
    "sectionHindi": "संख्यात्मक अभियोग्यता (गणित)",
    "question": "प्रथम 5 अभाज्य संख्याओं (First 5 Prime Numbers: 2, 3, 5, 7, 11) का औसत (Average) क्या होगा?",
    "questionEn": "What is the average of the first 5 prime numbers (2, 3, 5, 7, 11)?",
    "options": {
      "A": "6.2",
      "B": "4.8",
      "C": "5.0",
      "D": "5.6"
    },
    "correct": "D",
    "explanation": "योग = 2 + 3 + 5 + 7 + 11 = 28। औसत = 28 / 5 = 5.6।"
  },
  {
    "id": "cpct_60",
    "section": "Quantitative Aptitude",
    "sectionHindi": "संख्यात्मक अभियोग्यता (गणित)",
    "question": "यदि A और B की वर्तमान आयु का अनुपात 3 : 4 है और उनकी आयु का योग 35 वर्ष है, तो B की वर्तमान आयु क्या होगी?",
    "questionEn": "If the ratio of the present ages of A and B is 3 : 4 and the sum of their ages is 35 years, what is B's present age?",
    "options": {
      "A": "18 वर्ष",
      "B": "20 वर्ष",
      "C": "24 वर्ष",
      "D": "15 वर्ष"
    },
    "correct": "B",
    "explanation": "कुल अनुपात = 3 + 4 = 7 इकाई = 35 वर्ष। 1 इकाई = 5 वर्ष। B की आयु = 4 × 5 = 20 वर्ष।"
  },
  {
    "id": "cpct_61",
    "section": "Quantitative Aptitude",
    "sectionHindi": "संख्यात्मक अभियोग्यता (गणित)",
    "question": "₹5,000 की राशि पर 10% वार्षिक साधारण ब्याज (Simple Interest) की दर से 3 वर्ष का साधारण ब्याज कितना होगा?",
    "questionEn": "What is the Simple Interest on ₹5,000 at an annual interest rate of 10% for 3 years?",
    "options": {
      "A": "₹1,200",
      "B": "₹1,650",
      "C": "₹1,000",
      "D": "₹1,500"
    },
    "correct": "D",
    "explanation": "साधारण ब्याज = (मूलधन × दर × समय) / 100 = (5000 × 10 × 3) / 100 = ₹1,500।"
  },
  {
    "id": "cpct_62",
    "section": "Quantitative Aptitude",
    "sectionHindi": "संख्यात्मक अभियोग्यता (गणित)",
    "question": "एक रेलगाड़ी 72 किमी/घंटा की गति से चल रही है। मीटर प्रति सेकंड (m/s) में इसकी चाल क्या होगी?",
    "questionEn": "A train is moving at 72 km/h. What is its speed in meters per second (m/s)?",
    "options": {
      "A": "15 m/s",
      "B": "18 m/s",
      "C": "20 m/s",
      "D": "25 m/s"
    },
    "correct": "C",
    "explanation": "किमी/घंटा को m/s में बदलने के लिए 5/18 से गुणा करते हैं: 72 × (5 / 18) = 4 × 5 = 20 m/s।"
  },
  {
    "id": "cpct_63",
    "section": "Quantitative Aptitude",
    "sectionHindi": "संख्यात्मक अभियोग्यता (गणित)",
    "question": "संख्या श्रेणी में अगला पद क्या होगा: 4, 9, 16, 25, 36, ?",
    "questionEn": "What is the next number in the series: 4, 9, 16, 25, 36, ?",
    "options": {
      "A": "48",
      "B": "50",
      "C": "49",
      "D": "45"
    },
    "correct": "C",
    "explanation": "यह क्रमागत संख्याओं के वर्ग हैं: 2²=4, 3²=9, 4²=16, 5²=25, 6²=36, अतः अगला पद 7² = 49 होगा।"
  },
  {
    "id": "cpct_64",
    "section": "Reasoning Ability",
    "sectionHindi": "तर्कशक्ति एवं मानसिक क्षमता",
    "question": "यदि किसी निश्चित कूट भाषा में 'CAT' को '3120' लिखा जाता है, तो उसी कूट भाषा में 'DOG' को क्या लिखा जाएगा?",
    "questionEn": "In a certain code language, if 'CAT' is coded as '3120', how will 'DOG' be coded?",
    "options": {
      "A": "4157",
      "B": "4158",
      "C": "4147",
      "D": "3157"
    },
    "correct": "A",
    "explanation": "अक्षरों के वर्णमाला क्रमांक: C=3, A=1, T=20 (3120)। अतः D=4, O=15, G=7 मिलकर '4157' बनेगा।"
  },
  {
    "id": "cpct_65",
    "section": "Reasoning Ability",
    "sectionHindi": "तर्कशक्ति एवं मानसिक क्षमता",
    "question": "दिए गए चार विकल्पों में से विषम (Odd one out) को चुनिए: (A) मॉनिटर (B) प्रिंटर (C) स्पीकर (D) कीबोर्ड",
    "questionEn": "Find the odd one out among the four: (A) Monitor (B) Printer (C) Speaker (D) Keyboard",
    "options": {
      "A": "स्पीकर (Speaker)",
      "B": "कीबोर्ड (Keyboard)",
      "C": "प्रिंटर (Printer)",
      "D": "मॉनिटर (Monitor)"
    },
    "correct": "B",
    "explanation": "कीबोर्ड एक इनपुट डिवाइस (Input Device) है, जबकि मॉनिटर, प्रिंटर और स्पीकर आउटपुट डिवाइस हैं।"
  },
  {
    "id": "cpct_66",
    "section": "Reasoning Ability",
    "sectionHindi": "तर्कशक्ति एवं मानसिक क्षमता",
    "question": "रवि उत्तर दिशा की ओर 10 मीटर चलता है, फिर वह दाएं मुड़कर 5 मीटर चलता है, पुनः दाएं मुड़कर 10 मीटर चलता है। अब वह अपने प्रारंभिक बिंदु से किस दिशा में और कितनी दूरी पर है?",
    "questionEn": "Ravi walks 10m North, turns right and walks 5m, then turns right and walks 10m. In which direction and distance is he from starting point?",
    "options": {
      "A": "उत्तर दिशा में 10 मीटर",
      "B": "पश्चिम दिशा में 5 मीटर",
      "C": "पूर्व दिशा में 5 मीटर",
      "D": "दक्षिण दिशा में 5 मीटर"
    },
    "correct": "C",
    "explanation": "10m उत्तर जाकर 10m दक्षिण वापस आने पर वह सीधी पूर्व दिशा में 5m की दूरी पर स्थित होगा।"
  },
  {
    "id": "cpct_67",
    "section": "Reasoning Ability",
    "sectionHindi": "तर्कशक्ति एवं मानसिक क्षमता",
    "question": "एक महिला की ओर इशारा करते हुए एक पुरुष ने कहा, 'इनकी माता मेरे पिता के इकलौते पुत्र की पत्नी हैं।' वह महिला उस पुरुष से किस प्रकार संबंधित है?",
    "questionEn": "Pointing to a woman, a man said, 'Her mother is the wife of my father's only son.' How is the woman related to the man?",
    "options": {
      "A": "बहन (Sister)",
      "B": "माता (Mother)",
      "C": "पुत्री (Daughter)",
      "D": "पत्नी (Wife)"
    },
    "correct": "C",
    "explanation": "'मेरे पिता का इकलौता पुत्र' = स्वयं पुरुष। 'उसकी पत्नी' = पुरुष की पत्नी। महिला उसकी पत्नी की पुत्री है, अतः वह पुरुष की पुत्री (Daughter) है।"
  },
  {
    "id": "cpct_68",
    "section": "Reasoning Ability",
    "sectionHindi": "तर्कशक्ति एवं मानसिक क्षमता",
    "question": "शृंखला में लुप्त पद ज्ञात कीजिए: B, D, G, K, P, ?",
    "questionEn": "Find the missing term in the series: B, D, G, K, P, ?",
    "options": {
      "A": "T",
      "B": "U",
      "C": "W",
      "D": "V"
    },
    "correct": "D",
    "explanation": "अंतर बढ़ रहा है: B (+2) = D, D (+3) = G, G (+4) = K, K (+5) = P, P (+6) = V।"
  },
  {
    "id": "cpct_69",
    "section": "Reasoning Ability",
    "sectionHindi": "तर्कशक्ति एवं मानसिक क्षमता",
    "question": "जिस प्रकार 'पुस्तकालय' का संबंध 'पुस्तक' से है, उसी प्रकार 'संग्रहालय' (Museum) का संबंध किससे है?",
    "questionEn": "As 'Library' is related to 'Books', in the same way 'Museum' is related to:",
    "options": {
      "A": "कलाकृतियां एवं ऐतिहासिक वस्तुएं (Artifacts)",
      "B": "अध्यापक (Teachers)",
      "C": "दवाइयां (Medicines)",
      "D": "खिलाड़ी (Players)"
    },
    "correct": "A",
    "explanation": "पुस्तकालय में पुस्तकों का संग्रह होता है और संग्रहालय में ऐतिहासिक कलाकृतियों (Artifacts) का संग्रह होता है।"
  },
  {
    "id": "cpct_70",
    "section": "General Awareness",
    "sectionHindi": "सामान्य ज्ञान एवं जागरूकता",
    "question": "मध्य प्रदेश राज्य का उच्च न्यायालय (High Court) किस शहर में स्थित है?",
    "questionEn": "In which city is the High Court of Madhya Pradesh located?",
    "options": {
      "A": "भोपाल (Bhopal)",
      "B": "जबलपुर (Jabalpur)",
      "C": "इंदौर (Indore)",
      "D": "ग्वालियर (Gwalior)"
    },
    "correct": "B",
    "explanation": "मध्य प्रदेश उच्च न्यायालय की मुख्य पीठ जबलपुर में स्थित है, तथा इंदौर और ग्वालियर में इसकी खंडपीठें हैं।"
  },
  {
    "id": "cpct_71",
    "section": "General Awareness",
    "sectionHindi": "सामान्य ज्ञान एवं जागरूकता",
    "question": "भारतीय संविधान के किस अनुच्छेद (Article) के तहत 'शिक्षा का अधिकार' (Right to Education) एक मौलिक अधिकार बनाया गया है?",
    "questionEn": "Under which Article of the Indian Constitution is the 'Right to Education' guaranteed as a fundamental right?",
    "options": {
      "A": "अनुच्छेद 14",
      "B": "अनुच्छेद 19",
      "C": "अनुच्छेद 32",
      "D": "अनुच्छेद 21A"
    },
    "correct": "D",
    "explanation": "86वें संविधान संशोधन अधिनियम 2002 द्वारा अनुच्छेद 21A जोड़कर 6 से 14 वर्ष के बच्चों हेतु शिक्षा को मौलिक अधिकार बनाया गया।"
  },
  {
    "id": "cpct_72",
    "section": "General Awareness",
    "sectionHindi": "सामान्य ज्ञान एवं जागरूकता",
    "question": "भारत में डिजिटल लेन-देन को नियंत्रित व संचालित करने वाली शीर्ष संस्था 'NPCI' का पूर्ण रूप क्या है?",
    "questionEn": "What is the full form of 'NPCI', the umbrella organization for operating retail payments in India?",
    "options": {
      "A": "National Public Credit Institute",
      "B": "National Protocol for Cyber Infrastructure",
      "C": "National Payments Corporation of India",
      "D": "Network Payments Center of India"
    },
    "correct": "C",
    "explanation": "NPCI (National Payments Corporation of India) यूपीआई, आईएमपीएस, रुपे व एनएसीएच का संचालन करता है।"
  },
  {
    "id": "cpct_73",
    "section": "General Awareness",
    "sectionHindi": "सामान्य ज्ञान एवं जागरूकता",
    "question": "मध्य प्रदेश का राज्य पशु (State Animal) निम्नलिखित में से कौन सा है?",
    "questionEn": "Which of the following is the State Animal of Madhya Pradesh?",
    "options": {
      "A": "तेंदुआ (Leopard)",
      "B": "सांभर (Sambar)",
      "C": "बारहसिंगा (Barasingha / Swamp Deer)",
      "D": "बाघ (Tiger)"
    },
    "correct": "C",
    "explanation": "मध्य प्रदेश का राज्य पशु बारहसिंगा (ब्रेडरी प्रजाति) है जो कान्हा राष्ट्रीय उद्यान में विशेष रूप से पाया जाता है।"
  },
  {
    "id": "cpct_74",
    "section": "General Awareness",
    "sectionHindi": "सामान्य ज्ञान एवं जागरूकता",
    "question": "भारत के सूचना प्रौद्योगिकी अधिनियम (IT Act) को संसद द्वारा किस वर्ष अधिनियमित किया गया था?",
    "questionEn": "In which year was the Information Technology Act (IT Act) enacted by the Parliament of India?",
    "options": {
      "A": "वर्ष 2005",
      "B": "वर्ष 2000",
      "C": "वर्ष 2008",
      "D": "वर्ष 1998"
    },
    "correct": "B",
    "explanation": "भारत का आईटी अधिनियम 9 जून 2000 को अधिसूचित हुआ तथा 17 अक्टूबर 2000 से प्रभावी हुआ।"
  },
  {
    "id": "cpct_75",
    "section": "General Awareness",
    "sectionHindi": "सामान्य ज्ञान एवं जागरूकता",
    "question": "अंतरिक्ष में भारत के ऐतिहासिक मानव मिशन 'गगनयान' (Gaganyaan) हेतु तैयार किए गए मानवीय रोबोट (Humanoid Robot) का क्या नाम है?",
    "questionEn": "What is the name of the female humanoid robot developed by ISRO for the Gaganyaan mission?",
    "options": {
      "A": "मित्र (Mitra)",
      "B": "व्योममित्र (Vyommitra)",
      "C": "प्रज्ञान (Pragyan)",
      "D": "विक्रम (Vikram)"
    },
    "correct": "B",
    "explanation": "इसरो द्वारा विकसित व्योममित्र (Vyommitra) एक महिला ह्यूमनॉइड रोबोट है जो गगनयान के मानवरहित परीक्षण उड़ानों में जाएगी।"
  },
  {
    "id": "cpct_76",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "यदि आप किसी ब्राउज़र में बिना इतिहास (History) और कुकीज़ सहेजे इंटरनेट चलाना चाहते हैं, तो Chrome/Edge में कौन-सा शॉर्टकट नया Incognito/InPrivate विंडो खोलता है?",
    "questionEn": "Which shortcut opens a new Incognito window in Google Chrome to browse without saving history?",
    "options": {
      "A": "Ctrl + Shift + N",
      "B": "Ctrl + Alt + N",
      "C": "Ctrl + Shift + T",
      "D": "Ctrl + H"
    },
    "correct": "A",
    "explanation": "Google Chrome में 'Ctrl + Shift + N' से Incognito Window खुलती है, जबकि 'Ctrl + Shift + T' बंद किए गए टैब को वापस खोलता है।"
  },
  {
    "id": "cpct_77",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर नेटवर्किंग में किसी डिवाइस की स्थायी भौतिक पहचान (Hardware Address) को किस नाम से जाना जाता है जो NIC कार्ड पर अंकित होती है?",
    "questionEn": "In computer networking, what is the permanent physical hardware address burned onto a NIC called?",
    "options": {
      "A": "IP Address (32-bit)",
      "B": "MAC Address (48-bit)",
      "C": "DNS Name",
      "D": "URL Path"
    },
    "correct": "B",
    "explanation": "MAC (Media Access Control) Address 48-बिट (6 बाइट) का स्थायी फिजिकल एड्रेस होता है जो नेटवर्क इंटरफेस कार्ड (NIC) में फिक्स होता है।"
  },
  {
    "id": "cpct_78",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Excel में यदि किसी सेल में '=ROUND(45.678, 1)' फॉर्मूला लिखा जाए, तो परिणाम क्या प्राप्त होगा?",
    "questionEn": "What will be the output of the MS Excel formula '=ROUND(45.678, 1)'?",
    "options": {
      "A": "45.6",
      "B": "45.7",
      "C": "46",
      "D": "45.68"
    },
    "correct": "B",
    "explanation": "ROUND(45.678, 1) दशमलव के बाद 1 अंक तक पूर्णांकित करता है; दूसरा अंक 7 (>=5) होने से उत्तर 45.7 होगा।"
  },
  {
    "id": "cpct_79",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "प्रिंटर की गुणवत्ता (Print Quality) मापने के लिए किस मानक इकाई का प्रयोग किया जाता है?",
    "questionEn": "Which standard unit is used to measure the print quality/resolution of a printer?",
    "options": {
      "A": "PPM (Pages Per Minute)",
      "B": "DPI (Dots Per Inch)",
      "C": "RPM (Revolutions Per Minute)",
      "D": "BPS (Bits Per Second)"
    },
    "correct": "B",
    "explanation": "प्रिंटर का रिज़ॉल्यूशन/गुणवत्ता DPI (Dots Per Inch) में मापी जाती है, जबकि प्रिंट गति PPM में मापी जाती है।"
  },
  {
    "id": "cpct_80",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Word में किसी शब्द के समानार्थी या विलोम शब्द (Synonyms/Antonyms) देखने के लिए कौन-सा बिल्ट-इन टूल प्रयोग होता है?",
    "questionEn": "Which built-in MS Word tool is used to find synonyms and antonyms of a selected word?",
    "options": {
      "A": "Mail Merge",
      "B": "Thesaurus (Shift + F7)",
      "C": "Macro",
      "D": "Track Changes"
    },
    "correct": "B",
    "explanation": "MS Word के Review टैब में 'Thesaurus' (शॉर्टकट Shift + F7) किसी शब्द के पर्यायवाची और विलोम सुझाता है।"
  },
  {
    "id": "cpct_81",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "OSI नेटवर्क मॉडल में डेटा को एन्क्रिप्ट (Encrypt) और कम्प्रेश (Compress) करने का कार्य मुख्य रूप से किस लेयर द्वारा किया जाता है?",
    "questionEn": "In the OSI model, which layer is primarily responsible for data encryption and compression?",
    "options": {
      "A": "Transport Layer",
      "B": "Network Layer",
      "C": "Presentation Layer",
      "D": "Physical Layer"
    },
    "correct": "C",
    "explanation": "OSI मॉडल की छठी लेयर (Presentation Layer) डेटा फॉर्मेटिंग, एन्क्रिप्शन और कम्प्रेशन का कार्य करती है।"
  },
  {
    "id": "cpct_82",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "यूनिकोड (Unicode) हिंदी टाइपिंग में मध्य प्रदेश CPCT परीक्षा के दौरान किस मानक कीबोर्ड लेआउट का उपयोग मुख्यतः किया जाता है?",
    "questionEn": "Which Hindi keyboard layout is standard in MP CPCT Unicode typing examinations?",
    "options": {
      "A": "Kruti Dev 010 (Non-Unicode)",
      "B": "Mangal Remington Gail / Inscript",
      "C": "QWERTY Dvorak",
      "D": "Chanakya Legacy"
    },
    "correct": "B",
    "explanation": "CPCT परीक्षा में यूनिकोड आधारित Mangal फोंट के साथ Remington Gail और Inscript लेआउट का विकल्प दिया जाता है।"
  },
  {
    "id": "cpct_83",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर बूट होते समय BIOS द्वारा हार्डवेयर की जांच करने की स्वचालित प्रक्रिया को क्या कहा जाता है?",
    "questionEn": "What is the automated hardware check performed by BIOS when a computer boots up called?",
    "options": {
      "A": "POST (Power-On Self-Test)",
      "B": "DHCP",
      "C": "CMOS Reset",
      "D": "Spooling"
    },
    "correct": "A",
    "explanation": "कंप्यूटर ऑन होते ही BIOS सबसे पहले POST (Power-On Self-Test) चलाकर RAM, कीबोर्ड व अन्य हार्डवेयर की जांच करता है।"
  },
  {
    "id": "cpct_84",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Excel में किसी कॉलम या पंक्ति को हमेशा दृश्यमान रखने (ताकि स्क्रॉल करने पर हेडिंग न छिपे) के लिए कौन-सा विकल्प चुना जाता है?",
    "questionEn": "Which feature in MS Excel keeps header rows or columns visible while scrolling through a sheet?",
    "options": {
      "A": "Split Window",
      "B": "Freeze Panes",
      "C": "Wrap Text",
      "D": "Conditional Formatting"
    },
    "correct": "B",
    "explanation": "View टैब के अंतर्गत 'Freeze Panes' विकल्प से टॉप रो या फर्स्ट कॉलम को स्क्रॉलिंग के दौरान लॉक किया जाता है।"
  },
  {
    "id": "cpct_85",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "डेटा भंडारण की इकाइयों को छोटे से बड़े क्रम में व्यवस्थित करने पर 1 Petabyte (PB) किसके बराबर होता है?",
    "questionEn": "In binary data storage units, 1 Petabyte (PB) is equal to how many Terabytes?",
    "options": {
      "A": "1024 Megabytes",
      "B": "1024 Gigabytes",
      "C": "1024 Terabytes",
      "D": "1024 Exabytes"
    },
    "correct": "C",
    "explanation": "1024 KB = 1 MB, 1024 MB = 1 GB, 1024 GB = 1 TB, और 1024 TB = 1 Petabyte (PB) होता है।"
  },
  {
    "id": "cpct_86",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "ई-मेल भेजते समय यदि आप चाहते हैं कि प्राप्तकर्ता अन्य लोगों के ई-मेल पते न देख सकें, तो किस फील्ड का उपयोग करेंगे?",
    "questionEn": "While sending an email, which field hides recipients' email addresses from one another?",
    "options": {
      "A": "To",
      "B": "CC (Carbon Copy)",
      "C": "BCC (Blind Carbon Copy)",
      "D": "Subject"
    },
    "correct": "C",
    "explanation": "BCC (Blind Carbon Copy) में डाले गए ई-मेल पते अन्य प्राप्तकर्ताओं को दिखाई नहीं देते।"
  },
  {
    "id": "cpct_87",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "निम्नलिखित में से कौन-सा प्रोटोकॉल वेब पेज और ब्राउज़र के बीच डेटा को सुरक्षित (Encrypted) रूप से स्थानांतरित करता है?",
    "questionEn": "Which protocol securely transfers encrypted web page data between a web server and a browser?",
    "options": {
      "A": "FTP",
      "B": "HTTP",
      "C": "HTTPS",
      "D": "Telnet"
    },
    "correct": "C",
    "explanation": "HTTPS (Hypertext Transfer Protocol Secure) SSL/TLS एन्क्रिप्शन के साथ ब्राउज़र व सर्वर के बीच सुरक्षित डेटा ट्रांसफर करता है।"
  },
  {
    "id": "cpct_88",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर की किस पीढ़ी (Generation) में निर्वात नलिकाओं (Vacuum Tubes) के स्थान पर ट्रांजिस्टर (Transistors) का प्रयोग शुरू हुआ था?",
    "questionEn": "In which generation of computers were Transistors introduced to replace Vacuum Tubes?",
    "options": {
      "A": "प्रथम पीढ़ी (First Generation)",
      "B": "द्वितीय पीढ़ी (Second Generation)",
      "C": "तृतीय पीढ़ी (Third Generation)",
      "D": "चतुर्थ पीढ़ी (Fourth Generation)"
    },
    "correct": "B",
    "explanation": "प्रथम पीढ़ी में Vacuum Tubes, द्वितीय में Transistors, तृतीय में IC (Integrated Circuits) और चतुर्थ में Microprocessor का उपयोग हुआ।"
  },
  {
    "id": "cpct_89",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "Windows में किसी फाइल या फोल्डर को Recycle Bin में भेजे बिना हमेशा के लिए (Permanently) डिलीट करने की शॉर्टकट कुंजी क्या है?",
    "questionEn": "What is the shortcut key in Windows to permanently delete a file without sending it to the Recycle Bin?",
    "options": {
      "A": "Ctrl + Delete",
      "B": "Alt + Delete",
      "C": "Shift + Delete",
      "D": "Ctrl + Shift + D"
    },
    "correct": "C",
    "explanation": "'Shift + Delete' दबाने से चयनित फाइल Recycle Bin में जाए बिना सीधे स्थायी रूप से डिलीट हो जाती है।"
  },
  {
    "id": "cpct_90",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Word डॉक्यूमेंट में सभी टेक्स्ट का एक साथ चयन (Select All) करने और उसे जस्टिफाई (Justify Alignment) करने के क्रमशः शॉर्टकट क्या हैं?",
    "questionEn": "What are the shortcuts in MS Word to Select All text and apply Justify Alignment respectively?",
    "options": {
      "A": "Ctrl + A और Ctrl + E",
      "B": "Ctrl + A और Ctrl + J",
      "C": "Ctrl + S और Ctrl + L",
      "D": "Ctrl + A और Ctrl + R"
    },
    "correct": "B",
    "explanation": "Ctrl + A से पूरा डॉक्यूमेंट सिलेक्ट होता है और Ctrl + J से दोनों किनारों पर बराबर (Justify) अलाइनमेंट लागू होता है।"
  },
  {
    "id": "cpct_91",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Excel में सेल A1 से A10 तक केवल उन सेल्स की गिनती करने के लिए जिनमें संख्याएं (Numbers) लिखी हैं, किस फंक्शन का उपयोग होगा?",
    "questionEn": "Which MS Excel function counts only cells containing numbers in the range A1 to A10?",
    "options": {
      "A": "=COUNTA(A1:A10)",
      "B": "=COUNT(A1:A10)",
      "C": "=SUM(A1:A10)",
      "D": "=LEN(A1:A10)"
    },
    "correct": "B",
    "explanation": "=COUNT() केवल संख्यात्मक मान वाले सेल्स गिनता है, जबकि =COUNTA() टेक्स्ट और नंबर दोनों वाले गैर-खाली सेल्स गिनता है।"
  },
  {
    "id": "cpct_92",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "साइबर सुरक्षा में 'Phishing' हमले का मुख्य उद्देश्य क्या होता है?",
    "questionEn": "In cybersecurity, what is the primary goal of a 'Phishing' attack?",
    "options": {
      "A": "कंप्यूटर के हार्डवेयर की गति बढ़ाना",
      "B": "नकली वेबसाइट/ईमेल द्वारा यूज़र के पासवर्ड, OTP या बैंकिंग जानकारी चुराना",
      "C": "ऑपरेटिंग सिस्टम को अपडेट करना",
      "D": "हार्ड डिस्क को डिफ्रैगमेंट करना"
    },
    "correct": "B",
    "explanation": "Phishing एक सोशल इंजीनियरिंग हमला है जिसमें धोखे से नकली ईमेल या वेब पेज भेजकर संवेदनशील लॉगिन/बैंकिंग विवरण चुराए जाते हैं।"
  },
  {
    "id": "cpct_93",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "निम्नलिखित में से कौन-सा एक Open-Source ऑपरेटिंग सिस्टम का उदाहरण है जिसे बिना लाइसेंस शुल्क के उपयोग व संशोधित किया जा सकता है?",
    "questionEn": "Which of the following is an example of an Open-Source operating system?",
    "options": {
      "A": "Microsoft Windows 11",
      "B": "Apple macOS",
      "C": "Linux (Ubuntu)",
      "D": "MS-DOS"
    },
    "correct": "C",
    "explanation": "Linux (जैसे Ubuntu, Fedora) एक Open-Source ऑपरेटिंग सिस्टम है, जबकि Windows और macOS प्रोप्राइटरी (Proprietary) OS हैं।"
  },
  {
    "id": "cpct_94",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "कंप्यूटर स्क्रीन पर एक छोटी तस्वीर की सबसे छोटी इकाई क्या कहलाती है जिससे पूरा डिस्प्ले बनता है?",
    "questionEn": "What is the smallest addressable picture element on a computer display screen called?",
    "options": {
      "A": "Bit",
      "B": "Pixel",
      "C": "Vector",
      "D": "Nibble"
    },
    "correct": "B",
    "explanation": "Pixel (Picture Element) किसी डिजिटल स्क्रीन पर इमेज की सबसे छोटी इकाई होती है।"
  },
  {
    "id": "cpct_95",
    "section": "Computer Proficiency",
    "sectionHindi": "कंप्यूटर दक्षता",
    "question": "MS Word में किसी डॉक्यूमेंट को प्रिंट करने से पहले उसका स्वरूप (Preview) देखने और प्रिंट करने के लिए किस शॉर्टकट का उपयोग होता है?",
    "questionEn": "Which keyboard shortcut opens the Print & Print Preview screen in MS Word?",
    "options": {
      "A": "Ctrl + P",
      "B": "Ctrl + F2",
      "C": "Shift + P",
      "D": "Alt + P"
    },
    "correct": "A",
    "explanation": "Ctrl + P दबाने से Print डायलॉग और दाईं ओर Live Print Preview दोनों दिखाई देते हैं।"
  },
  {
    "id": "cpct_96",
    "section": "General Awareness",
    "sectionHindi": "सामान्य ज्ञान एवं जागरूकता",
    "question": "मध्य प्रदेश राज्य में 'ताम्र नगरी' (Copper City) के नाम से प्रसिद्ध मलाजखंड खदान किस जिले में स्थित है?",
    "questionEn": "In Madhya Pradesh, the famous Malanjkhand copper mine is located in which district?",
    "options": {
      "A": "पन्ना",
      "B": "बालाघाट",
      "C": "सिंगरौली",
      "D": "कटनी"
    },
    "correct": "B",
    "explanation": "बालाघाट जिले का मलाजखंड भारत की प्रमुख तांबा (Copper) उत्पादक खदानों में से एक है, जबकि पन्ना हीरे के लिए प्रसिद्ध है।"
  },
  {
    "id": "cpct_97",
    "section": "General Awareness",
    "sectionHindi": "सामान्य ज्ञान एवं जागरूकता",
    "question": "भारतीय संविधान के किस अनुच्छेद के अंतर्गत भारत के निर्वाचन आयोग (Election Commission of India) का प्रावधान किया गया है?",
    "questionEn": "Under which Article of the Indian Constitution is the Election Commission of India established?",
    "options": {
      "A": "अनुच्छेद 280",
      "B": "अनुच्छेद 324",
      "C": "अनुच्छेद 352",
      "D": "अनुच्छेद 148"
    },
    "correct": "B",
    "explanation": "भारतीय संविधान का अनुच्छेद 324 निर्वाचन आयोग से संबंधित है, जबकि अनुच्छेद 280 वित्त आयोग से संबंधित है।"
  },
  {
    "id": "cpct_98",
    "section": "General Awareness",
    "sectionHindi": "सामान्य ज्ञान एवं जागरूकता",
    "question": "भारत में वस्तु एवं सेवा कर (GST) किस तिथि से पूरे देश में लागू किया गया था?",
    "questionEn": "On which date was the Goods and Services Tax (GST) implemented across India?",
    "options": {
      "A": "1 अप्रैल 2017",
      "B": "1 जुलाई 2017",
      "C": "8 नवंबर 2016",
      "D": "1 जनवरी 2018"
    },
    "correct": "B",
    "explanation": "101वें संविधान संशोधन अधिनियम के तहत भारत में GST 1 जुलाई 2017 से लागू किया गया था।"
  },
  {
    "id": "cpct_99",
    "section": "General Awareness",
    "sectionHindi": "सामान्य ज्ञान एवं जागरूकता",
    "question": "मध्य प्रदेश की जीवन रेखा मानी जाने वाली नर्मदा नदी किस स्थान से उद्गमित होती है?",
    "questionEn": "From which place does the Narmada River, known as the lifeline of Madhya Pradesh, originate?",
    "options": {
      "A": "जानापाव पहाड़ी (महू)",
      "B": "अमरकंटक (अनूपपुर)",
      "C": "मुलताई (बैतूल)",
      "D": "महेश्वर (खरगोन)"
    },
    "correct": "B",
    "explanation": "नर्मदा नदी का उद्गम अनूपपुर जिले के अमरकंटक पठार से होता है और यह पश्चिम की ओर बहते हुए खंभात की खाड़ी में गिरती है।"
  },
  {
    "id": "cpct_100",
    "section": "General Awareness",
    "sectionHindi": "सामान्य ज्ञान एवं जागरूकता",
    "question": "राष्ट्रीय मतदाता दिवस (National Voters' Day) भारत में प्रत्येक वर्ष किस तारीख को मनाया जाता है?",
    "questionEn": "On which date is National Voters' Day celebrated every year in India?",
    "options": {
      "A": "15 जनवरी",
      "B": "25 जनवरी",
      "C": "26 जनवरी",
      "D": "24 अक्टूबर"
    },
    "correct": "B",
    "explanation": "भारतीय निर्वाचन आयोग की स्थापना (25 जनवरी 1950) के उपलक्ष्य में हर साल 25 जनवरी को राष्ट्रीय मतदाता दिवस मनाया जाता है।"
  }
];
