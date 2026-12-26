---
order: 22
---

دي عباره عن استخدام موجات الراديو عشان نعمل اتصال لاسلكي بين الاجهزه 
و التقنيه دي بتقدم ميزات عن ال wired زي 

- convenience
- flexibility
- scalability

### <span style="color: royalblue;">The Wireless spectrum == </span> Airwaves 

ععشان نفهم يعني إيه _Airwaves_، لازم نعرف إن الداتا في الاتصالات اللاسلكية بتتنقل عن طريق **الموجات الكهرومغناطيسية (Electromagnetic Waves)** اللي بتنتشر في الهواء.

أما كلمة _Spectrum_ فمعناها **الطيف الترددي**، وهو عبارة عن **نطاق من الترددات**.  
كل تكنولوجيا لاسلكية (زي Wi-Fi، Bluetooth، 4G، 5G) بتشتغل في **جزء معيّن من هذا النطاق**، واللي بيحدد المدى وخصائص الإشارة هو **التردد (Frequency)** المقاس بالهرتز (Hz)

و دي صوره بتوضح مجموعه من ال technologies و الترددات بتاعتها

![[net-031.png]]

طيب ازاي ف تردد واحد زي ال 2.4 GHz بيتشارك فيه اكتر من Technology و مفيش Interference ؟؟؟؟؟؟؟؟؟

بص على اللي بعد كدا


### <span style="color: royalblue;">Channel Managment </span>

عندنا التردد الواحد ممكن يتقسم ل channels كتيره يعني في امريكا تردد زي ال 2.4 مقسمينه ل 11 channel 
و في مصر 13 
 اي wireless device بيعتمد على واحده من ال two technologies دول عشان يتجنب ال Interference 


#### <span  style="color: lightblue;">Frequency hopping spread spectrum (FHSS)</span>  

دا كل فتره قليله يغير ال channel اللي بيبعت فيها الداتا 
بيقفز ل channel مختلفه (frequency hopping)

#### <span  style="color: lightblue;">Direct Sequence spread spectrum (DSSS)</span>

الـ **DSSS بيبعت كل الداتا على _نفس القناة_ (Same Channel)**  
لكن بيعمل إيه؟

**✔ بيكبّر الإشارة نفسها ويوزّعها على "نطاق ترددي واسع"

مش Channels مختلفة… نفس الـ Channel لكنها واسعة بسبب الـ Spreading Code.

🔹 يعني بدل ما تبعت الإشارة على تردد صغير قوي (Narrowband)  
هي بتتبعت على **نطاق عريض جدًا** داخل نفس القناة (مثلاً 22 MHz في Wi-Fi 802.11b)

 **👉 _هو بيضيف "Bits إضافية" اسمها Chipping Code علشان يكبّر الإشارة ويخليها واسعة وأقوى ضد التداخل._ 


#### 🔥 الفرق ببساطة شديدة:

|النقطة|DSSS|FHSS|
|---|---|---|
|طريقة العمل|نشر الإشارة على نطاق واسع|القفز بين ترددات مختلفة|
|السرعة|أعلى|أقل|
|مقاومة التشويش|ممتازة|ممتازة في مكافحة الـ Jamming|
|الاستخدام|Wi-Fi 802.11b|Bluetooth القديم, بعض Wi-Fi القديمة|
|الثبات|ثابت على نطاق واسع|غير ثابت—بينط كل شوية|

### و دي صوره بتوضح technologies اللي كانت موجوده في نطاق التردد 2.4 HZ

![[net-032.png]]
