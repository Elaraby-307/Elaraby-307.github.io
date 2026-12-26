---
order: 9
---

#### <span   style="color : royalblue;"> Network Adapter </span>

##### ==NIC (Network Interface Card)==


دا اللي بياخد الداتا من الجهاز و يحولها لاشاره مناسبه يمشيها في ال Media 
والحاجه اللي بتعمل كدا بالتحديد هي ال ==transceiver== بيبقى عنده الداتا binary وهو يحولها بطريقه ما 
زي انه ي encode ال 0 ل -voltage و ال 1 ل +voltage 

###### ال NIC يعتبر Network architecture specific و Network Media Specific (عشان تفهمها اكتر)

__🧩 1. Network Architecture Specific__

ده معناه إن الـ NIC مصممة **لتشتغل مع نوع معين من الشبكات أو البروتوكولات**.

يعني:

- في NICs بتشتغل مع **Ethernet networks** (وده الأشهر)
    
- في NICs بتشتغل مع **Wi-Fi networks (Wireless LANs)**
    
- في NICs خاصة بـ **Token Ring** (قديمة جدًا)
    

📘 إذًا من ناحية الـ **Architecture**:

> الـ NIC بتكون "specific" لأنها مصممة وفق **بنية الشبكة (Architecture)** اللي هتشتغل عليها — زي Ethernet أو Wi-Fi.

---

⚡ 2. **Network Media Specific**

ده معناه إن الـ NIC كمان **مصممة تتعامل مع نوع محدد من الوسائط الفيزيائية (media)**.

يعني:

- في **NICs بتتعامل مع كابل نحاسي (Twisted Pair)** — وبيكون فيها منفذ **RJ-45**.
    
- في **NICs بتتعامل مع الألياف الضوئية (Fiber Optic)** — وبيكون فيها موصلات زي **SC** أو **LC**.
    
- وفي **NICs لاسلكية (Wireless)** — وبتستخدم **موجات الراديو** بدل الكابل.
    

📘 إذًا من ناحية الـ **Media**:

> الـ NIC بتكون "specific" لأنها مصممة للتعامل مع نوع معين من **الوسيط الفيزيائي (كابل، ألياف، هواء)**.

---

 🧠 خلاصة الفكرة:

|التصنيف|معنى “Specific” بالنسبة لـ NIC|
|---|---|
|**Network Architecture Specific**|مصممة لتشتغل مع بنية شبكة معينة (Ethernet, Wi-Fi, Token Ring...)|
|**Network Media Specific**|مصممة لتشتغل مع وسيط فيزيائي معين (كابل نحاسي، ألياف ضوئية، لاسلكي...)|

---

 **🔌 مثال بسيط:**

تخيل عندك نوعين من كروت الشبكة:

1. **Ethernet NIC (سلكية)**
    
    - Architecture → Ethernet
        
    - Media → Twisted Pair Cable (كابل RJ-45)
        
2. **Wireless NIC (Wi-Fi)**
    
    - Architecture → 802.11 (Wi-Fi Architecture)
        
    - Media → موجات الراديو (Wireless Medium)






##### ==Modem== 

* **أولًا: ما هو الـ Modem ؟**

**كلمة Modem** = دمج بين كلمتين:

> **Mo**dulation + **Dem**odulation

يعني هو جهاز بيعمل **عمليتين عكس بعض**:

1. **Modulation** – لتحويل الإشارة من رقمية إلى تماثلية
    
2. **Demodulation** – لتحويل الإشارة من تماثلية إلى رقمية
    

---

**💡 الفكرة العامة:**

أجهزة الكمبيوتر بتتعامل مع **إشارات رقمية (Digital Signals)**  
بينما خطوط الهاتف القديمة (وحتى بعض أنظمة الاتصال) بتنقل **إشارات تماثلية (Analog Signals)**.

فلازم يكون في جهاز يحوّل بين النوعين علشان الأجهزة تقدر تتواصل.

وهنا بييجي دور **المودم** 👇

---

**🔄 عمليتا الـ Modulation و الـ Demodulation **

 <span style = "font-size: 1.2rem;">🎛️ 1. Modulation (التحويل من Digital إلى Analog) </span>

- بيتم في **الجهة المرسلة (Sender)**.
    
- الكمبيوتر يطلع إشارات رقمية (0 و 1).
    
- المودم يحوّلها إلى إشارات تماثلية بحيث تقدر تمشي في خط الهاتف أو الوسيط التماثلي.
    

📊 مثال:

> الكمبيوتر عايز يبعث 101100  
> المودم يحولها إلى موجات صوتية (analog waves) تمثل نفس القيم.

---

<span style = "font-size: 1.2rem;"> 📡 2. Demodulation (التحويل من Analog إلى Digital) </span>

- بيتم في **الجهة المستقبِلة (Receiver)**.
    
- المودم في الطرف التاني يستقبل الإشارة التماثلية.
    
- ويرجعها مرة تانية إلى إشارات رقمية يفهمها الكمبيوتر.
    

📊 مثال:

> المودم يستقبل موجة صوتية (analog)  
> ويحوّلها إلى 101100 علشان الكمبيوتر يفهمها.

##### ==SFP (Small Form-Factor Pluggable) & SFP+ & XFP(10 Gigabit Small Form-Factor Pluggable)==

دول Transceivers Modules
يعني اجهزه بتتوصل ف الراوترز او السويتشات و وظيفتهم ارسال واستقبال الداتا سواء Copper او Fiber optic


  <span style = "font-size: 1.2rem;"> ⚖️ مقارنة سريعة بين SFP و XFP</span>

|الخاصية|**SFP**|**XFP**|
|---|---|---|
|الاسم الكامل|Small Form-Factor Pluggable|10 Gigabit Small Form-Factor Pluggable|
|السرعة|1 Gbps (SFP), 10 Gbps (SFP+)|10 Gbps|
|الحجم|صغير جدًا|أكبر شوية|
|استهلاك الطاقة|أقل|أعلى|
|مكان المعالجة|داخل السويتش|داخل الـ XFP نفسه|
|الاستخدام|Gigabit Ethernet, Fiber Channel|10 Gigabit Ethernet, SONET/SDH|
|الجيل|أقدم (SFP) → أحدث (SFP+, SFP28)|جيل أقدم من SFP+|

---


**🎯 خلاصة سريعة:

|المصطلح|المعنى|السرعة القصوى|ملاحظات|
|---|---|---|---|
|**SFP**|وحدة اتصال صغيرة قابلة للفك|1 Gbps|الأكثر شيوعًا|
|**SFP+**|نسخة مطوّرة من SFP|10 Gbps|أصغر من XFP|
|**XFP**|وحدة 10G أقدم وأكبر|10 Gbps|استُبدلت بـ SFP+|

---


**🎯 الوظيفة الأساسية للـ SFP / XFP**

الـ **SFP** و **XFP** هما في الأساس

> **Transceiver Modules** (يعني جهاز إرسال واستقبال بيانات).

💡 **وظيفتهم الأساسية:**  
هي **تحويل الإشارات داخل السويتش أو الراوتر إلى إشارات ضوئية أو كهربائية**  
علشان تقدر تنتقل عبر **الكابل (fiber optic أو copper)** وتوصل لجهاز تاني.

---

**⚙️ بالتفصيل خطوة بخطوة:

تخيل عندك سويتش وعايز توصله بسويتش تاني في مكان بعيد باستخدام كابل فايبر 👇

1. **البيانات داخل السويتش** بتكون إشارات كهربائية رقمية (digital electrical signals).
    
2. **SFP module** بيحوّل الإشارة دي إلى **إشارة ضوئية (light signal)** تمشي في كابل الفايبر.
    
3. في الطرف التاني، **SFP آخر** يستقبل الإشارة الضوئية ويحوّلها تاني إلى **إشارة رقمية كهربائية** يفهمها السويتش التاني.
    

---

 **🔄 يعني هو بيعمل عمليتين:

|العملية|معناها|الوظيفة|
|---|---|---|
|**Transmission (إرسال)**|تحويل الإشارة الرقمية إلى ضوئية|علشان تمشي في كابل الفايبر|
|**Reception (استقبال)**|تحويل الإشارة الضوئية إلى رقمية|علشان السويتش يفهمها|

---

 

#### <span   style="color : royalblue;"> Network Devices (same network) </span>

##### ==Hub (Repeater)== 

دا جهاز وسيط بين عده اجهزه داخل نفس ال Network بيستقبل اشاره من ال sender و يبعتها لكل ال connected ports اللي عنده (broadcast)

<span style="color: yellow;">physical topology</span> : Star topology

<span style="color: yellow;">Logical topology</span> : Bus topology

بيبقى موجود في اول layer اللي هي ==(Physical Layer)== 

دلوقتي لو عندي 2 Segments يعني مجموعتين كل مجموعه فيها اجهزه و hub ووصلت بينهم ب حبل هيحصل مشكله ان ال broadcast هتبقى كبيره عشان هتتوزع على كل الاجهزه 
و نسبه ال collision (التصادم) هتزيد

و عشان كدا جه دور ال ==bridge==  
##### ==Bridge== 

دا بيحل مكان السلك اللي هيربط ال 2 Segments و بيتحكم في ال Traffic بين ال Segments يعني لو جهاز عايز يبعت رساله لجهاز معاه في نفس النيتورك ف الطبيعي ان ال hub هيوزع الرساله لكل ال ports
(ال bridge) من ضمنهم 
و ال bridge هيحدد اذا كان الرساله موجهه لنفس الsegment ولا لل segment التانيه 
من خلال ال MAC address


طيب عمليه التحديد بتتم ازاي بالظبط ؟ 

ال bridge عنده حاجه اسمها Forwarding database دي بتبقى مكونه من معلومتين 
واحده لل ==port== و التانيه لل ==MAC Address==

دلوقتي ال bridge بيببقى فيه 2 ports لل 2 Segments 
هنفترض ان ال bridge لسه متركب ف فكره عمل ال bridge 
انه بيشوف ال source MAC و دا في Layer 2 و يخزنه لو مش عنده و يخزن رقم ال port بتاعته 
لو ال destination MAC مش عنده مش هيقدر يعمل **Forwarding decision** (ياخد قرار) و هيسمح للرساله 
تعدي لل segment التانيه 
ولو لقى ال destination MAC متخزنه عنده و طلعت نفس port ال sender هيمنعها انها تعدي ولو مختلفه هيسيبها

و كمان ممكن يوصل بين اتنين Segments With 2 different architecture يعني Wireless مع Ethernet 

==**افتكر ان كل دا لازم يكون في نفس ال Subnet Address**==

طيب لو عدد ال Segments زاد و احتاجنا اكتر من 2 ports هنعمل ايه ؟؟؟؟؟؟

و هنا جه دور ال Switch 


##### ==Switch==
دا يعتبر Multiple ports bridge 
و بيستخدم نفس فكره ال Forwarding database بس بقى اسمها MAC address table
و في مزايا تانيه كتير هنعرفها قدام 
و في best practice  ان كل port يفضل تتوصل ب جهاز واحد بس عشان لما ييجي يتوصل بجهاز تاني ال switch automatically بيعمل بينهم virtual circuit بحيث يسرع الاتصال بينهم بعد كدا و يبقى اتصال مباشر


##### ==Wireless Access Point==

دا من اسمه بيوصل الاجهزه ببعض بطريقه ==لاسلكيه== وكمان متذبذب حسب الدور اللي بيقوم بيه ساعات بيعمل دور ال hub و ساعات دور ال switch 
بس بيبقى قادر انه ي detect ال MAC عن طريق feature اسمها MAC Filtering و دي بتبقى قادر من خلالها تخصص ليست من MAC addresses ل MAC address معينه يعني تقدر تحدد white list & black list for specific Mac Address 
#### <span   style="color : royalblue;"> Internetwork Devices (various network)</span>
في part 2 
