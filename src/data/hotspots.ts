import { Hotspot } from '../types';

export const SAMPLE_HOTSPOTS: Hotspot[] = [
  {
    id: 'civic-centre',
    x: 48,
    y: 44,
    zoneType: 'low-lying',
    riskByScenario: {
      low: 'low',
      medium: 'moderate',
      high: 'high',
    },
    names: {
      en: 'Demo Area: Civic Centre Junction',
      hi: 'डेमो क्षेत्र: सिविक सेंटर जंक्शन',
      mr: 'डेमो क्षेत्र: सिव्हिक सेंटर जंक्शन',
      ur: 'ڈیمو علاقہ: سِوک سینٹر جنکشن',
    },
    explanations: {
      en: {
        low: 'Simulated light rain shows minor roadside puddling near older curb drains.',
        medium: 'Simulated medium rain indicates surface runoff collecting along the lower intersection.',
        high: 'Simulated heavy rain models significant waterlogging across the low-lying junction.',
      },
      hi: {
        low: 'सिम्युलेटेड हल्की बारिश में पुराने नालों के पास हल्का जलभराव दिखता है।',
        medium: 'सिम्युलेटेड मध्यम बारिश में निचले चौराहे पर पानी जमा होने की संभावना दिखती है।',
        high: 'सिम्युलेटेड भारी बारिश में इस निचले जंक्शन पर अधिक जलभराव का मॉडल दिखता है।',
      },
      mr: {
        low: 'सिम्युलेटेड हलक्या पावसामुळे जुन्या गटारांजवळ किरकोळ पाणी साचलेले दिसते.',
        medium: 'सिम्युलेटेड मध्यम पावसामुळे सखल चौकात पाणी साचण्याची शक्यता दिसते.',
        high: 'सिम्युलेटेड मुसळधार पावसामुळे या सखल भागात मोठ्या प्रमाणात पाणी साचण्याचे मॉडेल दिसते.',
      },
      ur: {
        low: 'سمولیٹڈ ہلکی بارش میں پرانی نالیوں کے قریب معمولی پانی جمع ہوتا دکھایا گیا ہے۔',
        medium: 'سمولیٹڈ درمیانی بارش میں نشیبی چوراہے پر پانی جمع ہونے کا امکان دکھایا گیا ہے۔',
        high: 'سمولیٹڈ تیز بارش میں اس نشیبی جنکشن پر زیادہ پانی جمع ہونے کا ماڈل دکھایا گیا ہے۔',
      },
    },
    tips: {
      en: [
        'Use elevated footpaths and avoid stepping into murky puddles.',
        'Check alternate inner-lane routes before commuting.',
      ],
      hi: [
        'ऊँचे फुटपाथ का उपयोग करें और गंदे पानी में कदम रखने से बचें।',
        'यात्रा से पहले वैकल्पिक मार्गों की जांच करें।',
      ],
      mr: [
        'उंच पदपथाचा वापर करा आणि साचलेल्या पाण्यात चालणे टाळा.',
        'प्रवासापूर्वी पर्यायी मार्गांची तपासणी करा.',
      ],
      ur: [
        'بلند فٹ پاتھ استعمال کریں اور گہرے یا گدلے پانی میں قدم رکھنے سے بچیں۔',
        'سفر سے پہلے متبادل راستوں کا جائزہ لیں۔',
      ],
    },
    routesToReview: {
      en: 'Sample Route A: Civic Centre → Malviya Chowk',
      hi: 'सैंपल मार्ग A: सिविक सेंटर → मालवीय चौक',
      mr: 'नमुना मार्ग A: सिव्हिक सेंटर → मालवीय चौक',
      ur: 'نمونہ راستہ A: سِوک سینٹر ← مالویہ چوک',
    },
  },
  {
    id: 'wright-town',
    x: 33,
    y: 56,
    zoneType: 'drainage',
    riskByScenario: {
      low: 'low',
      medium: 'moderate',
      high: 'high',
    },
    names: {
      en: 'Demo Area: Wright Town Drain Corridor',
      hi: 'डेमो क्षेत्र: राइट टाउन ड्रेन कॉरिडोर',
      mr: 'डेमो क्षेत्र: राईट टाऊन ड्रेन कॉरिडॉर',
      ur: 'ڈیمو علاقہ: رائٹ ٹاؤن ڈرین کوریڈور',
    },
    explanations: {
      en: {
        low: 'Simulated light rain shows normal flow with minor leaf-litter accumulation.',
        medium: 'Simulated medium rain models slower drainage near covered chamber grates.',
        high: 'Simulated heavy rain indicates overflow risk near submerged drainage chambers.',
      },
      hi: {
        low: 'सिम्युलेटेड हल्की बारिश में सामान्य प्रवाह और पत्तियों का हल्का जमाव दिखता है।',
        medium: 'सिम्युलेटेड मध्यम बारिश में ढके हुए चैंबर के पास धीमी निकासी दिखती है।',
        high: 'सिम्युलेटेड भारी बारिश में डूबे हुए नालों के पास ओवरफ्लो का जोखिम दिखता है।',
      },
      mr: {
        low: 'सिम्युलेटेड हलक्या पावसात पाण्याचा निचरा सामान्य दिसतो.',
        medium: 'सिम्युलेटेड मध्यम पावसात गटारांच्या झाकणांजवळ निचरा मंदावलेला दिसतो.',
        high: 'सिम्युलेटेड मुसळधार पावसात तुंबलेल्या गटारांमुळे पाणी रस्त्यावर येण्याचा धोका दिसतो.',
      },
      ur: {
        low: 'سمولیٹڈ ہلکی بارش میں پانی کا بہاؤ معمول کے مطابق دکھایا گیا ہے۔',
        medium: 'سمولیٹڈ درمیانی بارش میں ڈھکے ہوئے چیمبرز کے قریب نکاسی سست دکھائی گئی ہے۔',
        high: 'سمولیٹڈ تیز بارش میں ڈوبی ہوئی نالیوں کے قریب پانی ابلنے کا خطرہ دکھایا گیا ہے۔',
      },
    },
    tips: {
      en: [
        'Stay well clear of submerged drain covers and roadside grates.',
        'Watch for cyclists and two-wheelers braking on wet asphalt.',
      ],
      hi: [
        'डूबे हुए नाले के ढक्कनों और सड़क किनारे की जालियों से दूर रहें।',
        'गीली सड़क पर दोपहिया वाहनों से सुरक्षित दूरी बनाए रखें।',
      ],
      mr: [
        'पाण्याखाली गेलेल्या गटारांच्या झाकणांपासून दूर राहा.',
        'ओल्या रस्त्यावर दुचाकी वाहनांपासून सुरक्षित अंतर ठेवा.',
      ],
      ur: [
        'پانی میں ڈوبے ہوئے مین ہولز اور نالیوں کے ڈھکنوں سے دور رہیں۔',
        'گیلی سڑک پر دو پہیہ گاڑیوں سے محفوظ فاصلہ رکھیں۔',
      ],
    },
    routesToReview: {
      en: 'Sample Route B: Wright Town → Napier Town',
      hi: 'सैंपल मार्ग B: राइट टाउन → नेपियर टाउन',
      mr: 'नमुना मार्ग B: राईट टाऊन → नेपियर टाऊन',
      ur: 'نمونہ راستہ B: رائٹ ٹاؤن ← نیپیئر ٹاؤن',
    },
  },
  {
    id: 'russell-chowk',
    x: 60,
    y: 52,
    zoneType: 'underpass',
    riskByScenario: {
      low: 'moderate',
      medium: 'high',
      high: 'high',
    },
    names: {
      en: 'Demo Area: Russell Chowk Underpass',
      hi: 'डेमो क्षेत्र: रसल चौक अंडरपास',
      mr: 'डेमो क्षेत्र: रसेल चौक अंडरपास',
      ur: 'ڈیمو علاقہ: رسل چوک انڈر پاس',
    },
    explanations: {
      en: {
        low: 'Simulated light rain still collects in the dipped underpass approaches.',
        medium: 'Simulated medium rain models rapid pooling at the lowest dip.',
        high: 'Simulated heavy rain indicates deep standing water; avoid this sample underpass.',
      },
      hi: {
        low: 'सिम्युलेटेड हल्की बारिश में भी अंडरपास के निचले हिस्से में पानी जमा हो सकता है।',
        medium: 'सिम्युलेटेड मध्यम बारिश में निचले हिस्से में तेजी से पानी भरने का मॉडल है।',
        high: 'सिम्युलेटेड भारी बारिश में गहरा पानी जमा होने का संकेत है; इस मार्ग से बचें।',
      },
      mr: {
        low: 'सिम्युलेटेड हलक्या पावसातही अंडरपासच्या खोलगट भागात पाणी साचू शकते.',
        medium: 'सिम्युलेटेड मध्यम पावसात वेगाने पाणी साचण्याचे मॉडेल दिसते.',
        high: 'सिम्युलेटेड मुसळधार पावसात खोल पाणी साचण्याचा अंदाज आहे; हा मार्ग टाळा.',
      },
      ur: {
        low: 'سمولیٹڈ ہلکی بارش میں بھی انڈر پاس کے نشیبی حصے میں پانی جمع ہو سکتا ہے۔',
        medium: 'سمولیٹڈ درمیانی بارش میں نشیبی حصے میں تیزی سے پانی جمع ہونے کا ماڈل ہے۔',
        high: 'سمولیٹڈ تیز بارش میں گہرا پانی جمع ہونے کا امکان ہے؛ اس راستے سے بچیں۔',
      },
    },
    tips: {
      en: [
        'Never drive or walk into an underpass with standing water.',
        'Use the upper flyover or parallel surface road instead.',
      ],
      hi: [
        'पानी भरे अंडरपास में कभी भी पैदल या वाहन से प्रवेश न करें।',
        'इसके बजाय ऊपरी फ्लाईओवर या समानांतर सड़क का उपयोग करें।',
      ],
      mr: [
        'पाणी साचलेल्या अंडरपासमध्ये कधीही वाहन किंवा पायी जाऊ नका.',
        'त्याऐवजी उड्डाणपूल किंवा समांतर रस्त्याचा वापर करा.',
      ],
      ur: [
        'پانی بھرے انڈر پاس میں کبھی پیدل یا گاڑی لے کر داخل نہ ہوں۔',
        'اس کے بجائے اوپری فلائی اوور یا متوازی سڑک استعمال کریں۔',
      ],
    },
    routesToReview: {
      en: 'Sample Route C: Russell Chowk Underpass',
      hi: 'सैंपल मार्ग C: रसल चौक अंडरपास',
      mr: 'नमुना मार्ग C: रसेल चौक अंडरपास',
      ur: 'نمونہ راستہ C: رسل چوک انڈر پاس',
    },
  },
  {
    id: 'gorakhpur',
    x: 24,
    y: 72,
    zoneType: 'junction',
    riskByScenario: {
      low: 'low',
      medium: 'low',
      high: 'moderate',
    },
    names: {
      en: 'Demo Area: Gorakhpur Market Road',
      hi: 'डेमो क्षेत्र: गोरखपुर मार्केट रोड',
      mr: 'डेमो क्षेत्र: गोरखपूर मार्केट रोड',
      ur: 'ڈیمو علاقہ: گورکھپور مارکیٹ روڈ',
    },
    explanations: {
      en: {
        low: 'Simulated light rain drains steadily along the main market slope.',
        medium: 'Simulated medium rain shows minor curb-side puddles near shop fronts.',
        high: 'Simulated heavy rain models moderate waterlogging during peak runoff.',
      },
      hi: {
        low: 'सिम्युलेटेड हल्की बारिश मुख्य बाजार की ढलान से आसानी से निकल जाती है।',
        medium: 'सिम्युलेटेड मध्यम बारिश में दुकानों के पास हल्का पानी दिखता है।',
        high: 'सिम्युलेटेड भारी बारिश में अधिक बहाव के समय मध्यम जलभराव दिखता है।',
      },
      mr: {
        low: 'सिम्युलेटेड हलक्या पावसात मुख्य बाजारपेठेच्या उतारावरून पाणी वाहून जाते.',
        medium: 'सिम्युलेटेड मध्यम पावसात दुकानांजवळ किरकोळ पाणी साचते.',
        high: 'सिम्युलेटेड मुसळधार पावसात मध्यम स्वरूपाचे पाणी साचण्याचे मॉडेल दिसते.',
      },
      ur: {
        low: 'سمولیٹڈ ہلکی بارش مرکزی بازار کی ڈھلوان سے آسانی سے بہہ جاتی ہے۔',
        medium: 'سمولیٹڈ درمیانی بارش میں دکانوں کے قریب معمولی پانی دکھائی دیتا ہے۔',
        high: 'سمولیٹڈ تیز بارش میں درمیانے درجے کا پانی جمع ہونے کا ماڈل ہے۔',
      },
    },
    tips: {
      en: [
        'Wear slip-resistant footwear on wet market pavements.',
        'Keep emergency contacts and a small flashlight handy.',
      ],
      hi: [
        'गीले बाजार के रास्तों पर फिसलन-रोधी जूते पहनें।',
        'आपातकालीन नंबर और छोटा टॉर्च साथ रखें।',
      ],
      mr: [
        'ओल्या बाजारपेठेत घसरणार नाहीत अशी पादत्राणे वापरा.',
        'आपत्कालीन संपर्क आणि छोटा टॉर्च सोबत ठेवा.',
      ],
      ur: [
        'گیلے بازار کے راستوں پر پھسلن سے بچاؤ والے جوتے پہنیں۔',
        'ہنگامی رابطے اور چھوٹی ٹارچ ساتھ رکھیں۔',
      ],
    },
    routesToReview: {
      en: 'Sample Route D: Gorakhpur → Shastri Bridge',
      hi: 'सैंपल मार्ग D: गोरखपुर → शास्त्री ब्रिज',
      mr: 'नमुना मार्ग D: गोरखपूर → शास्त्री ब्रिज',
      ur: 'نمونہ راستہ D: گورکھپور ← شاستری برج',
    },
  },
  {
    id: 'adhartal',
    x: 72,
    y: 26,
    zoneType: 'drainage',
    riskByScenario: {
      low: 'low',
      medium: 'moderate',
      high: 'high',
    },
    names: {
      en: 'Demo Area: Adhartal Culvert',
      hi: 'डेमो क्षेत्र: अधारताल पुलिया',
      mr: 'डेमो क्षेत्र: अधारताल कल्व्हर्ट',
      ur: 'ڈیمو علاقہ: ادھارتال کلورٹ',
    },
    explanations: {
      en: {
        low: 'Simulated light rain passes through the culvert without obstruction.',
        medium: 'Simulated medium rain models rising water near the culvert mouth.',
        high: 'Simulated heavy rain indicates potential spillover across the approach road.',
      },
      hi: {
        low: 'सिम्युलेटेड हल्की बारिश पुलिया से बिना रुकावट निकल जाती है।',
        medium: 'सिम्युलेटेड मध्यम बारिश में पुलिया के मुहाने पर जलस्तर बढ़ता दिखता है।',
        high: 'सिम्युलेटेड भारी बारिश में सड़क पर पानी फैलने की संभावना दिखती है।',
      },
      mr: {
        low: 'सिम्युलेटेड हलक्या पावसात कल्व्हर्टमधून पाणी सुरळीत वाहते.',
        medium: 'सिम्युलेटेड मध्यम पावसात कल्व्हर्टजवळ पाण्याची पातळी वाढलेली दिसते.',
        high: 'सिम्युलेटेड मुसळधार पावसात रस्त्यावर पाणी येण्याची शक्यता दिसते.',
      },
      ur: {
        low: 'سمولیٹڈ ہلکی بارش پلیا سے بغیر رکاوٹ گزر جاتی ہے۔',
        medium: 'سمولیٹڈ درمیانی بارش میں پلیا کے دہانے پر پانی کی سطح بڑھتی دکھائی گئی ہے۔',
        high: 'سمولیٹڈ تیز بارش میں سڑک پر پانی پھیلنے کا امکان دکھایا گیا ہے۔',
      },
    },
    tips: {
      en: [
        'Do not attempt to cross flowing water over a culvert.',
        'Wait for water levels to recede or take the main highway.',
      ],
      hi: [
        'पुलिया के ऊपर बहते पानी को पार करने की कोशिश न करें।',
        'जलस्तर कम होने की प्रतीक्षा करें या मुख्य मार्ग अपनाएं।',
      ],
      mr: [
        'कल्व्हर्टवरून वाहणारे पाणी ओलांडण्याचा प्रयत्न करू नका.',
        'पाणी ओसरण्याची वाट पहा किंवा मुख्य महामार्गाचा वापर करा.',
      ],
      ur: [
        'پلیا کے اوپر بہتے ہوئے پانی کو پار کرنے کی کوشش نہ کریں۔',
        'پانی کم ہونے کا انتظار کریں یا مرکزی شاہراہ استعمال کریں۔',
      ],
    },
    routesToReview: {
      en: 'Sample Route E: Adhartal → Damoh Naka',
      hi: 'सैंपल मार्ग E: अधारताल → दमोह नाका',
      mr: 'नमुना मार्ग E: अधारताल → दमोह नाका',
      ur: 'نمونہ راستہ E: ادھارتال ← دموہ ناکہ',
    },
  },
  {
    id: 'vijay-nagar',
    x: 28,
    y: 30,
    zoneType: 'junction',
    riskByScenario: {
      low: 'low',
      medium: 'low',
      high: 'low',
    },
    names: {
      en: 'Demo Area: Vijay Nagar Sector C',
      hi: 'डेमो क्षेत्र: विजय नगर सेक्टर C',
      mr: 'डेमो क्षेत्र: विजय नगर सेक्टर C',
      ur: 'ڈیمو علاقہ: وجے نگر سیکٹر C',
    },
    explanations: {
      en: {
        low: 'Simulated light rain drains quickly on higher ground.',
        medium: 'Simulated medium rain shows minimal pooling with clear visibility.',
        high: 'Simulated heavy rain remains comparatively low-risk on this elevated sector.',
      },
      hi: {
        low: 'सिम्युलेटेड हल्की बारिश ऊँचे क्षेत्र में जल्दी निकल जाती है।',
        medium: 'सिम्युलेटेड मध्यम बारिश में न्यूनतम जलजमाव दिखता है।',
        high: 'सिम्युलेटेड भारी बारिश में भी यह ऊँचा क्षेत्र अपेक्षाकृत कम जोखिम वाला है।',
      },
      mr: {
        low: 'सिम्युलेटेड हलक्या पावसात उंचावरील भागात पाणी लगेच वाहून जाते.',
        medium: 'सिम्युलेटेड मध्यम पावसात येथे अत्यल्प पाणी साचते.',
        high: 'सिम्युलेटेड मुसळधार पावसातही हा उंचावरील भाग तुलनेने कमी धोक्याचा आहे.',
      },
      ur: {
        low: 'سمولیٹڈ ہلکی بارش بلند علاقے میں جلدی بہہ جاتی ہے۔',
        medium: 'سمولیٹڈ درمیانی بارش میں کم سے کم پانی جمع ہوتا ہے۔',
        high: 'سمولیٹڈ تیز بارش میں بھی یہ بلند علاقہ نسبتاً کم خطرے والا ہے۔',
      },
    },
    tips: {
      en: [
        'Keep storm drains near your home clear of plastic and leaves.',
        'Check on elderly neighbors during heavy downpours.',
      ],
      hi: [
        'अपने घर के पास की नालियों को प्लास्टिक और पत्तियों से साफ रखें।',
        'तेज बारिश के दौरान बुजुर्ग पड़ोसियों का हालचाल पूछें।',
      ],
      mr: [
        'घराजवळील गटारे प्लास्टिक आणि पानांपासून स्वच्छ ठेवा.',
        'मुसळधार पावसात ज्येष्ठ शेजाऱ्यांची चौकशी करा.',
      ],
      ur: [
        'اپنے گھر کے قریب نالیوں کو پلاسٹک اور پتوں سے صاف رکھیں۔',
        'تیز بارش کے دوران بزرگ پڑوسیوں کی خیریت دریافت کریں۔',
      ],
    },
    routesToReview: {
      en: 'Sample Route F: Vijay Nagar → MR-4 Road',
      hi: 'सैंपल मार्ग F: विजय नगर → MR-4 रोड',
      mr: 'नमुना मार्ग F: विजय नगर → MR-4 रोड',
      ur: 'نمونہ راستہ F: وجے نگر ← MR-4 روڈ',
    },
  },
];
