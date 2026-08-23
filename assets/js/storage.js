
(function(){
  const KEYS = {
    news:'the90i_news_articles', breaking:'the90i_news_breaking', gallery:'the90i_news_gallery',
    videos:'the90i_news_videos', epapers:'the90i_news_epapers', init:'the90i_news_initialized',
    theme:'the90i_theme', session:'the90i_admin_session', settings:'the90i_settings'
  };
  const DB_NAME='the90i_media_db', DB_VERSION=1, STORE='files';

  const initialArticles = [
    {id:1,title:'बिहार कैबिनेट ने ग्रामीण सड़क योजना के दूसरे चरण को मंजूरी दी',slug:'bihar-cabinet-rural-road-phase-2',category:'बिहार',image:'assets/images/placeholder.svg',summary:'नई योजना से 12 जिलों में 1,800 किलोमीटर सड़कों के उन्नयन का रास्ता साफ हुआ।',content:'<p>बिहार सरकार की कैबिनेट बैठक में ग्रामीण सड़क योजना के दूसरे चरण को मंजूरी दी गई। अधिकारियों के मुताबिक इस चरण में उन पंचायतों को प्राथमिकता दी जाएगी जहां वर्षा के दौरान आवागमन प्रभावित होता है।</p><p>लोक निर्माण विभाग ने बताया कि परियोजना का काम तीन पैकेज में होगा और निगरानी के लिए जिला स्तरीय तकनीकी समिति बनाई गई है।</p><p>सरकार का दावा है कि इससे कृषि उपज को बाजार तक पहुंचाने में समय कम होगा और स्थानीय रोजगार भी बढ़ेगा।</p>',author:'राहुल कुमार',date:'2026-08-22',time:'10:20',featured:true,breaking:true,views:1240,tags:['बिहार','सड़क','कैबिनेट']},
    {id:2,title:'पटना में नई इलेक्ट्रिक बस सेवा शुरू, पहले दिन 18 हजार यात्रियों ने किया सफर',slug:'patna-electric-bus-service-start',category:'बिहार',image:'assets/images/placeholder.svg',summary:'शहर के पांच रूट पर इलेक्ट्रिक बसें उतारी गईं, किराया सामान्य बसों के बराबर रखा गया।',content:'<p>पटना में इलेक्ट्रिक बस सेवा की शुरुआत के साथ सार्वजनिक परिवहन में बड़ा बदलाव देखने को मिला है। परिवहन विभाग ने बताया कि शुरुआती चरण में 50 बसें चलाई जा रही हैं।</p><p>बसों में जीपीएस ट्रैकिंग, सीसीटीवी और पैनिक बटन की सुविधा दी गई है।</p><p>यात्रियों ने साफ-सफाई और कम शोर को इस सेवा की बड़ी खासियत बताया।</p>',author:'अनामिका सिंह',date:'2026-08-22',time:'14:30',featured:true,breaking:false,views:980,tags:['पटना','परिवहन','इलेक्ट्रिक बस']},
    {id:3,title:'देशभर में मानसून सामान्य, कृषि मंत्रालय ने खरीफ उत्पादन बढ़ने का अनुमान जताया',slug:'monsoon-normal-kharif-output',category:'देश',image:'assets/images/placeholder.svg',summary:'मानसून की संतुलित बारिश से धान और दाल उत्पादन में सुधार की उम्मीद।',content:'<p>कृषि मंत्रालय ने मानसून की स्थिति पर जारी रिपोर्ट में कहा है कि अधिकतर राज्यों में बारिश सामान्य दायरे में है।</p><p>विशेषज्ञों के अनुसार समय पर बुआई होने से धान, मक्का और दाल की पैदावार बेहतर रह सकती है।</p><p>हालांकि कुछ जिलों में जलभराव की समस्या के कारण फसल सुरक्षा पर ध्यान देने की सलाह दी गई है।</p>',author:'संदीप मिश्रा',date:'2026-08-21',time:'09:15',featured:true,breaking:true,views:1540,tags:['देश','मानसून','कृषि']},
    {id:4,title:'लोकसभा में शिक्षा सुधार विधेयक पेश, सरकारी स्कूलों में डिजिटल लैब पर जोर',slug:'education-reform-bill-digital-labs',category:'शिक्षा',image:'assets/images/placeholder.svg',summary:'विधेयक में कक्षा 6 से स्किल-आधारित डिजिटल पाठ्यक्रम लागू करने का प्रस्ताव।',content:'<p>लोकसभा में पेश शिक्षा सुधार विधेयक में सरकारी स्कूलों में डिजिटल लैब स्थापित करने का लक्ष्य रखा गया है।</p><p>मंत्रालय के अनुसार ग्रामीण क्षेत्रों में विशेष फंड से लैब और प्रशिक्षित शिक्षकों की नियुक्ति की जाएगी।</p><p>शिक्षा विशेषज्ञों ने कहा कि इस पहल से डिजिटल अंतर कम करने में मदद मिल सकती है।</p>',author:'प्रीति झा',date:'2026-08-20',time:'13:05',featured:false,breaking:false,views:860,tags:['शिक्षा','लोकसभा','डिजिटल लैब']},
    {id:5,title:'रेलवे भर्ती बोर्ड ने तकनीशियन पदों के लिए आवेदन तिथि बढ़ाई',slug:'rrb-technician-date-extended',category:'रोजगार',image:'assets/images/placeholder.svg',summary:'उम्मीदवार अब 10 सितंबर तक आवेदन कर सकेंगे; फीस भुगतान की नई समयसीमा जारी।',content:'<p>रेलवे भर्ती बोर्ड ने तकनीशियन पदों की भर्ती प्रक्रिया में आवेदन तिथि बढ़ा दी है।</p><p>बोर्ड ने स्पष्ट किया कि तकनीकी कारणों से कई अभ्यर्थी आवेदन नहीं कर पाए थे, इसलिए यह फैसला लिया गया।</p><p>आधिकारिक वेबसाइट पर संशोधित कैलेंडर उपलब्ध करा दिया गया है।</p>',author:'नेहा वर्मा',date:'2026-08-21',time:'17:40',featured:false,breaking:true,views:2030,tags:['रोजगार','रेलवे भर्ती','परीक्षा']},
    {id:6,title:'दिल्ली में महिला सुरक्षा के लिए 2,000 अतिरिक्त सीसीटीवी कैमरे लगेंगे',slug:'delhi-women-safety-cctv',category:'राजनीति',image:'assets/images/placeholder.svg',summary:'राज्य सरकार ने संवेदनशील क्षेत्रों में निगरानी बढ़ाने की योजना जारी की।',content:'<p>दिल्ली सरकार ने महिला सुरक्षा को लेकर नई निगरानी योजना की घोषणा की है।</p><p>पुलिस और नगर निकाय संयुक्त रूप से उन स्थानों को चिन्हित करेंगे जहां अपराध की घटनाएं अधिक हैं।</p><p>अधिकारियों ने कहा कि कंट्रोल रूम से रियल टाइम मॉनिटरिंग की जाएगी।</p>',author:'अभिषेक पांडेय',date:'2026-08-20',time:'20:00',featured:false,breaking:false,views:790,tags:['राजनीति','दिल्ली','महिला सुरक्षा']},
    {id:7,title:'मुजफ्फरपुर में बैंक लूटकांड का मास्टरमाइंड गिरफ्तार',slug:'muzaffarpur-bank-robbery-arrest',category:'क्राइम',image:'assets/images/placeholder.svg',summary:'एसटीएफ और स्थानीय पुलिस की संयुक्त कार्रवाई में आरोपी पकड़ा गया।',content:'<p>मुजफ्फरपुर बैंक लूटकांड में फरार चल रहे मुख्य आरोपी को पुलिस ने गिरफ्तार कर लिया है।</p><p>पुलिस के मुताबिक आरोपी की गिरफ्तारी से गिरोह के नेटवर्क की अहम जानकारी मिली है।</p><p>मामले में आगे की पूछताछ जारी है और अन्य संदिग्धों की तलाश की जा रही है।</p>',author:'विकास राज',date:'2026-08-22',time:'07:50',featured:false,breaking:true,views:1320,tags:['क्राइम','मुजफ्फरपुर','पुलिस']},
    {id:8,title:'भारतीय शेयर बाजार में आईटी और बैंकिंग शेयरों की मजबूत बढ़त',slug:'stock-market-it-banking-gains',category:'व्यापार',image:'assets/images/placeholder.svg',summary:'सेंसेक्स 520 अंक चढ़ा, निवेशकों का भरोसा बढ़ा।',content:'<p>घरेलू शेयर बाजार में आज आईटी और बैंकिंग सेक्टर ने बढ़त दर्ज की।</p><p>विश्लेषकों का कहना है कि वैश्विक संकेतों और मजबूत तिमाही नतीजों से निवेशकों का रुख सकारात्मक रहा।</p><p>मिडकैप और स्मॉलकैप शेयरों में भी खरीदारी देखी गई।</p>',author:'रुचि अग्रवाल',date:'2026-08-22',time:'16:10',featured:true,breaking:false,views:910,tags:['व्यापार','शेयर बाजार','आईटी']},
    {id:9,title:'एशिया कप से पहले टीम इंडिया ने फिटनेस कैंप में की खास तैयारी',slug:'team-india-fitness-camp-asia-cup',category:'खेल',image:'assets/images/placeholder.svg',summary:'कोचिंग स्टाफ ने तेज गेंदबाजों और फील्डिंग यूनिट पर विशेष फोकस रखा।',content:'<p>एशिया कप से पहले टीम इंडिया का तैयारी शिविर शुरू हो गया है।</p><p>कैंप में खिलाड़ियों के फिटनेस टेस्ट के साथ मैच सिचुएशन ड्रिल कराई जा रही है।</p><p>प्रबंधन का मानना है कि बहु-फॉर्मेट चुनौतियों के लिए यह चरण अहम है।</p>',author:'दीपक शेखर',date:'2026-08-19',time:'18:25',featured:false,breaking:false,views:1160,tags:['खेल','क्रिकेट','एशिया कप']},
    {id:10,title:'नई फिल्म रिलीज पर पहले वीकेंड में रिकॉर्ड ओपनिंग',slug:'new-film-record-opening-weekend',category:'मनोरंजन',image:'assets/images/placeholder.svg',summary:'फिल्म ने तीन दिनों में 120 करोड़ रुपये का कलेक्शन दर्ज किया।',content:'<p>हिंदी सिनेमा की नई रिलीज ने बॉक्स ऑफिस पर शानदार शुरुआत की है।</p><p>ट्रेड विश्लेषकों के अनुसार मेट्रो शहरों के साथ टियर-2 बाजारों में भी दर्शकों की अच्छी प्रतिक्रिया मिली।</p><p>फिल्म की कहानी और संगीत को लेकर सोशल मीडिया पर चर्चा तेज है।</p>',author:'कविता सिन्हा',date:'2026-08-21',time:'11:05',featured:false,breaking:false,views:1405,tags:['मनोरंजन','फिल्म','बॉक्स ऑफिस']},
    {id:11,title:'छोटे शहरों में स्टार्टअप निवेश बढ़ा, फिनटेक और एग्रीटेक आगे',slug:'startup-investment-tier2-growth',category:'टेक्नोलॉजी',image:'assets/images/placeholder.svg',summary:'नई फंडिंग रिपोर्ट में पटना, इंदौर और जयपुर जैसे शहरों का नाम शामिल।',content:'<p>स्टार्टअप इकोसिस्टम पर आई ताज़ा रिपोर्ट में छोटे शहरों की हिस्सेदारी बढ़ने का संकेत मिला है।</p><p>फिनटेक, हेल्थटेक और एग्रीटेक में निवेशकों की रुचि सबसे अधिक रही।</p><p>विशेषज्ञों का कहना है कि डिजिटल पेमेंट और इंटरनेट पहुंच ने इस बदलाव को गति दी है।</p>',author:'अरुण तिवारी',date:'2026-08-20',time:'15:35',featured:false,breaking:false,views:875,tags:['टेक्नोलॉजी','स्टार्टअप','निवेश']},
    {id:12,title:'विश्व स्वास्थ्य एजेंसी ने नई वैक्सीन गाइडलाइन जारी की',slug:'who-new-vaccine-guideline',category:'विश्व',image:'assets/images/placeholder.svg',summary:'उच्च जोखिम समूह के लिए बूस्टर कार्यक्रम को प्राथमिकता देने की सलाह।',content:'<p>विश्व स्वास्थ्य एजेंसी ने सदस्य देशों के लिए नई वैक्सीन गाइडलाइन जारी की है।</p><p>गाइडलाइन में बुजुर्गों, गंभीर बीमारी वाले मरीजों और स्वास्थ्यकर्मियों के लिए बूस्टर डोज़ पर जोर दिया गया है।</p><p>कई देशों ने इस सुझाव के आधार पर अपनी रणनीति अपडेट करने की बात कही है।</p>',author:'ज्योति मिश्रा',date:'2026-08-19',time:'08:55',featured:false,breaking:false,views:690,tags:['विश्व','स्वास्थ्य','वैक्सीन']},
    {id:13,title:'बिहार बोर्ड ने इंटर प्रैक्टिकल परीक्षा का नया कैलेंडर जारी किया',slug:'bihar-board-practical-calendar',category:'शिक्षा',image:'assets/images/placeholder.svg',summary:'प्रैक्टिकल परीक्षाएं 12 नवंबर से, एडमिट कार्ड ऑनलाइन उपलब्ध होंगे।',content:'<p>बिहार विद्यालय परीक्षा समिति ने इंटरमीडिएट प्रैक्टिकल परीक्षा का कैलेंडर जारी कर दिया है।</p><p>स्कूलों को निर्देश दिया गया है कि लैब संसाधनों की उपलब्धता सुनिश्चित करें।</p><p>छात्रों के लिए हेल्पलाइन भी सक्रिय की गई है।</p>',author:'रोहित आनंद',date:'2026-08-18',time:'12:45',featured:false,breaking:false,views:780,tags:['बिहार','शिक्षा','बोर्ड परीक्षा']},
    {id:14,title:'राज्यसभा में डिजिटल डेटा संरक्षण पर तीखी बहस',slug:'rajyasabha-data-protection-debate',category:'राजनीति',image:'assets/images/placeholder.svg',summary:'विपक्ष ने निगरानी तंत्र पर सवाल उठाए, सरकार ने सुरक्षा प्रावधान गिनाए।',content:'<p>राज्यसभा में डिजिटल डेटा संरक्षण से जुड़े प्रावधानों पर लंबी बहस हुई।</p><p>विपक्ष ने नागरिक निजता और जवाबदेही तंत्र की मजबूती की मांग की।</p><p>सरकार ने कहा कि कानून में डेटा सुरक्षा के लिए बहुस्तरीय प्रावधान मौजूद हैं।</p>',author:'स्वाति रंजन',date:'2026-08-18',time:'19:20',featured:false,breaking:false,views:990,tags:['राजनीति','डेटा संरक्षण','संसद']},
    {id:15,title:'सीतामढ़ी में बाढ़ राहत शिविरों में स्वास्थ्य टीमों की तैनाती',slug:'sitamarhi-flood-relief-health-teams',category:'बिहार',image:'assets/images/placeholder.svg',summary:'राहत शिविरों में दवा, स्वच्छ पानी और टीकाकरण की व्यवस्था बढ़ाई गई।',content:'<p>सीतामढ़ी के बाढ़ प्रभावित इलाकों में राहत शिविरों का दायरा बढ़ाया गया है।</p><p>स्वास्थ्य विभाग ने मोबाइल मेडिकल यूनिट तैनात कर दी है जो रोज़ाना जांच कर रही है।</p><p>स्थानीय प्रशासन ने कहा कि सुरक्षित पेयजल की आपूर्ति प्राथमिकता में है।</p>',author:'मनीष झा',date:'2026-08-22',time:'06:40',featured:true,breaking:true,views:1670,tags:['बिहार','बाढ़','राहत']},
    {id:16,title:'साइबर ठगी के मामलों में 30% वृद्धि, पुलिस ने एडवाइजरी जारी की',slug:'cyber-fraud-rise-advisory',category:'क्राइम',image:'assets/images/placeholder.svg',summary:'फर्जी लिंक, स्क्रीन-शेयरिंग और ओटीपी साझा न करने की अपील।',content:'<p>साइबर सेल की रिपोर्ट के अनुसार ऑनलाइन ठगी के मामलों में तेज वृद्धि हुई है।</p><p>पुलिस ने नागरिकों से अपील की है कि अज्ञात कॉल और लिंक पर व्यक्तिगत जानकारी साझा न करें।</p><p>संदिग्ध लेनदेन की स्थिति में हेल्पलाइन पर तुरंत शिकायत दर्ज करने को कहा गया है।</p>',author:'अंकित श्रीवास्तव',date:'2026-08-17',time:'21:00',featured:false,breaking:false,views:1210,tags:['क्राइम','साइबर फ्रॉड','एडवाइजरी']},
    {id:17,title:'राष्ट्रीय राजमार्ग परियोजनाओं में रिकॉर्ड निवेश, लॉजिस्टिक्स लागत घटने की उम्मीद',slug:'national-highway-record-investment',category:'देश',image:'assets/images/placeholder.svg',summary:'इंफ्रास्ट्रक्चर मंत्रालय ने 8 राज्यों में नए कॉरिडोर की घोषणा की।',content:'<p>राष्ट्रीय राजमार्ग परियोजनाओं में इस वर्ष रिकॉर्ड निवेश की घोषणा की गई है।</p><p>मंत्रालय ने कहा कि नए कॉरिडोर से उद्योग और कृषि दोनों क्षेत्रों को लाभ मिलेगा।</p><p>विशेषज्ञों ने इसे सप्लाई चेन दक्षता के लिए अहम बताया है।</p>',author:'धीरज चौधरी',date:'2026-08-16',time:'10:05',featured:false,breaking:false,views:845,tags:['देश','इंफ्रास्ट्रक्चर','राजमार्ग']},
    {id:18,title:'आईटी कंपनियों में कैंपस हायरिंग फिर तेज, फ्रेशर्स के लिए नए अवसर',slug:'it-campus-hiring-picks-up',category:'रोजगार',image:'assets/images/placeholder.svg',summary:'सॉफ्टवेयर, डेटा एनालिटिक्स और साइबर सिक्योरिटी प्रोफाइल में मांग बढ़ी।',content:'<p>आईटी सेक्टर में कैंपस हायरिंग गतिविधियों में दोबारा तेजी आई है।</p><p>कॉलेजों के प्लेसमेंट सेल के मुताबिक इस बार कौशल आधारित चयन पर अधिक जोर है।</p><p>उद्योग विशेषज्ञों ने छात्रों को प्रोजेक्ट पोर्टफोलियो मजबूत करने की सलाह दी है।</p>',author:'प्रियांशु गुप्ता',date:'2026-08-15',time:'14:10',featured:false,breaking:false,views:1330,tags:['रोजगार','आईटी','कैंपस प्लेसमेंट']},
    {id:19,title:'भारत ने एशियाई जूनियर एथलेटिक्स में 14 पदक जीते',slug:'india-junior-athletics-14-medals',category:'खेल',image:'assets/images/placeholder.svg',summary:'स्प्रिंट और लंबी कूद में खिलाड़ियों ने शानदार प्रदर्शन किया।',content:'<p>एशियाई जूनियर एथलेटिक्स चैंपियनशिप में भारत ने कुल 14 पदक जीतकर नया रिकॉर्ड बनाया।</p><p>कोचिंग स्टाफ ने कहा कि जमीनी स्तर पर प्रशिक्षण ढांचे में सुधार का असर दिख रहा है।</p><p>अब फोकस अगले वैश्विक टूर्नामेंट की तैयारी पर है।</p>',author:'रिद्धि मेहरा',date:'2026-08-15',time:'18:05',featured:false,breaking:false,views:1025,tags:['खेल','एथलेटिक्स','भारत']},
    {id:20,title:'त्योहार सीजन से पहले ई-कॉमर्स कंपनियों ने लॉजिस्टिक्स नेटवर्क बढ़ाया',slug:'ecommerce-festive-logistics-expansion',category:'व्यापार',image:'assets/images/placeholder.svg',summary:'डिलीवरी समय घटाने के लिए नए वेयरहाउस और सॉर्टिंग सेंटर शुरू।',content:'<p>ई-कॉमर्स सेक्टर में त्योहार सीजन की तैयारी शुरू हो गई है।</p><p>कंपनियां टियर-2 और टियर-3 शहरों में लॉजिस्टिक्स नेटवर्क का विस्तार कर रही हैं।</p><p>उद्योग रिपोर्ट के मुताबिक ग्राहक अनुभव और तेज डिलीवरी इस रणनीति का केंद्र है।</p>',author:'श्रुति जैन',date:'2026-08-14',time:'09:30',featured:false,breaking:false,views:935,tags:['व्यापार','ई-कॉमर्स','लॉजिस्टिक्स']},
    {id:21,title:'नई अंतरिक्ष वेधशाला मिशन के पहले चरण में सफल परीक्षण',slug:'space-observatory-successful-test',category:'टेक्नोलॉजी',image:'assets/images/placeholder.svg',summary:'वैज्ञानिकों ने बताया कि पेलोड कैलिब्रेशन समय से पहले पूरा हुआ।',content:'<p>भारतीय अंतरिक्ष समुदाय के लिए नई वेधशाला मिशन का पहला चरण सफल रहा।</p><p>टेस्ट में संचार और सटीक पोजिशनिंग सिस्टम की पुष्टि की गई।</p><p>विशेषज्ञों का कहना है कि यह गहरे अंतरिक्ष अध्ययन के लिए महत्वपूर्ण कदम है।</p>',author:'मेघा नायर',date:'2026-08-14',time:'16:55',featured:false,breaking:false,views:1100,tags:['टेक्नोलॉजी','अंतरिक्ष','मिशन']},
    {id:22,title:'विश्व ऊर्जा मंच में हरित हाइड्रोजन सहयोग पर सहमति',slug:'global-energy-forum-green-hydrogen',category:'विश्व',image:'assets/images/placeholder.svg',summary:'कई देशों ने स्वच्छ ऊर्जा निवेश और तकनीकी साझेदारी बढ़ाने की घोषणा की।',content:'<p>विश्व ऊर्जा मंच में हरित हाइड्रोजन के लिए बहुपक्षीय सहयोग बढ़ाने पर सहमति बनी।</p><p>प्रतिनिधियों ने लागत घटाने और इंफ्रास्ट्रक्चर निर्माण पर संयुक्त रोडमैप पेश किया।</p><p>विशेषज्ञों के अनुसार यह ऊर्जा संक्रमण को गति देगा।</p>',author:'सोनल वर्मा',date:'2026-08-13',time:'22:10',featured:false,breaking:false,views:760,tags:['विश्व','ऊर्जा','हरित हाइड्रोजन']}
  ];

  const initialBreaking = [
    'बिहार कैबिनेट ने ग्रामीण सड़क योजना के दूसरे चरण को मंजूरी दी',
    'रेलवे भर्ती तकनीशियन पदों के आवेदन की तिथि 10 सितंबर तक बढ़ी',
    'सीतामढ़ी बाढ़ राहत शिविरों में स्वास्थ्य टीमें 24x7 तैनात',
    'देशभर में मानसून सामान्य, खरीफ उत्पादन बेहतर रहने की उम्मीद',
    'मुजफ्फरपुर बैंक लूटकांड में मास्टरमाइंड गिरफ्तार'
  ];
  const initialGallery = Array.from({length:10}, (_,i)=>({
    id:i+1,title:`रिपोर्ट फोटो ${i+1}`,category:['बिहार','देश','खेल','राजनीति','मनोरंजन'][i%5],
    image:`assets/images/sample/sample-${(i%5)+1}.svg`,date:`2026-08-${String(10+i).padStart(2,'0')}`,
    imageId:null
  }));
  const initialVideos = [
    {id:1,title:'पटना ग्राउंड रिपोर्ट: बारिश के बाद हालात',category:'बिहार',thumbnail:'https://img.youtube.com/vi/aqz-KE-bpKQ/hqdefault.jpg',date:'2026-08-22',url:'https://www.youtube.com/watch?v=aqz-KE-bpKQ'},
    {id:2,title:'संसद विशेष: शिक्षा विधेयक पर बहस',category:'राजनीति',thumbnail:'https://img.youtube.com/vi/ysz5S6PUM-U/hqdefault.jpg',date:'2026-08-21',url:'https://www.youtube.com/watch?v=ysz5S6PUM-U'},
    {id:3,title:'करियर बुलेटिन: सरकारी नौकरियों के अवसर',category:'रोजगार',thumbnail:'https://img.youtube.com/vi/jNQXAC9IVRw/hqdefault.jpg',date:'2026-08-20',url:'https://www.youtube.com/watch?v=jNQXAC9IVRw'},
    {id:4,title:'स्पोर्ट्स विश्लेषण: एशिया कप की तैयारी',category:'खेल',thumbnail:'https://img.youtube.com/vi/ScMzIvxBSi4/hqdefault.jpg',date:'2026-08-19',url:'https://www.youtube.com/watch?v=ScMzIvxBSi4'},
    {id:5,title:'ग्लोबल अपडेट: ऊर्जा मंच से बड़ी बातें',category:'विश्व',thumbnail:'https://img.youtube.com/vi/M7lc1UVf-VE/hqdefault.jpg',date:'2026-08-18',url:'https://www.youtube.com/watch?v=M7lc1UVf-VE'}
  ];
  const initialEpapers = [
    {id:1,name:'THE 90I NEWS - पटना संस्करण',date:'2026-08-23',pdfUrl:'assets/pdf/edition-1.pdf',pdfId:null,current:true},
    {id:2,name:'THE 90I NEWS - राष्ट्रीय संस्करण',date:'2026-08-22',pdfUrl:'assets/pdf/edition-2.pdf',pdfId:null,current:false},
    {id:3,name:'THE 90I NEWS - विशेष साप्ताहिक',date:'2026-08-21',pdfUrl:'assets/pdf/edition-3.pdf',pdfId:null,current:false}
  ];

  let dbPromise;
  function openDB(){
    if (!('indexedDB' in window)) return Promise.reject(new Error('IndexedDB not supported'));
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve,reject)=>{
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e)=>{
        const db=e.target.result;
        if(!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE,{keyPath:'id'});
      };
      req.onsuccess = ()=>resolve(req.result);
      req.onerror = ()=>reject(req.error || new Error('DB open failed'));
    });
    return dbPromise;
  }

  async function saveFile(blob, type='generic'){
    const db = await openDB();
    const id = `${type}_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;
    return new Promise((resolve,reject)=>{
      const tx = db.transaction(STORE,'readwrite');
      tx.objectStore(STORE).put({id, blob, type, createdAt: Date.now()});
      tx.oncomplete = ()=>resolve(id);
      tx.onerror = ()=>reject(tx.error || new Error('File save failed'));
    });
  }
  async function getFileBlob(id){
    if(!id) return null;
    const db = await openDB();
    return new Promise((resolve,reject)=>{
      const tx = db.transaction(STORE,'readonly');
      const req = tx.objectStore(STORE).get(id);
      req.onsuccess = ()=>resolve(req.result ? req.result.blob : null);
      req.onerror = ()=>reject(req.error || new Error('File read failed'));
    });
  }
  async function deleteFile(id){
    if(!id) return;
    const db = await openDB();
    return new Promise((resolve,reject)=>{
      const tx = db.transaction(STORE,'readwrite');
      tx.objectStore(STORE).delete(id);
      tx.oncomplete = ()=>resolve();
      tx.onerror = ()=>reject(tx.error || new Error('File delete failed'));
    });
  }

  function get(key, fallback){
    try{const raw=localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback;}
    catch(e){console.error(e); return fallback;}
  }
  function set(key,val){localStorage.setItem(key, JSON.stringify(val)); return val;}
  function nextId(items){return (items.reduce((m,x)=>Math.max(m,Number(x.id)||0),0)+1);}

  function init(){
    if(localStorage.getItem(KEYS.init)) return;
    set(KEYS.news, initialArticles);
    set(KEYS.breaking, initialBreaking);
    set(KEYS.gallery, initialGallery);
    set(KEYS.videos, initialVideos);
    set(KEYS.epapers, initialEpapers);
    set(KEYS.settings, {siteName:'THE 90I NEWS'});
    localStorage.setItem(KEYS.init, '1');
  }

  const api = {
    KEYS, init,
    getArticles:()=>get(KEYS.news,[]), setArticles:(x)=>set(KEYS.news,x),
    getBreaking:()=>get(KEYS.breaking,[]), setBreaking:(x)=>set(KEYS.breaking,x),
    getGallery:()=>get(KEYS.gallery,[]), setGallery:(x)=>set(KEYS.gallery,x),
    getVideos:()=>get(KEYS.videos,[]), setVideos:(x)=>set(KEYS.videos,x),
    getEpapers:()=>get(KEYS.epapers,[]), setEpapers:(x)=>set(KEYS.epapers,x),
    getTheme:()=>localStorage.getItem(KEYS.theme)||'light', setTheme:(x)=>localStorage.setItem(KEYS.theme,x),
    getSession:()=>get(KEYS.session,null), setSession:(x)=>set(KEYS.session,x), clearSession:()=>localStorage.removeItem(KEYS.session),
    nextId,
    saveFile,getFileBlob,deleteFile,
    async resolveMedia(itemUrl, fileId){
      if(fileId){
        try { const blob = await getFileBlob(fileId); if(blob) return URL.createObjectURL(blob);}catch(err){console.warn(err);}
      }
      return itemUrl || 'assets/images/placeholder.svg';
    },
    isValidYouTube(url){
      try{const u=new URL(url); return ['youtube.com','www.youtube.com','youtu.be'].includes(u.hostname);}catch{return false;}
    },
    getYouTubeId(url){
      try{
        const u = new URL(url);
        if(u.hostname==='youtu.be') return u.pathname.slice(1);
        return u.searchParams.get('v') || (u.pathname.split('/').pop() || '');
      }catch{return '';}
    }
  };

  window.NewsStorage = api;
})();
