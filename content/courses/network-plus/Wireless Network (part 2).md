---
order: 23
---

هنتكلم عن ال ==Wireless Architecture== يعني هتكلم عن عناصر و مكونات شبكات ال Wireless و هنبدا بال 

### <span style="color: royalblue;">Wireless Topologies</span>

#### <span style="color: yellow;">Ad-hoc</span>

و دي يعني عندي شبكه فيها اجهزه wireless متصلين point-to-point و دا من عيوبه ف لو عايز اوصل الاجهزه كلها ببعض هتبقى شبه ال ==Mesh topology== اللي درسناها قبل كدا في ال Ethernet و دي طبعا مشكله 


#### <span style="color: yellow;">Infrastructure</span> 

دي عشان اوصل كل الاجهزه ببعض محتاج اوصلهم بجهاز AP/ WAP اختصار ل ==Wireless Access Point==

### <span style="color: royalblue;">Wireless Components</span> 

عندنا بقى اقل الاجهزه اللي ممكن تكون Wireless Network بتكون network فيها at least one access point and two devices و ال Network دي بيطلق عليها ==BSS (Basic service set)==
لما بعمل ال configuration بتاعت ال Access point و مثلا على تردد 2.4 GHz بحدد channel معينه الاجهزه تتعامل من خلالها 
وانا لو في شركه كبيره غالبا هحتاج اكتر من Access Point و اكيد هخليها تشتغل على channel مختلفه عشان ال interference
و الاتنين BSS دول عشان هم تبع مؤسسه واحده هيبقى اسمهم ==(Extended Service Set) ESS==
وال ESS دي بيطلق عليها اسم مميز وهو ال ==(Service Set Identifier) SSID== 
دلوقتي الجهاز ال wireless لما بييجي يتصل بشبكه بيبعت request لل Access Point بطريقه ما 
و لما يحصل connection الجهاز بيعرف انه جزء من الشبكه عن طريق ال MAC بتاع ال Access Point 
و اللي هو ليه اسم تاني وهو ==BSSID== 
عندي بردو ان ممكن ال Access Point يوصل ال wired &  wireless devices عن طريق ال bridge

### <span style="color: royalblue;">Access Method</span> 

احنا عارفين بما ان الجهاز بيعرف انه connected عن طريق ال MAC بتاع ال Access Point
يبقى الموضوع في Data-Link Layer

شبكه ال Wireless بتبقى غير قادره انها ترسل و تستقبل في نفس الوقت و مش بتعرف تمنع ال collision
وعندنا 802.11 standard دا اللي مبني عليه اصدارات ال Wi-fi و Wireless Technologies تانيه و بيحدد حاجات تانيه زي 

الـ **802.11** بيحدد:

- إزاي الإشارة تتبعت واستقبل بين الـ Access Point والجهاز
    
- الترددات المستخدمة (2.4GHz – 5GHz – 6GHz)
    
- سرعة النقل (Data Rates)
    
- نوع التشفير (WEP, WPA, WPA2, WPA3)
    
- ال Modulation Techniques
    
- ال MAC operations (CSMA/CA)
    

يعني هو “**الأساس**” اللي كل تقنيات الواي فاي مبنية عليه.

نيجي بقى لجزء ال ==CSMA/CA== الل هي تختصار (Carrier Sense Multiple Access/ Collision Avoidance)
اخدنا حاجه شبهها في ال Ethernet روح شوفها
خلينا هنا في ال ==CSMA/CA== دا بيحاول يقلل ال collision بس ميقدرش يكتشفه زي CSMA/CD في ال Ethernet


![[net-009.png]]

دا ملخص اللي بيعمله ال wireless device عشان يبعت داتا في الاول بيعمل check يشوف في حد بيبعت ولا لا لو مفيش ف هيستنى وقت عشوائي بعد كدا يبعت ولو في حد بيبعت هيستنى وقت عشوائي و يت check تاني بعد شويه 
المهم انه بعد كل عمليه ارسال بيستنى من ال receiver يبعت رساله Acknowledgement عشان يعرف ان الداتا وصلت و دا بيخلي سرعه ال wireless transmission الفعليه تقل مقارنه بال Ethernet 

******* بس دلوقتي عندنا challenge وهو انه جهاز يبعت لجهاز بعيد شويه عن نطاق ال access point و كدا ممكن الارسال يحصله تداخل من transmission تانيه

وبالتالي بيستخدم protocol ==CSMA/CA with RTS/CTS== 
و ال RTS/CTS اختصار ل Request to send / Clear to send

دول بقى بيشتغلوا ازاي ؟ 
عن طريق ان ال sender يعمل check لو لقى ان محدش بيبعت ف يبقى هو كدا حجز وبالتالي ال Access Point مش بيقبل اي RTS تانيه لحد ما اللي وافق عليها دي تخلص و دا اكيد بيعمل delay يعني و طريقه مش حلوه اكيد 