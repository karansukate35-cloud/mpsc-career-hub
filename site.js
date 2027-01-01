/* MPSC Career Hub — site search + progress save (localStorage) */
(function(){
  var BASE = (location.pathname.indexOf('/notes/') > -1 || location.pathname.indexOf('/notes-quiz/') > -1) ? '../' : '';
  var INDEX = [{"t": "मुख्य पेज — MPSC तयारी, मोफत, मराठीत", "u": "", "k": "पेज"}, {"t": "अभ्यासक्रम — राज्यसेवा, गट-ब, गट-क", "u": "abhyaskram.html", "k": "पेज"}, {"t": "प्रश्नसराव क्विझ — टप्पा व विषयानुसार", "u": "quiz.html", "k": "पेज"}, {"t": "नोट्स विभाग", "u": "notes/", "k": "पेज"}, {"t": "नोट्स सराव — भूगोल, राज्यघटना, बुद्धिमत्ता, इतिहास, अर्थशास्त्र, विज्ञान", "u": "notes-quiz/", "k": "नोट्स सराव"}, {"t": "राज्यसेवा परीक्षा — अभ्यासक्रम, नोट्स, प्रश्नसराव", "u": "rajyaseva.html", "k": "परीक्षा"}, {"t": "गट-ब संयुक्त परीक्षा (PSI, STI, ASO) — अभ्यासक्रम, नोट्स, प्रश्नसराव", "u": "gat-b.html", "k": "परीक्षा"}, {"t": "गट-क संयुक्त परीक्षा (तलाठी, लिपिक) — अभ्यासक्रम, नोट्स, प्रश्नसराव", "u": "gat-c.html", "k": "परीक्षा"}, {"t": "आमच्याबद्दल · संपर्क", "u": "about.html", "k": "पेज"}, {"t": "चालू घडामोडी — डिसेंबर २०२६", "u": "chalu-ghadamodi.html", "k": "पेज"}, {"t": "MPSC जाहिराती व परीक्षा तारखा", "u": "jahirati.html", "k": "पेज"}, {"t": "गोपनीयता धोरण", "u": "privacy.html", "k": "पेज"}, {"t": "भूगोल: महाराष्ट्र : स्थान, विस्तार व सीमा", "u": "notes/bhugol.html#ch1", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: प्राकृतिक विभाग", "u": "notes/bhugol.html#ch2", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: पर्वतरांगा, शिखरे व घाट", "u": "notes/bhugol.html#ch3", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: नद्या व नदीखोरी — गोदावरी प्रणाली", "u": "notes/bhugol.html#ch4", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: कृष्णा-भीमा, तापी-नर्मदा व कोकण नद्या", "u": "notes/bhugol.html#ch5", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: धरणे, जलाशय व सिंचन", "u": "notes/bhugol.html#ch6", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: हवामान व पर्जन्य", "u": "notes/bhugol.html#ch7", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: मृदा (जमिनीचे प्रकार)", "u": "notes/bhugol.html#ch8", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: शेती व प्रमुख पिके", "u": "notes/bhugol.html#ch9", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: खनिजे व ऊर्जा संसाधने", "u": "notes/bhugol.html#ch10", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: उद्योग व प्रमुख शहरे", "u": "notes/bhugol.html#ch11", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: लोकसंख्या — जनगणना २०११", "u": "notes/bhugol.html#ch12", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: प्रशासकीय विभाग व जिल्हे", "u": "notes/bhugol.html#ch13", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: वने, राष्ट्रीय उद्याने व जैवविविधता", "u": "notes/bhugol.html#ch14", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: वाहतूक, बंदरे व पर्यटन", "u": "notes/bhugol.html#ch15", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: पृथ्वी व भारत भूगोल — मूलभूत संकल्पना", "u": "notes/bhugol.html#ch16", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: नकाशा-आधारित प्रश्न — नदी, धरण, शिखर ओळखा", "u": "notes/bhugol.html#ch17", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: चालू घडामोडींशी जोडलेले प्रश्न", "u": "notes/bhugol.html#ch18", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: जिल्हानिहाय तपशील — ३६ जिल्हे", "u": "notes/bhugol.html#ch19", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: मागील वर्षांचे प्रश्न (PYQ) — स्वतंत्र संच", "u": "notes/bhugol.html#ch20", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: पर्यावरण व हवामान बदल — महाराष्ट्र", "u": "notes/bhugol.html#ch21", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: नकाशा-पटल — विषयवार नकाशे", "u": "notes/bhugol.html#ch22", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: पृथ्वी व सूर्यमाला — सखोल", "u": "notes/bhugol.html#ch23", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: जगाचा भूगोल — खंड, देश व भूरूपे", "u": "notes/bhugol.html#ch24", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: भारताचा भूगोल — सखोल", "u": "notes/bhugol.html#ch25", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: आपत्ती व्यवस्थापन व हवामान धोके", "u": "notes/bhugol.html#ch26", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: पर्यावरण करार व संवर्धन — सखोल", "u": "notes/bhugol.html#ch27", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: महाराष्ट्र किनारा, भूगर्भ व बेटे", "u": "notes/bhugol.html#ch28", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: काय कमी आहे — प्रामाणिक मर्यादा व तपासणी अहवाल", "u": "notes/bhugol.html#ch29", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: अभ्यासक्रम तपासणी यादी — व्याप्ती व मर्यादा", "u": "notes/bhugol.html#ch30", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: 🧠 क्रम व Tricks मास्टर — शिखरे, नद्या, जिल्हे, धरणे, पिके", "u": "notes/bhugol.html#ch31", "k": "भूगोल प्रकरण"}, {"t": "राज्यघटना: घटना निर्मिती, सरनामा व वैशिष्ट्ये", "u": "notes/rajyaghatana.html#ch1", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: संघराज्य, नागरिकत्व, भाग व अनुसूची", "u": "notes/rajyaghatana.html#ch2", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: मूलभूत हक्क (कलम १२–३५)", "u": "notes/rajyaghatana.html#ch3", "k": "राज्यघटना प्रकरण", "w": "कलम ३२ २१ १९ १४ रिट"}, {"t": "राज्यघटना: मार्गदर्शक तत्त्वे व मूलभूत कर्तव्ये", "u": "notes/rajyaghatana.html#ch4", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: राष्ट्रपती, उपराष्ट्रपती व केंद्रीय मंत्रिमंडळ", "u": "notes/rajyaghatana.html#ch5", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: संसद", "u": "notes/rajyaghatana.html#ch6", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: न्यायव्यवस्था", "u": "notes/rajyaghatana.html#ch7", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: राज्य शासन व महाराष्ट्र विधिमंडळ", "u": "notes/rajyaghatana.html#ch8", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: केंद्र–राज्य संबंध, आणीबाणी व घटनादुरुस्ती", "u": "notes/rajyaghatana.html#ch9", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: पंचायत राज", "u": "notes/rajyaghatana.html#ch10", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: नगरपालिका व शहरी स्थानिक स्वराज्य", "u": "notes/rajyaghatana.html#ch11", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: घटनात्मक व इतर संस्था", "u": "notes/rajyaghatana.html#ch12", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: निवडणूक प्रक्रिया व राजकीय पक्ष", "u": "notes/rajyaghatana.html#ch13", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: आरक्षण व विशेष तरतुदी", "u": "notes/rajyaghatana.html#ch14", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: महत्त्वाच्या घटनादुरुस्त्या व खटले", "u": "notes/rajyaghatana.html#ch15", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: महाराष्ट्र शासन व जिल्हा प्रशासन", "u": "notes/rajyaghatana.html#ch16", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: केंद्रशासित प्रदेश, भाषा व नागरी सेवा", "u": "notes/rajyaghatana.html#ch17", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: लोकपाल, इतर आयोग व राष्ट्रीय प्रतीके", "u": "notes/rajyaghatana.html#ch18", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: कलम-निहाय निवडक यादी — भाग १ (महत्त्वाची कलमे १–२३५)", "u": "notes/rajyaghatana.html#ch19", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: कलम-निहाय निवडक यादी — भाग २ (महत्त्वाची कलमे २३९–३९५)", "u": "notes/rajyaghatana.html#ch20", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: घटनादुरुस्त्या — निवडक महत्त्वाच्या (५२ दुरुस्त्या)", "u": "notes/rajyaghatana.html#ch21", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: समित्या व आयोग महासंग्रह", "u": "notes/rajyaghatana.html#ch22", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: तुलना तक्ते महासंग्रह", "u": "notes/rajyaghatana.html#ch23", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: भाग व अनुसूची — निवडक यादी", "u": "notes/rajyaghatana.html#ch24", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: रिट, हक्क व व्यावहारिक उदाहरणे", "u": "notes/rajyaghatana.html#ch25", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: स्थानिक स्वराज्य — २९ व १८ विषयांची यादी", "u": "notes/rajyaghatana.html#ch26", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: राज्यशास्त्र संज्ञा कोश", "u": "notes/rajyaghatana.html#ch27", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: महाराष्ट्र प्रशासन खोल अभ्यास", "u": "notes/rajyaghatana.html#ch28", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: महत्त्वाचे न्यायालयीन खटले खोल अभ्यास", "u": "notes/rajyaghatana.html#ch29", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: निवडणूक व्यवस्था खोल अभ्यास", "u": "notes/rajyaghatana.html#ch30", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: केंद्र-राज्य वित्तीय संबंध व GST", "u": "notes/rajyaghatana.html#ch31", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: ऐतिहासिक विकास — ईस्ट इंडिया कंपनी ते १९५०", "u": "notes/rajyaghatana.html#ch32", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: संसदीय कार्यपद्धती — खोल अभ्यास", "u": "notes/rajyaghatana.html#ch33", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: महाराष्ट्र विशेष — खोल अभ्यास", "u": "notes/rajyaghatana.html#ch34", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: चालू व नवीन विषय: एक देश एक निवडणूक, परिसीमन, महिला आरक्षण, CAA, नवीन संसद, PESA व वन हक्क", "u": "notes/rajyaghatana.html#ch35", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: प्रशासन व सामाजिक न्याय (GS-2): RTI, ई-प्रशासन, नागरिक सनद, सामाजिक लेखापरीक्षण व कल्याणकारी योजना", "u": "notes/rajyaghatana.html#ch36", "k": "राज्यघटना प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: संख्या मालिका", "u": "notes/buddhimatta.html#ch1", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: अक्षर मालिका", "u": "notes/buddhimatta.html#ch2", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: सांकेतिक भाषा (Coding-Decoding)", "u": "notes/buddhimatta.html#ch3", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: रक्त संबंध", "u": "notes/buddhimatta.html#ch4", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: दिशा व अंतर", "u": "notes/buddhimatta.html#ch5", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: घड्याळ", "u": "notes/buddhimatta.html#ch6", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: दिनदर्शिका", "u": "notes/buddhimatta.html#ch7", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: वेन आकृती व विधान-निष्कर्ष", "u": "notes/buddhimatta.html#ch8", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: बैठक व्यवस्था, क्रम व सादृश्य", "u": "notes/buddhimatta.html#ch9", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: टक्केवारी (Percentage)", "u": "notes/buddhimatta.html#ch10", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: नफा-तोटा व सूट", "u": "notes/buddhimatta.html#ch11", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: सरासरी (Average)", "u": "notes/buddhimatta.html#ch12", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: गुणोत्तर, भागीदारी व मिश्रण", "u": "notes/buddhimatta.html#ch13", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: वेळ व काम, नळ-टाकी", "u": "notes/buddhimatta.html#ch14", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: वेळ, अंतर व वेग", "u": "notes/buddhimatta.html#ch15", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: सरळव्याज व चक्रवाढ व्याज", "u": "notes/buddhimatta.html#ch16", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: क्षेत्रफळ व घनफळ", "u": "notes/buddhimatta.html#ch17", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: संख्या प्रणाली, लसावि-मसावि, वर्ग-घन व वय", "u": "notes/buddhimatta.html#ch18", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: माहिती विश्लेषण (Data Interpretation)", "u": "notes/buddhimatta.html#ch19", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: फासा, घन व आरसा-जल प्रतिबिंब", "u": "notes/buddhimatta.html#ch20", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: गहाळ संख्या व आकृती मोजणी", "u": "notes/buddhimatta.html#ch21", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: अपूर्णांक, सरलीकरण व विभाज्यता", "u": "notes/buddhimatta.html#ch22", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: नाव-प्रवाह व सापेक्ष वेग", "u": "notes/buddhimatta.html#ch23", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: बीजगणित, घातांक व सांख्यिकी", "u": "notes/buddhimatta.html#ch24", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: क्रम, स्थान व शब्दरचना", "u": "notes/buddhimatta.html#ch25", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: कोडी (Puzzle) व माहिती मांडणी", "u": "notes/buddhimatta.html#ch26", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: विधान-गृहीतक, कृती व कारण-परिणाम", "u": "notes/buddhimatta.html#ch27", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: आकृती मालिका, कागद घडी व अंतर्भूत आकृती", "u": "notes/buddhimatta.html#ch28", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: भूमिती: कोन, त्रिकोण, वर्तुळ", "u": "notes/buddhimatta.html#ch29", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: उंची-अंतर व त्रिकोणमिती मूलभूत", "u": "notes/buddhimatta.html#ch30", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: समीकरणे, असमानता, क्रमचय-संचय", "u": "notes/buddhimatta.html#ch31", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: मिश्रण नियम (Alligation) व एकत्रित अनुप्रयोग", "u": "notes/buddhimatta.html#ch32", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: उतारा आकलन (Comprehension)", "u": "notes/buddhimatta.html#ch33", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: निर्णयक्षमता (Decision Making)", "u": "notes/buddhimatta.html#ch34", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: माहिती पुरेशी आहे का? (Data Sufficiency)", "u": "notes/buddhimatta.html#ch35", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "बुद्धिमत्ता-अंकगणित: आकृती व माहिती विश्लेषण: तक्ता-आलेख (DI)", "u": "notes/buddhimatta.html#ch36", "k": "बुद्धिमत्ता प्रकरण"}, {"t": "भूगोल नोट्स सराव — प्रकरणानुसार प्रश्न", "u": "notes-quiz/bhugol.html", "k": "नोट्स सराव"}, {"t": "राज्यघटना नोट्स सराव — प्रकरणानुसार प्रश्न", "u": "notes-quiz/rajyaghatana.html", "k": "नोट्स सराव"}, {"t": "बुद्धिमत्ता-अंकगणित नोट्स सराव — प्रकरणानुसार प्रश्न", "u": "notes-quiz/buddhimatta.html", "k": "नोट्स सराव"}, {"t": "इतिहास: प्राचीन भारत — सिंधू संस्कृती, वैदिक काळ, महाजनपदे", "u": "notes/itihas.html#ch1", "k": "इतिहास प्रकरण"},{"t": "इतिहास: बौद्ध व जैन धर्म", "u": "notes/itihas.html#ch2", "k": "इतिहास प्रकरण"},{"t": "इतिहास: मौर्य ते हर्षवर्धन — मौर्य, शुंग-कुशाण-सातवाहन संदर्भ, गुप्त व संगम काळ", "u": "notes/itihas.html#ch3", "k": "इतिहास प्रकरण"},{"t": "इतिहास: महाराष्ट्राची प्राचीन-मध्ययुगीन घराणी — सातवाहन ते यादव", "u": "notes/itihas.html#ch4", "k": "इतिहास प्रकरण"},{"t": "इतिहास: मध्ययुगीन भारत — दिल्ली सल्तनत व मुघल प्रशासन", "u": "notes/itihas.html#ch5", "k": "इतिहास प्रकरण"},{"t": "इतिहास: विजयनगर, बहमनी व दख्खन सल्तनती", "u": "notes/itihas.html#ch6", "k": "इतिहास प्रकरण"},{"t": "इतिहास: भक्ती, सूफी, वारकरी व शीख परंपरा", "u": "notes/itihas.html#ch7", "k": "इतिहास प्रकरण"},{"t": "इतिहास: छत्रपती शिवाजी महाराज — स्वराज्य, मोहिमा, प्रशासन, आरमार, गडव्यवस्था", "u": "notes/itihas.html#ch8", "k": "इतिहास प्रकरण"},{"t": "इतिहास: संभाजी महाराज, राजाराम, ताराबाई व शाहू महाराज", "u": "notes/itihas.html#ch9", "k": "इतिहास प्रकरण"},{"t": "इतिहास: पेशवे, मराठा विस्तार व मराठा सरदार घराणी (शिंदे, होळकर, भोसले, गायकवाड, पवार; पानिपत)", "u": "notes/itihas.html#ch10", "k": "इतिहास प्रकरण"},{"t": "इतिहास: इंग्रज-मराठा युद्धे व भारतात ब्रिटिश सत्तेचा विस्तार (प्लासी-बक्सर ते संस्थाने खालसा)", "u": "notes/itihas.html#ch11", "k": "इतिहास प्रकरण"},{"t": "इतिहास: ब्रिटिश आर्थिक धोरण — जमीन महसूल (कायमधारा, रयतवारी, महालवारी), व्यापार, उद्योगांचा ऱ्हास, दुष्काळ धोरण", "u": "notes/itihas.html#ch12", "k": "इतिहास प्रकरण"},{"t": "इतिहास: १८५७ चा उठाव — भारत व महाराष्ट्र", "u": "notes/itihas.html#ch13", "k": "इतिहास प्रकरण"},{"t": "इतिहास: महाराष्ट्रातील उठाव — रामोशी, भिल्ल, कोळी, धनगर, शेतकरी/दख्खन दंगे, फडके, उमाजी नाईक", "u": "notes/itihas.html#ch14", "k": "इतिहास प्रकरण"},{"t": "इतिहास: ब्रिटिश प्रशासन, शिक्षण, कायदे व स्थानिक स्वराज्य (१७७३–१९३५ कायदे, मेकॉले, वुड, रिपन, मॉर्ले-मिंटो, माँटेग्यू-चेम्सफोर्ड, १९३५)", "u": "notes/itihas.html#ch15", "k": "इतिहास प्रकरण"},{"t": "इतिहास: भारतातील धार्मिक-सामाजिक सुधारणा चळवळी (ब्राह्मो, आर्य, प्रार्थना, रामकृष्ण-विवेकानंद, थिऑसॉफिकल, अलीगढ, सती/विधवा/बालविवाह कायदे)", "u": "notes/itihas.html#ch16", "k": "इतिहास प्रकरण"},{"t": "इतिहास: महाराष्ट्र समाजसुधारक १ — शंकरशेट, जांभेकर, फुले दांपत्य व सत्यशोधक समाज", "u": "notes/itihas.html#ch17", "k": "इतिहास प्रकरण"},{"t": "इतिहास: महाराष्ट्र समाजसुधारक २ — रानडे, आगरकर, गोखले, कर्वे व स्त्री सुधारक", "u": "notes/itihas.html#ch18", "k": "इतिहास प्रकरण"},{"t": "इतिहास: महाराष्ट्र समाजसुधारक ३ — शाहू, आंबेडकर, शिंदे व लोकसेवा सुधारक", "u": "notes/itihas.html#ch19", "k": "इतिहास प्रकरण"},{"t": "इतिहास: राष्ट्रीय चळवळीची सुरुवात", "u": "notes/itihas.html#ch20", "k": "इतिहास प्रकरण"},{"t": "इतिहास: क्रांतिकारक चळवळ", "u": "notes/itihas.html#ch21", "k": "इतिहास प्रकरण"},{"t": "इतिहास: गांधी युग — चंपारण ते पुणे करार", "u": "notes/itihas.html#ch22", "k": "इतिहास प्रकरण"},{"t": "इतिहास: कामगार, शेतकरी व संस्थानिक लोकचळवळी", "u": "notes/itihas.html#ch23", "k": "इतिहास प्रकरण"},{"t": "इतिहास: महाराष्ट्रातील स्वातंत्र्य चळवळ", "u": "notes/itihas.html#ch24", "k": "इतिहास प्रकरण"},{"t": "इतिहास: छोडो भारत, आझाद हिंद सेना, नौदल उठाव, कॅबिनेट मिशन, फाळणी व स्वातंत्र्य", "u": "notes/itihas.html#ch25", "k": "इतिहास प्रकरण"},{"t": "इतिहास: संयुक्त महाराष्ट्र चळवळ व महाराष्ट्र राज्य निर्मिती", "u": "notes/itihas.html#ch26", "k": "इतिहास प्रकरण"},{"t": "इतिहास: स्वातंत्र्योत्तर भारत व महाराष्ट्र", "u": "notes/itihas.html#ch27", "k": "इतिहास प्रकरण"},{"t": "इतिहास: महत्त्वाची कालरेषा — प्राचीन ते स्वातंत्र्योत्तर", "u": "notes/itihas.html#ch28", "k": "इतिहास प्रकरण"},{"t": "इतिहास: व्यक्ती, संस्था, ग्रंथ व वृत्तपत्रे — जोड्या मास्टर प्रकरण", "u": "notes/itihas.html#ch29", "k": "इतिहास प्रकरण"},{"t": "इतिहास: महाराष्ट्र विशेष — किल्ले, लेणी, वारसा स्थळे व ऐतिहासिक ठिकाणे", "u": "notes/itihas.html#ch30", "k": "इतिहास प्रकरण"},{"t": "इतिहास: मागील प्रश्नांचे स्वरूप व फसवे मुद्दे", "u": "notes/itihas.html#ch31", "k": "इतिहास प्रकरण"},{"t": "इतिहास: मिश्र उजळणी — सर्व विभागांची एकत्रित उजळणी", "u": "notes/itihas.html#ch32", "k": "इतिहास प्रकरण"},{"t": "इतिहास नोट्स सराव — प्रकरणानुसार प्रश्न", "u": "notes-quiz/itihas.html", "k": "नोट्स सराव"},{"t": "अर्थशास्त्र: मूलभूत संकल्पना — अर्थशास्त्र, मागणी-पुरवठा, बाजार व अर्थव्यवस्थेचे प्रकार", "u": "notes/arthashastra.html#ch1", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: राष्ट्रीय उत्पन्न — GDP, GNP, NNP, दरडोई उत्पन्न व मोजमाप पद्धती", "u": "notes/arthashastra.html#ch2", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: आर्थिक वाढ व विकास — HDI व विकास निर्देशांक", "u": "notes/arthashastra.html#ch3", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: पैसा व चलनव्यवस्था — पैशाची कार्ये, M0-M4, चलन पुरवठा", "u": "notes/arthashastra.html#ch4", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: भारतीय रिझर्व्ह बँक व चलनविषयक धोरण — रेपो, CRR, SLR, MPC", "u": "notes/arthashastra.html#ch5", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: बँकिंग व्यवस्था — राष्ट्रीयीकरण, NPA, बँक प्रकार, सुधारणा", "u": "notes/arthashastra.html#ch6", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: वित्तीय समावेशन व डिजिटल पेमेंट — जनधन, UPI, NBFC, सूक्ष्म वित्त", "u": "notes/arthashastra.html#ch7", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: चलनवाढ — कारणे, परिणाम, CPI-WPI व किंमत निर्देशांक", "u": "notes/arthashastra.html#ch8", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: राजकोषीय धोरण व केंद्रीय अर्थसंकल्प — महसुली/भांडवली, प्रक्रिया, दस्तऐवज", "u": "notes/arthashastra.html#ch9", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: करव्यवस्था व GST — प्रत्यक्ष-अप्रत्यक्ष कर, GST रचना, कर सुधारणा", "u": "notes/arthashastra.html#ch10", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: तूट, सार्वजनिक कर्ज व वित्त आयोग — FRBM, केंद्र-राज्य वित्त संबंध", "u": "notes/arthashastra.html#ch11", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: कृषी अर्थव्यवस्था — महत्त्व, जमीन सुधारणा, हरित क्रांती, सिंचन", "u": "notes/arthashastra.html#ch12", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: कृषी वित्त, विपणन व MSP — NABARD, सहकारी पत, APMC, e-NAM, पीक विमा", "u": "notes/arthashastra.html#ch13", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: उद्योग व औद्योगिक धोरण — १९४८-१९९१ धोरणे, उदारीकरण, सार्वजनिक उपक्रम, निर्गुंतवणूक", "u": "notes/arthashastra.html#ch14", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: MSME, स्टार्टअप व मेक इन इंडिया — व्याख्या, PLI, औद्योगिक कॉरिडॉर", "u": "notes/arthashastra.html#ch15", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: सेवा क्षेत्र — IT, पर्यटन, वाहतूक-सेवा, GVA मधील वाटा", "u": "notes/arthashastra.html#ch16", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: परकीय व्यापार व व्यवहारतोल — चालू-भांडवली खाते, व्यापार धोरण, SEZ", "u": "notes/arthashastra.html#ch17", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: परकीय गुंतवणूक व विनिमय दर — FDI, FPI, FEMA, अवमूल्यन, परकीय चलन साठा", "u": "notes/arthashastra.html#ch18", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: आर्थिक नियोजन व पंचवार्षिक योजना — योजना आयोग ते NITI आयोग, योजना कालरेषा", "u": "notes/arthashastra.html#ch19", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: दारिद्र्य — मोजमाप, समित्या, दारिद्र्यरेषा, MPI, निर्मूलन कार्यक्रम", "u": "notes/arthashastra.html#ch20", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: बेरोजगारी व रोजगार — प्रकार, मोजमाप, मनरेगा व रोजगार योजना", "u": "notes/arthashastra.html#ch21", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: लोकसंख्या व जनसांख्यिकी — जनगणना २०११, लोकसंख्या धोरण, जनसांख्यिकीय लाभांश", "u": "notes/arthashastra.html#ch22", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: सामाजिक क्षेत्र — शिक्षण, आरोग्य, अन्नसुरक्षा व सामाजिक सुरक्षा", "u": "notes/arthashastra.html#ch23", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: पायाभूत सुविधा — ऊर्जा, वाहतूक, बंदरे, डिजिटल पायाभूत सुविधा, PPP", "u": "notes/arthashastra.html#ch24", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: पर्यावरण व शाश्वत अर्थव्यवस्था — SDG, हवामान वित्त, हरित ऊर्जा, कार्बन व्यापार", "u": "notes/arthashastra.html#ch25", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: महाराष्ट्र अर्थव्यवस्था — GSDP, क्षेत्रीय रचना, मुंबई वित्तीय केंद्र, प्रादेशिक असमतोल", "u": "notes/arthashastra.html#ch26", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: महाराष्ट्र कृषी, सहकार व उद्योग — साखर सहकार, MIDC, कृषी उत्पन्न बाजार, दुष्काळ व सिंचन", "u": "notes/arthashastra.html#ch27", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: आर्थिक सर्वेक्षण व अर्थसंकल्प — संकल्पना, ताजे ठळक आकडे (वर्ष स्पष्ट), महाराष्ट्र आर्थिक पाहणी", "u": "notes/arthashastra.html#ch28", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: आंतरराष्ट्रीय आर्थिक संस्था — IMF, जागतिक बँक, WTO, ADB, AIIB, BRICS बँक", "u": "notes/arthashastra.html#ch29", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: भारतीय वित्तीय संस्था व नियामक — SEBI, IRDAI, PFRDA, NABARD, SIDBI, EXIM, NHB", "u": "notes/arthashastra.html#ch30", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: योजना व कार्यक्रम — केंद्र व महाराष्ट्र योजना जोड्या, सुरुवात वर्षे, मंत्रालये", "u": "notes/arthashastra.html#ch31", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र: मिश्र उजळणी — जोड्या मास्टर, कालरेषा, फसवे मुद्दे व PYQ स्वरूप", "u": "notes/arthashastra.html#ch32", "k": "अर्थशास्त्र प्रकरण"},{"t": "अर्थशास्त्र नोट्स सराव — प्रकरणानुसार प्रश्न", "u": "notes-quiz/arthashastra.html", "k": "नोट्स सराव"},{"t": "विज्ञान: भौतिक राशी, एकके व मापन", "u": "notes/vidnyan.html#ch1", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: गती व न्यूटनचे नियम", "u": "notes/vidnyan.html#ch2", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: बल, घर्षण, दाब व उत्प्लावकता", "u": "notes/vidnyan.html#ch3", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: कार्य, ऊर्जा, शक्ती व साधी यंत्रे", "u": "notes/vidnyan.html#ch4", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: गुरुत्वाकर्षण व ग्रहगती", "u": "notes/vidnyan.html#ch5", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: उष्णता व ऊष्मागतिकी", "u": "notes/vidnyan.html#ch6", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: प्रकाश", "u": "notes/vidnyan.html#ch7", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: ध्वनी व तरंग", "u": "notes/vidnyan.html#ch8", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: विद्युतधारा व विद्युत परिपथ", "u": "notes/vidnyan.html#ch9", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: चुंबकत्व व विद्युतचुंबकीय प्रेरण", "u": "notes/vidnyan.html#ch10", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: आधुनिक भौतिकी", "u": "notes/vidnyan.html#ch11", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: द्रव्याच्या अवस्था, मिश्रणे व पृथक्करण", "u": "notes/vidnyan.html#ch12", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: अणू संरचना व आवर्त सारणी", "u": "notes/vidnyan.html#ch13", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: रासायनिक बंध, अभिक्रिया व मोल संकल्पना", "u": "notes/vidnyan.html#ch14", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: आम्ल, आम्लारी, क्षार व pH", "u": "notes/vidnyan.html#ch15", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: धातू, अधातू व धातुविज्ञान", "u": "notes/vidnyan.html#ch16", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: कार्बन व कार्बनी संयुगे", "u": "notes/vidnyan.html#ch17", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: दैनंदिन जीवनातील रसायनशास्त्र", "u": "notes/vidnyan.html#ch18", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: पेशी व ऊती", "u": "notes/vidnyan.html#ch19", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: वनस्पती जीवन", "u": "notes/vidnyan.html#ch20", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: प्राणी वर्गीकरण व अनुकूलन", "u": "notes/vidnyan.html#ch21", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: मानवी शरीर १", "u": "notes/vidnyan.html#ch22", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: मानवी शरीर २", "u": "notes/vidnyan.html#ch23", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: पोषण व आरोग्य आहार", "u": "notes/vidnyan.html#ch24", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: रोग, रोगप्रतिकार व लसी", "u": "notes/vidnyan.html#ch25", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: आनुवंशिकता व उत्क्रांती", "u": "notes/vidnyan.html#ch26", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: पर्यावरण व परिसंस्था", "u": "notes/vidnyan.html#ch27", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: जैवतंत्रज्ञान", "u": "notes/vidnyan.html#ch28", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: अवकाश तंत्रज्ञान व ISRO", "u": "notes/vidnyan.html#ch29", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: संरक्षण व अणुऊर्जा तंत्रज्ञान", "u": "notes/vidnyan.html#ch30", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: माहिती तंत्रज्ञान व AI", "u": "notes/vidnyan.html#ch31", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान: ऊर्जा, नवीकरणीय स्रोत व महाराष्ट्रातील विज्ञान", "u": "notes/vidnyan.html#ch32", "k": "विज्ञान प्रकरण"},{"t": "विज्ञान नोट्स सराव — प्रकरणानुसार प्रश्न", "u": "notes-quiz/vidnyan.html", "k": "नोट्स सराव"},{"t": "राज्यसेवा क्विझ — इतिहास", "u": "quiz.html#subject-block-rajyaseva-history", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — भूगोल", "u": "quiz.html#subject-block-rajyaseva-geography", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — राज्यशास्त्र", "u": "quiz.html#subject-block-rajyaseva-polity", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — अर्थशास्त्र", "u": "quiz.html#subject-block-rajyaseva-economy", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — विज्ञान", "u": "quiz.html#subject-block-rajyaseva-science", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — चालू घडामोडी", "u": "quiz.html#subject-block-rajyaseva-current", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — अंकगणित व बुद्धिमत्ता", "u": "quiz.html#subject-block-rajyaseva-maths", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — पर्यावरण", "u": "quiz.html#subject-block-rajyaseva-environment", "k": "क्विझ"}, {"t": "गट-ब क्विझ — इतिहास", "u": "quiz.html#subject-block-gat-b-history", "k": "क्विझ"}, {"t": "गट-ब क्विझ — भूगोल", "u": "quiz.html#subject-block-gat-b-geography", "k": "क्विझ"}, {"t": "गट-ब क्विझ — राज्यशास्त्र", "u": "quiz.html#subject-block-gat-b-polity", "k": "क्विझ"}, {"t": "गट-ब क्विझ — अर्थशास्त्र", "u": "quiz.html#subject-block-gat-b-economy", "k": "क्विझ"}, {"t": "गट-ब क्विझ — विज्ञान", "u": "quiz.html#subject-block-gat-b-science", "k": "क्विझ"}, {"t": "गट-ब क्विझ — चालू घडामोडी", "u": "quiz.html#subject-block-gat-b-current", "k": "क्विझ"}, {"t": "गट-ब क्विझ — अंकगणित व बुद्धिमत्ता", "u": "quiz.html#subject-block-gat-b-maths", "k": "क्विझ"}, {"t": "गट-ब क्विझ — पर्यावरण", "u": "quiz.html#subject-block-gat-b-environment", "k": "क्विझ"}, {"t": "गट-क क्विझ — इतिहास", "u": "quiz.html#subject-block-gat-c-history", "k": "क्विझ"}, {"t": "गट-क क्विझ — भूगोल", "u": "quiz.html#subject-block-gat-c-geography", "k": "क्विझ"}, {"t": "गट-क क्विझ — राज्यशास्त्र", "u": "quiz.html#subject-block-gat-c-polity", "k": "क्विझ"}, {"t": "गट-क क्विझ — अर्थशास्त्र", "u": "quiz.html#subject-block-gat-c-economy", "k": "क्विझ"}, {"t": "गट-क क्विझ — विज्ञान", "u": "quiz.html#subject-block-gat-c-science", "k": "क्विझ"}, {"t": "गट-क क्विझ — चालू घडामोडी", "u": "quiz.html#subject-block-gat-c-current", "k": "क्विझ"}, {"t": "गट-क क्विझ — अंकगणित व बुद्धिमत्ता", "u": "quiz.html#subject-block-gat-c-maths", "k": "क्विझ"}, {"t": "गट-क क्विझ — पर्यावरण", "u": "quiz.html#subject-block-gat-c-environment", "k": "क्विझ"}];
  function lsGet(k,d){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } }
  function lsSet(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }

  /* ---- Site search ---- */
  var style=document.createElement('style');
  style.textContent='.mpsc-search-btn{display:none !important}'
   +'.mpsc-search-overlay{position:fixed;inset:0;z-index:1000;background:rgba(5,20,38,.72);display:none;padding:18px 14px}'
   +'.mpsc-search-overlay.open{display:block}'
   +'.mpsc-search-box{max-width:560px;margin:6vh auto;background:#fff;color:#14202e;border-radius:16px;padding:16px;box-shadow:0 18px 50px rgba(0,0,0,.35)}'
   +'.mpsc-search-box input{width:100%;box-sizing:border-box;font-size:18px;padding:12px 14px;border:2px solid #0b2c4a;border-radius:10px}'
   +'.mpsc-search-results{max-height:52vh;overflow:auto;margin-top:10px}'
   +'.mpsc-search-results a{display:block;padding:10px 12px;border-radius:10px;color:#14202e;text-decoration:none;font-weight:600}'
   +'.mpsc-search-results a:hover,.mpsc-search-results a:focus{background:#eef4fb}'
   +'.mpsc-search-results small{display:block;color:#5a6b7a;font-weight:400}'
   +'.mpsc-done-badge{display:inline-block;margin-left:8px;background:#177245;color:#fff;border-radius:999px;padding:1px 9px;font-size:12px;font-weight:700;cursor:pointer}'
   +'.mpsc-check{margin-right:8px;width:18px;height:18px;vertical-align:-3px;accent-color:#177245}';
  document.head.appendChild(style);
  var btn=document.createElement('button');
  btn.type='button'; btn.className='mpsc-search-btn'; btn.textContent='🔍';
  btn.setAttribute('aria-label','साइटवर शोधा'); btn.title='साइटवर शोधा';
  var overlay=document.createElement('div');
  overlay.className='mpsc-search-overlay'; overlay.setAttribute('role','dialog'); overlay.setAttribute('aria-label','साइट शोध');
  overlay.innerHTML='<div class="mpsc-search-box"><label style="font-weight:800;display:block;margin-bottom:8px">साइटवर शोधा</label>'
    +'<input type="search" placeholder="उदा. नद्या, कलम ३२, राज्यसेवा क्विझ…" aria-label="शोध शब्द">'
    +'<div class="mpsc-search-results"></div></div>';
  document.body.appendChild(btn); /* hidden trigger: homepage search form clicks this; without it in DOM search did nothing (fix 2026-12-23) */
  document.body.appendChild(overlay); /* floating search button removed: it overlapped cards while scrolling; search is on homepage + notes */
  var input=overlay.querySelector('input'), results=overlay.querySelector('.mpsc-search-results');
  /* अंक सामान्यीकरण: देवनागरी ०-९ व Latin 0-9 दोन्ही बाजूंनी जुळावेत
     (उदा. "कलम 32" व "कलम ३२" दोन्ही चालतील) */
  function normSearch(s){
    return (s||'').toLowerCase()
      .replace(/[०-९]/g,function(d){ return '०१२३४५६७८९'.indexOf(d); })
      .replace(/[\u200c\u200d]/g,'')
      .replace(/\s+/g,' ').trim();
  }
  function escHtml(s){ var d=document.createElement('div'); d.textContent=s; return d.innerHTML; }
  function render(q){
    var tokens=normSearch(q).split(' ').filter(Boolean);
    var hits=INDEX.filter(function(x){
      if(!tokens.length) return true;
      var hay=normSearch(x.t+' '+x.k+' '+(x.w||''));
      return tokens.every(function(tok){ return hay.indexOf(tok)>-1; });
    }).slice(0,30);
    results.innerHTML=hits.length?hits.map(function(x){
      return '<a href="'+BASE+x.u+'">'+escHtml(x.t)+'<small>'+escHtml(x.k)+'</small></a>';}).join('')
      :'<p style="padding:10px">काही सापडले नाही. दुसरा शब्द वापरून पहा.</p>';
  }
  btn.addEventListener('click',function(){ overlay.classList.add('open'); render(''); input.focus(); });
  overlay.addEventListener('click',function(e){ if(e.target===overlay) overlay.classList.remove('open'); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') overlay.classList.remove('open'); });
  input.addEventListener('input',function(){ render(input.value); });
  var qp=new URLSearchParams(location.search).get('q');
  if(qp){ overlay.classList.add('open'); input.value=qp; render(qp); }

  /* ---- Syllabus checklist (abhyaskram) ---- */
  if(/abhyaskram\.html$/.test(location.pathname)){
    var done=lsGet('mpsc-syllabus-done',{});
    document.querySelectorAll('main li, .card li, section li').forEach(function(li,i){
      if(li.querySelector('input.mpsc-check')) return;
      var key='li-'+i+'-'+li.textContent.trim().slice(0,40);
      var cb=document.createElement('input');
      cb.type='checkbox'; cb.className='mpsc-check'; cb.checked=!!done[key];
      cb.setAttribute('aria-label','हा मुद्दा पूर्ण झाला');
      cb.addEventListener('change',function(){ done[key]=cb.checked; lsSet('mpsc-syllabus-done',done); });
      li.insertBefore(cb,li.firstChild);
    });
  }

  /* ---- Notes chapter completion ---- */
  if(/notes\/(bhugol|rajyaghatana|buddhimatta|itihas|arthashastra|vidnyan)\.html$/.test(location.pathname)){
    var page=(location.pathname.match(/notes\/([a-z]+)\.html/)||[])[1]||'bhugol';
    var doneCh=lsGet('mpsc-notes-done-'+page,{});
    function paint(){
      document.querySelectorAll('[data-ch]').forEach(function(el){
        var id=el.getAttribute('data-ch');
        var badge=el.querySelector('.mpsc-done-badge');
        if(doneCh[id] && !badge){
          badge=document.createElement('span'); badge.className='mpsc-done-badge';
          badge.textContent='✓ पूर्ण'; badge.title='पूर्ण म्हणून खूण काढण्यासाठी दाबा';
          badge.addEventListener('click',function(e){ e.stopPropagation(); delete doneCh[id]; lsSet('mpsc-notes-done-'+page,doneCh); paint(); });
          el.appendChild(badge);
        } else if(!doneCh[id] && badge){ badge.remove(); }
      });
    }
    document.addEventListener('click',function(e){
      var el=e.target.closest('[data-ch]');
      if(el && !e.target.closest('.mpsc-done-badge')){
        var id=el.getAttribute('data-ch');
        setTimeout(function(){
          if(!document.querySelector('.mpsc-mark-done')){
            var bar=document.createElement('button');
            bar.type='button'; bar.className='mpsc-mark-done';
            bar.style.cssText='display:block;margin:14px auto;padding:12px 22px;border:0;border-radius:999px;background:#177245;color:#fff;font-size:16px;font-weight:800;cursor:pointer';
            bar.textContent=doneCh[id]?'✓ हे प्रकरण पूर्ण झाले आहे':'हे प्रकरण पूर्ण झाले — खूण करा ✓';
            bar.addEventListener('click',function(){
              if(doneCh[id]) delete doneCh[id]; else doneCh[id]=1;
              lsSet('mpsc-notes-done-'+page,doneCh); paint();
              bar.textContent=doneCh[id]?'✓ हे प्रकरण पूर्ण झाले आहे':'हे प्रकरण पूर्ण झाले — खूण करा ✓';
            });
            var main=document.querySelector('main')||document.body;
            main.appendChild(bar);
          }
        },350);
      }
    });
    new MutationObserver(paint).observe(document.body,{childList:true,subtree:true});
    paint();
  }
})();

/* ===== PWA: service worker + App Install बटण + नोट्स/क्विझ अंतर्गत दुवे ===== */
(function(){
  var BASE2 = location.pathname.indexOf('/notes/') > -1 ? '../' : '';
  if('serviceWorker' in navigator){
    window.addEventListener('load', function(){
      navigator.serviceWorker.register(BASE2 + 'sw.js').catch(function(){});
    });
  }
  var style=document.createElement('style');
  style.textContent='.mpsc-install-btn{display:inline-flex;align-items:center;gap:8px;background:#ff7a1a;color:#fff;border:0;border-radius:999px;padding:13px 24px;font-size:17px;font-weight:800;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25)}'
   +'.mpsc-install-menu{display:block;width:100%;text-align:left;background:#ff7a1a;color:#fff;border:0;border-radius:10px;padding:12px 14px;font-size:16px;font-weight:800;cursor:pointer;margin-top:8px}'
   +'.mpsc-install-overlay{position:fixed;inset:0;z-index:1001;background:rgba(5,20,38,.72);display:none;padding:18px 14px}'
   +'.mpsc-install-overlay.open{display:block}'
   +'.mpsc-install-box{max-width:520px;margin:8vh auto;background:#fff;color:#14202e;border-radius:16px;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.35);font-size:17px;line-height:1.65}'
   +'.mpsc-install-box h2{margin:0 0 10px;font-size:21px}.mpsc-install-box ol{margin:8px 0;padding-left:24px}'
   +'.mpsc-install-close{background:#0b2c4a;color:#fff;border:0;border-radius:999px;padding:11px 22px;font-size:16px;font-weight:800;cursor:pointer;margin-top:10px}';
  document.head.appendChild(style);
  var deferred=null;
  function isInstalled(){
    /* फक्त खरोखर standalone app मध्ये उघडले असेल तरच installed समजा.
       जुना localStorage flag button लपवत होता (uninstall नंतरही) — तो आता वापरत नाही. */
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }
  var overlay=document.createElement('div');
  overlay.className='mpsc-install-overlay'; overlay.setAttribute('role','dialog'); overlay.setAttribute('aria-label','App Install सूचना');
  overlay.innerHTML='<div class="mpsc-install-box"><h2>📲 App Install करा</h2>'
    +'<p>थेट install चा पर्याय आत्ता दिसत नसेल, तर असा install करा:</p>'
    +'<ol><li>Chrome मधील वरच्या उजव्या कोपऱ्यातील <b>⋮</b> मेनू दाबा.</li>'
    +'<li><b>Install app</b> किंवा <b>Add to Home screen</b> निवडा.</li>'
    +'<li><b>Install / Add</b> दाबा — MPSC Career Hub तुमच्या मोबाईलच्या home screen वर app सारखे दिसेल आणि offline ही चालेल.</li></ol>'
    +'<p>iPhone (Safari): Share बटण → <b>Add to Home Screen</b>.</p>'
    +'<button type="button" class="mpsc-install-close">ठीक आहे</button></div>';
  document.body.appendChild(overlay);
  overlay.addEventListener('click',function(e){ if(e.target===overlay||e.target.closest('.mpsc-install-close')) overlay.classList.remove('open'); });
  function hideButtons(){
    /* Button गायब करू नका: installed असल्याचे दाखवा, click वर सूचना उघडतील. */
    document.querySelectorAll('[data-install-app],.mpsc-install-menu').forEach(function(b){
      b.style.display=''; b.textContent='✅ App Install केले आहे';
    });
    overlay.querySelector('h2').textContent='✅ App Install केले आहे';
    overlay.querySelector('p').innerHTML='MPSC Career Hub तुमच्या फोनवर install आहे. नवीन logo साठी जुना app uninstall करून website वरून पुन्हा install करा, किंवा Chrome स्वतः काही दिवसांत icon update करेल.';
  }
  function onInstallClick(){
    if(isInstalled()){ hideButtons(); overlay.classList.add('open'); return; }
    if(deferred){
      deferred.prompt();
      deferred.userChoice.then(function(choice){
        if(choice && choice.outcome==='accepted'){ try{localStorage.setItem('mpsc-app-installed','1');}catch(e){} hideButtons(); }
        deferred=null;
      }).catch(function(){ overlay.classList.add('open'); });
    } else {
      overlay.classList.add('open');
    }
  }
  window.addEventListener('beforeinstallprompt',function(e){ e.preventDefault(); deferred=e; });
  window.addEventListener('appinstalled',function(){ try{localStorage.setItem('mpsc-app-installed','1');}catch(e){} hideButtons(); });
  document.querySelectorAll('[data-install-app]').forEach(function(b){ b.addEventListener('click',onInstallClick); });
  var menu=document.getElementById('main-menu');
  if(menu && !menu.querySelector('.mpsc-install-menu')){
    var mb=document.createElement('button');
    mb.type='button'; mb.className='mpsc-install-menu'; mb.textContent='📲 App Install करा';
    mb.addEventListener('click',onInstallClick);
    menu.appendChild(mb);
  }
  if(isInstalled()) hideButtons();

  /* मुख्य पेजवरील शोध पेटी -> site search */
  document.querySelectorAll('[data-site-search]').forEach(function(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var q=(form.querySelector('input')||{}).value||'';
      var btn=document.querySelector('.mpsc-search-btn');
      if(btn){ btn.click();
        var inp=document.querySelector('.mpsc-search-box input');
        if(inp){ inp.value=q; inp.dispatchEvent(new Event('input',{bubbles:true})); }
      }
    });
  });

  /* नोट्स सराव पूर्णपणे वेगळ्या notes-quiz फोल्डरमध्ये — main quiz मध्ये नोट्स दुवे नाहीत */

  /* नोट्स प्रकरण: "या अध्यायात काय आहे?" + शेवटी सराव क्विझ दुवा */
  if(/notes\/(bhugol|rajyaghatana|buddhimatta|itihas|arthashastra|vidnyan)\.html$/.test(location.pathname)){
    var isBhugol=location.pathname.indexOf('bhugol')>-1;
    var practiceHref='../notes-quiz/'+(isBhugol?'bhugol':(location.pathname.indexOf('buddhimatta')>-1?'buddhimatta':(location.pathname.indexOf('itihas')>-1?'itihas':(location.pathname.indexOf('arthashastra')>-1?'arthashastra':(location.pathname.indexOf('vidnyan')>-1?'vidnyan':'rajyaghatana')))))+'.html';
    function enhance(){
      var box=document.querySelector(isBhugol?'section.chapter':'#chapterView .card');
      if(!box||box.getAttribute('data-mpsc-enhanced')) return;
      var h2=box.querySelector('h2'); if(!h2) return;
      box.setAttribute('data-mpsc-enhanced','1');
      var heads=[];
      box.querySelectorAll('h3').forEach(function(h){
        var tx=h.textContent.trim();
        if(tx && tx.indexOf('एक ओळ')===-1 && tx.indexOf('एक-ओळ')===-1 && tx.indexOf('प्रकरण चाचणी')===-1 && heads.indexOf(tx)===-1) heads.push(tx);
      });
      var intro=document.createElement('div');
      intro.className='mpsc-chapter-intro';
      intro.innerHTML='<h3>या अध्यायात काय आहे?</h3>'+(heads.length
        ? '<ul>'+heads.slice(0,8).map(function(x){var d=document.createElement('div');d.textContent=x;return '<li>'+d.innerHTML+'</li>';}).join('')+'</ul>'
        : '<p>या प्रकरणातील मुद्दे, तक्ते, एक-ओळ उजळणी आणि प्रकरण चाचणी खाली दिली आहे.</p>');
      var aim=box.querySelector('.aim,.muted');
      if(aim&&aim.parentNode===box) box.insertBefore(intro,aim.nextSibling);
      else h2.parentNode.insertBefore(intro,h2.nextSibling);
      var link=document.createElement('a');
      link.className='mpsc-practice-link'; link.href=practiceHref;
      link.textContent='📝 नोट्स सराव: या विषयाचे प्रश्न सोडवा →';
      var navs=box.querySelectorAll('.navrow,.qnav'); var nav=navs.length?navs[navs.length-1]:null;
      if(nav) box.insertBefore(link,nav); else box.appendChild(link);
    }
    new MutationObserver(enhance).observe(document.body,{childList:true,subtree:true});
    enhance();
  }
})();

/* ===== MPSC Career Hub — भाषा / Language / भाषा toggle (मराठी · English · हिंदी) =====
   UI (menu, headings, buttons, labels) translates fully.
   Notes & quiz question content stays Marathi (exam medium) by design. */
(function(){
  var DICT = {
  /* nav / menu / footer */
  "मुख्य पेज":["Home","मुख्य पृष्ठ"],"मुख्य":["Home","मुख्य"],"अभ्यासक्रम":["Syllabus","पाठ्यक्रम"],
  "नोट्स":["Notes","नोट्स"],"प्रश्नसराव":["Practice Questions","प्रश्न अभ्यास"],
  "आमच्याबद्दल · संपर्क":["About · Contact","हमारे बारे में · संपर्क"],
  "मुख्य विभाग":["Main sections","मुख्य विभाग"],"विभाग मेनू":["Section menu","विभाग मेनू"],
  "गोपनीयता धोरण":["Privacy Policy","गोपनीयता नीति"],
  "महाराष्ट्र जॉब योजना ब्लॉग":["Maharashtra Job Yojana Blog","महाराष्ट्र जॉब योजना ब्लॉग"],
  "महाराष्ट्र लोकसेवा आयोग":["Maharashtra Public Service Commission","महाराष्ट्र लोक सेवा आयोग"],
  "महाराष्ट्र लोकसेवा आयोग (mpsc.gov.in)":["Maharashtra Public Service Commission (mpsc.gov.in)","महाराष्ट्र लोक सेवा आयोग (mpsc.gov.in)"],
  "शेवटची अद्ययावत तारीख:":["Last updated:","अंतिम अद्यतन:"],
  "२० डिसेंबर २०२६":["20 December 2026","20 दिसंबर 2026"],
  "· अधिकृत माहितीसाठी:":["· For official information:","· आधिकारिक जानकारी के लिए:"],
  "YouTube — इतिहास":["YouTube — History","YouTube — इतिहास"],
  "📲 App Install करा":["📲 Install App","📲 App Install करें"],
  "App Install सूचना":["App Install instructions","App Install निर्देश"],
  "ठीक आहे":["OK","ठीक है"],"झालं ✓":["Done ✓","हो गया ✓"],
  /* hero / home */
  "MPSC तयारी,":["MPSC Preparation,","MPSC तैयारी,"],
  "मोफत, मराठीत":["Free, in Marathi","मुफ़्त, मराठी में"],
  "राज्यसेवा · गट-ब · गट-क — अभ्यासक्रम, नोट्स, प्रश्नसराव. मराठीत, पूर्ण मोफत.":
    ["State Services · Group-B · Group-C — syllabus, notes, practice questions. In Marathi, completely free.",
     "राज्य सेवा · ग्रुप-B · ग्रुप-C — पाठ्यक्रम, नोट्स, प्रश्न अभ्यास। मराठी में, पूरी तरह मुफ़्त।"],
  "राज्यसेवा · गट-ब · गट-क — मराठीत, पूर्ण मोफत":["State Services · Group-B · Group-C — in Marathi, completely free","राज्य सेवा · ग्रुप-B · ग्रुप-C — मराठी में, पूरी तरह मुफ़्त"],
  "शोधा":["Search","खोजें"],"साइटवर शोधा":["Search the site","साइट पर खोजें"],
  "🔍 शोधा":["🔍 Search","🔍 खोजें"],"शोध शब्द":["Search term","खोज शब्द"],
  "उदा. नद्या, कलम ३२, राज्यसेवा क्विझ…":["e.g. rivers, Article 32, State Services quiz…","उदा. नदियाँ, अनुच्छेद 32, राज्य सेवा क्विज़…"],
  "मोबाईलवर install केल्यावर नोट्स व पाने offline ही वाचता येतील.":
    ["After installing on mobile, notes and pages can also be read offline.","मोबाइल पर install करने के बाद नोट्स और पृष्ठ offline भी पढ़ सकते हैं।"],
  "पायरी १":["Step 1","चरण 1"],"पायरी २ · फक्त वाचन":["Step 2 · Reading only","चरण 2 · केवल पठन"],
  "पायरी ३ · फक्त सराव":["Step 3 · Practice only","चरण 3 · केवल अभ्यास"],
  "तुमची परीक्षा निवडा":["Choose your exam","अपनी परीक्षा चुनें"],
  "परीक्षा निवडा":["Choose exam","परीक्षा चुनें"],
  "नोट्स वाचा":["Read notes","नोट्स पढ़ें"],"प्रश्नसराव करा":["Practice questions","प्रश्न अभ्यास करें"],
  "रोजचा सराव":["Daily practice","रोज़ का अभ्यास"],"आजचा प्रश्न":["Today's Question","आज का प्रश्न"],
  "उत्तर पहा":["Show answer","उत्तर देखें"],"उत्तर:":["Answer:","उत्तर:"],
  "चालू घडामोडी व भरती अपडेट:":["Current affairs & recruitment updates:","समसामयिक व भर्ती अपडेट:"],
  "इथून तयारी सुरू करा":["Start your preparation here","यहाँ से तैयारी शुरू करें"],
  /* exams */
  "राज्यसेवा":["State Services","राज्य सेवा"],"गट-ब":["Group-B","ग्रुप-B"],"गट-क":["Group-C","ग्रुप-C"],
  "राज्यसेवा परीक्षा":["State Services Exam","राज्य सेवा परीक्षा"],
  "गट-ब परीक्षा":["Group-B Exam","ग्रुप-B परीक्षा"],"गट-क परीक्षा":["Group-C Exam","ग्रुप-C परीक्षा"],
  "गट-अ व राजपत्रित गट-ब":["Group-A & Gazetted Group-B","ग्रुप-A व राजपत्रित ग्रुप-B"],
  "अराजपत्रित गट-ब":["Non-Gazetted Group-B","अराजपत्रित ग्रुप-B"],
  "अराजपत्रित गट-क":["Non-Gazetted Group-C","अराजपत्रित ग्रुप-C"],
  "गट-ब संयुक्त परीक्षा":["Group-B Combined Exam","ग्रुप-B संयुक्त परीक्षा"],
  "गट-क संयुक्त परीक्षा":["Group-C Combined Exam","ग्रुप-C संयुक्त परीक्षा"],
  "राज्यसेवा परीक्षा पेज पहा →":["View State Services exam page →","राज्य सेवा परीक्षा पृष्ठ देखें →"],
  "गट-ब परीक्षा पेज पहा →":["View Group-B exam page →","ग्रुप-B परीक्षा पृष्ठ देखें →"],
  "गट-क परीक्षा पेज पहा →":["View Group-C exam page →","ग्रुप-C परीक्षा पृष्ठ देखें →"],
  "तिन्ही परीक्षा":["All three exams","तीनों परीक्षाएँ"],
  "अभ्यासक्रम —":["Syllabus —","पाठ्यक्रम —"],
  "पॅटर्न · विषयवार अभ्यासक्रम · पुस्तकांची यादी":["Pattern · Subject-wise syllabus · Book list","पैटर्न · विषयवार पाठ्यक्रम · पुस्तक सूची"],
  "विषयवार अभ्यासक्रम व पुस्तकांची यादी":["Subject-wise syllabus & book list","विषयवार पाठ्यक्रम व पुस्तक सूची"],
  "परीक्षा पॅटर्न":["Exam Pattern","परीक्षा पैटर्न"],
  "परीक्षा पॅटर्न — एका नजरत":["Exam Pattern — at a glance","परीक्षा पैटर्न — एक नज़र में"],
  "पुस्तकांची यादी":["Book List","पुस्तक सूची"],
  /* subjects */
  "इतिहास":["History","इतिहास"],"भूगोल":["Geography","भूगोल"],"राज्यशास्त्र":["Polity","राजनीति शास्त्र"],
  "अर्थशास्त्र":["Economics","अर्थशास्त्र"],"विज्ञान व तंत्रज्ञान":["Science & Technology","विज्ञान व प्रौद्योगिकी"],
  "चालू घडामोडी":["Current Affairs","समसामयिक घटनाएँ"],"जाहिराती":["Advertisements","विज्ञापन"],"जाहिराती व परीक्षा तारखा":["Advertisements & Exam Dates","विज्ञापन व परीक्षा तिथियाँ"],"गणित व बुद्धिमत्ता":["Maths & Reasoning","गणित व बुद्धिमत्ता"],
  "पर्यावरण":["Environment","पर्यावरण"],"मराठी":["Marathi","मराठी"],"इंग्रजी":["English","अंग्रेज़ी"],
  "अंकगणित":["Arithmetic","अंकगणित"],"सामान्य विज्ञान":["General Science","सामान्य विज्ञान"],
  "सामान्य अध्ययन":["General Studies","सामान्य अध्ययन"],"सामान्य ज्ञान":["General Knowledge","सामान्य ज्ञान"],
  "सर्व विषय (मिश्र)":["All Subjects (Mixed)","सभी विषय (मिश्रित)"],
  /* quiz UI */
  "क्विझ":["Quiz","क्विज़"],"क्विझ सुरू करा →":["Start Quiz →","क्विज़ शुरू करें →"],
  "सराव सुरू करा →":["Start Practice →","अभ्यास शुरू करें →"],"सुरू करा →":["Start →","शुरू करें →"],
  "नोट्स उघडा →":["Open Notes →","नोट्स खोलें →"],"नोट्स उघडा ↗":["Open Notes ↗","नोट्स खोलें ↗"],
  "📝 नोट्स सराव":["📝 Notes Practice","📝 नोट्स अभ्यास"],
  "📗 नोट्स":["📗 Notes","📗 नोट्स"],"✍️ प्रश्नसराव":["✍️ Practice Questions","✍️ प्रश्न अभ्यास"],
  "📘 अभ्यासक्रम":["📘 Syllabus","📘 पाठ्यक्रम"],
  "विषयानुसार प्रश्नसराव निवडा:":["Choose practice by subject:","विषय के अनुसार अभ्यास चुनें:"],
  "विषयानुसार सराव क्विझ":["Subject-wise Practice Quiz","विषयवार अभ्यास क्विज़"],
  "प्रत्येक फेरीत १० प्रश्न.":["10 questions in each round.","प्रत्येक राउंड में 10 प्रश्न।"],
  "१,००० प्रश्न":["1,000 Questions","1,000 प्रश्न"],
  "३ टप्पे · विषयानुसार ८ क्विझ":["3 stages · 8 subject quizzes","3 चरण · विषयवार 8 क्विज़"],
  "३ टप्पे · प्रति टप्पा १,००० प्रश्न · विषयानुसार ८ क्विझ":["3 stages · 1,000 questions per stage · 8 subject quizzes","3 चरण · प्रति चरण 1,000 प्रश्न · विषयवार 8 क्विज़"],
  "३ टप्पे · ८ विषय · प्रत्येक फेरीत १० प्रश्न":["3 stages · 8 subjects · 10 questions per round","3 चरण · 8 विषय · प्रत्येक राउंड में 10 प्रश्न"],
  "८ विषय · प्रति विषय १,००० प्रश्न · १०० फेऱ्या वेगळे प्रश्न":["8 subjects · 1,000 questions per subject · 100 rounds of different questions","8 विषय · प्रति विषय 1,000 प्रश्न · 100 राउंड अलग प्रश्न"],
  "प्रश्नांचा टप्पा निवडा":["Choose question stage","प्रश्न चरण चुनें"],
  "प्रश्नांचा टप्पा निवडा:":["Choose question stage:","प्रश्न चरण चुनें:"],
  "टप्पा १":["Stage 1","चरण 1"],"टप्पा २":["Stage 2","चरण 2"],"टप्पा ३":["Stage 3","चरण 3"],
  "सोपा · पायाभूत घटक":["Easy · Basics","आसान · मूलभूत"],
  "मध्यम · मुख्य घटक":["Medium · Core topics","मध्यम · मुख्य विषय"],
  "कठीण · परीक्षा स्तर":["Hard · Exam level","कठिन · परीक्षा स्तर"],
  "इतिहास क्विझ":["History Quiz","इतिहास क्विज़"],"भूगोल क्विझ":["Geography Quiz","भूगोल क्विज़"],
  "राज्यशास्त्र क्विझ":["Polity Quiz","राजनीति क्विज़"],"अर्थशास्त्र क्विझ":["Economics Quiz","अर्थशास्त्र क्विज़"],
  "विज्ञान व तंत्रज्ञान क्विझ":["Science & Technology Quiz","विज्ञान व प्रौद्योगिकी क्विज़"],
  "चालू घडामोडी क्विझ":["Current Affairs Quiz","समसामयिक क्विज़"],
  "गणित व बुद्धिमत्ता क्विझ":["Maths & Reasoning Quiz","गणित व बुद्धिमत्ता क्विज़"],
  "पर्यावरण क्विझ":["Environment Quiz","पर्यावरण क्विज़"],
  "राज्यसेवा क्विझ":["State Services Quiz","राज्य सेवा क्विज़"],
  "गट-ब क्विझ":["Group-B Quiz","ग्रुप-B क्विज़"],"गट-क क्विझ":["Group-C Quiz","ग्रुप-C क्विज़"],
  "← मागील प्रश्न":["← Previous Question","← पिछला प्रश्न"],
  "पुढील प्रश्न →":["Next Question →","अगला प्रश्न →"],
  "प्रश्न →":["Question →","प्रश्न →"],"प्रश्न":["Questions","प्रश्न"],
  "गुण:":["Score:","अंक:"],"गुण":["Marks","अंक"],
  "🎉✅ बरोबर!":["🎉✅ Correct!","🎉✅ सही!"],
  "😞❌ चूक — बरोबर उत्तर:":["😞❌ Wrong — correct answer:","😞❌ गलत — सही उत्तर:"],
  "निकाल पहा 🏁":["See Result 🏁","परिणाम देखें 🏁"],
  "🏁 निकाल":["🏁 Result","🏁 परिणाम"],
  "चुकलेल्या प्रश्नांची उजळणी":["Review of wrong questions","गलत प्रश्नों की समीक्षा"],
  "🎉 सर्व उत्तरे बरोबर!":["🎉 All answers correct!","🎉 सभी उत्तर सही!"],
  "पुन्हा सोडवा 🔁":["Try Again 🔁","फिर से हल करें 🔁"],
  "← प्रकरण फोल्डर":["← Chapter Folder","← अध्याय फ़ोल्डर"],
  "← नोट्स सराव फोल्डर":["← Notes Practice Folder","← नोट्स अभ्यास फ़ोल्डर"],
  "📗 नोट्स वाचा":["📗 Read Notes","📗 नोट्स पढ़ें"],
  "पुन्हा प्रयत्न करा":["Try Again","फिर प्रयास करें"],
  "प्रश्न वाचा":["Read Questions","प्रश्न पढ़ें"],
  /* notes index / cards */
  "फक्त वाचन — विषयानुसार नोट्स":["Reading only — subject-wise notes","केवल पठन — विषयवार नोट्स"],
  "📗 महाराष्ट्र भूगोल नोट्स":["📗 Maharashtra Geography Notes","📗 महाराष्ट्र भूगोल नोट्स"],
  "📗 राज्यघटना नोट्स":["📗 Constitution Notes","📗 संविधान नोट्स"],
  "महाराष्ट्र भूगोल नोट्स — MPSC गट क":["Maharashtra Geography Notes — MPSC Group-C","महाराष्ट्र भूगोल नोट्स — MPSC ग्रुप-C"],
  "राज्यघटना नोट्स — MPSC गट क":["Constitution Notes — MPSC Group-C","संविधान नोट्स — MPSC ग्रुप-C"],
  "इतिहास नोट्स — MPSC गट क":["History Notes — MPSC Group-C","इतिहास नोट्स — MPSC ग्रुप-C"],"विज्ञान नोट्स — MPSC गट क":["Science Notes — MPSC Group-C","विज्ञान नोट्स — MPSC ग्रुप-C"],"अर्थशास्त्र नोट्स — MPSC गट क":["Economics Notes — MPSC Group-C","अर्थशास्त्र नोट्स — MPSC ग्रुप-C"],
  "३२ प्रकरणे · ३०० सराव + २० मार्गदर्शन प्रश्न + ७६ खरे PYQ · एक-ओळ उजळणी.":["32 chapters · 300 practice + 20 guidance questions + 76 real PYQ · one-line revision.","३२ अध्याय · ३०० अभ्यास + २० मार्गदर्शन प्रश्न + ७६ असली PYQ · एक-पंक्ति पुनरावृत्ति।"],
  "३२ प्रकरणे · ३८४ सराव प्रश्न + ८९ खरे PYQ · एक-ओळ उजळणी.":["32 chapters · 384 practice questions + 89 real PYQ · one-line revision.","३२ अध्याय · ३८४ अभ्यास प्रश्न + ८९ असली PYQ · एक-पंक्ति पुनरावृत्ति।"],
  "३२ प्रकरणे · ३८४ सराव प्रश्न + ९३ खरे PYQ · एक-ओळ उजळणी.":["32 chapters · 384 practice questions + 93 real PYQ · one-line revision.","३२ अध्याय · ३८४ अभ्यास प्रश्न + ९३ असली PYQ · एक-पंक्ति पुनरावृत्ति।"],
  "🖨️ प्रिंट / PDF":["🖨️ Print / PDF","🖨️ प्रिंट / PDF"],
  "🌙 गडद मोड":["🌙 Dark mode","🌙 डार्क मोड"],
  "☀️ हलका मोड":["☀️ Light mode","☀️ लाइट मोड"],
  "बुद्धिमत्ता व अंकगणित नोट्स — MPSC गट क":["Reasoning & Arithmetic Notes — MPSC Group-C","बुद्धिमत्ता व अंकगणित नोट्स — MPSC ग्रुप-C"],
  "३१ प्रकरणे · ४६८ सराव प्रश्न + ७७ PYQ · ११ विषयवार नकाशे.":
    ["31 chapters · 466 practice questions + 77 PYQ + 2 practice · 11 thematic maps.","३१ अध्याय · ४६६ अभ्यास प्रश्न + ७७ PYQ + २ सराव · 11 विषयवार मानचित्र।"],
  "३६ प्रकरणे · ५४१ सराव प्रश्न + ७७ PYQ · सोपे स्पष्टीकरण + शॉर्ट नोट्स.":
    ["36 chapters · 541 practice questions + 77 PYQ · easy explanations + short notes.","३६ अध्याय · ५४१ अभ्यास प्रश्न + ७७ PYQ · आसान स्पष्टीकरण + शॉर्ट नोट्स।"],
  "३६ प्रकरणे · ३०२ सराव प्रश्न + १६ नमुना प्रश्न · ४३२ सोडवलेली उदाहरणे.":
    ["36 chapters · 302 practice questions + 16 sample questions · 432 solved examples.","३६ अध्याय · ३०२ अभ्यास प्रश्न + १६ नमूना प्रश्न · ४३२ हल किए उदाहरण।"],
  "📝 नोट्स सराव — वेगळं फोल्डर":["📝 Notes Practice — separate folder","📝 नोट्स अभ्यास — अलग फ़ोल्डर"],
  "भूगोल, राज्यघटना, बुद्धिमत्ता-अंकगणित — प्रकरणानुसार प्रश्न, स्पष्टीकरणासह.":
    ["Geography, Constitution, Reasoning-Arithmetic — chapter-wise questions with explanations.",
     "भूगोल, संविधान, बुद्धिमत्ता-अंकगणित — अध्यायवार प्रश्न, स्पष्टीकरण सहित।"],
  "भूगोल विषयासाठी सखोल नोट्स":["In-depth notes for Geography","भूगोल विषय के लिए विस्तृत नोट्स"],
  "राज्यशास्त्र विषयासाठी सखोल नोट्स":["In-depth notes for Polity","राजनीति विषय के लिए विस्तृत नोट्स"],
  "या अध्यायात काय आहे?":["What is in this chapter?","इस अध्याय में क्या है?"],
  "📝 नोट्स सराव: या विषयाचे प्रश्न सोडवा →":["📝 Notes Practice: solve this subject's questions →","📝 नोट्स अभ्यास: इस विषय के प्रश्न हल करें →"],
  "हे प्रकरण पूर्ण झाले — खूण करा ✓":["Mark this chapter complete ✓","इस अध्याय को पूर्ण चिह्नित करें ✓"],
  "✓ हे प्रकरण पूर्ण झाले आहे":["✓ This chapter is complete","✓ यह अध्याय पूर्ण है"],
  /* syllabus / pattern tables */
  "पूर्व परीक्षा":["Preliminary Exam","प्रारंभिक परीक्षा"],"मुख्य परीक्षा":["Main Exam","मुख्य परीक्षा"],
  "मुलाखत":["Interview","साक्षात्कार"],"वस्तुनिष्ठ":["Objective","वस्तुनिष्ठ"],
  "वर्णनात्मक":["Descriptive","वर्णनात्मक"],
  "टप्पा / पेपर":["Stage / Paper","चरण / पेपर"],"विषय":["Subject","विषय"],
  "वेळ":["Time","समय"],"स्वरूप":["Format","प्रारूप"],
  "१ तास":["1 hour","1 घंटा"],"२ तास":["2 hours","2 घंटे"],"३ तास":["3 hours","3 घंटे"],
  "१०० गुण":["100 marks","100 अंक"],"२०० गुण":["200 marks","200 अंक"],
  "४०० गुण":["400 marks","400 अंक"],"२७५ गुण":["275 marks","275 अंक"],
  "१७५० गुण":["1750 marks","1750 अंक"],
  "पूर्व — पेपर १":["Prelims — Paper 1","प्रारंभिक — पेपर 1"],
  "पूर्व — पेपर २":["Prelims — Paper 2","प्रारंभिक — पेपर 2"],
  "मुख्य — पेपर १":["Mains — Paper 1","मुख्य — पेपर 1"],
  "मुख्य — पेपर २":["Mains — Paper 2","मुख्य — पेपर 2"],
  "मुख्य — पेपर ३":["Mains — Paper 3","मुख्य — पेपर 3"],
  "मुख्यचे स्वरूप":["Mains format","मुख्य परीक्षा प्रारूप"],
  "वस्तुनिष्ठ · गुणवत्तेसाठी":["Objective · for merit","वस्तुनिष्ठ · योग्यता के लिए"],
  "वस्तुनिष्ठ · अर्हताकारी (किमान ३३%)":["Objective · qualifying (minimum 33%)","वस्तुनिष्ठ · अर्हताकारी (न्यूनतम 33%)"],
  "वर्णनात्मक · गुणवत्तेसाठी":["Descriptive · for merit","वर्णनात्मक · योग्यता के लिए"],
  "वर्णनात्मक · अर्हताकारी (किमान २५%)":["Descriptive · qualifying (minimum 25%)","वर्णनात्मक · अर्हताकारी (न्यूनतम 25%)"],
  "शारीरिक + मुलाखत":["Physical + Interview","शारीरिक + साक्षात्कार"],
  "काही पदांना":["For some posts","कुछ पदों के लिए"],
  "टंकलेखन अर्हता":["Typing qualification","टंकन अर्हता"],
  "PSI जास्तीचे":["PSI additional","PSI अतिरिक्त"],
  "१. राज्यसेवा परीक्षा":["1. State Services Exam","1. राज्य सेवा परीक्षा"],
  "पूर्व परीक्षा — विषयवार अभ्यासक्रम":["Preliminary Exam — subject-wise syllabus","प्रारंभिक परीक्षा — विषयवार पाठ्यक्रम"],
  "मुख्य परीक्षा — विषयवार अभ्यासक्रम":["Main Exam — subject-wise syllabus","मुख्य परीक्षा — विषयवार पाठ्यक्रम"],
  "पूर्व परीक्षा — अभ्यासक्रम (सामान्य क्षमता चाचणी, १०० गुण)":
    ["Preliminary Exam — syllabus (General Ability Test, 100 marks)","प्रारंभिक परीक्षा — पाठ्यक्रम (सामान्य क्षमता परीक्षण, 100 अंक)"],
  "सामान्य क्षमता चाचणी":["General Ability Test","सामान्य क्षमता परीक्षण"],
  "सामान्य अध्ययन व बुद्धिमत्ता चाचणी":["General Studies & Reasoning Test","सामान्य अध्ययन व बुद्धिमत्ता परीक्षण"],
  "बुद्धिमत्ता चाचणी":["Reasoning Test","बुद्धिमत्ता परीक्षण"],
  "बुद्धिमापन चाचणी":["Intelligence Test","बुद्धि परीक्षण"],
  "अंकगणित व बुद्धिमत्ता चाचणी":["Arithmetic & Reasoning Test","अंकगणित व बुद्धिमत्ता परीक्षण"],
  "अर्थव्यवस्था":["Economy","अर्थव्यवस्था"],"भारतीय अर्थव्यवस्था":["Indian Economy","भारतीय अर्थव्यवस्था"],
  "महाराष्ट्राचा भूगोल":["Geography of Maharashtra","महाराष्ट्र का भूगोल"],
  "भारताचा भूगोल":["Geography of India","भारत का भूगोल"],
  "भारताची राज्यघटना आणि प्रशासन":["Indian Constitution & Administration","भारत का संविधान और प्रशासन"],
  "राज्यघटना व राज्यव्यवस्था":["Constitution & Polity","संविधान व राज्यव्यवस्था"],
  "राज्यव्यवस्था व प्रशासन":["Polity & Administration","राज्यव्यवस्था व प्रशासन"],
  "कायदे":["Laws","कानून"],"पाया":["Foundation","आधार"],
  "मागील प्रश्नपत्रिका संच":["Previous question paper set","पिछले प्रश्नपत्र सेट"],
  "काही सापडले नाही. दुसरा शब्द वापरून पहा.":["Nothing found. Try another word.","कुछ नहीं मिला। दूसरा शब्द आज़माएँ।"],
  "साइट शोध":["Site search","साइट खोज"]
  };
  /* substring rules for short composite labels only */
  var SUB = [
    ["बरोबर उत्तर:",["correct answer:","सही उत्तर:"]],
    ["गुण:",["Score:","अंक:"]],
    ["सलग",["streak","लगातार"]],
    ["मागील प्रश्न",["Previous Question","पिछला प्रश्न"]],
    ["पुढील प्रश्न",["Next Question","अगला प्रश्न"]],
    ["प्रश्नसराव",["Practice Questions","प्रश्न अभ्यास"]],
    ["अभ्यासक्रम",["Syllabus","पाठ्यक्रम"]],
    ["मुख्य पेज",["Home","मुख्य पृष्ठ"]],
    ["राज्यसेवा",["State Services","राज्य सेवा"]],
    ["गट-ब",["Group-B","ग्रुप-B"]],["गट-क",["Group-C","ग्रुप-C"]],
    ["नोट्स सराव",["Notes Practice","नोट्स अभ्यास"]],
    ["नोट्स",["Notes","नोट्स"]],
    ["क्विझ",["Quiz","क्विज़"]],
    ["पूर्ण मोफत",["Completely Free","पूरी तरह मुफ़्त"]],
    ["मराठीत",["in Marathi","मराठी में"]]
  ];
  var NOTE = {
    en:"Interface language: English. Notes & quiz questions stay in Marathi (exam medium).",
    hi:"इंटरफ़ेस भाषा: हिंदी। नोट्स व क्विज़ प्रश्न मराठी में ही रहेंगे (परीक्षा माध्यम)।"
  };
  var lang = 'mr';
  try{ lang = localStorage.getItem('mpsc-lang') || 'mr'; }catch(e){}
  if(['mr','en','hi'].indexOf(lang)<0) lang='mr';
  var orig = new WeakMap(), origAttr = new WeakMap();
  var EXCLUDE = '.qtext,.opts,.opt,.explain,.exp,.easy,.simple,.mean,.words,.trick,.oneline,.callout,.aim,.chapter-body,.notes-body';
  var UI_OK = 'button,a,nav,header,footer,.navrow,.qnav,.quizhead,.topnav,.bottomnav,.menu-panel,.mpsc-practice-link';
  function excluded(node){
    var el = node.parentElement; if(!el) return true;
    if(el.closest('#mpsc-lang-wrap,#mpsc-lang-note')) return true;
    if(el.closest('script,style,textarea')) return true;
    if(el.closest(EXCLUDE) && !el.closest(UI_OK)) return true;
    return false;
  }
  function digits(s){ return s.replace(/[०-९]/g,function(d){return '०१२३४५६७८९'.indexOf(d);}); }
  function translateText(raw){
    if(lang==='mr') return raw;
    var idx = lang==='en'?0:1;
    var lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
    var core = raw.trim(); if(!core) return raw;
    if(DICT[core]) return lead + DICT[core][idx] + trail;
    if(core.length<=60){
      var out = core, changed=false;
      for(var i=0;i<SUB.length;i++){
        if(out.indexOf(SUB[i][0])>-1){ out = out.split(SUB[i][0]).join(SUB[i][1][idx]); changed=true; }
      }
      if(changed) return lead + (lang==='en'?digits(out):out) + trail;
    }
    return raw;
  }
  function applyNode(node){
    if(node.nodeType!==3 || excluded(node)) return;
    if(!orig.has(node)) orig.set(node, node.nodeValue);
    var want = translateText(orig.get(node));
    if(node.nodeValue!==want) node.nodeValue = want;
  }
  function applyAttrs(root){
    var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[aria-label],[title]') : [];
    els.forEach(function(el){
      if(el.closest('#mpsc-lang-wrap')) return;
      ['placeholder','aria-label','title'].forEach(function(a){
        if(!el.hasAttribute(a)) return;
        var store = origAttr.get(el) || {}; 
        if(!(a in store)){ store[a]=el.getAttribute(a); origAttr.set(el,store); }
        var want = translateText(store[a]);
        if(el.getAttribute(a)!==want) el.setAttribute(a,want);
      });
    });
  }
  var origTitle = document.title;
  function applyAll(){
    document.documentElement.lang = lang==='mr'?'mr':(lang==='en'?'en':'hi');
    document.title = translateText(origTitle);
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(applyNode);
    applyAttrs(document);
    var note=document.getElementById('mpsc-lang-note');
    if(note){
      var disp = lang==='mr'?'none':'block', txt = NOTE[lang]||'';
      if(note.style.display!==disp) note.style.display=disp;
      if(note.textContent!==txt) note.textContent=txt;
    }
    var sel=document.getElementById('mpsc-lang-select'); if(sel) sel.value=lang;
  }
  function buildUI(){
    if(document.getElementById('mpsc-lang-wrap')) return;
    var wrap=document.createElement('div'); wrap.id='mpsc-lang-wrap';
    wrap.style.cssText='display:block;margin:10px 0 4px;padding:10px 12px;border-top:1px solid #e3e0d4';
    var lab=document.createElement('label'); lab.htmlFor='mpsc-lang-select';
    lab.textContent='🌐 भाषा / Language';
    lab.style.cssText='display:block;font-size:14px;font-weight:800;margin-bottom:6px;color:inherit';
    wrap.appendChild(lab);
    var sel=document.createElement('select'); sel.id='mpsc-lang-select';
    sel.setAttribute('aria-label','भाषा / Language');
    sel.style.cssText='font-size:15px;font-weight:700;padding:9px 10px;border-radius:10px;border:2px solid #ff7a1a;background:#fff;color:#0b2c4a;cursor:pointer;width:100%;max-width:none;height:44px';
    [['mr','🌐 मराठी'],['en','🌐 English'],['hi','🌐 हिंदी']].forEach(function(o){
      var op=document.createElement('option'); op.value=o[0]; op.textContent=o[1]; sel.appendChild(op);
    });
    sel.value=lang;
    sel.addEventListener('change',function(){
      lang=sel.value;
      try{ localStorage.setItem('mpsc-lang',lang); }catch(e){}
      applyAll();
    });
    wrap.appendChild(sel);
    var nav=document.querySelector('.topnav,.hubnav,.topbar,.pg-topbar,.np-topbar');
    var panel=document.getElementById('main-menu')||document.querySelector('.menu-panel')||document.querySelector('.side');
    if(panel){
      /* भाषा बटण ☰ मेनूमध्ये (Karan request 2026-12-21) — header स्वच्छ */
      var inst=panel.querySelector('.mpsc-install-menu');
      if(inst) panel.insertBefore(wrap,inst); else panel.appendChild(wrap);
    }else if(nav && nav.parentNode){
      nav.parentNode.insertBefore(wrap,nav.nextSibling);
    }else{
      document.body.insertBefore(wrap,document.body.firstChild);
    }
    var note=document.createElement('div'); note.id='mpsc-lang-note';
    note.style.cssText='display:none;background:#fff7ed;border:1px solid #ff7a1a;color:#7c2d12;border-radius:10px;padding:8px 12px;margin:10px 0;font-size:14px;text-align:center';
    if(nav && nav.parentNode) nav.parentNode.insertBefore(note, nav.nextSibling);
    else document.body.insertBefore(note, document.body.firstChild);
  }
  function init(){
    buildUI(); applyAll();
    var pending=false;
    new MutationObserver(function(){
      if(pending) return; pending=true;
      requestAnimationFrame(function(){ pending=false; buildUI(); applyAll(); });
    }).observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
  else init();
})();

/* Premium design v2 (zip) + चालू घडामोडी/जाहिराती menu links — merged 2026-12-20, current features kept */
(function(){
  var st=document.createElement('style'); st.id='ds-premium-v2'; st.textContent="\n/* ===== Premium dashboard design system v2 (matches new homepage) ===== */\nhtml,body{overflow-x:clip}img,svg,video{max-width:100%;height:auto}\n:root{--ds-navy:#0a2540;--ds-navy2:#123a63;--ds-indigo:#1b2a6b;--ds-gold:#f5b301;--ds-gold2:#ea8c0a;\n--ds-ink:#14213a;--ds-ink2:#4a5a75;--ds-line:#e3e0d4;--ds-surface:#ffffff;--ds-cream:#f8f4ea;\n--ds-shadow:0 2px 6px rgba(10,37,64,.05),0 16px 36px -14px rgba(10,37,64,.18);\n--ds-shadow-lg:0 24px 48px -18px rgba(10,37,64,.45)}\n@media (prefers-color-scheme:dark){:root{--ds-ink:#e8eef7;--ds-ink2:#a9bcd4;--ds-line:#27405f;\n--ds-surface:#14243a;--ds-cream:#0c1624;--ds-shadow:0 2px 6px rgba(0,0,0,.3),0 16px 36px -14px rgba(0,0,0,.55)}}\nbody{background:linear-gradient(180deg,#fdfaf2,var(--ds-cream) 340px) !important;color:var(--ds-ink) !important;\nfont-family:'Mukta',system-ui,sans-serif !important;-webkit-font-smoothing:antialiased}\n@media (prefers-color-scheme:dark){body{background:linear-gradient(180deg,#0e1c30,var(--ds-cream) 340px) !important}}\nh1,h2,h3{font-family:'Baloo 2',system-ui,sans-serif !important;letter-spacing:-.01em}\nh1{color:var(--ds-navy) !important}\n@media (prefers-color-scheme:dark){h1{color:#fff !important}}\n:focus-visible{outline:3px solid rgba(245,179,1,.8) !important;outline-offset:2px}\n/* Top navigation -> glass bar */\n.topnav,.hubnav,.topbar,header{position:static !important;top:auto !important;z-index:auto !important;transform:none !important;\nbackground:#ffffff !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;\nborder:1px solid var(--ds-line) !important;border-radius:18px !important;\nbox-shadow:var(--ds-shadow) !important;padding:10px 14px !important;margin-top:12px !important}\n@media (prefers-color-scheme:dark){.topnav,.hubnav,.topbar{background:rgba(20,36,58,.9) !important}}\n.topnav .brand,.hubnav .brand,.topbar .brand{color:var(--ds-navy) !important;font-family:'Baloo 2',sans-serif !important;font-weight:800 !important}\n@media (prefers-color-scheme:dark){.topnav .brand,.hubnav .brand,.topbar .brand{color:#fff !important}}\n.topnav a,.hubnav a,.topbar a{color:var(--ds-ink) !important}\n.topnav a[aria-current=\"page\"],.hubnav a[aria-current=\"page\"]{background:linear-gradient(135deg,#ffd97a,#f5b301) !important;color:#2a1a00 !important;border-radius:999px !important}\n.menu-btn span{background:var(--ds-navy) !important}\n@media (prefers-color-scheme:dark){.menu-btn span{background:#fff !important}}\n.menu-panel{background:var(--ds-surface) !important;border:1px solid var(--ds-line) !important;border-radius:16px !important;box-shadow:var(--ds-shadow-lg) !important}\n.menu-panel a{color:var(--ds-ink) !important;border-radius:11px !important}\n.menu-panel a[aria-current=\"page\"]{background:var(--ds-navy) !important;color:#fff !important}\n/* Hero / headers -> navy-indigo gradient */\n.hero,.page-hero,.notes-hero,header.hero{background:linear-gradient(130deg,#081c33,var(--ds-navy) 45%,var(--ds-indigo)) !important;\nborder-radius:28px !important;box-shadow:var(--ds-shadow-lg) !important;color:#fff !important}\n.hero h1,.page-hero h1,.notes-hero h1{color:#fff !important}\n.hero .hl{color:var(--ds-gold) !important}\n/* Cards & sections -> glass white, gold accents */\n.card,.ocard,.step-card,.practice-card,.note-card,.chapter,.topic,.note-block,.subject-card,.quiz-card,\n.wrap>section,main>section,.exam,.subject-index{background:var(--ds-surface) !important;\nborder:1px solid var(--ds-line) !important;border-radius:20px !important;box-shadow:var(--ds-shadow) !important}\n.card:hover,.ocard:hover,.step-card:hover,.practice-card:hover,.note-card:hover{border-color:var(--ds-gold) !important}\n.kicker,.tag,.qbadge,.pyq-badge{background:linear-gradient(90deg,var(--ds-gold2),var(--ds-gold)) !important;\ncolor:#231600 !important;border-radius:999px !important;font-weight:800 !important;border:0 !important}\n.sec-head h2,.exam-head h2{padding-left:13px;border-left:5px solid var(--ds-gold);border-radius:2px}\n/* Buttons */\n.btnlink,.jump,.qbtn,.note-open,button[type=\"submit\"]{background:linear-gradient(135deg,var(--ds-navy2),var(--ds-navy)) !important;\ncolor:#fff !important;border-radius:13px !important;font-weight:800 !important;border:0 !important;\nbox-shadow:0 12px 24px -12px rgba(10,37,64,.65) !important;min-height:50px}\n.qbtn.saffron,.daily-q button{background:linear-gradient(135deg,#ffc61a,var(--ds-gold2)) !important;color:#231600 !important}\n.stage-btn,.tab,.exam-nav a,.done-btn{border-radius:999px !important;border:1.5px solid var(--ds-line) !important;\nbackground:var(--ds-surface) !important;color:var(--ds-ink) !important;font-weight:800 !important;min-height:46px}\n.stage-btn[aria-pressed=\"true\"],.tab[aria-pressed=\"true\"]{background:linear-gradient(135deg,var(--ds-navy2),var(--ds-indigo)) !important;color:#fff !important;border-color:transparent !important}\n.opt{border-radius:14px !important;border:1.5px solid var(--ds-line) !important;background:var(--ds-surface) !important;color:var(--ds-ink) !important}\n.opt:hover:not(:disabled){border-color:var(--ds-gold) !important}\n.qbar i,.progress i{background:linear-gradient(90deg,var(--ds-gold),var(--ds-gold2)) !important}\n/* Tables */\ntable,.ptable{border-radius:14px !important;overflow-x:auto;max-width:100%;border:1px solid var(--ds-line) !important}\nth{background:var(--ds-navy) !important;color:#fff !important}\n/* Footer */\nfooter,.site-footer{background:linear-gradient(125deg,#081c33,var(--ds-navy) 55%,var(--ds-navy2)) !important;\ncolor:#c9d9ec !important;border-radius:24px !important;box-shadow:var(--ds-shadow-lg) !important}\nfooter a,.site-footer a{color:#ffd97a !important}\n/* Bottom nav REMOVED 2026-12-21: moved on mobile. Top menu only. */\n.bottomnav{display:none !important}\nbody{padding-bottom:0 !important}\nhtml{scroll-padding-bottom:0}\n.menu-btn{flex:0 0 auto !important;min-width:48px !important;min-height:48px !important;position:static !important;z-index:auto !important}\n@media (prefers-reduced-motion:reduce){*{transition:none !important}}\n";
  document.head.appendChild(st);
  var base=(location.pathname.indexOf('/notes/')>-1||location.pathname.indexOf('/notes-quiz/')>-1)?'../':'';
  var menu=document.getElementById('main-menu');
  if(menu && !menu.querySelector('[data-zip-link]')){
    [['chalu-ghadamodi.html','📰 चालू घडामोडी'],['jahirati.html','📢 जाहिराती व परीक्षा तारखा']].forEach(function(x){
      var a=document.createElement('a'); a.href=base+x[0]; a.textContent=x[1]; a.setAttribute('data-zip-link','1');
      var inst=menu.querySelector('.mpsc-install-menu');
      if(inst) menu.insertBefore(a,inst); else menu.appendChild(a);
    });
  }
})();

/* ===== 2026-12-21: bottom nav + language RESTORED, movement fixed (Karan correction) ===== */
(function(){
  var st=document.createElement('style'); st.id='mpsc-stable-nav';
  st.textContent=
    /* Header: static, no sticky jitter, no blur/transform */
     '.topnav,.hubnav,.topbar,.pg-topbar,.np-topbar{position:relative !important;top:auto !important;transform:none !important;animation:none !important;transition:none !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;will-change:auto !important;display:flex !important;align-items:center !important;gap:8px !important;overflow:visible !important}'
    +'.topnav .brand,.hubnav .brand,.topbar .brand,.pg-brand,.np-title{flex:1 1 auto !important;min-width:0 !important;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important}'
    +'#mpsc-lang-wrap{display:block !important;margin:10px 0 4px !important;position:static !important;transform:none !important}'
    +'#mpsc-lang-select{width:100% !important;max-width:none !important}'
    +'.menu-btn{position:static !important;flex:0 0 48px !important;width:48px !important;min-width:48px !important;min-height:48px !important;margin-left:0 !important;transform:none !important;animation:none !important}'
    /* Bottom nav: restored, full-width fixed bar — cannot float/move */
    +'@media(max-width:760px){'
    +'body{padding-bottom:calc(78px + env(safe-area-inset-bottom)) !important}'
    +'html{scroll-padding-bottom:calc(84px + env(safe-area-inset-bottom))}'
    +'.bottomnav{display:flex !important;position:fixed !important;left:0 !important;right:0 !important;bottom:0 !important;width:auto !important;max-width:none !important;margin:0 !important;transform:none !important;animation:none !important;transition:none !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;will-change:auto !important;z-index:90 !important;background:#ffffff !important;border:0 !important;border-top:1px solid #e3e0d4 !important;border-radius:0 !important;box-shadow:0 -2px 10px rgba(10,37,64,.12) !important;padding:6px 4px calc(6px + env(safe-area-inset-bottom)) !important}'
    +'.bottomnav a{flex:1 1 0 !important;min-width:0 !important;display:flex !important;flex-direction:column !important;align-items:center !important;justify-content:center !important;gap:2px !important;padding:6px 2px !important;border-radius:12px !important;font-size:13px !important;font-weight:800 !important;min-height:54px !important;transform:none !important;animation:none !important;transition:none !important}'
    +'}'
    +'@media (prefers-color-scheme:dark){@media(max-width:760px){.bottomnav{background:#14243a !important;border-top-color:#27405f !important}}}';
  document.head.appendChild(st);
})();

/* ===== 2026-12-23: Quiz feedback fix (Karan) — lock + green/red + emoji, every quiz =====
   Design-system .opt{...!important} was overriding .opt.right/.wrong colours,
   so correct/wrong answers looked unchanged on mobile. These rules win. */
(function(){
  var st=document.createElement('style'); st.id='mpsc-quiz-feedback';
  st.textContent=
    '.opt.right,.opt.is-right,.opt.correct,.hp-opt.correct,.review-opt.right{background:#dcf5e3 !important;border:2.5px solid #177245 !important;color:#0d4d2a !important;-webkit-text-fill-color:#0d4d2a !important;font-weight:800 !important;box-shadow:0 0 0 3px rgba(23,114,69,.22) !important}'
    +'.opt.wrong,.opt.is-wrong,.hp-opt.wrong,.review-opt.wrong{background:#fde3e3 !important;border:2.5px solid #c62828 !important;color:#7a1010 !important;-webkit-text-fill-color:#7a1010 !important;font-weight:800 !important;box-shadow:0 0 0 3px rgba(198,40,40,.18) !important}'
    +'.opt.right::after,.opt.is-right::after,.opt.correct::after,.hp-opt.correct::after{content:" ✅";font-weight:900}'
    +'.opt.wrong::after,.opt.is-wrong::after,.hp-opt.wrong::after{content:" ❌";font-weight:900}'
    +'.opt:disabled,.hp-opt:disabled{opacity:1 !important;cursor:default !important}'
    +'.hp-quiz{color:#14213d}.hp-quiz h3{color:#14213d !important}.hp-lock{color:#44577a !important}'
    +'html[data-theme="dark"] .hp-quiz{background:#14243a !important;color:#e8eef7 !important}'
    +'html[data-theme="dark"] .hp-quiz h3,html[data-theme="dark"] .c-sub{color:#e8eef7 !important}'
    +'html[data-theme="dark"] .hp-opt:not(.correct):not(.wrong){background:#1c2c3f !important;border-color:#33506f !important;color:#e8eef7 !important;-webkit-text-fill-color:#e8eef7 !important}'
    +'html[data-theme="dark"] .hp-lock{color:#b7c8de !important}'
    +'html[data-theme="dark"] .hp-prev{background:#1c2c3f !important;color:#e8eef7 !important}'
    +'html[data-theme="light"] .hp-quiz{background:#ffffff !important;color:#14213d !important}'
    +'html[data-theme="light"] .hp-quiz h3,html[data-theme="light"] .c-sub{color:#0b2c4a !important}'
    +'html[data-theme="light"] .hp-opt:not(.correct):not(.wrong){background:#f8fafc !important;border-color:#cbd5e1 !important;color:#14213d !important;-webkit-text-fill-color:#14213d !important}'
    +'@keyframes qfxShake{0%,100%{transform:translateX(0)}18%{transform:translateX(-9px)}36%{transform:translateX(8px)}54%{transform:translateX(-6px)}72%{transform:translateX(4px)}90%{transform:translateX(-2px)}}'
    +'@keyframes qfxPop{0%{transform:scale(1)}35%{transform:scale(1.045)}60%{transform:scale(.99)}100%{transform:scale(1)}}'
    +'.opt.fx-wrong,.opt.shake{animation:qfxShake .5s ease !important}'
    +'.opt.fx-right,.opt.pop{animation:qfxPop .6s cubic-bezier(.22,1.4,.36,1) !important}'
    +'#burst{z-index:9999 !important}'
    +'html[data-theme="dark"] .opt.right,html[data-theme="dark"] .opt.is-right,html[data-theme="dark"] .opt.correct,html[data-theme="dark"] .hp-opt.correct,html[data-theme="dark"] .review-opt.right{background:#123d26 !important;color:#c9f7d9 !important;-webkit-text-fill-color:#c9f7d9 !important;border-color:#2ea36b !important}'
    +'html[data-theme="dark"] .opt.wrong,html[data-theme="dark"] .opt.is-wrong,html[data-theme="dark"] .hp-opt.wrong,html[data-theme="dark"] .review-opt.wrong{background:#471b1b !important;color:#ffd7d7 !important;-webkit-text-fill-color:#ffd7d7 !important;border-color:#e05252 !important}'
    +'html[data-theme="light"] .opt.right,html[data-theme="light"] .opt.is-right,html[data-theme="light"] .opt.correct,html[data-theme="light"] .hp-opt.correct{background:#dcf5e3 !important;color:#0d4d2a !important;-webkit-text-fill-color:#0d4d2a !important}'
    +'html[data-theme="light"] .opt.wrong,html[data-theme="light"] .opt.is-wrong,html[data-theme="light"] .hp-opt.wrong{background:#fde3e3 !important;color:#7a1010 !important;-webkit-text-fill-color:#7a1010 !important}';
  document.head.appendChild(st);
})();

/* ===== 2026-12-23 quick wins: आकडे (single source) · प्रकरण anchor · प्रिंट/PDF · गडद/हलका मोड =====
   आकडे प्रत्येक विषयाच्या स्वतःच्या नोट्स पेजवरून घेतले आहेत (23 Dec 2026 तपासणी):
   भूगोल ३१/४६६+७९ · राज्यघटना ३६/५४१+७७=६१८ · बुद्धिमत्ता ३६/३०२+१६ ·
   इतिहास ३२/३००+२०+७६ · अर्थशास्त्र ३२/३८४+८९ · विज्ञान ३२/३८४+९३. एकूण प्रकरणे १९९. */
(function(){
  var COUNTS={
    bhugol:'३१ प्रकरणे · ४७६ सराव प्रश्न + ७७ PYQ · ११ विषयवार नकाशे.',
    rajyaghatana:'३६ प्रकरणे · ५४९ सराव प्रश्न + ७७ PYQ · सोपे स्पष्टीकरण + शॉर्ट नोट्स.',
    buddhimatta:'३६ प्रकरणे · ३१० सराव प्रश्न + १६ नमुना प्रश्न · ४३२ सोडवलेली उदाहरणे.',
    itihas:'३२ प्रकरणे · ३१६ सराव + २० मार्गदर्शन प्रश्न + ७६ खरे PYQ · एक-ओळ उजळणी.',
    arthashastra:'३२ प्रकरणे · ४०० सराव प्रश्न + ८९ खरे PYQ · एक-ओळ उजळणी.',
    vidnyan:'३२ प्रकरणे · ४०० सराव प्रश्न + ९३ खरे PYQ · एक-ओळ उजळणी.',
    marathi:'२८ प्रकरणे · २८० सराव प्रश्न · एक-ओळ उजळणी.',
    english:'२८ प्रकरणे · २८० सराव प्रश्न · एक-ओळ उजळणी.'
  };
  document.querySelectorAll('[data-mpsc-count]').forEach(function(el){
    var v=COUNTS[el.getAttribute('data-mpsc-count')];
    if(v && el.textContent.trim()!==v) el.textContent=v;
  });

  /* ---- प्रकरण anchor: शोध निकालातून थेट त्या प्रकरणावर ---- */
  function openChapterFromHash(){
    var m=(location.hash||'').match(/^#ch(\d+)$/); if(!m) return;
    var n=parseInt(m[1],10), page=(location.pathname.match(/notes\/([a-z]+)\.html/)||[])[1];
    if(!page) return;
    var tries=0;
    (function attempt(){
      var done=false;
      if(page==='bhugol'){
        var b=document.querySelector('#chlist [data-ch="'+(n-1)+'"]')||document.querySelector('[data-ch="'+(n-1)+'"]');
        if(b){ b.click(); done=true; }
      }else if(page==='rajyaghatana'){
        var btns=document.querySelectorAll('#chgrid .chbtn');
        if(btns[n-1]){ btns[n-1].click(); done=true; }
      }else if(page==='buddhimatta'){
        var secs=document.querySelectorAll('#chapters .chapter, .chapter');
        if(secs[n-1]){ secs[n-1].classList.add('open'); secs[n-1].scrollIntoView(); done=true; }
      }else{
        var el=document.getElementById('ch'+n);
        if(el){ el.classList.add('open'); el.scrollIntoView(); done=true; }
      }
      if(!done && ++tries<10) setTimeout(attempt,300);
    })();
  }
  openChapterFromHash();
  window.addEventListener('hashchange',openChapterFromHash);

  /* ---- गडद / हलका मोड (manual toggle; system default चा आदर) ---- */
  var st=document.createElement('style'); st.id='mpsc-theme-print';
  st.textContent=
    'html[data-theme="dark"]{--bg:#0c1624;--surface:#16283c;--surface2:#1c3049;--ink:#e8eef7;--ink2:#a9bcd4;--line:#27405f;--chip:#1c3049;'
    +'--ds-ink:#e8eef7;--ds-ink2:#a9bcd4;--ds-line:#27405f;--ds-surface:#14243a;--ds-cream:#0c1624;color-scheme:dark}'
    +'html[data-theme="light"]{--bg:#f4f6f9;--surface:#ffffff;--surface2:#eef1f6;--ink:#16233a;--ink2:#43536e;--line:#d8dfea;--chip:#e8edf4;'
    +'--ds-ink:#14213a;--ds-ink2:#4a5a75;--ds-line:#e3e0d4;--ds-surface:#ffffff;--ds-cream:#f8f4ea;color-scheme:light}'
    +'html[data-theme="dark"] body{background:linear-gradient(180deg,#0e1c30,#0c1624 340px) !important;color:#e8eef7 !important}'
    +'html[data-theme="light"] body{background:linear-gradient(180deg,#fdfaf2,#f8f4ea 340px) !important;color:#14213a !important}'
    +'html[data-theme="dark"] .topnav,html[data-theme="dark"] .hubnav,html[data-theme="dark"] .topbar,html[data-theme="dark"] .pg-topbar,html[data-theme="dark"] .np-topbar{background:rgba(20,36,58,.95) !important}'
    +'html[data-theme="light"] .topnav,html[data-theme="light"] .hubnav,html[data-theme="light"] .topbar,html[data-theme="light"] .pg-topbar,html[data-theme="light"] .np-topbar{background:#ffffff !important}'
    +'html[data-theme="dark"] .topnav .brand,html[data-theme="dark"] .hubnav .brand,html[data-theme="dark"] .menu-btn span{color:#fff !important}'
    +'html[data-theme="dark"] .menu-btn span{background:#fff !important}'
    +'html[data-theme="light"] .topnav .brand,html[data-theme="light"] .hubnav .brand{color:#14213d !important}'
    +'html[data-theme="light"] .menu-btn span{background:#0a2540 !important}'
    +'html[data-theme="dark"] .menu-panel{background:#16283c !important;border-color:#27405f !important}'
    +'html[data-theme="light"] .menu-panel{background:#ffffff !important}'
    +'html[data-theme="dark"] .menu-panel a{color:#e6eef7 !important}'
    +'html[data-theme="light"] .menu-panel a{color:#14213d !important}'
    +'html[data-theme="dark"] .menu-panel a[aria-current="page"],html[data-theme="light"] .menu-panel a[aria-current="page"]{background:#0a2540 !important;color:#ffffff !important}'
    +'html[data-theme="dark"] .card,html[data-theme="dark"] .note-card,html[data-theme="dark"] .chapter,html[data-theme="dark"] .pg-subject,html[data-theme="dark"] .subject-card{background:#14243a !important;border-color:#27405f !important;color:#e8eef7 !important}'
    +'html[data-theme="light"] .card,html[data-theme="light"] .note-card,html[data-theme="light"] .chapter,html[data-theme="light"] .pg-subject,html[data-theme="light"] .subject-card{background:#ffffff !important;color:#14213a !important}'
    +'html[data-theme="dark"] .bottomnav{background:#14243a !important;border-top-color:#27405f !important}'
    +'html[data-theme="light"] .bottomnav{background:#ffffff !important}'
    +'html[data-theme="dark"] .mpsc-search-box,html[data-theme="dark"] .mpsc-install-box{background:#16283c !important;color:#e8eef7 !important}'
    +'html[data-theme="dark"] .mpsc-search-results a{color:#e8eef7 !important}'
    +'html[data-theme="dark"] .mpsc-search-results a:hover{background:#1c3049 !important}'
    +'html[data-theme="dark"] h1{color:#fff !important}'
    +'html[data-theme="light"] h1{color:#0a2540 !important}'
    +'.hero h1,.page-hero h1,.notes-hero h1{color:#fff !important}'
    +'.mpsc-menu-action{display:block;width:100%;text-align:left;background:transparent;color:inherit;border:0;border-radius:10px;padding:13px 14px;font-size:16px;font-weight:700;cursor:pointer;min-height:48px;font-family:inherit}'
    +'.mpsc-menu-action:hover,.mpsc-menu-action:focus-visible{background:rgba(127,150,180,.16);outline:none}'
    +'.mpsc-print-btn{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#123a63,#0a2540);color:#fff;border:0;border-radius:999px;padding:11px 20px;font-size:15.5px;font-weight:800;cursor:pointer;margin:12px 0;min-height:46px;font-family:inherit;box-shadow:0 10px 22px -12px rgba(10,37,64,.65)}'
    /* ---- प्रिंट: स्वच्छ मजकूर, nav/बटणे लपवा ---- */
    +'@media print{'
    +'@page{margin:14mm}'
    +'html,body{background:#fff !important;color:#000 !important;padding:0 !important}'
    +'.topnav,.hubnav,.topbar,.pg-topbar,.np-topbar,.bottomnav,.menu-panel,.menu-btn,footer,.site-footer,'
    +'.mpsc-search-btn,.mpsc-search-overlay,.mpsc-install-btn,.mpsc-install-menu,.mpsc-install-overlay,'
    +'.mpsc-print-btn,.mpsc-menu-action,#mpsc-lang-wrap,#mpsc-lang-note,.mpsc-mark-done,.mpsc-done-badge,'
    +'.navrow,.qnav,.backbtn,.chbtn,.pg-search,[data-site-search],button{display:none !important}'
    +'.card,.note-card,.chapter,.pg-subject,main>section,.wrap>section{background:#fff !important;color:#000 !important;box-shadow:none !important;border:0 !important;border-radius:0 !important}'
    +'.chapter .ch-body{display:block !important}'
    +'h1,h2,h3,h4,p,li,td,th{color:#000 !important}'
    +'a{color:#000 !important;text-decoration:none !important}'
    +'table{border-collapse:collapse;width:100%}'
    +'th,td{border:1px solid #999 !important;padding:5px 8px}'
    +'tr,.card,.chapter{break-inside:avoid}'
    +'img{max-width:100% !important}'
    +'}';
  document.head.appendChild(st);

  var mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
  function storedTheme(){ try{ var v=localStorage.getItem('mpsc-theme'); return (v==='dark'||v==='light')?v:null; }catch(e){ return null; } }
  function applyTheme(t){ document.documentElement.setAttribute('data-theme',t); }
  applyTheme(storedTheme()||((mq&&mq.matches)?'dark':'light'));
  if(mq&&mq.addEventListener) mq.addEventListener('change',function(e){ if(!storedTheme()) applyTheme(e.matches?'dark':'light'); });

  function menuEl(){ return document.getElementById('main-menu')||document.querySelector('.menu-panel'); }
  function addMenuAction(cls,label,fn){
    var menu=menuEl(); if(!menu||menu.querySelector('.'+cls)) return null;
    var b=document.createElement('button');
    b.type='button'; b.className='mpsc-menu-action '+cls; b.textContent=label;
    b.addEventListener('click',fn);
    var inst=menu.querySelector('.mpsc-install-menu');
    if(inst) menu.insertBefore(b,inst); else menu.appendChild(b);
    return b;
  }
  var themeBtn=addMenuAction('mpsc-theme-btn','',function(){
    var next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
    applyTheme(next);
    try{ localStorage.setItem('mpsc-theme',next); }catch(e){}
    paintThemeBtn();
  });
  function paintThemeBtn(){
    if(!themeBtn) return;
    var dark=document.documentElement.getAttribute('data-theme')==='dark';
    themeBtn.textContent=dark?'☀️ हलका मोड':'🌙 गडद मोड';
    themeBtn.setAttribute('aria-pressed',dark?'true':'false');
    themeBtn.setAttribute('aria-label',dark?'हलका मोड लावा':'गडद मोड लावा');
  }
  paintThemeBtn();
  addMenuAction('mpsc-print-menu','🖨️ प्रिंट / PDF',function(){ window.print(); });

  /* नोट्स पेजवर दिसणारे प्रिंट बटण (menu शिवाय) */
  if(/notes\/(bhugol|rajyaghatana|buddhimatta|itihas|arthashastra|vidnyan)\.html$/.test(location.pathname)
     && !document.querySelector('.mpsc-print-btn')){
    var pb=document.createElement('button');
    pb.type='button'; pb.className='mpsc-print-btn'; pb.textContent='🖨️ प्रिंट / PDF';
    pb.title='उघडलेले प्रकरण प्रिंट करा किंवा PDF म्हणून जतन करा';
    pb.addEventListener('click',function(){ window.print(); });
    var nav=document.querySelector('.topnav,.hubnav,.topbar,.pg-topbar,.np-topbar');
    if(nav&&nav.parentNode) nav.parentNode.insertBefore(pb,nav.nextSibling);
    else document.body.insertBefore(pb,document.body.firstChild);
  }
})();

/* ===== 2026-12-24 Part C: गडद मोड बटण (सर्व पाने) · बुकमार्क · जिथे थांबलो तिथून पुढे =====
   - हे module site.js लोड करणाऱ्या प्रत्येक पानावर स्वतः UI लावते; पानांत बदल लागत नाही.
   - क्विझचे lock/emoji/streak/मागील प्रश्न व random क्रम यांना हात लावत नाही:
     फक्त प्रश्नाखाली एक जतन बटण जोडते.
   - सर्व माहिती फक्त या मोबाईलच्या localStorage मध्ये राहते; कुठेही पाठवली जात नाही. */
(function(){
  "use strict";
  try{
  var BASE = (location.pathname.indexOf('/notes/') > -1 || location.pathname.indexOf('/notes-quiz/') > -1) ? '../' : '';
  var DEV = '०१२३४५६७८९';
  function lsGet(k,d){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } }
  function lsSet(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
  function esc(s){ var d=document.createElement('div'); d.textContent=s==null?'':String(s); return d.innerHTML; }
  function devToNum(s){
    var m=String(s||'').match(/[०-९]+|\d+/); if(!m) return 0;
    return parseInt(m[0].replace(/[०-९]/g,function(c){ return DEV.indexOf(c); }),10)||0;
  }
  function visible(el){
    return !!(el && el.getClientRects && el.getClientRects().length &&
      !el.closest('.lx-hide,.hidden,[hidden]'));
  }

  /* ---------- शैली ---------- */
  var st=document.createElement('style'); st.id='mpsc-partc';
  st.textContent =
    /* सर्व पान-प्रकारांचे CSS variables: manual निवड system पेक्षा वरचढ */
    'html[data-theme="dark"]{--card:#14243a;--mut:#a9bcd4;--muted:#a9bcd4;--soft:#1a2f47;--formula:#2a2413;'
    +'--gold-soft:#3a2f16;--green-soft:#173528;--red-soft:#3d1d1a;--saffron-soft:#3a2a16;--teal:#2dd4bf;'
    +'--ds-bg:#0c1624;--np-cream:#0c1624;--np-ink:#e8eef7;--np-line:#27405f;--pg-cream:#0c1624;--pg-ink:#e8eef7;--pg-line:#27405f;color-scheme:dark}'
    +'html[data-theme="light"]{--card:#ffffff;--mut:#5a6b7d;--muted:#5a6b7d;--soft:#eef3f9;--formula:#fff7e6;'
    +'--gold-soft:#fdf3e0;--green-soft:#e4f3ea;--red-soft:#fdecea;--saffron-soft:#fdf0e0;'
    +'--ds-bg:#f4f6f9;--np-cream:#fdfaf2;--np-ink:#14213a;--np-line:#e3e0d4;--pg-cream:#fdfaf2;--pg-ink:#14213a;--pg-line:#e3e0d4;color-scheme:light}'
    /* hardcoded पांढऱ्या पेट्या (notes-quiz qcard, उजळणी, skeleton) */
    +'html[data-theme="dark"] .qcard,html[data-theme="dark"] .qs-rev-item,html[data-theme="dark"] .qs-skel,'
    +'html[data-theme="dark"] .folder-card,html[data-theme="dark"] .chbtn{background:#14243a !important;color:#e8eef7 !important;border-color:#27405f !important}'
    +'html[data-theme="light"] .qcard,html[data-theme="light"] .qs-rev-item,html[data-theme="light"] .qs-skel{background:#ffffff !important;color:#14273a !important}'
    +'html[data-theme="dark"] .exp,html[data-theme="dark"] .qs-rev-exp{background:#2a2413 !important;color:#f3e5c0 !important;border-color:#5a4a22 !important}'
    +'html[data-theme="dark"] input,html[data-theme="dark"] select,html[data-theme="dark"] textarea{background:#16283c !important;color:#e8eef7 !important;border-color:#33506f !important}'
    +'html[data-theme="dark"] td{background:transparent}'
    +'html[data-theme="dark"] .opt:not(.right):not(.wrong):not(.is-right):not(.is-wrong):not(.correct){background:#16283c !important;color:#e8eef7 !important;border-color:#33506f !important}'
    +'html[data-theme="light"] .opt:not(.right):not(.wrong):not(.is-right):not(.is-wrong):not(.correct){background:#ffffff !important;color:#14273a !important}'
    /* लहान स्क्रीनवर header मधील बटणे पुढील ओळीत जावीत, overflow नको */
    +'.topnav,.hubnav,.topbar,.pg-topbar,.np-topbar{flex-wrap:wrap}'
    /* header मधील गोल बटणे — 48px स्पर्श-क्षेत्र */
    +'.mpsc-icon-btn{flex:0 0 auto;width:48px;height:48px;min-width:48px;border-radius:999px;border:1.5px solid rgba(127,150,180,.45);'
    +'background:rgba(127,150,180,.14);color:inherit;font-size:21px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;margin-left:6px;font-family:inherit}'
    +'.mpsc-icon-btn:hover,.mpsc-icon-btn:focus-visible{background:rgba(127,150,180,.3);outline:2px solid #f08c2e;outline-offset:1px}'
    +'.mpsc-auto-menu{margin:10px 0;padding:10px;border:1.5px solid rgba(127,150,180,.4);border-radius:16px;background:var(--surface,#fff)}'
    +'html[data-theme="dark"] .mpsc-auto-menu{background:#16283c}'
    +'.mpsc-auto-menu a{display:block;padding:13px 14px;min-height:48px;border-radius:11px;color:inherit;text-decoration:none;font-weight:700}'
    +'.mpsc-auto-menu-btn{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;width:48px;height:48px;min-width:48px;border-radius:999px;border:1.5px solid rgba(127,150,180,.45);background:rgba(127,150,180,.14);cursor:pointer;margin-left:6px}'
    +'.mpsc-auto-menu-btn span{display:block;width:20px;height:2.5px;border-radius:2px;background:currentColor}'
    +'.mpsc-float-menu-btn{position:fixed;right:14px;top:calc(12px + env(safe-area-inset-top));z-index:66;background:linear-gradient(135deg,#123a63,#0a2540);color:#fff;border:0;box-shadow:0 10px 24px -8px rgba(10,37,64,.7)}'
    +'.mpsc-float-tools{position:fixed;right:14px;bottom:calc(88px + env(safe-area-inset-bottom));z-index:65;display:flex;flex-direction:column;gap:10px}'
    +'.mpsc-float-tools .mpsc-icon-btn{width:52px;height:52px;margin:0;background:linear-gradient(135deg,#123a63,#0a2540);color:#fff;border:0;box-shadow:0 10px 24px -8px rgba(10,37,64,.7)}'
    /* बुकमार्क बटण (प्रकरण / प्रश्न) */
    +'.mpsc-bm-btn{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:10px 20px;margin:12px 0;border-radius:999px;'
    +'border:1.5px solid #b7791f;background:#fff8e6;color:#7a5200;font-size:15.5px;font-weight:800;cursor:pointer;font-family:inherit}'
    +'html[data-theme="dark"] .mpsc-bm-btn{background:#2a2413;color:#f3d98b;border-color:#8a6d2f}'
    +'.mpsc-bm-btn[aria-pressed="true"]{background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;border-color:transparent}'
    +'.mpsc-bm-ico{flex:0 0 auto;width:20px;height:20px;display:block}'
    +'.mpsc-icon-btn .mpsc-bm-ico{width:23px;height:23px}'
    +'.mpsc-bm-box h2 .mpsc-bm-ico,.mpsc-home-bm h2 .mpsc-bm-ico{display:inline-block;vertical-align:-3px;margin-right:7px}'
    /* बुकमार्क पॅनेल */
    +'.mpsc-bm-overlay{position:fixed;inset:0;z-index:1002;background:rgba(5,20,38,.72);display:none;padding:18px 14px}'
    +'.mpsc-bm-overlay.open{display:block}'
    +'.mpsc-bm-box{max-width:560px;max-height:84vh;overflow:auto;margin:5vh auto;background:#fff;color:#14202e;border-radius:18px;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.35)}'
    +'html[data-theme="dark"] .mpsc-bm-box{background:#16283c;color:#e8eef7}'
    +'.mpsc-bm-box h2{margin:0 0 4px;font-size:21px}.mpsc-bm-box p{margin:0 0 12px;color:#5a6b7a}'
    +'html[data-theme="dark"] .mpsc-bm-box p{color:#a9bcd4}'
    +'.mpsc-bm-item{display:flex;gap:10px;align-items:center;border:1.5px solid rgba(127,150,180,.35);border-radius:14px;padding:10px 12px;margin:10px 0}'
    +'.mpsc-bm-item a{flex:1;color:inherit;text-decoration:none;font-weight:700;line-height:1.45;min-height:48px;display:flex;flex-direction:column;justify-content:center}'
    +'.mpsc-bm-item small{font-weight:500;color:#5a6b7a}html[data-theme="dark"] .mpsc-bm-item small{color:#a9bcd4}'
    +'.mpsc-bm-del{flex:0 0 auto;width:48px;height:48px;border-radius:999px;border:1.5px solid rgba(179,55,47,.5);background:transparent;color:#b3372f;font-size:18px;cursor:pointer}'
    +'.mpsc-bm-close,.mpsc-offline-btn{display:block;width:100%;min-height:52px;border:0;border-radius:999px;font-size:16px;font-weight:800;cursor:pointer;margin-top:12px;font-family:inherit}'
    +'.mpsc-bm-close{background:#0b2c4a;color:#fff}'
    +'.mpsc-offline-btn{background:linear-gradient(135deg,#177245,#0f5132);color:#fff}'
    +'.mpsc-offline-btn[disabled]{opacity:.65;cursor:wait}'
    /* मुख्य पेज: Continue + बुकमार्क कार्ड */
    +'.mpsc-continue-card{margin:16px 0;padding:18px;border-radius:18px;color:#fff;'
    +'background:linear-gradient(135deg,#123a63,#0a2540 60%,#7c2d12);box-shadow:0 16px 34px -16px rgba(10,37,64,.75)}'
    +'.mpsc-continue-card h2{margin:0 0 4px;font-size:20px;color:#fff !important}'
    +'.mpsc-continue-card p{margin:0 0 12px;color:#d7e6f5}'
    +'.mpsc-continue-card a{display:inline-flex;align-items:center;min-height:52px;padding:12px 24px;border-radius:999px;'
    +'background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;font-weight:800;text-decoration:none;font-size:16.5px}'
    +'.mpsc-home-bm{margin:16px 0;padding:18px;border-radius:18px;border:1.5px solid rgba(127,150,180,.4);background:var(--surface,#fff);color:var(--ink,#14213a)}'
    +'html[data-theme="dark"] .mpsc-home-bm{background:#14243a;color:#e8eef7}'
    +'.mpsc-home-bm h2{margin:0 0 8px;font-size:19px}'
    +'.mpsc-home-bm a{display:block;padding:12px 4px;min-height:48px;color:inherit;text-decoration:none;font-weight:700;border-top:1px solid rgba(127,150,180,.3);line-height:1.45}'
    +'.mpsc-home-bm small{display:block;font-weight:500;opacity:.75}'
    +'@media print{.mpsc-icon-btn,.mpsc-float-tools,.mpsc-bm-btn,.mpsc-bm-overlay,.mpsc-continue-card,.mpsc-home-bm{display:none !important}}';
  document.head.appendChild(st);

  /* ---------- गडद / हलका मोड: दिसणारे बटण सर्व पानांवर ---------- */
  function curTheme(){ return document.documentElement.getAttribute('data-theme')==='dark' ? 'dark' : 'light'; }
  function paintTheme(){
    var dark = curTheme()==='dark';
    document.querySelectorAll('.mpsc-theme-icon').forEach(function(b){
      b.textContent = dark ? '☀️' : '🌙';
      b.setAttribute('aria-pressed', dark?'true':'false');
      b.setAttribute('aria-label', dark?'हलका मोड लावा':'गडद मोड लावा');
      b.title = dark?'हलका मोड':'गडद मोड';
    });
    var menuBtn=document.querySelector('.mpsc-theme-btn');
    if(menuBtn){
      menuBtn.textContent = dark?'☀️ हलका मोड':'🌙 गडद मोड';
      menuBtn.setAttribute('aria-pressed', dark?'true':'false');
    }
    var meta=document.querySelector('meta[name="theme-color"]');
    if(meta) meta.setAttribute('content', dark?'#0c1624':'#0b2c4a');
  }
  function toggleTheme(){
    var next = curTheme()==='dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try{ localStorage.setItem('mpsc-theme', next); }catch(e){}
    paintTheme();
  }
  /* थीम बटण फक्त ☰ मेनूमध्ये (करण, 24 Dec 2026): header/floating आयकॉन नाही.
     ज्या पानांवर मेनू नाही तिथे ☰ बटण + पॅनेल तयार करतो. */
  (function ensureMenu(){
    var menu=document.getElementById('main-menu')||document.querySelector('.menu-panel');
    var header=document.querySelector('.topnav,.hubnav,.topbar,.pg-topbar,.np-topbar');
    if(!menu){
      menu=document.createElement('nav');
      menu.className='menu-panel mpsc-auto-menu'; menu.id='main-menu';
      menu.setAttribute('aria-label','मुख्य मेनू'); menu.hidden=true;
      var depth=/\/notes\/[a-z]+\/chapter-/.test(location.pathname)?'../../'
        :(/\/(notes|notes-quiz|mains|current-affairs)\//.test(location.pathname)?'../':'');
      menu.innerHTML='<a href="'+depth+'index.html">🏠 मुख्य</a>'
        +'<a href="'+depth+'abhyaskram.html">📚 अभ्यासक्रम</a>'
        +'<a href="'+depth+'notes/index.html">📗 नोट्स</a>'
        +'<a href="'+depth+'quiz.html">✍️ प्रश्नसराव</a>'
        +'<a href="'+depth+'mock-test.html">⏱️ Mock Test</a>';
      if(header&&header.parentNode) header.parentNode.insertBefore(menu,header.nextSibling);
      else document.body.insertBefore(menu,document.body.firstChild);
    }
    var btn=header?header.querySelector('.menu-btn'):null;
    if(!btn){
      btn=document.createElement('button');
      btn.type='button'; btn.className='menu-btn mpsc-auto-menu-btn';
      btn.setAttribute('aria-label','मेनू उघडा'); btn.setAttribute('aria-expanded','false');
      btn.innerHTML='<span></span><span></span><span></span>';
      if(header) header.appendChild(btn);
      else { btn.classList.add('mpsc-float-menu-btn'); document.body.appendChild(btn); }
      btn.addEventListener('click',function(){
        var open=menu.hidden;
        menu.hidden=!open;
        btn.setAttribute('aria-expanded',open?'true':'false');
        btn.setAttribute('aria-label',open?'मेनू बंद करा':'मेनू उघडा');
      });
    }
    if(!menu.querySelector('.mpsc-theme-btn')){
      var tb=document.createElement('button');
      tb.type='button'; tb.className='mpsc-menu-action mpsc-theme-btn';
      tb.addEventListener('click',toggleTheme);
      menu.appendChild(tb);
    }
  })();
  var bmBtn=document.createElement('button');
  bmBtn.type='button'; bmBtn.className='mpsc-icon-btn mpsc-bm-open';
  bmBtn.innerHTML=bmIcon(false); bmBtn.title='जतन केलेले';
  bmBtn.setAttribute('aria-label','जतन केलेले प्रकरण व प्रश्न पहा');
  bmBtn.addEventListener('click', openBookmarks);
  var header=document.querySelector('.topnav,.hubnav,.topbar,.pg-topbar,.np-topbar');
  if(header){
    var menuBtnEl=header.querySelector('.menu-btn');
    if(menuBtnEl){ header.insertBefore(bmBtn,menuBtnEl); }
    else { header.appendChild(bmBtn); }
  }else{
    var tools=document.createElement('div'); tools.className='mpsc-float-tools';
    tools.appendChild(bmBtn);
    document.body.appendChild(tools);
  }
  paintTheme();

  /* ---------- बुकमार्क साठा ---------- */
  var BM_KEY='mpsc-bookmarks-v1', CONT_KEY='mpsc-continue-v1';
  function getBookmarks(){ var v=lsGet(BM_KEY,[]); return Array.isArray(v)?v:[]; }
  function isBookmarked(id){ return getBookmarks().some(function(b){ return b.id===id; }); }
  function toggleBookmark(item){
    var list=getBookmarks(), i=-1;
    list.forEach(function(b,n){ if(b.id===item.id) i=n; });
    if(i>-1) list.splice(i,1);
    else { item.ts=Date.now(); list.unshift(item); }
    lsSet(BM_KEY, list.slice(0,200));
    return i===-1;
  }
  function kindLabel(k){ return k==='question' ? '❓ प्रश्न' : '📗 प्रकरण'; }
  function dateLabel(ts){
    try{ return new Date(ts).toLocaleDateString('mr-IN',{day:'numeric',month:'short'}); }
    catch(e){ return ''; }
  }

  var overlay=document.createElement('div');
  overlay.className='mpsc-bm-overlay'; overlay.setAttribute('role','dialog');
  overlay.setAttribute('aria-label','जतन केलेले');
  document.body.appendChild(overlay);
  overlay.addEventListener('click',function(e){
    if(e.target===overlay || e.target.closest('.mpsc-bm-close')) overlay.classList.remove('open');
    var del=e.target.closest('.mpsc-bm-del');
    if(del){
      var id=del.getAttribute('data-id');
      lsSet(BM_KEY, getBookmarks().filter(function(b){ return b.id!==id; }));
      renderBookmarks(); refreshBmButtons(); renderHomeCards();
    }
    if(e.target.closest('.mpsc-offline-btn')) downloadNotes(e.target.closest('.mpsc-offline-btn'));
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape') overlay.classList.remove('open');
  });
  function renderBookmarks(){
    var list=getBookmarks();
    var items=list.length ? list.map(function(b){
      return '<div class="mpsc-bm-item"><a href="'+esc(b.url)+'">'+esc(b.title)
        +'<small>'+kindLabel(b.kind)+' · '+esc(dateLabel(b.ts))+'</small></a>'
        +'<button type="button" class="mpsc-bm-del" data-id="'+esc(b.id)+'" aria-label="हे जतन केलेले काढा">🗑</button></div>';
    }).join('')
      : '<p>अजून काही जतन केलेले नाही. प्रकरण किंवा प्रश्नाखालील जतन बटण दाबा — ते इथे राहील.</p>';
    overlay.innerHTML='<div class="mpsc-bm-box"><h2>'+bmIcon(true)+'जतन केलेले</h2>'
      +'<p>तुमचे जतन केलेले प्रकरण व प्रश्न — फक्त या मोबाईलवर राहतात.</p>'
      + items
      +'<button type="button" class="mpsc-offline-btn">📥 सर्व नोट्स ऑफलाइन साठवा (सुमारे ११ MB)</button>'
      +'<p style="margin-top:8px">एकदा साठवल्यावर नोट्स इंटरनेटशिवायही उघडतील. Wi-Fi असेल तेव्हा करणे चांगले.</p>'
      +'<button type="button" class="mpsc-bm-close">बंद करा</button></div>';
  }
  function openBookmarks(){ renderBookmarks(); overlay.classList.add('open'); }

  /* ऑफलाइन: वापरकर्त्याने मागितल्यावरच सर्व नोट्स पाने cache मध्ये (आपोआप नाही) */
  var NOTES_PAGES=['notes/bhugol.html','notes/rajyaghatana.html','notes/buddhimatta.html',
    'notes/itihas.html','notes/arthashastra.html','notes/vidnyan.html','notes/marathi.html','notes/english.html',
    'notes-quiz/bhugol.html','notes-quiz/rajyaghatana.html','notes-quiz/buddhimatta.html',
    'notes-quiz/itihas.html','notes-quiz/arthashastra.html','notes-quiz/vidnyan.html','notes-quiz/marathi.html','notes-quiz/english.html',
    'notes-quiz/bhugol-data.js','notes-quiz/rajyaghatana-data.js','notes-quiz/buddhimatta-data.js',
    'notes-quiz/itihas-data.js','notes-quiz/arthashastra-data.js','notes-quiz/vidnyan-data.js','notes-quiz/marathi-data.js','notes-quiz/english-data.js'];
  function downloadNotes(btn){
    if(!btn || btn.disabled) return;
    btn.disabled=true;
    var done=0, failed=0;
    btn.textContent='⏳ साठवत आहे… ० / '+NOTES_PAGES.length;
    var chain=Promise.resolve();
    NOTES_PAGES.forEach(function(u){
      chain=chain.then(function(){
        return fetch(BASE+u,{credentials:'same-origin'})
          .then(function(r){ if(!r.ok) throw new Error(r.status); return r.text(); })
          .then(function(){ done++; })
          .catch(function(){ failed++; })
          .then(function(){
            btn.textContent='⏳ साठवत आहे… '+done+' / '+NOTES_PAGES.length;
          });
      });
    });
    chain.then(function(){
      btn.disabled=false;
      btn.textContent = failed
        ? '⚠️ '+done+' पाने साठवली, '+failed+' अयशस्वी — इंटरनेट तपासून पुन्हा प्रयत्न करा'
        : '✅ सर्व नोट्स ऑफलाइन साठवल्या';
    });
  }

  /* ---------- Continue-reading ---------- */
  function setContinue(title,url){
    if(!title || !url) return;
    var prev=lsGet(CONT_KEY,null);
    if(prev && prev.url===url && prev.title===title) return;
    lsSet(CONT_KEY,{title:title,url:url,ts:Date.now()});
  }
  function isHome(){
    return /\/(index\.html)?$/.test(location.pathname) &&
      location.pathname.indexOf('/notes')===-1;
  }
  function renderHomeCards(){
    if(!isHome()) return;
    document.querySelectorAll('.mpsc-continue-card,.mpsc-home-bm').forEach(function(e){ e.remove(); });
    var cont=lsGet(CONT_KEY,null), list=getBookmarks();
    if(!cont && !list.length) return;
    var anchor=document.querySelector('header.hero,.hero');
    var wrap=document.querySelector('.wrap')||document.body;
    var frag=document.createDocumentFragment();
    if(cont && cont.url){
      var card=document.createElement('section');
      card.className='mpsc-continue-card';
      card.innerHTML='<h2>▶️ जिथे थांबलो तिथून पुढे</h2><p>'+esc(cont.title)+'</p>'
        +'<a href="'+esc(cont.url)+'">पुढे सुरू ठेवा →</a>';
      frag.appendChild(card);
    }
    if(list.length){
      var bm=document.createElement('section');
      bm.className='mpsc-home-bm';
      bm.innerHTML='<h2>'+bmIcon(true)+'जतन केलेले</h2>'+list.slice(0,5).map(function(b){
        return '<a href="'+esc(b.url)+'">'+esc(b.title)
          +'<small>'+kindLabel(b.kind)+' · '+esc(dateLabel(b.ts))+'</small></a>';
      }).join('');
      frag.appendChild(bm);
    }
    if(anchor && anchor.parentNode) anchor.parentNode.insertBefore(frag, anchor.nextSibling);
    else wrap.insertBefore(frag, wrap.firstChild);
  }
  renderHomeCards();

  /* ---------- उघडलेले प्रकरण ओळखणे ---------- */
  var SUBJECTS={bhugol:'भूगोल',rajyaghatana:'राज्यघटना',buddhimatta:'बुद्धिमत्ता व अंकगणित',
    itihas:'इतिहास',arthashastra:'अर्थशास्त्र',vidnyan:'विज्ञान'};
  function currentChapter(){
    var page=(location.pathname.match(/notes\/([a-z]+)\.html/)||[])[1];
    if(!page || !SUBJECTS[page]) return null;
    var box=null, title='', n=0;
    /* इतिहास/अर्थशास्त्र/विज्ञान/बुद्धिमत्ता: .chapter.open */
    box=document.querySelector('.chapter.open');
    if(box && visible(box)){
      var head=box.querySelector('.ch-head b')||box.querySelector('.ch-head')||box.querySelector('h2');
      title=(box.getAttribute('data-title')||(head?head.textContent:'')).trim();
      var idm=(box.id||'').match(/^ch(\d+)$/);
      if(idm) n=parseInt(idm[1],10);
      else{
        var all=Array.prototype.slice.call(document.querySelectorAll('.chapter'));
        n=all.indexOf(box)+1;
      }
    }
    /* भूगोल: एकच section.chapter दिसते; राज्यघटना: #chapterView .card */
    if(!title){
      box=document.querySelector('#chapterView .card')||document.querySelector('section.chapter');
      if(box && visible(box)){
        var h2=box.querySelector('h2');
        if(h2){
          title=h2.textContent.trim();
          var kick=box.querySelector('.kicker');
          n=devToNum(kick?kick.textContent:title);
        }
      }
    }
    if(!title || !box) return null;
    title=title.replace(/\s+/g,' ').slice(0,140);
    var url=location.pathname+(n>0?'#ch'+n:'');
    return {box:box, id:'ch:'+page+':'+(n>0?n:title),
      title:SUBJECTS[page]+': '+title, url:url};
  }
  function setIf(el,attr,val){ if(el.getAttribute(attr)!==val) el.setAttribute(attr,val); }
  function bmIcon(saved){
    return '<svg class="mpsc-bm-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
      +'<path d="M7 3.5h10a1 1 0 0 1 1 1V21l-6-4.2L6 21V4.5a1 1 0 0 1 1-1Z" '
      +(saved?'fill="currentColor" stroke="currentColor"':'fill="none" stroke="currentColor"')
      +' stroke-width="1.9" stroke-linejoin="round"/></svg>';
  }
  function paintBmButton(btn,item,label){
    var saved=isBookmarked(item.id);
    setIf(btn,'aria-pressed', saved?'true':'false');
    var t=bmIcon(saved)+'<span>'+(saved ? 'जतन केले आहे' : label)+'</span>';
    if(btn.innerHTML!==t) btn.innerHTML=t;
  }
  function refreshBmButtons(){
    document.querySelectorAll('.mpsc-bm-btn[data-bm-id]').forEach(function(btn){
      var saved=isBookmarked(btn.getAttribute('data-bm-id'));
      setIf(btn,'aria-pressed', saved?'true':'false');
      var t=bmIcon(saved)+'<span>'+(saved ? 'जतन केले आहे' : (btn.getAttribute('data-bm-label')||'जतन करा'))+'</span>';
      if(btn.innerHTML!==t) btn.innerHTML=t;
    });
  }
  function ensureChapterButton(ch){
    /* बटण .ch-body मध्ये: प्रकरण बंद असताना यादीत दिसू नये */
    var host=ch.box.querySelector(':scope > .ch-body')||ch.box;
    var btn=host.querySelector(':scope > .mpsc-bm-btn');
    if(!btn){
      btn=document.createElement('button');
      btn.type='button'; btn.className='mpsc-bm-btn';
      var head=ch.box.querySelector('h2');
      if(host===ch.box && head && head.parentNode===ch.box) ch.box.insertBefore(btn, head.nextSibling);
      else host.insertBefore(btn, host.firstChild);
    }
    setIf(btn,'data-bm-id', ch.id);
    setIf(btn,'data-bm-label','हे प्रकरण जतन करा');
    btn.onclick=function(){
      toggleBookmark({id:ch.id,kind:'chapter',title:ch.title,url:ch.url});
      paintBmButton(btn,ch,'हे प्रकरण जतन करा');
      renderHomeCards();
    };
    paintBmButton(btn,ch,'हे प्रकरण जतन करा');
  }

  /* ---------- प्रश्न बुकमार्क (क्विझ logic ला हात नाही) ---------- */
  function ensureQuestionButtons(){
    if(!/(quiz\.html|notes-quiz\/[a-z]+\.html)$/.test(location.pathname)) return;
    document.querySelectorAll('.qtext').forEach(function(q){
      if(!visible(q)) return;
      var text=q.textContent.trim().replace(/\s+/g,' ');
      if(text.length<8) return;
      var id='q:'+location.pathname+':'+text.slice(0,80);
      var btn=q.parentNode.querySelector(':scope > .mpsc-bm-btn');
      if(!btn){
        btn=document.createElement('button');
        btn.type='button'; btn.className='mpsc-bm-btn';
        q.parentNode.insertBefore(btn, q.nextSibling);
      }
      setIf(btn,'data-bm-id', id);
      setIf(btn,'data-bm-label','हा प्रश्न जतन करा');
      var item={id:id,kind:'question',title:text.slice(0,140),url:location.pathname};
      btn.onclick=function(){
        toggleBookmark(item);
        paintBmButton(btn,item,'हा प्रश्न जतन करा');
      };
      paintBmButton(btn,item,'हा प्रश्न जतन करा');
      var h1=document.querySelector('h1');
      setContinue(h1?h1.textContent.trim().replace(/\s+/g,' '):'प्रश्नसराव', location.pathname);
    });
  }

  /* ---------- बदल पाहणे (debounce; स्वतःच्या DOM बदलांवर loop नाही) ---------- */
  var timer=null, lastChapterId='';
  function scan(){
    var ch=currentChapter();
    if(ch){
      ensureChapterButton(ch);
      if(ch.id!==lastChapterId){ lastChapterId=ch.id; setContinue(ch.title, ch.url); }
    }
    ensureQuestionButtons();
  }
  function schedule(){
    if(timer) return;
    timer=setTimeout(function(){ timer=null; scan(); },350);
  }
  new MutationObserver(function(muts){
    var own=muts.every(function(m){
      return m.target && m.target.closest &&
        m.target.closest('.mpsc-bm-overlay,.mpsc-continue-card,.mpsc-home-bm');
    });
    if(!own) schedule();
  }).observe(document.body,{childList:true,subtree:true});
  document.addEventListener('click',schedule,true);
  scan();
  }catch(e){ /* Part C module अयशस्वी झाला तरी मूळ पान चालू राहावे */ }
})();

/* ---------- Quiz vibration (29 Dec 2026, Karan; fix 1 Jan 2027) ----------
   बरोबर उत्तर: १ वेळा vibrate. चूक उत्तर: २ वेळा fast vibrate.
   सर्व quiz surfaces: homepage, मुख्य quiz, notes-quiz, chapter tests,
   AI Teacher, वनरक्षक, revision overlay.
   Click च्याच क्षणी (bubble phase, page handler नंतर) vibrate करतो —
   setTimeout वर अवलंबून नाही, त्यामुळे फोनवर user-gesture मान्यता मिळते.
   Mock परीक्षेत उत्तर दिसत नाही, म्हणून तिथे vibrate होत नाही.
   बंद करायचे असल्यास: localStorage 'mpsc-vibrate' = 'off' (Settings बटण).
   फोनची vibration setting बंद असल्यास browser आपोआप vibrate करत नाही. */
(function(){
  try{
    if(!navigator.vibrate || window.__mpscVibrate) return;
    window.__mpscVibrate = 1;
    var WRONG = '.fx-wrong,.opt.wrong,.hp-opt.wrong,.vr-feedback.bad,.qs-rev-opt.qs-wrong';
    var RIGHT = '.fx-right,.opt.correct,.opt.right,.hp-opt.correct,.vr-feedback.ok,.qs-rev-opt.qs-right';
    function off(){
      try{ return localStorage.getItem('mpsc-vibrate') === 'off'; }catch(e){ return false; }
    }
    function marked(sel){
      var s = [];
      document.querySelectorAll(sel).forEach(function(el){ s.push(el); });
      return s;
    }
    var pending = null;
    document.addEventListener('click', function(e){
      var btn = e.target && e.target.closest ? e.target.closest('.opt,.vr-opt,.hp-opt,.qs-rev-opt') : null;
      if(!btn || off()) return;
      if(!pending) return; /* capture वेळी lock होते = review/मागील प्रश्न */
      /* page handler आधीच चालला आहे (bubble phase): नवीन marks लगेच दिसतात.
         आधीचे marks वगळण्यासाठी click-आधीची स्थिती capture phase मध्ये घेतली. */
      var before = pending; pending = null;
      function check(){
        try{
          var bw = before ? before.w : [], br = before ? before.r : [];
          var newW = marked(WRONG).some(function(el){ return bw.indexOf(el) === -1; });
          if(newW){ navigator.vibrate([70, 60, 70]); return true; } /* चूक: २ वेळा fast */
          var newR = marked(RIGHT).some(function(el){ return br.indexOf(el) === -1; });
          if(newR){ navigator.vibrate(90); return true; } /* बरोबर: १ वेळा */
        }catch(err){}
        return false;
      }
      if(!check()) setTimeout(check, 150); /* async render साठी एकच retry */
    }, false);
    document.addEventListener('click', function(e){
      var btn = e.target && e.target.closest ? e.target.closest('.opt,.vr-opt,.hp-opt,.qs-rev-opt') : null;
      pending = btn && !btn.disabled ? { w: marked(WRONG), r: marked(RIGHT) } : null;
    }, true);
  }catch(e){}
})();

/* Science notes English toggle (1 Jan 2027) */
(function(){try{if(/notes\/vidnyan\.html$/.test(location.pathname)){var d=document.createElement('div');d.style.cssText='display:flex;gap:10px;justify-content:center;margin:14px auto;max-width:920px;padding:0 16px';d.innerHTML='<span style="padding:10px 18px;border-radius:999px;background:#246BFD;color:#fff;font-weight:700">मराठी</span><a href="science-english.html" style="padding:10px 18px;border-radius:999px;border:1px solid #00D9FF;color:#00D9FF;font-weight:700;text-decoration:none">English</a>';document.body.insertBefore(d,document.body.firstChild);}}catch(e){}})();
