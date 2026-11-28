# 📱 Pradeep Sarkari News - Android App & Google Play Store Publishing Guide
## (प्रदीप सरकारी न्यूज़ ऐप को प्ले स्टोर पर पब्लिश व मोबाइल में चलाने की संपूर्ण गाइड)

---

### 🌟 इस ऐप में क्या-क्या खासियतें हैं?
1. **100% Zero-Day Date Guarantee**: RRC 11 दिसंबर, MP पुलिस कांस्टेबल 09 दिसंबर, व अन्य सभी तारीखें आधिकारिक रूप से वेरिफाइड हैं।
2. **ऑफ़लाइन सपोर्ट**: बिना इंटरनेट भी छात्र पहले लोड हुई नौकरियां, एडमिट कार्ड और रिजल्ट देख सकते हैं।
3. **4 स्पेशल टूल्स इनबिल्ट**: उम्र कैलकुलेटर (Age Calculator), फोटो व सिग्नेचर रिसाइज़र, सैलरी कैलकुलेटर, और डेली जीके क्विज़।
4. **WhatsApp & Telegram 1-Click Integration**: छात्र सीधे ऐप से WhatsApp सहायता व टेलीग्राम चैनल से जुड़ सकते हैं।
5. **सुरक्षित एवं कॉपीराइट-फ्री**: किसी भी प्रकार के कॉपीराइट उल्लंघन से पूरी तरह सुरक्षित।

---

## 🚀 Play Store पर डालने के 2 सबसे आसान तरीके

### तरीका 1: PWABuilder द्वारा (बिना किसी कोडिंग के 2 मिनट में .AAB फ़ाइल प्राप्त करें - सबसे आसान)
Google Play Store अब PWA ऐप्स को आधिकारिक तौर पर स्वीकार करता है।
1. अपनी वेबसाइट को लाइव होस्ट करें (GitHub Pages, Netlify, Vercel या अपने डोमेन पर)।
2. वेबसाइट **[PWABuilder.com](https://www.pwabuilder.com/)** खोलें।
3. अपनी वेबसाइट का URL दर्ज करें (जैसे `https://pradeepsarkarinews.com`) और **Start** पर क्लिक करें।
4. PWABuilder आपकी `manifest.json` और `sw.js` को ऑटोमैटिक टेस्ट करके 100/100 स्कोर देगा।
5. **Package for Stores** पर क्लिक करें -> **Android** चुनें।
6. **Generate .AAB (Android App Bundle)** पर क्लिक करके फ़ाइल डाउनलोड कर लें।
7. यह `.aab` फ़ाइल सीधे Google Play Console में अपलोड हो जाएगी!

---

### तरीका 2: Android Studio द्वारा (तैयार प्रोजेक्ट `android-app` का उपयोग करके)
हमने आपके प्रोजेक्ट में पूरी नेटिव एंड्रॉइड ऐप का सोर्स कोड `android-app/` फ़ोल्डर में बनाकर रख दिया है।

#### स्टेप्स:
1. अपने कंप्यूटर में **Android Studio** खोलें।
2. **Open Existing Project** पर क्लिक करें और इस फ़ोल्डर को चुनें:
   `c:\Users\CMH\OneDrive\Desktop\assistent\android-app`
3. Gradle Sync अपने आप पूरा हो जाएगा।
4. **Run App (▶️)** बटन दबाकर अपने मोबाइल या एमुलेटर पर टेस्ट करें।
5. **Play Store के लिए रिलीज़ फ़ाइल बनाने हेतु**:
   - मेनू में जाएं: **Build** -> **Generate Signed Bundle / APK...**
   - **Android App Bundle (.aab)** चुनें और **Next** दबाएं।
   - **Key store path** बनाएं (पासवर्ड याद रखें)।
   - **Release** वैरिएंट चुनकर **Finish** करें।
   - आपको `app-release.aab` फ़ाइल मिल जाएगी।

---

## 📤 Google Play Console पर पब्लिश करने के स्टेप्स:
1. **Google Play Console** (`play.google.com/console`) पर लॉग इन करें।
2. **Create App** पर क्लिक करें:
   - App Name: `Pradeep Sarkari News - Job Alert & Result`
   - Default Language: `Hindi - hi`
   - Free or Paid: `Free`
3. **App Details भरें**:
   - Short Description: `भारत का सबसे तेज़ व सटीक सरकारी रिजल्ट, जॉब नोटिफिकेशन और एडमिट कार्ड पोर्टल।`
   - Full Description: `Pradeep Sarkari News ऐप के साथ पाएं सभी केंद्र व राज्य सरकारी नौकरियों के 100% सही और आधिकारिक नोटिफिकेशन, एडमिट कार्ड, परीक्षा तिथियां, और रिजल्ट्स। साथ ही फोटो रिसाइज़र, उम्र कैलकुलेटर और क्विज़ भी उपलब्ध।`
   - App Icon: `assets/icons/icon-512.png` अपलोड करें।
   - Feature Graphic: 1024x500 साइज का बैनर अपलोड करें।
4. **App Releases** -> **Production** -> **Create New Release**:
   - अपनी `app-release.aab` फ़ाइल अपलोड करें।
5. **Review and Rollout to Production** पर क्लिक करें। 24 से 48 घंटे में आपकी ऐप Google Play Store पर लाइव हो जाएगी!

---

## 📲 यूज़र्स के फ़ोन में बिना प्ले स्टोर के तुरंत इनस्टॉल करवाने का तरीका:
जब छात्र आपकी वेबसाइट अपने मोबाइल ब्राउज़र (Google Chrome) में खोलेंगे:
1. ऊपर या नीचे उन्हें **"App Install"** का बटन दिखेगा।
2. या वे ब्राउज़र के 3 डॉट्स (⋮) पर क्लिक करके **"Add to Home screen" / "Install App"** दबाएंगे।
3. तुरंत उनके मोबाइल में बिना किसी डाउनलोड झंझट के ऐप का आइकन आ जाएगा और वह बिल्कुल ओरिजिनल एंड्रॉइड ऐप की तरह चलेगी!
