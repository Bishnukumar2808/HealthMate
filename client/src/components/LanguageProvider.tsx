import { createContext, useContext, useState } from "react";

type Language = "en" | "hi" | "ta";

const translations = {
  en: {
    nav: {
      home: "Home",
      skinAnalyzer: "Skin Analyzer",
      symptomChecker: "Symptom Checker",
      hospitalFinder: "Hospital Finder",
      dashboard: "Dashboard",
      medicalReports: "Medical Reports",
      emergency: "Emergency SOS"
    },
    home: {
      title: "HealthMate",
      subtitle: "Your AI-Powered Health Companion",
      description: "Get intelligent health insights, emergency support, and personalized care recommendations.",
      features: {
        skinAnalysis: {
          title: "Skin Health Analysis",
          description: "Upload photos for AI-powered skin condition analysis"
        },
        symptomChecker: {
          title: "AI Symptom Checker",
          description: "Chat with our AI to understand your symptoms"
        },
        hospitalFinder: {
          title: "Hospital Finder",
          description: "Find nearby hospitals and medical facilities"
        },
        dashboard: {
          title: "Health Dashboard",
          description: "Track your health metrics and progress"
        },
        medicalReports: {
          title: "Medical Report Analyzer",
          description: "Upload and analyze your medical reports"
        },
        emergency: {
          title: "Emergency SOS",
          description: "Quick access to emergency services"
        }
      }
    },
    emergency: {
      title: "Emergency SOS",
      description: "Press and hold the button below for 3 seconds to send emergency alert",
      button: "Emergency SOS",
      cancel: "Cancel",
      countdown: "Sending alert in {{seconds}} seconds",
      sent: "Emergency alert sent!"
    }
  },
  hi: {
    nav: {
      home: "होम",
      skinAnalyzer: "त्वचा विश्लेषक",
      symptomChecker: "लक्षण जांचकर्ता",
      hospitalFinder: "अस्पताल खोजक",
      dashboard: "डैशबोर्ड",
      medicalReports: "चिकित्सा रिपोर्ट",
      emergency: "आपातकालीन SOS"
    },
    home: {
      title: "हेल्थमेट",
      subtitle: "आपका AI-संचालित स्वास्थ्य साथी",
      description: "बुद्धिमान स्वास्थ्य अंतर्दृष्टि, आपातकालीन सहायता, और व्यक्तिगत देखभाल सिफारिशें प्राप्त करें।",
      features: {
        skinAnalysis: {
          title: "त्वचा स्वास्थ्य विश्लेषण",
          description: "AI-संचालित त्वचा स्थिति विश्लेषण के लिए फोटो अपलोड करें"
        },
        symptomChecker: {
          title: "AI लक्षण जांचकर्ता",
          description: "अपने लक्षणों को समझने के लिए हमारे AI से चैट करें"
        },
        hospitalFinder: {
          title: "अस्पताल खोजक",
          description: "नजदीकी अस्पताल और चिकित्सा सुविधाएं खोजें"
        },
        dashboard: {
          title: "स्वास्थ्य डैशबोर्ड",
          description: "अपने स्वास्थ्य मेट्रिक्स और प्रगति को ट्रैक करें"
        },
        medicalReports: {
          title: "चिकित्सा रिपोर्ट विश्लेषक",
          description: "अपनी चिकित्सा रिपोर्ट अपलोड और विश्लेषण करें"
        },
        emergency: {
          title: "आपातकालीन SOS",
          description: "आपातकालीन सेवाओं तक त्वरित पहुंच"
        }
      }
    },
    emergency: {
      title: "आपातकालीन SOS",
      description: "आपातकालीन अलर्ट भेजने के लिए नीचे दिए गए बटन को 3 सेकंड के लिए दबाकर रखें",
      button: "आपातकालीन SOS",
      cancel: "रद्द करें",
      countdown: "{{seconds}} सेकंड में अलर्ट भेजा जाएगा",
      sent: "आपातकालीन अलर्ट भेजा गया!"
    }
  },
  ta: {
    nav: {
      home: "முகப்பு",
      skinAnalyzer: "தோல் பகுப்பாய்வி",
      symptomChecker: "அறிகுறி சரிபார்ப்பு",
      hospitalFinder: "மருத்துவமனை கண்டுபிடிப்பு",
      dashboard: "டாஷ்போர்டு",
      medicalReports: "மருத்துவ அறிக்கைகள்",
      emergency: "அவசர SOS"
    },
    home: {
      title: "ஹெல்த்மேட்",
      subtitle: "உங்கள் AI-இயங்கும் சுகாதார துணை",
      description: "அறிவார்ந்த சுகாதார நுண்ணறிவு, அவசர ஆதரவு மற்றும் தனிப்பயனாக்கப்பட்ட பராமரிப்பு பரிந்துரைகளைப் பெறுங்கள்।",
      features: {
        skinAnalysis: {
          title: "தோல் ஆரோக்கிய பகுப்பாய்வு",
          description: "AI-இயங்கும் தோல் நிலை பகுப்பாய்வுக்காக புகைப்படங்களை பதிவேற்றவும்"
        },
        symptomChecker: {
          title: "AI அறிகுறி சரிபார்ப்பு",
          description: "உங்கள் அறிகுறிகளைப் புரிந்துகொள்ள எங்கள் AI உடன் அரட்டையடிக்கவும்"
        },
        hospitalFinder: {
          title: "மருத்துவமனை கண்டுபிடிப்பு",
          description: "அருகிலுள்ள மருத்துவமனைகள் மற்றும் மருத்துவ வசதிகளைக் கண்டறியவும்"
        },
        dashboard: {
          title: "சுகாதார டாஷ்போர்டு",
          description: "உங்கள் சுகாதார அளவீடுகள் மற்றும் முன்னேற்றத்தைக் கண்காணிக்கவும்"
        },
        medicalReports: {
          title: "மருத்துவ அறிக்கை பகுப்பாய்வி",
          description: "உங்கள் மருத்துவ அறிக்கைகளைப் பதிவேற்றி பகுப்பாய்வு செய்யவும்"
        },
        emergency: {
          title: "அவசர SOS",
          description: "அவசர சேவைகளுக்கான விரைவான அணுகல்"
        }
      }
    },
    emergency: {
      title: "அவசர SOS",
      description: "அவசர எச்சரிக்கையை அனுப்ப கீழே உள்ள பொத்தானை 3 வினாடிகள் அழுத்தி பிடிக்கவும்",
      button: "அவசர SOS",
      cancel: "ரத்து செய்",
      countdown: "{{seconds}} வினாடிகளில் எச்சரிக்கை அனுப்பப்படும்",
      sent: "அவசர எச்சரிக்கை அனுப்பப்பட்டது!"
    }
  }
};

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, options?: { [key: string]: string | number }) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string, options?: { [key: string]: string | number }): string => {
    const keys = key.split('.');
    let value: any = translations[language];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    if (typeof value !== 'string') {
      return key; // Return key if translation not found
    }

    // Simple interpolation
    if (options) {
      return value.replace(/\{\{(\w+)\}\}/g, (match: string, key: string) => {
        return options[key]?.toString() || match;
      });
    }

    return value;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};