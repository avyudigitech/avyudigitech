import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';

/*
 * Translations for the headings, buttons and menu. English is the source.
 * To add or fix a translation, edit the strings below. Keys missing in a language fall back to English.
 * Values used with [innerHTML] may contain a <span class="serif ac-text"> for the italic accent word.
 */
export const languages = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'te', label: 'తెలుగు', short: 'తె' },
  { code: 'hi', label: 'हिन्दी', short: 'हि' },
  { code: 'ta', label: 'தமிழ்', short: 'த' },
  { code: 'kn', label: 'ಕನ್ನಡ', short: 'ಕ' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'pl', label: 'Polski', short: 'PL' },
  { code: 'ar', label: 'العربية', short: 'ع' },
  { code: 'zh', label: '中文', short: '中' },
] as const;

type Dict = Record<string, string>;

const base: Record<string, Dict> = {
 en:{email_us:"Email us",wa_us:"WhatsApp us",colour:"Colour",nav_why:"Why us",nav_services:"Services",nav_plans:"Plans",nav_work:"Work",nav_reviews:"Reviews",nav_contact:"Contact",start:"Start your project",start_short:"Start a project",see_work:"See our work",kicker:"your complete",h1:"Digital Growth Partner",lede:"We design, build and grow websites, online stores and marketing for growing businesses. One team, from the first page to the first sale and beyond.",st_small:"Everything your business needs online,",st_big:"16 SERVICES",st_rest:"from one team.",st_sub:"Websites, online stores, SEO, ads, social media and branding, planned together so every part pushes the same goal: more customers for you.",svc_h2:"What we do for your business",handle:"we handle everything",plans_h2:"Plans built around you",plans_sub:"Pick a starting point. Every project gets a custom quote based on your requirements.",quote:"Custom quote",get_quote:"Get a quote",ind_h2:"Built for businesses like yours",work_h2:'Live websites for <span class="serif ac-text">real</span> businesses',rev_h2:"What our clients say",rev_sub:"Sample reviews shown for layout. Your real client reviews go here.",faq_h2:"Got questions?",spot_h2:"Stop waiting.<br>Start growing today.",form_h3:"Tell us about your business",form_note:"We reply with a written scope and a custom quote.",or:"or send an enquiry",send:"Send enquiry"},
 te:{email_us:"ఈమెయిల్ చేయండి",wa_us:"వాట్సాప్ చేయండి",colour:"రంగు",nav_why:"మమ్మల్నే ఎందుకు",nav_services:"సేవలు",nav_plans:"ప్లాన్లు",nav_work:"మా పని",nav_reviews:"రివ్యూలు",nav_contact:"సంప్రదించండి",start:"మీ ప్రాజెక్ట్ ప్రారంభించండి",start_short:"ప్రాజెక్ట్ ప్రారంభించండి",see_work:"మా పని చూడండి",kicker:"మీ పూర్తి",h1:"డిజిటల్ గ్రోత్ పార్ట్‌నర్",lede:"అభివృద్ధి చెందుతున్న వ్యాపారాల కోసం వెబ్‌సైట్లు, ఆన్‌లైన్ స్టోర్లు మరియు మార్కెటింగ్‌ను మేము డిజైన్ చేసి, నిర్మించి, అభివృద్ధి చేస్తాము. మొదటి పేజీ నుండి మొదటి అమ్మకం వరకు, ఆ తర్వాత కూడా ఒకే టీమ్.",st_small:"మీ వ్యాపారానికి ఆన్‌లైన్‌లో కావలసినవన్నీ,",st_big:"16 సేవలు",st_rest:"ఒకే టీమ్ నుండి.",st_sub:"వెబ్‌సైట్లు, ఆన్‌లైన్ స్టోర్లు, SEO, యాడ్స్, సోషల్ మీడియా మరియు బ్రాండింగ్ అన్నీ ఒకే లక్ష్యం కోసం కలిసి ప్లాన్ చేస్తాము: మీకు ఎక్కువ కస్టమర్లు.",svc_h2:"మీ వ్యాపారం కోసం మేము ఏమి చేస్తాము",handle:"అన్నీ మేమే చూసుకుంటాము",plans_h2:"మీ కోసం రూపొందించిన ప్లాన్లు",plans_sub:"ఒక ప్లాన్ ఎంచుకోండి. ప్రతి ప్రాజెక్ట్‌కు మీ అవసరాల ఆధారంగా ప్రత్యేక కొటేషన్ ఇస్తాము.",quote:"ప్రత్యేక కొటేషన్",get_quote:"కొటేషన్ పొందండి",ind_h2:"మీలాంటి వ్యాపారాల కోసం నిర్మించబడింది",work_h2:"నిజమైన వ్యాపారాల కోసం లైవ్ వెబ్‌సైట్లు",rev_h2:"మా క్లయింట్లు ఏమంటున్నారు",rev_sub:"లేఅవుట్ కోసం నమూనా రివ్యూలు చూపబడ్డాయి. మీ నిజమైన క్లయింట్ రివ్యూలు ఇక్కడ వస్తాయి.",faq_h2:"ప్రశ్నలు ఉన్నాయా?",spot_h2:"ఇక ఆలస్యం వద్దు.<br>ఈరోజే ఎదగడం ప్రారంభించండి.",form_h3:"మీ వ్యాపారం గురించి చెప్పండి",form_note:"రాతపూర్వక స్కోప్ మరియు ప్రత్యేక కొటేషన్‌తో మేము జవాబిస్తాము.",or:"లేదా ఎంక్వైరీ పంపండి",send:"ఎంక్వైరీ పంపండి"},
 hi:{email_us:"ईमेल करें",wa_us:"व्हाट्सऐप करें",colour:"रंग",nav_why:"हम ही क्यों",nav_services:"सेवाएँ",nav_plans:"प्लान",nav_work:"हमारा काम",nav_reviews:"रिव्यू",nav_contact:"संपर्क",start:"अपना प्रोजेक्ट शुरू करें",start_short:"प्रोजेक्ट शुरू करें",see_work:"हमारा काम देखें",kicker:"आपका संपूर्ण",h1:"डिजिटल ग्रोथ पार्टनर",lede:"हम बढ़ते व्यवसायों के लिए वेबसाइट, ऑनलाइन स्टोर और मार्केटिंग डिज़ाइन करते हैं, बनाते हैं और बढ़ाते हैं। पहले पेज से पहली बिक्री तक, और उसके बाद भी, एक ही टीम।",st_small:"आपके व्यवसाय को ऑनलाइन जो कुछ चाहिए,",st_big:"16 सेवाएँ",st_rest:"एक ही टीम से।",st_sub:"वेबसाइट, ऑनलाइन स्टोर, SEO, विज्ञापन, सोशल मीडिया और ब्रांडिंग, सब मिलकर एक ही लक्ष्य के लिए: आपके लिए ज़्यादा ग्राहक।",svc_h2:"हम आपके व्यवसाय के लिए क्या करते हैं",handle:"सब कुछ हम संभालते हैं",plans_h2:"आपके हिसाब से बने प्लान",plans_sub:"एक शुरुआत चुनें। हर प्रोजेक्ट को आपकी ज़रूरतों के अनुसार कस्टम कोटेशन मिलता है।",quote:"कस्टम कोटेशन",get_quote:"कोटेशन पाएँ",ind_h2:"आप जैसे व्यवसायों के लिए बना",work_h2:"असली व्यवसायों के लिए लाइव वेबसाइटें",rev_h2:"हमारे क्लाइंट क्या कहते हैं",rev_sub:"लेआउट के लिए नमूना रिव्यू दिखाए गए हैं। आपके असली क्लाइंट रिव्यू यहाँ आएँगे।",faq_h2:"कोई सवाल?",spot_h2:"इंतज़ार बंद करें।<br>आज ही आगे बढ़ना शुरू करें।",form_h3:"अपने व्यवसाय के बारे में बताएँ",form_note:"हम लिखित स्कोप और कस्टम कोटेशन के साथ जवाब देते हैं।",or:"या पूछताछ भेजें",send:"पूछताछ भेजें"},
 es:{email_us:"Escríbenos",wa_us:"WhatsApp",colour:"Color",nav_why:"Por qué nosotros",nav_services:"Servicios",nav_plans:"Planes",nav_work:"Trabajos",nav_reviews:"Reseñas",nav_contact:"Contacto",start:"Empieza tu proyecto",start_short:"Iniciar proyecto",see_work:"Ver nuestro trabajo",kicker:"tu socio integral de",h1:"Crecimiento Digital",lede:"Diseñamos, construimos y hacemos crecer sitios web, tiendas online y marketing para negocios en crecimiento. Un solo equipo, desde la primera página hasta la primera venta y más allá.",st_small:"Todo lo que tu negocio necesita en línea,",st_big:"16 SERVICIOS",st_rest:"de un solo equipo.",st_sub:"Sitios web, tiendas online, SEO, anuncios, redes sociales y branding, planificados juntos con un mismo objetivo: más clientes para ti.",svc_h2:"Lo que hacemos por tu negocio",handle:"nos encargamos de todo",plans_h2:"Planes a tu medida",plans_sub:"Elige un punto de partida. Cada proyecto recibe un presupuesto según tus necesidades.",quote:"Presupuesto a medida",get_quote:"Pedir presupuesto",ind_h2:"Hecho para negocios como el tuyo",work_h2:"Sitios web activos para negocios reales",rev_h2:"Lo que dicen nuestros clientes",rev_sub:"Reseñas de ejemplo para el diseño. Aquí irán las reseñas reales de tus clientes.",faq_h2:"¿Tienes preguntas?",spot_h2:"Deja de esperar.<br>Empieza a crecer hoy.",form_h3:"Cuéntanos sobre tu negocio",form_note:"Respondemos con un alcance por escrito y un presupuesto a medida.",or:"o envía una consulta",send:"Enviar consulta"},
 fr:{email_us:"Écrivez-nous",wa_us:"WhatsApp",colour:"Couleur",nav_why:"Pourquoi nous",nav_services:"Services",nav_plans:"Offres",nav_work:"Réalisations",nav_reviews:"Avis",nav_contact:"Contact",start:"Lancer votre projet",start_short:"Lancer un projet",see_work:"Voir nos réalisations",kicker:"votre partenaire complet en",h1:"Croissance Digitale",lede:"Nous concevons, développons et faisons grandir sites web, boutiques en ligne et marketing pour les entreprises en croissance. Une seule équipe, de la première page à la première vente, et au-delà.",st_small:"Tout ce dont votre entreprise a besoin en ligne,",st_big:"16 SERVICES",st_rest:"par une seule équipe.",st_sub:"Sites web, boutiques en ligne, SEO, publicités, réseaux sociaux et image de marque, pensés ensemble pour un seul objectif : plus de clients pour vous.",svc_h2:"Ce que nous faisons pour votre entreprise",handle:"on s'occupe de tout",plans_h2:"Des offres sur mesure",plans_sub:"Choisissez un point de départ. Chaque projet reçoit un devis selon vos besoins.",quote:"Devis sur mesure",get_quote:"Demander un devis",ind_h2:"Conçu pour les entreprises comme la vôtre",work_h2:"Des sites en ligne pour de vraies entreprises",rev_h2:"Ce que disent nos clients",rev_sub:"Avis d'exemple pour la mise en page. Les vrais avis de vos clients iront ici.",faq_h2:"Des questions ?",spot_h2:"Arrêtez d'attendre.<br>Commencez à grandir aujourd'hui.",form_h3:"Parlez-nous de votre entreprise",form_note:"Nous répondons avec un périmètre écrit et un devis sur mesure.",or:"ou envoyez une demande",send:"Envoyer la demande"},
 ar:{email_us:"راسلنا",wa_us:"واتساب",colour:"اللون",nav_why:"لماذا نحن",nav_services:"الخدمات",nav_plans:"الباقات",nav_work:"أعمالنا",nav_reviews:"الآراء",nav_contact:"تواصل معنا",start:"ابدأ مشروعك",start_short:"ابدأ مشروعاً",see_work:"شاهد أعمالنا",kicker:"شريكك المتكامل في",h1:"النمو الرقمي",lede:"نصمّم ونبني ونطوّر المواقع والمتاجر الإلكترونية والتسويق للشركات الطامحة للنمو. فريق واحد من الصفحة الأولى حتى أول عملية بيع وما بعدها.",st_small:"كل ما يحتاجه عملك على الإنترنت،",st_big:"16 خدمة",st_rest:"من فريق واحد.",st_sub:"مواقع ومتاجر إلكترونية وتحسين محركات البحث وإعلانات ووسائل تواصل وهوية بصرية، نخطط لها معاً لهدف واحد: عملاء أكثر لك.",svc_h2:"ماذا نقدّم لعملك",handle:"نتولى كل شيء",plans_h2:"باقات مصممة لك",plans_sub:"اختر نقطة البداية. كل مشروع يحصل على عرض سعر حسب احتياجاتك.",quote:"عرض سعر مخصص",get_quote:"اطلب عرض سعر",ind_h2:"مصمم لأعمال مثل عملك",work_h2:"مواقع حية لأعمال حقيقية",rev_h2:"ماذا يقول عملاؤنا",rev_sub:"آراء نموذجية لعرض التصميم. ستظهر هنا آراء عملائك الحقيقية.",faq_h2:"لديك أسئلة؟",spot_h2:"توقف عن الانتظار.<br>ابدأ النمو اليوم.",form_h3:"أخبرنا عن عملك",form_note:"نرد عليك بنطاق عمل مكتوب وعرض سعر مخصص.",or:"أو أرسل استفساراً",send:"أرسل الاستفسار"},
 zh:{email_us:"发邮件",wa_us:"WhatsApp",colour:"颜色",nav_why:"为什么选我们",nav_services:"服务",nav_plans:"方案",nav_work:"作品",nav_reviews:"评价",nav_contact:"联系我们",start:"开始您的项目",start_short:"开始项目",see_work:"查看作品",kicker:"您的全方位",h1:"数字增长伙伴",lede:"我们为成长中的企业设计、搭建并推广网站、网店和营销。从第一个页面到第一笔订单，乃至之后，都是同一个团队。",st_small:"您的企业在线所需的一切，",st_big:"16 项服务",st_rest:"由一个团队完成。",st_sub:"网站、网店、SEO、广告、社交媒体和品牌，统一规划，只为一个目标：为您带来更多客户。",svc_h2:"我们能为您的企业做什么",handle:"一切交给我们",plans_h2:"为您量身定制的方案",plans_sub:"选择一个起点。每个项目都会根据您的需求单独报价。",quote:"定制报价",get_quote:"获取报价",ind_h2:"为像您这样的企业打造",work_h2:"为真实企业打造的在线网站",rev_h2:"客户怎么说",rev_sub:"此处为排版示例评价。您真实客户的评价将显示在这里。",faq_h2:"有疑问？",spot_h2:"别再等待。<br>今天就开始增长。",form_h3:"介绍一下您的企业",form_note:"我们会回复书面范围说明和定制报价。",or:"或发送咨询",send:"发送咨询"}
};

const extra: Record<string, Dict> = {
    en:{nav_about:"About",about_h2:'Two founders. <span class="serif ac-text">One team.</span>',about_sub:"One of us builds your website. The other makes sure it brings you customers. You talk to the people doing the work, from the first call to long after launch."},
    te:{nav_about:"మా గురించి",about_h2:"ఇద్దరు వ్యవస్థాపకులు. ఒకే టీమ్.",about_sub:"మాలో ఒకరు మీ వెబ్‌సైట్‌ను నిర్మిస్తారు. మరొకరు అది మీకు కస్టమర్లను తెచ్చేలా చూస్తారు. మొదటి కాల్ నుండి లాంచ్ తర్వాత వరకు, పని చేసే వ్యక్తులతోనే మీరు మాట్లాడతారు."},
    hi:{nav_about:"हमारे बारे में",about_h2:"दो संस्थापक। एक टीम।",about_sub:"हम में से एक आपकी वेबसाइट बनाता है। दूसरा यह सुनिश्चित करता है कि उससे आपको ग्राहक मिलें। पहली कॉल से लॉन्च के बाद तक, आप सीधे काम करने वालों से बात करते हैं।"},
    es:{nav_about:"Nosotros",about_h2:"Dos fundadores. Un equipo.",about_sub:"Uno construye tu sitio web. El otro se asegura de que te traiga clientes. Hablas con quienes hacen el trabajo, desde la primera llamada hasta mucho después del lanzamiento."},
    fr:{nav_about:"À propos",about_h2:"Deux fondateurs. Une équipe.",about_sub:"L'un construit votre site. L'autre s'assure qu'il vous apporte des clients. Vous parlez à ceux qui font le travail, du premier appel jusqu'après le lancement."},
    ar:{nav_about:"من نحن",about_h2:"مؤسسان. فريق واحد.",about_sub:"أحدنا يبني موقعك، والآخر يتأكد من أنه يجلب لك العملاء. تتحدث مباشرة مع من يقوم بالعمل، من أول مكالمة حتى ما بعد الإطلاق."},
    zh:{nav_about:"关于我们",about_h2:"两位创始人，一个团队。",about_sub:"一位负责搭建您的网站，另一位确保它为您带来客户。从第一通电话到上线之后，您始终直接与做事的人沟通。"}
  };

for (const code of Object.keys(extra)) Object.assign(base[code], extra[code]);

/* Tamil, Kannada, German and Polish */
const more: Record<string, Dict> = {
 "ta": {
  "email_us": "மின்னஞ்சல் செய்யுங்கள்",
  "wa_us": "வாட்ஸ்அப் செய்யுங்கள்",
  "colour": "நிறம்",
  "nav_why": "ஏன் நாங்கள்",
  "nav_services": "சேவைகள்",
  "nav_plans": "திட்டங்கள்",
  "nav_work": "எங்கள் பணிகள்",
  "nav_reviews": "மதிப்புரைகள்",
  "nav_contact": "தொடர்பு",
  "start": "உங்கள் திட்டத்தைத் தொடங்குங்கள்",
  "start_short": "திட்டம் தொடங்க",
  "see_work": "எங்கள் பணிகளைப் பாருங்கள்",
  "kicker": "உங்கள் முழுமையான",
  "h1": "டிஜிட்டல் வளர்ச்சி கூட்டாளர்",
  "lede": "வளரும் வணிகங்களுக்காக இணையதளங்கள், ஆன்லைன் கடைகள் மற்றும் மார்க்கெட்டிங்கை நாங்கள் வடிவமைத்து, உருவாக்கி, வளர்க்கிறோம். முதல் பக்கம் முதல் முதல் விற்பனை வரை, அதற்குப் பிறகும், ஒரே குழு.",
  "st_small": "உங்கள் வணிகத்திற்கு ஆன்லைனில் தேவையான அனைத்தும்,",
  "st_big": "16 சேவைகள்",
  "st_rest": "ஒரே குழுவிடமிருந்து.",
  "st_sub": "இணையதளங்கள், ஆன்லைன் கடைகள், SEO, விளம்பரங்கள், சமூக ஊடகம் மற்றும் பிராண்டிங் அனைத்தும் ஒரே இலக்குக்காக ஒன்றாகத் திட்டமிடப்படுகின்றன: உங்களுக்கு அதிக வாடிக்கையாளர்கள்.",
  "svc_h2": "உங்கள் வணிகத்திற்காக நாங்கள் செய்வது",
  "handle": "அனைத்தையும் நாங்களே பார்த்துக்கொள்கிறோம்",
  "plans_h2": "உங்களுக்கேற்ற திட்டங்கள்",
  "plans_sub": "ஒரு தொடக்கப் புள்ளியைத் தேர்ந்தெடுங்கள். ஒவ்வொரு திட்டத்திற்கும் உங்கள் தேவைகளின் அடிப்படையில் தனிப்பட்ட விலைப்புள்ளி வழங்கப்படும்.",
  "quote": "தனிப்பட்ட விலைப்புள்ளி",
  "get_quote": "விலைப்புள்ளி பெறுங்கள்",
  "ind_h2": "உங்களைப் போன்ற வணிகங்களுக்காக உருவாக்கப்பட்டது",
  "work_h2": "உண்மையான வணிகங்களுக்கான நேரடி இணையதளங்கள்",
  "rev_h2": "எங்கள் வாடிக்கையாளர்கள் சொல்வது",
  "rev_sub": "வடிவமைப்புக்காக மாதிரி மதிப்புரைகள் காட்டப்பட்டுள்ளன. உங்கள் உண்மையான வாடிக்கையாளர் மதிப்புரைகள் இங்கே வரும்.",
  "faq_h2": "கேள்விகள் உள்ளதா?",
  "spot_h2": "இனி காத்திருக்க வேண்டாம்.<br>இன்றே வளரத் தொடங்குங்கள்.",
  "form_h3": "உங்கள் வணிகத்தைப் பற்றிச் சொல்லுங்கள்",
  "form_note": "எழுத்துப்பூர்வ வேலை விவரம் மற்றும் தனிப்பட்ட விலைப்புள்ளியுடன் பதிலளிக்கிறோம்.",
  "or": "அல்லது விசாரணை அனுப்புங்கள்",
  "send": "விசாரணை அனுப்புங்கள்",
  "nav_about": "எங்களைப் பற்றி",
  "about_h2": "இரண்டு நிறுவனர்கள். ஒரே குழு.",
  "about_sub": "எங்களில் ஒருவர் உங்கள் இணையதளத்தை உருவாக்குகிறார். மற்றவர் அது உங்களுக்கு வாடிக்கையாளர்களைக் கொண்டுவருவதை உறுதி செய்கிறார். முதல் அழைப்பு முதல் வெளியீட்டுக்குப் பிறகும், வேலை செய்பவர்களிடமே நேரடியாகப் பேசுவீர்கள்."
 },
 "kn": {
  "email_us": "ಇಮೇಲ್ ಮಾಡಿ",
  "wa_us": "ವಾಟ್ಸಾಪ್ ಮಾಡಿ",
  "colour": "ಬಣ್ಣ",
  "nav_why": "ನಾವೇ ಏಕೆ",
  "nav_services": "ಸೇವೆಗಳು",
  "nav_plans": "ಯೋಜನೆಗಳು",
  "nav_work": "ನಮ್ಮ ಕೆಲಸ",
  "nav_reviews": "ವಿಮರ್ಶೆಗಳು",
  "nav_contact": "ಸಂಪರ್ಕಿಸಿ",
  "start": "ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್ ಪ್ರಾರಂಭಿಸಿ",
  "start_short": "ಪ್ರಾಜೆಕ್ಟ್ ಪ್ರಾರಂಭಿಸಿ",
  "see_work": "ನಮ್ಮ ಕೆಲಸ ನೋಡಿ",
  "kicker": "ನಿಮ್ಮ ಸಂಪೂರ್ಣ",
  "h1": "ಡಿಜಿಟಲ್ ಗ್ರೋತ್ ಪಾರ್ಟ್ನರ್",
  "lede": "ಬೆಳೆಯುತ್ತಿರುವ ವ್ಯವಹಾರಗಳಿಗಾಗಿ ವೆಬ್‌ಸೈಟ್‌ಗಳು, ಆನ್‌ಲೈನ್ ಸ್ಟೋರ್‌ಗಳು ಮತ್ತು ಮಾರ್ಕೆಟಿಂಗ್ ಅನ್ನು ನಾವು ವಿನ್ಯಾಸಗೊಳಿಸಿ, ನಿರ್ಮಿಸಿ, ಬೆಳೆಸುತ್ತೇವೆ. ಮೊದಲ ಪುಟದಿಂದ ಮೊದಲ ಮಾರಾಟದವರೆಗೆ, ನಂತರವೂ, ಒಂದೇ ತಂಡ.",
  "st_small": "ನಿಮ್ಮ ವ್ಯವಹಾರಕ್ಕೆ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಬೇಕಾದ ಎಲ್ಲವೂ,",
  "st_big": "16 ಸೇವೆಗಳು",
  "st_rest": "ಒಂದೇ ತಂಡದಿಂದ.",
  "st_sub": "ವೆಬ್‌ಸೈಟ್‌ಗಳು, ಆನ್‌ಲೈನ್ ಸ್ಟೋರ್‌ಗಳು, SEO, ಜಾಹೀರಾತುಗಳು, ಸೋಶಿಯಲ್ ಮೀಡಿಯಾ ಮತ್ತು ಬ್ರ್ಯಾಂಡಿಂಗ್ ಎಲ್ಲವನ್ನೂ ಒಂದೇ ಗುರಿಗಾಗಿ ಒಟ್ಟಿಗೆ ಯೋಜಿಸುತ್ತೇವೆ: ನಿಮಗೆ ಹೆಚ್ಚು ಗ್ರಾಹಕರು.",
  "svc_h2": "ನಿಮ್ಮ ವ್ಯವಹಾರಕ್ಕಾಗಿ ನಾವು ಏನು ಮಾಡುತ್ತೇವೆ",
  "handle": "ಎಲ್ಲವನ್ನೂ ನಾವೇ ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ",
  "plans_h2": "ನಿಮಗಾಗಿ ರೂಪಿಸಿದ ಯೋಜನೆಗಳು",
  "plans_sub": "ಒಂದು ಆರಂಭಿಕ ಯೋಜನೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಪ್ರತಿ ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ ನಿಮ್ಮ ಅಗತ್ಯಗಳ ಆಧಾರದ ಮೇಲೆ ಪ್ರತ್ಯೇಕ ಕೊಟೇಶನ್ ನೀಡುತ್ತೇವೆ.",
  "quote": "ಪ್ರತ್ಯೇಕ ಕೊಟೇಶನ್",
  "get_quote": "ಕೊಟೇಶನ್ ಪಡೆಯಿರಿ",
  "ind_h2": "ನಿಮ್ಮಂತಹ ವ್ಯವಹಾರಗಳಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ",
  "work_h2": "ನಿಜವಾದ ವ್ಯವಹಾರಗಳಿಗೆ ಲೈವ್ ವೆಬ್‌ಸೈಟ್‌ಗಳು",
  "rev_h2": "ನಮ್ಮ ಗ್ರಾಹಕರು ಏನು ಹೇಳುತ್ತಾರೆ",
  "rev_sub": "ವಿನ್ಯಾಸಕ್ಕಾಗಿ ಮಾದರಿ ವಿಮರ್ಶೆಗಳನ್ನು ತೋರಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ನಿಜವಾದ ಗ್ರಾಹಕರ ವಿಮರ್ಶೆಗಳು ಇಲ್ಲಿ ಬರುತ್ತವೆ.",
  "faq_h2": "ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?",
  "spot_h2": "ಇನ್ನು ಕಾಯಬೇಡಿ.<br>ಇಂದೇ ಬೆಳೆಯಲು ಪ್ರಾರಂಭಿಸಿ.",
  "form_h3": "ನಿಮ್ಮ ವ್ಯವಹಾರದ ಬಗ್ಗೆ ತಿಳಿಸಿ",
  "form_note": "ಲಿಖಿತ ಕೆಲಸದ ವಿವರ ಮತ್ತು ಪ್ರತ್ಯೇಕ ಕೊಟೇಶನ್‌ನೊಂದಿಗೆ ನಾವು ಉತ್ತರಿಸುತ್ತೇವೆ.",
  "or": "ಅಥವಾ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
  "send": "ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
  "nav_about": "ನಮ್ಮ ಬಗ್ಗೆ",
  "about_h2": "ಇಬ್ಬರು ಸಂಸ್ಥಾಪಕರು. ಒಂದೇ ತಂಡ.",
  "about_sub": "ನಮ್ಮಲ್ಲಿ ಒಬ್ಬರು ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್ ನಿರ್ಮಿಸುತ್ತಾರೆ. ಇನ್ನೊಬ್ಬರು ಅದು ನಿಮಗೆ ಗ್ರಾಹಕರನ್ನು ತರುವಂತೆ ನೋಡಿಕೊಳ್ಳುತ್ತಾರೆ. ಮೊದಲ ಕರೆಯಿಂದ ಲಾಂಚ್ ನಂತರವೂ, ಕೆಲಸ ಮಾಡುವವರೊಂದಿಗೇ ನೀವು ನೇರವಾಗಿ ಮಾತನಾಡುತ್ತೀರಿ."
 },
 "de": {
  "email_us": "E-Mail senden",
  "wa_us": "WhatsApp",
  "colour": "Farbe",
  "nav_why": "Warum wir",
  "nav_services": "Leistungen",
  "nav_plans": "Pakete",
  "nav_work": "Projekte",
  "nav_reviews": "Bewertungen",
  "nav_contact": "Kontakt",
  "start": "Projekt starten",
  "start_short": "Projekt starten",
  "see_work": "Unsere Projekte ansehen",
  "kicker": "Ihr kompletter",
  "h1": "Partner für digitales Wachstum",
  "lede": "Wir gestalten, entwickeln und vermarkten Websites und Onlineshops für wachsende Unternehmen. Ein Team, von der ersten Seite bis zum ersten Verkauf und darüber hinaus.",
  "st_small": "Alles, was Ihr Unternehmen online braucht,",
  "st_big": "16 LEISTUNGEN",
  "st_rest": "aus einer Hand.",
  "st_sub": "Websites, Onlineshops, SEO, Anzeigen, Social Media und Branding, gemeinsam geplant für ein Ziel: mehr Kunden für Sie.",
  "svc_h2": "Was wir für Ihr Unternehmen tun",
  "handle": "wir kümmern uns um alles",
  "plans_h2": "Pakete nach Ihren Wünschen",
  "plans_sub": "Wählen Sie einen Ausgangspunkt. Jedes Projekt erhält ein individuelles Angebot nach Ihren Anforderungen.",
  "quote": "Individuelles Angebot",
  "get_quote": "Angebot anfordern",
  "ind_h2": "Für Unternehmen wie Ihres gemacht",
  "work_h2": "Live-Websites für echte Unternehmen",
  "rev_h2": "Was unsere Kunden sagen",
  "rev_sub": "Beispielbewertungen für das Layout. Hier erscheinen die echten Bewertungen Ihrer Kunden.",
  "faq_h2": "Fragen?",
  "spot_h2": "Nicht länger warten.<br>Heute wachsen.",
  "form_h3": "Erzählen Sie uns von Ihrem Unternehmen",
  "form_note": "Wir antworten mit einem schriftlichen Leistungsumfang und einem individuellen Angebot.",
  "or": "oder Anfrage senden",
  "send": "Anfrage senden",
  "nav_about": "Über uns",
  "about_h2": "Zwei Gründer. Ein Team.",
  "about_sub": "Einer von uns baut Ihre Website. Der andere sorgt dafür, dass sie Ihnen Kunden bringt. Sie sprechen direkt mit den Menschen, die die Arbeit machen, vom ersten Gespräch bis lange nach dem Launch."
 },
 "pl": {
  "email_us": "Napisz e-mail",
  "wa_us": "WhatsApp",
  "colour": "Kolor",
  "nav_why": "Dlaczego my",
  "nav_services": "Usługi",
  "nav_plans": "Pakiety",
  "nav_work": "Realizacje",
  "nav_reviews": "Opinie",
  "nav_contact": "Kontakt",
  "start": "Rozpocznij projekt",
  "start_short": "Rozpocznij projekt",
  "see_work": "Zobacz realizacje",
  "kicker": "Twój kompleksowy",
  "h1": "Partner Cyfrowego Wzrostu",
  "lede": "Projektujemy, tworzymy i rozwijamy strony internetowe, sklepy online i marketing dla rozwijających się firm. Jeden zespół, od pierwszej strony do pierwszej sprzedaży i dalej.",
  "st_small": "Wszystko, czego Twoja firma potrzebuje w sieci,",
  "st_big": "16 USŁUG",
  "st_rest": "od jednego zespołu.",
  "st_sub": "Strony, sklepy online, SEO, reklamy, media społecznościowe i branding, planowane razem dla jednego celu: więcej klientów dla Ciebie.",
  "svc_h2": "Co robimy dla Twojej firmy",
  "handle": "zajmiemy się wszystkim",
  "plans_h2": "Pakiety dopasowane do Ciebie",
  "plans_sub": "Wybierz punkt startowy. Każdy projekt otrzymuje indywidualną wycenę według Twoich potrzeb.",
  "quote": "Indywidualna wycena",
  "get_quote": "Poproś o wycenę",
  "ind_h2": "Stworzone dla firm takich jak Twoja",
  "work_h2": "Działające strony dla prawdziwych firm",
  "rev_h2": "Co mówią nasi klienci",
  "rev_sub": "Przykładowe opinie do układu strony. Tutaj pojawią się prawdziwe opinie Twoich klientów.",
  "faq_h2": "Masz pytania?",
  "spot_h2": "Przestań czekać.<br>Zacznij rosnąć już dziś.",
  "form_h3": "Opowiedz nam o swojej firmie",
  "form_note": "Odpowiadamy z pisemnym zakresem prac i indywidualną wyceną.",
  "or": "lub wyślij zapytanie",
  "send": "Wyślij zapytanie",
  "nav_about": "O nas",
  "about_h2": "Dwóch założycieli. Jeden zespół.",
  "about_sub": "Jeden z nas tworzy Twoją stronę. Drugi dba o to, by przyciągała klientów. Rozmawiasz bezpośrednio z osobami, które wykonują pracę, od pierwszej rozmowy aż długo po starcie."
 }
};
Object.assign(base, more);

export const I18N = base;

@Injectable({ providedIn: 'root' })
export class I18nService {
  private doc = inject(DOCUMENT);
  private browser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly lang = signal('en');
  readonly current = computed(() => languages.find((l) => l.code === this.lang()) ?? languages[0]);

  constructor() {
    if (!this.browser) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem('avyu-lang');
    } catch {}
    if (saved && I18N[saved]) this.set(saved);
  }

  /** Translated text for a key, falling back to English */
  t(key: string): string {
    return I18N[this.lang()]?.[key] ?? I18N['en'][key] ?? key;
  }

  set(code: string) {
    if (!I18N[code]) return;
    this.lang.set(code);
    const root = this.doc.documentElement;
    root.lang = code;
    root.dir = code === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('avyu-lang', code);
    } catch {}
  }
}
