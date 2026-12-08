import { Language } from '../types';

export interface TranslationContent {
  nav: {
    brand: string;
    home: string;
    howItWorks: string;
    riskMap: string;
    assistant: string;
    safetyGuide: string;
    about: string;
    exploreCta: string;
    switchToDark: string;
    switchToLight: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    primaryBtn: string;
    secondaryBtn: string;
    badge: string;
  };
  story: {
    scene1Label: string;
    scene1Headline: string;
    scene1Body: string;
    scene2Label: string;
    scene2Headline: string;
    scene2Body: string;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    steps: Array<{
      num: string;
      title: string;
      desc: string;
    }>;
    cta: string;
  };
  map: {
    eyebrow: string;
    heading: string;
    demoBanner: string;
    scenarioLabel: string;
    scenarios: {
      low: string;
      medium: string;
      high: string;
    };
    filterLabel: string;
    filters: {
      all: string;
      low: string;
      moderate: string;
      high: string;
    };
    riskLabels: {
      low: string;
      moderate: string;
      high: string;
    };
    resetBtn: string;
    legendTitle: string;
    illustrativeNote: string;
    summaryTitle: string;
    summaryHotspots: string;
    summaryAreasToCheck: string;
    summaryRoutesToReview: string;
    summaryIllustrative: string;
    detailTitle: string;
    detailRiskLabel: string;
    detailRouteLabel: string;
    detailTipsLabel: string;
    affectedRoutesTitle: string;
    noHotspotsMatch: string;
  };
  assistant: {
    eyebrow: string;
    heading: string;
    badge: string;
    areaLabel: string;
    scenarioLabel: string;
    quickLabel: string;
    quickQuestions: {
      watchOut: string;
      prepare: string;
      higherRisk: string;
    };
    inputPlaceholder: string;
    submitBtn: string;
    basedOnPrefix: string;
    scenarioWord: string;
    areaWord: string;
    officialReminder: string;
    outOfScope: string;
    emptyInputError: string;
    safetyStepsTitle: string;
  };
  safety: {
    eyebrow: string;
    heading: string;
    disclaimer: string;
    urgentNote: string;
    cards: Array<{
      phase: string;
      title: string;
      items: string[];
    }>;
  };
  directory: {
    eyebrow: string;
    heading: string;
    note: string;
    placeholderTag: string;
    categories: Array<{
      title: string;
      desc: string;
      contactPlaceholder: string;
    }>;
  };
  report: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    typeLabel: string;
    types: {
      waterlogging: string;
      blocked_drain: string;
      submerged_hazard: string;
      other: string;
    };
    areaLabel: string;
    areaPlaceholder: string;
    descLabel: string;
    descPlaceholder: string;
    photoLabel: string;
    photoHint: string;
    submitBtn: string;
    clearBtn: string;
    savedBanner: string;
    recentTitle: string;
    emptyList: string;
    validationArea: string;
    validationDesc: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    points: string[];
  };
  footer: {
    tagline: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    nav: {
      brand: 'Project Monsoon Shield',
      home: 'Home',
      howItWorks: 'How It Works',
      riskMap: 'Risk Map',
      assistant: 'Ask the Assistant',
      safetyGuide: 'Safety Guide',
      about: 'About',
      exploreCta: 'Explore Risk Map',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'MONSOON READINESS · JABALPUR',
      headline: 'Know the risk. Prepare before the rain.',
      supporting:
        'Explore a demonstration of local waterlogging risks and practical steps that can help people prepare for monsoon conditions.',
      primaryBtn: 'Explore the Risk Map',
      secondaryBtn: 'Ask the Assistant',
      badge: 'Hackathon prototype · Uses simulated data',
    },
    story: {
      scene1Label: 'SCENE 1 · WHEN THE RAIN COMES',
      scene1Headline: 'When streets flood, knowing where to look matters.',
      scene1Body:
        'Heavy rain can quickly turn low-lying streets, submerged drainage points, and underpasses into difficult routes. The sample locations in this demo illustrate how residents might preview potential trouble spots before stepping out.',
      scene2Label: 'SCENE 2 · PREPARING TOGETHER',
      scene2Headline: 'Prepared neighborhoods make safer choices.',
      scene2Body:
        'A shared view of possible hazards and simple safety guidance helps families, commuters, and neighbors plan ahead calmly during the monsoon season.',
    },
    howItWorks: {
      eyebrow: 'HOW IT WORKS',
      heading: 'Three steps to a clearer picture.',
      steps: [
        {
          num: '01',
          title: 'Explore',
          desc: 'View a sample map of possible waterlogging hotspots.',
        },
        {
          num: '02',
          title: 'Understand',
          desc: 'See how a rainfall scenario changes the demo risk levels.',
        },
        {
          num: '03',
          title: 'Prepare',
          desc: 'Review practical guidance and a sample emergency resource directory.',
        },
      ],
      cta: 'See the demo map',
    },
    map: {
      eyebrow: 'INTERACTIVE RISK MAP',
      heading: 'Jabalpur Sample Waterlogging & Drainage Demo',
      demoBanner: 'SIMULATED DEMO DATA — NOT A LIVE FORECAST.',
      scenarioLabel: 'Rainfall Scenario',
      scenarios: {
        low: 'Low Rain',
        medium: 'Medium Rain',
        high: 'Heavy Rain',
      },
      filterLabel: 'Filter by Risk',
      filters: {
        all: 'All',
        low: 'Low',
        moderate: 'Moderate',
        high: 'High',
      },
      riskLabels: {
        low: 'Low',
        moderate: 'Moderate',
        high: 'High',
      },
      resetBtn: 'Reset demo',
      legendTitle: 'Sample Risk Legend',
      illustrativeNote: 'Markers represent illustrative sample locations, not verified hazards.',
      summaryTitle: 'Demo Summary (Illustrative)',
      summaryHotspots: 'Sample hotspots',
      summaryAreasToCheck: 'Areas to check',
      summaryRoutesToReview: 'Routes to review',
      summaryIllustrative: 'All counts are simulated for this prototype.',
      detailTitle: 'Selected Sample Area',
      detailRiskLabel: 'Simulated Risk Level',
      detailRouteLabel: 'Sample Route to Review',
      detailTipsLabel: 'General Safety Suggestions',
      affectedRoutesTitle: 'Sample Routes to Review',
      noHotspotsMatch: 'No sample hotspots match the selected filter.',
    },
    assistant: {
      eyebrow: 'MONSOON PREPAREDNESS ASSISTANT',
      heading: 'Ask Monsoon Shield',
      badge: 'AI-style demo assistant · Uses simulated data, not live forecasts.',
      areaLabel: 'Sample Neighborhood',
      scenarioLabel: 'Rainfall Scenario',
      quickLabel: 'Quick Questions',
      quickQuestions: {
        watchOut: 'What should I watch out for?',
        prepare: 'How can I prepare?',
        higherRisk: 'Which sample areas show higher risk?',
      },
      inputPlaceholder: 'Ask about this sample area, routes, or monsoon prep...',
      submitBtn: 'Ask',
      basedOnPrefix: 'Based on:',
      scenarioWord: 'scenario',
      areaWord: 'Sample area:',
      officialReminder:
        'Reminder: Always check official weather updates and local authority instructions for real conditions.',
      outOfScope:
        'I can only answer questions about the simulated Jabalpur demo map, rainfall scenarios, and general monsoon preparedness.',
      emptyInputError: 'Please enter a short question or choose a quick question above.',
      safetyStepsTitle: 'Practical Safety Steps',
    },
    safety: {
      eyebrow: 'SAFETY GUIDE',
      heading: 'Practical steps before, during, and after heavy rain.',
      disclaimer:
        'This guide provides general preparedness information only — not emergency dispatch or personalized advice.',
      urgentNote:
        'In urgent danger, contact local emergency services or follow official local authority instructions.',
      cards: [
        {
          phase: 'BEFORE',
          title: 'Plan ahead',
          items: [
            'Check weather updates from trusted official sources before traveling.',
            'Plan a safer alternate route that avoids low-lying underpasses.',
            'Keep a charged phone, power bank, and small flashlight ready.',
          ],
        },
        {
          phase: 'DURING',
          title: 'Stay safe on the move',
          items: [
            'Avoid walking or driving through floodwater of unknown depth.',
            'Stay away from open drains, submerged chambers, and fast runoff.',
            'Allow extra braking distance on wet roads and watch for fallen branches.',
          ],
        },
        {
          phase: 'AFTER',
          title: 'Check surroundings carefully',
          items: [
            'Avoid touching fallen wires, wet electrical poles, or unknown water.',
            'Follow local authorities’ instructions before returning to flooded streets.',
            'Boil or verify drinking water safety if local supply is disrupted.',
          ],
        },
      ],
    },
    directory: {
      eyebrow: 'EMERGENCY RESOURCE DIRECTORY',
      heading: 'Sample Resource Categories',
      note: 'Rely on official government and municipal sources for current, verified contact details.',
      placeholderTag: 'Add verified local contact',
      categories: [
        {
          title: 'Local Emergency Services',
          desc: 'Police, fire, and medical response for urgent situations.',
          contactPlaceholder: 'Add verified local contact',
        },
        {
          title: 'Municipal Information',
          desc: 'Jabalpur civic helpline for drainage and road updates.',
          contactPlaceholder: 'Add verified local contact',
        },
        {
          title: 'Nearby Shelters or Relief Centers',
          desc: 'Designated community halls or schools during severe rain.',
          contactPlaceholder: 'Add verified local contact',
        },
        {
          title: 'Official Weather Updates',
          desc: 'India Meteorological Department (IMD) & state disaster advisories.',
          contactPlaceholder: 'Add verified local contact',
        },
      ],
    },
    report: {
      eyebrow: 'COMMUNITY REPORTING DEMO',
      heading: 'Log a Demo Waterlogging Observation',
      subtitle:
        'Test how residents could share local observations. Do not enter personal details.',
      typeLabel: 'Observation Type',
      types: {
        waterlogging: 'Waterlogging',
        blocked_drain: 'Blocked drain',
        submerged_hazard: 'Submerged hazard',
        other: 'Other',
      },
      areaLabel: 'Area Name or Neighborhood',
      areaPlaceholder: 'e.g., Wright Town, Civic Centre',
      descLabel: 'Short Description',
      descPlaceholder: 'Briefly describe the sample observation...',
      photoLabel: 'Optional Photo Selector',
      photoHint: 'Stored locally in browser only',
      submitBtn: 'Submit Demo Observation',
      clearBtn: 'Clear demo reports',
      savedBanner: 'Saved to this demo only — not sent to authorities.',
      recentTitle: 'Recent Demo Observations (Local Only)',
      emptyList: 'No demo observations logged yet.',
      validationArea: 'Please enter an area name or neighborhood.',
      validationDesc: 'Please enter a short description.',
    },
    about: {
      eyebrow: 'ABOUT THIS DEMO',
      heading: 'Transparent, simulated civic-tech prototype.',
      points: [
        'This project demonstrates how a local monsoon preparedness dashboard could work for Jabalpur residents.',
        'All risk markers, rainfall scenarios, summary counts, assistant responses, and community reports are simulated.',
        'Project Monsoon Shield is not an official Jabalpur municipal service and does not issue real alerts.',
        'Always check trusted official weather forecasts and local authority instructions.',
      ],
    },
    footer: {
      tagline: 'Hackathon prototype · Simulated data · Not an official alert service',
      copyright: '© 2026 Project Monsoon Shield',
    },
  },
  hi: {
    nav: {
      brand: 'प्रोजेक्ट मॉनसून शील्ड',
      home: 'होम',
      howItWorks: 'यह कैसे काम करता है',
      riskMap: 'जोखिम मानचित्र',
      assistant: 'सहायक से पूछें',
      safetyGuide: 'सुरक्षा गाइड',
      about: 'परिचय',
      exploreCta: 'जोखिम मानचित्र देखें',
      switchToDark: 'डार्क मोड पर स्विच करें',
      switchToLight: 'लाइट मोड पर स्विच करें',
      menuOpen: 'नेविगेशन मेनू खोलें',
      menuClose: 'नेविगेशन मेनू बंद करें',
    },
    hero: {
      eyebrow: 'मॉनसून तैयारी · जबलपुर',
      headline: 'जोखिम को जानें। बारिश से पहले तैयार रहें।',
      supporting:
        'स्थानीय जलभराव जोखिमों और मॉनसून की स्थिति के लिए व्यावहारिक तैयारी के कदमों का एक डेमो देखें।',
      primaryBtn: 'जोखिम मानचित्र देखें',
      secondaryBtn: 'सहायक से पूछें',
      badge: 'हैकथॉन प्रोटोटाइप · सिम्युलेटेड डेटा का उपयोग',
    },
    story: {
      scene1Label: 'दृश्य 1 · जब बारिश आती है',
      scene1Headline: 'जब सड़कों पर पानी भरता है, तो सही जानकारी मायने रखती है।',
      scene1Body:
        'तेज बारिश निचली सड़कों, डूबे हुए नालों और अंडरपास को कठिन बना सकती है। इस डेमो के सैंपल स्थान दिखाते हैं कि नागरिक बाहर निकलने से पहले संभावित जोखिम कैसे देख सकते हैं।',
      scene2Label: 'दृश्य 2 · साथ मिलकर तैयारी',
      scene2Headline: 'तैयार मोहल्ले सुरक्षित निर्णय लेते हैं।',
      scene2Body:
        'संभावित खतरों और सरल सुरक्षा जानकारी की साझा समझ परिवारों और पड़ोसियों को मॉनसून के दौरान शांत और सुरक्षित योजना बनाने में मदद करती है।',
    },
    howItWorks: {
      eyebrow: 'यह कैसे काम करता है',
      heading: 'स्पष्ट तस्वीर के तीन सरल कदम।',
      steps: [
        {
          num: '01',
          title: 'देखें',
          desc: 'संभावित जलभराव वाले सैंपल स्थानों का मानचित्र देखें।',
        },
        {
          num: '02',
          title: 'समझें',
          desc: 'देखें कि बारिश का परिदृश्य डेमो जोखिम स्तरों को कैसे बदलता है।',
        },
        {
          num: '03',
          title: 'तैयार रहें',
          desc: 'व्यावहारिक सुरक्षा दिशानिर्देश और सैंपल आपातकालीन निर्देशिका देखें।',
        },
      ],
      cta: 'डेमो मानचित्र देखें',
    },
    map: {
      eyebrow: 'इंटरैक्टिव जोखिम मानचित्र',
      heading: 'जबलपुर सैंपल जलभराव और ड्रेनेज डेमो',
      demoBanner: 'सिम्युलेटेड डेमो डेटा — यह लाइव पूर्वानुमान नहीं है।',
      scenarioLabel: 'बारिश का परिदृश्य',
      scenarios: {
        low: 'हल्की बारिश',
        medium: 'मध्यम बारिश',
        high: 'भारी बारिश',
      },
      filterLabel: 'जोखिम के अनुसार फ़िल्टर',
      filters: {
        all: 'सभी',
        low: 'कम',
        moderate: 'मध्यम',
        high: 'अधिक',
      },
      riskLabels: {
        low: 'कम',
        moderate: 'मध्यम',
        high: 'अधिक',
      },
      resetBtn: 'डेमो रीसेट करें',
      legendTitle: 'सैंपल जोखिम संकेत',
      illustrativeNote: 'मार्कर केवल उदाहरण के लिए हैं, सत्यापित खतरे नहीं।',
      summaryTitle: 'डेमो सारांश (उदाहरणात्मक)',
      summaryHotspots: 'सैंपल हॉटस्पॉट',
      summaryAreasToCheck: 'जांचने योग्य क्षेत्र',
      summaryRoutesToReview: 'समीक्षा योग्य मार्ग',
      summaryIllustrative: 'सभी संख्याएं इस प्रोटोटाइप के लिए सिम्युलेटेड हैं।',
      detailTitle: 'चयनित सैंपल क्षेत्र',
      detailRiskLabel: 'सिम्युलेटेड जोखिम स्तर',
      detailRouteLabel: 'समीक्षा के लिए सैंपल मार्ग',
      detailTipsLabel: 'सामान्य सुरक्षा सुझाव',
      affectedRoutesTitle: 'समीक्षा के लिए सैंपल मार्ग',
      noHotspotsMatch: 'चयनित फ़िल्टर से कोई सैंपल हॉटस्पॉट मेल नहीं खाता।',
    },
    assistant: {
      eyebrow: 'मॉनसून तैयारी सहायक',
      heading: 'मॉनसून शील्ड से पूछें',
      badge: 'AI-शैली डेमो सहायक · सिम्युलेटेड डेटा का उपयोग, लाइव पूर्वानुमान नहीं।',
      areaLabel: 'सैंपल मोहल्ला',
      scenarioLabel: 'बारिश का परिदृश्य',
      quickLabel: 'त्वरित प्रश्न',
      quickQuestions: {
        watchOut: 'मुझे किन बातों का ध्यान रखना चाहिए?',
        prepare: 'मैं कैसे तैयारी कर सकता हूँ?',
        higherRisk: 'किन सैंपल क्षेत्रों में अधिक जोखिम दिखता है?',
      },
      inputPlaceholder: 'इस सैंपल क्षेत्र, मार्ग या तैयारी के बारे में पूछें...',
      submitBtn: 'पूछें',
      basedOnPrefix: 'आधारित:',
      scenarioWord: 'परिदृश्य',
      areaWord: 'सैंपल क्षेत्र:',
      officialReminder:
        'स्मरण: वास्तविक स्थिति के लिए हमेशा आधिकारिक मौसम अपडेट और स्थानीय प्रशासन के निर्देश देखें।',
      outOfScope:
        'मैं केवल सिम्युलेटेड जबलपुर डेमो मानचित्र, बारिश परिदृश्यों और सामान्य मॉनसून तैयारी के बारे में ही उत्तर दे सकता हूँ।',
      emptyInputError: 'कृपया एक संक्षिप्त प्रश्न लिखें या ऊपर से कोई त्वरित प्रश्न चुनें।',
      safetyStepsTitle: 'व्यावहारिक सुरक्षा कदम',
    },
    safety: {
      eyebrow: 'सुरक्षा गाइड',
      heading: 'भारी बारिश से पहले, दौरान और बाद के व्यावहारिक कदम।',
      disclaimer:
        'यह गाइड केवल सामान्य तैयारी की जानकारी देती है — यह आपातकालीन डिस्पैच या व्यक्तिगत सलाह नहीं है।',
      urgentNote:
        'तत्काल खतरे में स्थानीय आपातकालीन सेवाओं से संपर्क करें या आधिकारिक निर्देशों का पालन करें।',
      cards: [
        {
          phase: 'पहले',
          title: 'आगे की योजना बनाएं',
          items: [
            'यात्रा से पहले विश्वसनीय आधिकारिक स्रोतों से मौसम अपडेट देखें।',
            'निचले अंडरपास से बचने वाला सुरक्षित वैकल्पिक मार्ग चुनें।',
            'चार्ज फोन, पावर बैंक और छोटा टॉर्च तैयार रखें।',
          ],
        },
        {
          phase: 'दौरान',
          title: 'सफर में सुरक्षित रहें',
          items: [
            'अज्ञात गहराई वाले बाढ़ के पानी में पैदल या वाहन से न जाएं।',
            'खुले नालों, डूबे चैंबर और तेज बहाव से दूर रहें।',
            'गीली सड़कों पर ब्रेकिंग के लिए अतिरिक्त दूरी रखें।',
          ],
        },
        {
          phase: 'बाद में',
          title: 'सावधानी से जांच करें',
          items: [
            'गिरे हुए तारों, गीले बिजली के खंभों या अज्ञात पानी को न छुएं।',
            'जलभराव वाली सड़कों पर लौटने से पहले प्रशासन के निर्देश मानें।',
            'आपूर्ति बाधित होने पर पीने के पानी को उबालकर उपयोग करें।',
          ],
        },
      ],
    },
    directory: {
      eyebrow: 'आपातकालीन संसाधन निर्देशिका',
      heading: 'सैंपल संसाधन श्रेणियां',
      note: 'सत्यापित संपर्क विवरण के लिए आधिकारिक सरकारी और नगर निगम स्रोतों पर भरोसा करें।',
      placeholderTag: 'सत्यापित स्थानीय संपर्क जोड़ें',
      categories: [
        {
          title: 'स्थानीय आपातकालीन सेवाएं',
          desc: 'तत्काल स्थितियों के लिए पुलिस, अग्निशमन और चिकित्सा सहायता।',
          contactPlaceholder: 'सत्यापित स्थानीय संपर्क जोड़ें',
        },
        {
          title: 'नगर निगम जानकारी',
          desc: 'ड्रेनेज और सड़क अपडेट के लिए जबलपुर नागरिक हेल्पलाइन।',
          contactPlaceholder: 'सत्यापित स्थानीय संपर्क जोड़ें',
        },
        {
          title: 'निकटवर्ती आश्रय या राहत केंद्र',
          desc: 'अत्यधिक बारिश के दौरान निर्धारित सामुदायिक भवन या स्कूल।',
          contactPlaceholder: 'सत्यापित स्थानीय संपर्क जोड़ें',
        },
        {
          title: 'आधिकारिक मौसम अपडेट',
          desc: 'भारतीय मौसम विज्ञान विभाग (IMD) और राज्य आपदा सलाह।',
          contactPlaceholder: 'सत्यापित स्थानीय संपर्क जोड़ें',
        },
      ],
    },
    report: {
      eyebrow: 'सामुदायिक रिपोर्टिंग डेमो',
      heading: 'डेमो जलभराव अवलोकन दर्ज करें',
      subtitle: 'जांचें कि नागरिक स्थानीय अवलोकन कैसे साझा कर सकते हैं। व्यक्तिगत जानकारी न दें।',
      typeLabel: 'अवलोकन का प्रकार',
      types: {
        waterlogging: 'जलभराव',
        blocked_drain: 'बंद नाला',
        submerged_hazard: 'डूबा हुआ खतरा',
        other: 'अन्य',
      },
      areaLabel: 'क्षेत्र या मोहल्ले का नाम',
      areaPlaceholder: 'जैसे: राइट टाउन, सिविक सेंटर',
      descLabel: 'संक्षिप्त विवरण',
      descPlaceholder: 'सैंपल अवलोकन का संक्षिप्त विवरण लिखें...',
      photoLabel: 'वैकल्पिक फोटो चयनकर्ता',
      photoHint: 'केवल ब्राउज़र में स्थानीय रूप से सहेजा गया',
      submitBtn: 'डेमो अवलोकन सबमिट करें',
      clearBtn: 'डेमो रिपोर्ट साफ़ करें',
      savedBanner: 'केवल इस डेमो में सहेजा गया — अधिकारियों को नहीं भेजा गया।',
      recentTitle: 'हाल के डेमो अवलोकन (केवल स्थानीय)',
      emptyList: 'अभी तक कोई डेमो अवलोकन दर्ज नहीं किया गया है।',
      validationArea: 'कृपया क्षेत्र या मोहल्ले का नाम दर्ज करें।',
      validationDesc: 'कृपया संक्षिप्त विवरण दर्ज करें।',
    },
    about: {
      eyebrow: 'इस डेमो के बारे में',
      heading: 'पारदर्शी, सिम्युलेटेड सिविक-टेक प्रोटोटाइप।',
      points: [
        'यह प्रोजेक्ट दिखाता है कि जबलपुर के निवासियों के लिए स्थानीय मॉनसून तैयारी डैशबोर्ड कैसे काम कर सकता है।',
        'सभी जोखिम मार्कर, बारिश परिदृश्य, सारांश संख्याएं, सहायक उत्तर और रिपोर्ट सिम्युलेटेड हैं।',
        'प्रोजेक्ट मॉनसून शील्ड कोई आधिकारिक जबलपुर नगर निगम सेवा नहीं है और वास्तविक अलर्ट जारी नहीं करता है।',
        'हमेशा विश्वसनीय आधिकारिक मौसम पूर्वानुमान और स्थानीय प्रशासन के निर्देश देखें।',
      ],
    },
    footer: {
      tagline: 'हैकथॉन प्रोटोटाइप · सिम्युलेटेड डेटा · आधिकारिक अलर्ट सेवा नहीं',
      copyright: '© 2026 प्रोजेक्ट मॉनसून शील्ड',
    },
  },
  mr: {
    nav: {
      brand: 'प्रोजेक्ट मॉन्सून शील्ड',
      home: 'मुख्यपृष्ठ',
      howItWorks: 'हे कसे कार्य करते',
      riskMap: 'धोका नकाशा',
      assistant: 'सहाय्यकाला विचारा',
      safetyGuide: 'सुरक्षा मार्गदर्शक',
      about: 'माहिती',
      exploreCta: 'धोका नकाशा पहा',
      switchToDark: 'डार्क मोडवर स्विच करा',
      switchToLight: 'लाईट मोडवर स्विच करा',
      menuOpen: 'नेव्हिगेशन मेनू उघडा',
      menuClose: 'नेव्हिगेशन मेनू बंद करा',
    },
    hero: {
      eyebrow: 'मॉन्सून सज्जता · जबलपूर',
      headline: 'धोका ओळखा. पावसापूर्वी सज्ज व्हा.',
      supporting:
        'स्थानिक पाणी साचण्याचे धोके आणि पावसाळ्याच्या परिस्थितीसाठी व्यावहारिक तयारीचे टप्पे दाखवणारा डेमो पहा.',
      primaryBtn: 'धोका नकाशा पहा',
      secondaryBtn: 'सहाय्यकाला विचारा',
      badge: 'हॅकाथॉन प्रोटोटाइप · सिम्युलेटेड डेटाचा वापर',
    },
    story: {
      scene1Label: 'प्रसंग १ · जेव्हा पाऊस येतो',
      scene1Headline: 'रस्त्यांवर पाणी साचते तेव्हा योग्य माहिती महत्त्वाची ठरते.',
      scene1Body:
        'मुसळधार पावसामुळे सखल रस्ते, गटारे आणि अंडरपास धोकादायक ठरू शकतात. या डेमोमधील नमुना ठिकाणे नागरिकांना बाहेर पडण्यापूर्वी संभाव्य अडचणी कशा पाहता येतील हे दाखवतात.',
      scene2Label: 'प्रसंग २ · एकत्रित तयारी',
      scene2Headline: 'सज्ज परिसर सुरक्षित निर्णय घेतात.',
      scene2Body:
        'संभाव्य धोक्यांची सामायिक माहिती आणि साध्या सुरक्षा सूचना कुटुंबांना आणि शेजाऱ्यांना पावसाळ्यात शांतपणे नियोजन करण्यास मदत करतात.',
    },
    howItWorks: {
      eyebrow: 'हे कसे कार्य करते',
      heading: 'स्पष्ट चित्रासाठी तीन पावले.',
      steps: [
        {
          num: '01',
          title: 'पहा',
          desc: 'पाणी साचणाऱ्या संभाव्य नमुना ठिकाणांचा नकाशा पहा.',
        },
        {
          num: '02',
          title: 'समजून घ्या',
          desc: 'पावसाची परिस्थिती डेमो धोका पातळी कशी बदलते ते पहा.',
        },
        {
          num: '03',
          title: 'तयारी करा',
          desc: 'व्यावहारिक सुरक्षा सूचना आणि नमुना आपत्कालीन निर्देशिका पहा.',
        },
      ],
      cta: 'डेमो नकाशा पहा',
    },
    map: {
      eyebrow: 'इंटरॲक्टिव्ह धोका नकाशा',
      heading: 'जबलपूर नमुना पाणी साचणे व निचरा डेमो',
      demoBanner: 'सिम्युलेटेड डेमो डेटा — हा थेट अंदाज नाही.',
      scenarioLabel: 'पावसाची परिस्थिती',
      scenarios: {
        low: 'हलका पाऊस',
        medium: 'मध्यम पाऊस',
        high: 'मुसळधार पाऊस',
      },
      filterLabel: 'धोक्यानुसार फिल्टर',
      filters: {
        all: 'सर्व',
        low: 'कमी',
        moderate: 'मध्यम',
        high: 'जास्त',
      },
      riskLabels: {
        low: 'कमी',
        moderate: 'मध्यम',
        high: 'जास्त',
      },
      resetBtn: 'डेमो रीसेट करा',
      legendTitle: 'नमुना धोका निर्देशक',
      illustrativeNote: 'चिन्हे केवळ उदाहरणासाठी आहेत, सत्यापित धोके नाहीत.',
      summaryTitle: 'डेमो सारांश (उदाहरणात्मक)',
      summaryHotspots: 'नमुना हॉटस्पॉट्स',
      summaryAreasToCheck: 'तपासण्यायोग्य भाग',
      summaryRoutesToReview: 'पाहण्यायोग्य मार्ग',
      summaryIllustrative: 'सर्व आकडेवारी या प्रोटोटाइपसाठी सिम्युलेटेड आहे.',
      detailTitle: 'निवडलेला नमुना भाग',
      detailRiskLabel: 'सिम्युलेटेड धोका पातळी',
      detailRouteLabel: 'पाहण्यायोग्य नमुना मार्ग',
      detailTipsLabel: 'सामान्य सुरक्षा सूचना',
      affectedRoutesTitle: 'पाहण्यायोग्य नमुना मार्ग',
      noHotspotsMatch: 'निवडलेल्या फिल्टरशी कोणतेही नमुना हॉटस्पॉट जुळत नाहीत.',
    },
    assistant: {
      eyebrow: 'मॉन्सून सज्जता सहाय्यक',
      heading: 'मॉन्सून शील्डला विचारा',
      badge: 'AI-शैली डेमो सहाय्यक · सिम्युलेटेड डेटा, थेट अंदाज नाही.',
      areaLabel: 'नमुना परिसर',
      scenarioLabel: 'पावसाची परिस्थिती',
      quickLabel: 'झटपट प्रश्न',
      quickQuestions: {
        watchOut: 'मी कशाची काळजी घ्यावी?',
        prepare: 'मी तयारी कशी करू शकतो?',
        higherRisk: 'कोणत्या नमुना भागात जास्त धोका दिसतो?',
      },
      inputPlaceholder: 'या नमुना भागाबद्दल, मार्गाबद्दल किंवा तयारीबद्दल विचारा...',
      submitBtn: 'विचारा',
      basedOnPrefix: 'आधारित:',
      scenarioWord: 'परिस्थिती',
      areaWord: 'नमुना भाग:',
      officialReminder:
        'सूचना: खऱ्या परिस्थितीसाठी नेहमी अधिकृत हवामान अद्यतने आणि स्थानिक प्रशासनाच्या सूचना पहा.',
      outOfScope:
        'मी फक्त सिम्युलेटेड जबलपूर डेमो नकाशा, पावसाची परिस्थिती आणि सामान्य मॉन्सून तयारीबद्दलच उत्तर देऊ शकतो.',
      emptyInputError: 'कृपया एक लहान प्रश्न लिहा किंवा वरील झटपट प्रश्न निवडा.',
      safetyStepsTitle: 'व्यावहारिक सुरक्षा पावले',
    },
    safety: {
      eyebrow: 'सुरक्षा मार्गदर्शक',
      heading: 'मुसळधार पावसापूर्वी, दरम्यान आणि नंतरची व्यावहारिक पावले.',
      disclaimer:
        'ही मार्गदर्शिका केवळ सामान्य तयारीची माहिती देते — ही आपत्कालीन सेवा किंवा वैयक्तिक सल्ला नाही.',
      urgentNote:
        'तातडीच्या धोक्यात स्थानिक आपत्कालीन सेवांशी संपर्क साधा किंवा अधिकृत सूचनांचे पालन करा.',
      cards: [
        {
          phase: 'पूर्वी',
          title: 'आगाऊ नियोजन करा',
          items: [
            'प्रवासापूर्वी विश्वसनीय अधिकृत स्त्रोतांकडून हवामान माहिती तपासा.',
            'सखल अंडरपास टाळणारा सुरक्षित पर्यायी मार्ग निवडा.',
            'चार्ज केलेला फोन, पॉवर बँक आणि छोटा टॉर्च जवळ ठेवा.',
          ],
        },
        {
          phase: 'दरम्यान',
          title: 'प्रवासात सुरक्षित रहा',
          items: [
            'अज्ञात खोलीच्या पुरात पायी किंवा वाहनाने जाणे टाळा.',
            'उघड्या गटारांपासून आणि वेगवान प्रवाहापासून दूर रहा.',
            'ओल्या रस्त्यावर ब्रेक लावण्यासाठी अधिक अंतर ठेवा.',
          ],
        },
        {
          phase: 'नंतर',
          title: 'परिसर काळजीपूर्वक तपासा',
          items: [
            'पडलेल्या तारा, ओले विजेचे खांब किंवा अज्ञात पाण्याला स्पर्श करू नका.',
            'पाणी साचलेल्या रस्त्यांवर परतण्यापूर्वी प्रशासनाच्या सूचनांचे पालन करा.',
            'पुरवठा विस्कळीत झाल्यास पिण्याचे पाणी उकळून वापरा.',
          ],
        },
      ],
    },
    directory: {
      eyebrow: 'आपत्कालीन संसाधन निर्देशिका',
      heading: 'नमुना संसाधन श्रेणी',
      note: 'सत्यापित संपर्क तपशीलांसाठी अधिकृत सरकारी आणि महापालिका स्त्रोतांवर अवलंबून रहा.',
      placeholderTag: 'सत्यापित स्थानिक संपर्क जोडा',
      categories: [
        {
          title: 'स्थानिक आपत्कालीन सेवा',
          desc: 'तातडीच्या परिस्थितीसाठी पोलीस, अग्निशमन आणि वैद्यकीय मदत.',
          contactPlaceholder: 'सत्यापित स्थानिक संपर्क जोडा',
        },
        {
          title: 'महापालिका माहिती',
          desc: 'निचरा आणि रस्ते अद्यतनांसाठी जबलपूर नागरी हेल्पलाइन.',
          contactPlaceholder: 'सत्यापित स्थानिक संपर्क जोडा',
        },
        {
          title: 'जवळची निवारा किंवा मदत केंद्रे',
          desc: 'तीव्र पावसादरम्यान निश्चित केलेली सामुदायिक सभागृहे किंवा शाळा.',
          contactPlaceholder: 'सत्यापित स्थानिक संपर्क जोडा',
        },
        {
          title: 'अधिकृत हवामान अद्यतने',
          desc: 'भारतीय हवामानशास्त्र विभाग (IMD) आणि राज्य आपत्ती सूचना.',
          contactPlaceholder: 'सत्यापित स्थानिक संपर्क जोडा',
        },
      ],
    },
    report: {
      eyebrow: 'समुदाय अहवाल डेमो',
      heading: 'डेमो पाणी साचल्याची नोंद करा',
      subtitle: 'नागरिक स्थानिक निरीक्षणे कशी नोंदवू शकतात ते पहा. वैयक्तिक माहिती देऊ नका.',
      typeLabel: 'निरीक्षणाचा प्रकार',
      types: {
        waterlogging: 'पाणी साचणे',
        blocked_drain: 'तुंबलेले गटार',
        submerged_hazard: 'पाण्याखालील धोका',
        other: 'इतर',
      },
      areaLabel: 'परिसराचे नाव',
      areaPlaceholder: 'उदा. राईट टाऊन, सिव्हिक सेंटर',
      descLabel: 'थोडक्यात वर्णन',
      descPlaceholder: 'नमुना निरीक्षणाचे थोडक्यात वर्णन करा...',
      photoLabel: 'ऐच्छिक फोटो निवड',
      photoHint: 'केवळ ब्राउझरमध्ये स्थानिक पातळीवर जतन केलेले',
      submitBtn: 'डेमो निरीक्षण सबमिट करा',
      clearBtn: 'डेमो अहवाल पुसा',
      savedBanner: 'केवळ या डेमोमध्ये जतन केले — अधिकाऱ्यांना पाठवलेले नाही.',
      recentTitle: 'अलीकडील डेमो निरीक्षणे (केवळ स्थानिक)',
      emptyList: 'अद्याप कोणतेही डेमो निरीक्षण नोंदवलेले नाही.',
      validationArea: 'कृपया परिसराचे नाव प्रविष्ट करा.',
      validationDesc: 'कृपया थोडक्यात वर्णन प्रविष्ट करा.',
    },
    about: {
      eyebrow: 'या डेमोबद्दल',
      heading: 'पारदर्शक, सिम्युलेटेड सिव्हिक-टेक प्रोटोटाइप.',
      points: [
        'हा प्रकल्प जबलपूरच्या रहिवाशांसाठी स्थानिक मॉन्सून सज्जता डॅशबोर्ड कसा कार्य करू शकतो हे दाखवतो.',
        'सर्व धोका चिन्हे, पावसाची परिस्थिती, सारांश संख्या, सहाय्यक उत्तरे आणि अहवाल सिम्युलेटेड आहेत.',
        'प्रोजेक्ट मॉन्सून शील्ड ही अधिकृत जबलपूर महापालिका सेवा नाही आणि ती कोणतेही खरे अलर्ट देत नाही.',
        'नेहमी विश्वसनीय अधिकृत हवामान अंदाज आणि स्थानिक प्रशासनाच्या सूचना तपासा.',
      ],
    },
    footer: {
      tagline: 'हॅकाथॉन प्रोटोटाइप · सिम्युलेटेड डेटा · अधिकृत अलर्ट सेवा नाही',
      copyright: '© 2026 प्रोजेक्ट मॉन्सून शील्ड',
    },
  },
  ur: {
    nav: {
      brand: 'پروجیکٹ مانسون شیلڈ',
      home: 'ہوم',
      howItWorks: 'یہ کیسے کام کرتا ہے',
      riskMap: 'خطرے کا نقشہ',
      assistant: 'اسسٹنٹ سے پوچھیں',
      safetyGuide: 'حفاظتی گائیڈ',
      about: 'تعارف',
      exploreCta: 'خطرے کا نقشہ دیکھیں',
      switchToDark: 'ڈارک موڈ پر سوئچ کریں',
      switchToLight: 'لائٹ موڈ پر سوئچ کریں',
      menuOpen: 'نیویگیشن مینو کھولیں',
      menuClose: 'نیویگیشن مینو بند کریں',
    },
    hero: {
      eyebrow: 'مانسون کی تیاری · جبل پور',
      headline: 'خطرے کو جانیں۔ بارش سے پہلے تیار رہیں۔',
      supporting:
        'مقامی پانی جمع ہونے کے خطرات اور مانسون کے حالات سے نمٹنے کے لیے عملی تیاری کے اقدامات کا ایک ڈیمو دیکھیں۔',
      primaryBtn: 'خطرے کا نقشہ دیکھیں',
      secondaryBtn: 'اسسٹنٹ سے پوچھیں',
      badge: 'ہیکاتھون پروٹوٹائپ · سمولیٹڈ ڈیٹا کا استعمال',
    },
    story: {
      scene1Label: 'منظر 1 · جب بارش آتی ہے',
      scene1Headline: 'جب سڑکوں پر پانی بھر جائے تو صحیح معلومات اہم ہوتی ہیں۔',
      scene1Body:
        'تیز بارش نشیبی سڑکوں، ڈوبی ہوئی نالیوں اور انڈر پاسز کو مشکل راستوں میں بدل سکتی ہے۔ اس ڈیمو کے نمونہ مقامات دکھاتے ہیں کہ شہری باہر نکلنے سے پہلے ممکنہ خطرات کا جائزہ کیسے لے سکتے ہیں۔',
      scene2Label: 'منظر 2 · مل کر تیاری',
      scene2Headline: 'تیار محلے محفوظ فیصلے کرتے ہیں۔',
      scene2Body:
        'ممکنہ خطرات اور سادہ حفاظتی معلومات کا مشترکہ فہم خاندانوں اور پڑوسیوں کو مانسون کے دوران پُرسکون اور محفوظ منصوبہ بندی میں مدد دیتا ہے۔',
    },
    howItWorks: {
      eyebrow: 'یہ کیسے کام کرتا ہے',
      heading: 'واضح تصویر کے لیے تین آسان قدم۔',
      steps: [
        {
          num: '01',
          title: 'دیکھیں',
          desc: 'پانی جمع ہونے والے ممکنہ نمونہ مقامات کا نقشہ دیکھیں۔',
        },
        {
          num: '02',
          title: 'سمجھیں',
          desc: 'دیکھیں کہ بارش کا منظرنامہ ڈیمو خطرے کی سطح کو کیسے بدلتا ہے۔',
        },
        {
          num: '03',
          title: 'تیار رہیں',
          desc: 'عملی حفاظتی رہنمائی اور نمونہ ہنگامی ڈائریکٹری کا جائزہ لیں۔',
        },
      ],
      cta: 'ڈیمو نقشہ دیکھیں',
    },
    map: {
      eyebrow: 'انٹرایکٹو خطرے کا نقشہ',
      heading: 'جبل پور نمونہ پانی جمع ہونے اور نکاسی کا ڈیمو',
      demoBanner: 'سمولیٹڈ ڈیمو ڈیٹا — یہ براہ راست پیش گوئی نہیں ہے۔',
      scenarioLabel: 'بارش کا منظرنامہ',
      scenarios: {
        low: 'ہلکی بارش',
        medium: 'درمیانی بارش',
        high: 'تیز بارش',
      },
      filterLabel: 'خطرے کے لحاظ سے فلٹر',
      filters: {
        all: 'سب',
        low: 'کم',
        moderate: 'درمیانہ',
        high: 'زیادہ',
      },
      riskLabels: {
        low: 'کم',
        moderate: 'درمیانہ',
        high: 'زیادہ',
      },
      resetBtn: 'ڈیمو ری سیٹ کریں',
      legendTitle: 'نمونہ خطرے کی علامات',
      illustrativeNote: 'نشانات صرف وضاحتی نمونے ہیں، تصدیق شدہ خطرات نہیں۔',
      summaryTitle: 'ڈیمو خلاصہ (وضاحتی)',
      summaryHotspots: 'نمونہ ہاٹ اسپاٹس',
      summaryAreasToCheck: 'جانچنے کے قابل علاقے',
      summaryRoutesToReview: 'جائزہ لینے کے راستے',
      summaryIllustrative: 'تمام اعداد و شمار اس پروٹوٹائپ کے لیے سمولیٹڈ ہیں۔',
      detailTitle: 'منتخب نمونہ علاقہ',
      detailRiskLabel: 'سمولیٹڈ خطرے کی سطح',
      detailRouteLabel: 'جائزے کے لیے نمونہ راستہ',
      detailTipsLabel: 'عمومی حفاظتی تجاویز',
      affectedRoutesTitle: 'جائزے کے لیے نمونہ راستے',
      noHotspotsMatch: 'منتخب فلٹر سے کوئی نمونہ ہاٹ اسپاٹ مطابقت نہیں رکھتا۔',
    },
    assistant: {
      eyebrow: 'مانسون تیاری اسسٹنٹ',
      heading: 'مانسون شیلڈ سے پوچھیں',
      badge: 'AI طرز کا ڈیمو اسسٹنٹ · سمولیٹڈ ڈیٹا، براہ راست پیش گوئی نہیں۔',
      areaLabel: 'نمونہ محلہ',
      scenarioLabel: 'بارش کا منظرنامہ',
      quickLabel: 'فوری سوالات',
      quickQuestions: {
        watchOut: 'مجھے کن باتوں کا خیال رکھنا چاہیے؟',
        prepare: 'میں کیسے تیاری کر سکتا ہوں؟',
        higherRisk: 'کون سے نمونہ علاقوں میں زیادہ خطرہ ہے؟',
      },
      inputPlaceholder: 'اس نمونہ علاقے، راستے یا تیاری کے بارے میں پوچھیں...',
      submitBtn: 'پوچھیں',
      basedOnPrefix: 'بنیاد:',
      scenarioWord: 'منظرنامہ',
      areaWord: 'نمونہ علاقہ:',
      officialReminder:
        'یاددہانی: حقیقی حالات کے لیے ہمیشہ سرکاری موسم کی تازہ کاری اور مقامی حکام کی ہدایات دیکھیں۔',
      outOfScope:
        'میں صرف سمولیٹڈ جبل پور ڈیمو نقشے، بارش کے منظرناموں اور عمومی مانسون تیاری کے بارے میں جواب دے سکتا ہوں۔',
      emptyInputError: 'براہ کرم ایک مختصر سوال لکھیں یا اوپر سے کوئی فوری سوال منتخب کریں۔',
      safetyStepsTitle: 'عملی حفاظتی اقدامات',
    },
    safety: {
      eyebrow: 'حفاظتی گائیڈ',
      heading: 'تیز بارش سے پہلے، دوران اور بعد کے عملی اقدامات۔',
      disclaimer:
        'یہ گائیڈ صرف عمومی تیاری کی معلومات فراہم کرتی ہے — یہ ہنگامی ڈسپیچ یا ذاتی مشورہ نہیں ہے۔',
      urgentNote:
        'فوری خطرے میں مقامی ہنگامی خدمات سے رابطہ کریں یا سرکاری ہدایات پر عمل کریں۔',
      cards: [
        {
          phase: 'پہلے',
          title: 'پہلے سے منصوبہ بنائیں',
          items: [
            'سفر سے پہلے معتبر سرکاری ذرائع سے موسم کی تازہ کاری دیکھیں۔',
            'نشیبی انڈر پاسز سے بچنے والا محفوظ متبادل راستہ منتخب کریں۔',
            'چارج شدہ فون، پاور بینک اور چھوٹی ٹارچ تیار رکھیں۔',
          ],
        },
        {
          phase: 'دوران',
          title: 'سفر میں محفوظ رہیں',
          items: [
            'نامعلوم گہرائی والے سیلابی پانی میں پیدل یا گاڑی لے کر نہ جائیں۔',
            'کھلی نالیوں، ڈوبے ہوئے چیمبرز اور تیز بہاؤ سے دور رہیں۔',
            'گیلی سڑکوں پر بریک لگانے کے لیے اضافی فاصلہ رکھیں۔',
          ],
        },
        {
          phase: 'بعد میں',
          title: 'احتیاط سے جائزہ لیں',
          items: [
            'گری ہوئی تاروں، گیلے بجلی کے کھمبوں یا نامعلوم پانی کو نہ چھوئیں۔',
            'پانی بھری سڑکوں پر واپس جانے سے پہلے حکام کی ہدایات مانیں۔',
            'سپلائی متاثر ہونے پر پینے کا پانی ابال کر استعمال کریں۔',
          ],
        },
      ],
    },
    directory: {
      eyebrow: 'ہنگامی وسائل کی ڈائریکٹری',
      heading: 'نمونہ وسائل کے زمرے',
      note: 'تصدیق شدہ رابطے کی تفصیلات کے لیے سرکاری اور میونسپل ذرائع پر انحصار کریں۔',
      placeholderTag: 'تصدیق شدہ مقامی رابطہ شامل کریں',
      categories: [
        {
          title: 'مقامی ہنگامی خدمات',
          desc: 'فوری حالات کے لیے پولیس، فائر بریگیڈ اور طبی امداد۔',
          contactPlaceholder: 'تصدیق شدہ مقامی رابطہ شامل کریں',
        },
        {
          title: 'میونسپل معلومات',
          desc: 'نکاسی اور سڑکوں کی تازہ کاری کے لیے جبل پور شہری ہیلپ لائن۔',
          contactPlaceholder: 'تصدیق شدہ مقامی رابطہ شامل کریں',
        },
        {
          title: 'قریبی پناہ گاہیں یا امدادی مراکز',
          desc: 'شدید بارش کے دوران مقرر کردہ کمیونٹی ہالز یا اسکول۔',
          contactPlaceholder: 'تصدیق شدہ مقامی رابطہ شامل کریں',
        },
        {
          title: 'سرکاری موسم کی تازہ کاری',
          desc: 'محکمہ موسمیات ہند (IMD) اور ریاستی ڈیزاسٹر ایڈوائزری۔',
          contactPlaceholder: 'تصدیق شدہ مقامی رابطہ شامل کریں',
        },
      ],
    },
    report: {
      eyebrow: 'کمیونٹی رپورٹنگ ڈیمو',
      heading: 'ڈیمو پانی جمع ہونے کا مشاہدہ درج کریں',
      subtitle: 'دیکھیں کہ شہری مقامی مشاہدات کیسے شیئر کر سکتے ہیں۔ ذاتی معلومات درج نہ کریں۔',
      typeLabel: 'مشاہدے کی قسم',
      types: {
        waterlogging: 'پانی جمع ہونا',
        blocked_drain: 'بند نالی',
        submerged_hazard: 'پانی میں ڈوبا خطرہ',
        other: 'دیگر',
      },
      areaLabel: 'علاقے یا محلے کا نام',
      areaPlaceholder: 'مثلاً: رائٹ ٹاؤن، سِوک سینٹر',
      descLabel: 'مختصر تفصیل',
      descPlaceholder: 'نمونہ مشاہدے کی مختصر تفصیل لکھیں...',
      photoLabel: 'اختیاری تصویر منتخب کریں',
      photoHint: 'صرف براؤزر میں مقامی طور پر محفوظ',
      submitBtn: 'ڈیمو مشاہدہ جمع کریں',
      clearBtn: 'ڈیمو رپورٹس صاف کریں',
      savedBanner: 'صرف اس ڈیمو میں محفوظ — حکام کو نہیں بھیجا گیا۔',
      recentTitle: 'حالیہ ڈیمو مشاہدات (صرف مقامی)',
      emptyList: 'ابھی تک کوئی ڈیمو مشاہدہ درج نہیں کیا گیا۔',
      validationArea: 'براہ کرم علاقے یا محلے کا نام درج کریں۔',
      validationDesc: 'براہ کرم مختصر تفصیل درج کریں۔',
    },
    about: {
      eyebrow: 'اس ڈیمو کے بارے میں',
      heading: 'شفاف، سمولیٹڈ سوک ٹیک پروٹوٹائپ۔',
      points: [
        'یہ پروجیکٹ دکھاتا ہے کہ جبل پور کے رہائشیوں کے لیے مقامی مانسون تیاری ڈیش بورڈ کیسے کام کر سکتا ہے۔',
        'تمام خطرے کے نشانات، بارش کے منظرنامے، خلاصہ اعداد و شمار، اسسٹنٹ کے جوابات اور رپورٹس سمولیٹڈ ہیں۔',
        'پروجیکٹ مانسون شیلڈ کوئی سرکاری جبل پور میونسپل سروس نہیں ہے اور یہ حقیقی الرٹس جاری نہیں کرتا۔',
        'ہمیشہ معتبر سرکاری موسم کی پیش گوئی اور مقامی حکام کی ہدایات دیکھیں۔',
      ],
    },
    footer: {
      tagline: 'ہیکاتھون پروٹوٹائپ · سمولیٹڈ ڈیٹا · سرکاری الرٹ سروس نہیں',
      copyright: '© 2026 پروجیکٹ مانسون شیلڈ',
    },
  },
};
