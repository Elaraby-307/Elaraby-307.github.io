---
order: 28
---

## **1. Introduction to IoT (Internet of Things)**

- الفيديو بيشرح إننا من أول كورس Network+ بندرس شبكات مكوّنة من أجهزة تقليدية زي **computers**, **printers**, **servers**.
    
- لكن دلوقتي بقى في أجهزة كتير جدًا بتتصل بالشبكة زي:
    
    - Smart TVs
        
    - Smart fridges
        
    - Cars
        
    - Smart watches
        
    - Smart bulbs
        
- وده اللي بنسميه **IoT – Internet of Things**.
    

### **What is IoT?**

IoT = أي جهاز يقدر يتصل بالإنترنت أو بالشبكة الداخلية ويتواصل مع أجهزة أخرى.  
Examples: sensors, computers, wearables, smart devices.

---

## **2. IoT Use Cases — Examples**

### **Personal Monitoring Devices**

Devices for health & fitness:

- Smart watches
    
- Fitness trackers
    
- Heart-rate monitors
    

### **Smart Speakers**

Examples:

- Amazon Echo
    
- Google Nest Audio
    
- Apple HomePod
    

These are **voice-controlled speakers** using assistants like Alexa, Siri, Google Assistant.

---

## **3. Home Networks in IoT**

### **HAN — Home Area Network**

شبكة بتجمع كل الأجهزة الذكية داخل المنزل.

### **PAN — Personal Area Network**

توصيل أجهزة شخصية ببعض:

- Laptop
    
- Smartphone
    
- Tablet  
    إما wireless أو USB cable.
    

### **WPAN — Wireless Personal Area Network**

مبنية على standard اسمه **IEEE 802.15**  
وبيشتمل على:

- Bluetooth
    
- Zigbee
    

---

# **4. Why New Wireless Protocols for IoT? (Zigbee & Z-Wave)**

سؤال مهم: ليه نستخدم بروتوكولات جديدة بدل Wi-Fi؟

### **Main Reason → Power Consumption**

Wi-Fi needs high power (streaming, heavy data).  
أما IoT devices (smart bulbs, smart locks) بتحتاج طاقة قليلة جدًا والعمل ببطارية لسنين.

So IoT protocols = **low power**, **low data**, **small range**.

---

# **5. Zigbee vs Z-Wave (Most Popular IoT Protocols)**

## **Zigbee**

- Frequency: **2.4 GHz**  
    (crowded frequency, used by Wi-Fi, Bluetooth)
    
- Supports **mesh networking**
    
- Max **30 hops**
    
- Speed: **250 Kbps**
    
- Security: **AES-128 encryption**
    

## **Z-Wave**

- Frequency: **800–900 MHz**  
    (less crowded)
    
- Mesh networking
    
- Max **4 hops**
    
- Speed: **100 Kbps**
    
- Security: **AES-128**
    

### **Mesh Network Concept**

- كل جهاز في الشبكة يقدر يشتغل كـ **repeater**
    
- لو device بعيد، الرسالة تمر عبر أجهزة أخرى (hops) لحد ما توصل
    

Example:  
Mobile App → Device A → Device B → Device C

---

# **6. Bluetooth Technology**

### **Frequency Range**

2.4 GHz → 2.4835 GHz

### **Technique Used**

**Spread Spectrum**  
علشان نقلل الـ interference.

Bluetooth performs up to **1600 hops per second**.

### **Bluetooth Range Depends on Class**

- Class 1 → up to 100 meters
    
- Measured power: **mW (milliwatts)**
    

### **Bluetooth Certification**

Any Bluetooth device must be approved by:  
**Bluetooth SIG (Special Interest Group)**

---

## **Pairing Process (Bluetooth Connection Steps)**

1. **Turn on** Bluetooth antenna
    
2. Device becomes **discoverable**
    
3. Another device **discovers** it
    
4. **Pairing** happens (may require a PIN)
    

---

## **Bluetooth Security Risks**

- **Bluejacking**  
    Sending unwanted messages to nearby devices
    
- **Bluesnarfing**  
    More dangerous → attacker downloads data without permission
    

Example من الزمن القديم:  
أول ما تشغّل Bluetooth تلاقي أجهزة غريبة تبعت لك ملفات.

Still possible today → لازم تكون حذر.

---

# **7. ANT / ANT+ Technology**

A wireless protocol used mainly in sports devices.

### **Key Points**

- Based on a **wireless ad-hoc protocol**
    
- Frequency: **2.4 GHz**
    
- اسمها ANT لأن **ant = نملة** → صغيرة وخفيفة مثل البروتوكول
    
- Developed in **2004** by _Dynastream Innovations_
    
- Company now owned by **Garmin**
    
- Used heavily in:
    
    - Sports sensors
        
    - Heart-rate straps
        
    - Bike sensors
        

---

# **تكنولوجيا ANT و ANT+**

### ✔ **إيه هي ANT؟**

- **بروتوكول وايرلس** شبيه بالـ Wi-Fi والبلوتوث، لكنه:
    
    - يستخدم طريقة **Ad-Hoc** في الاتصال.
        
    - يشتغل على **تردد 2.4 GHz**.
        
- الاسم ANT جاي من كلمة **Ant = نملة** بسبب إن البروتوكول “خفيف وصغير”.
    

### ✔ **مين اخترعه؟**

- تم تطويره سنة **2004** بواسطة شركة اسمها **Dynastream Innovations**.
    
- الشركة أصبحت ملك لشركة **Garmin** (شركة كبيرة في أجهزة الرياضة).
    

### ✔ **هو ملكية خاصة؟**

- رغم إنه ملكية لـ Garmin لكنه أصبح **Open Source**.
    
- شركات كثيرة بقيت تستخدمه بدون مشاكل.
    

---

# 🔵 **تكنولوجيا ANT+**

### ✔ تعتمد على ANT لكنها مخصصة لـ:

- تجميع ومراقبة بيانات من **Sensors** خاصة بالرياضة مثل:
    
    - Heart Rate Monitor
        
    - أجهزة الجيم (Treadmill – Bikes)
        
    - ساعات Garmin الرياضية
        

### ✔ إيه ميزة ANT+؟

- يقدر يرسل نفس الداتا **لأكتر من جهاز في نفس الوقت**:
    
    - للموبايل
        
    - للسمارت واتش
        
    - لجهاز كمبيوتر
        
    - لحسابات زي Strava (سوشيال ميديا للرياضيين)
        

🔹 هنا ANT+ أفضل من البلوتوث لأن البلوتوث غالبًا يتصل بجهاز واحد فقط.

---

# 🟢 ** تكنولوجيا RFID**

### ✔ **إيه هي RFID؟**

- **Radio Frequency Identification**
    
- تقنية للتعرف على المنتجات باستخدام موجات الراديو.
    
- بديل متطور جدًا عن **الباركود**.
    

### ✔ الفرق بين RFID و Barcode؟

### **Barcode**

- لازم تمسك كل منتج وتقربه من الجهاز.
    
- لازم “Line-of-sight” يعني الجهاز يشوف الباركود مباشرة.
    

### **RFID**

- مش محتاج تلمس كل منتج.
    
- مجرد ما تعدي الريدر من فوق الباسكت → يقرأ **كل المنتجات مرة واحدة**.
    
- أسرع بمراحل.
    

### ✔ أشهر استخدامات RFID:

- إدارة المخازن والـ Inventory
    
- كروت دخول الموظفين
    
- كروت الأسانسير
    
- التذاكر الذكية
    
- بعض الجامعات والشركات
    

### ✔ مكونات نظام RFID:

1. **Tag (التاج)**
    
    - فيه Chip + antenna
        
    - يخزن بيانات (Serial - medical data - card info)
        
2. **Reader (الريدر)**
    
    - الجهاز اللي بيقرأ التاج
        
3. **IT System**
    
    - زي ERP أو أي برنامج مخازن
        

---

# 🟣 **أنواع الاتصال بين RFID Reader و Tag**

### 1️⃣ **Active Reader – Passive Tag**

- التاج **بدون بطارية** → بياخد الطاقة من الريدر
    
- المسافة: **قصيرة جدًا (سنتيمترات)**
    

### 2️⃣ **Passive Reader – Active Tag**

- التاج فيه **بطارية**
    
- يرسل بياناته كل فترة تلقائيًا
    
- المسافة: **ممكن توصل لـ 200 متر**
    

### 3️⃣ **Active Reader – Active Tag**

- الريدر Active والتاج Active ببطارية
    
- الأغلى والأقوى
    

---

# 🟡 ** تكنولوجيا NFC**

### ✔ **NFC = Near Field Communication**

- تعتبر **شكل من أشكال RFID**.
    
- لكن تعمل على مسافة **قصيرة جدًا (≤ 10 سم)**.
    
- ترددها حوالي **13.56 MHz**.
    

### ✔ استخدامات NFC:

- كروت الأسانسير
    
- كروت المترو
    
- الكروت البنكية (Contactless)
    
- موبايل يلمس جهاز → يحصل اتصال
    
- شحن بيانات من Tag بسيط (Smart Tag)
    

### ✔ هل الـ NFC تحتاج بطارية؟

- الـ **NFC Tag** لا يحتاج بطارية.
    
- يأخذ الطاقة من الجهاز القارئ.
    

---

# 🟢 **باختصار شديد:**

|التكنولوجيا|المسافة|الطاقة|الاستخدام|
|---|---|---|---|
|**ANT+**|قصير/متوسط|قليل جدًا|الرياضة – سماعات – ساعات – Sensors|
|**RFID**|من سنتيمترات إلى 200 متر|حسب النوع|مخازن – كروت دخول – تتبع منتجات|
|**NFC**|10 سم فقط|بدون بطارية|كروت الدفع – أسانسير – موبايلات|


---


# **تكنولوجيا Ultra-Wideband (UWB) – Wireless USB – Infrared (IR)**



# 🔵 **أولًا: Wireless USB المبني على UWB**

### ✔ **ما هو Wireless USB؟**

- هو بديل للـ USB العادي لكن **لاسلكي**.
    
- أي جهاز مكتوب عليه **Wireless USB Certified** → يعني:
    
    - يقدم نفس مزايا USB 2.0 مثل:
        
        - **Speed**
            
        - **Security**
            
        - **Ease of use**
            
        - **Compatibility**
            
    - لكن **بدون كابل**.
        

### ✔ **يعتمد على تكنولوجيا UWB**

- UWB = Ultra-Wideband
    
- نظام إرسال لاسلكي بتردد:
    
    - من **3.1 GHz إلى 10.6 GHz**
        

### ✔ **الأجهزة الحديثة بتستخدم ترددات Wi-Fi**

بدل ترددات UWB الأصلية:

- **2.4 GHz**
    
- **5 GHz**
    

### ✔ وأحيانًا تستخدم بروتوكول أسرع: WiGig

- يعمل على **60 GHz**
    
- سرعات عالية جدًا
    

---

# 🟡 **أشهر مثال: Wireless USB Mouse**

الماوس يتكون من:

### 1️⃣ **الماوس نفسه**

- يستخدم **Infrared (IR)** لتعقب حركة الماوس.
    

### 2️⃣ **Dongle**

- القطعة التي تُركّب في USB port بالكمبيوتر.
    

### ✔ الماوس يحتاج بطارية

النوع يختلف حسب الموديل:

- AAA (Triple A)
    
- AA (Double A)
    
- بطارية واحدة أو أكثر
    

### ✔ مدى العمل:

- يصل إلى **10 متر** بين الماوس والـ Dongle.
    

---

# 🟣 **ثانيًا: تكنولوجيا IR — Infrared**

### ✔ إيه هو الـ IR؟

- Infrared Radiation
    
- جزء من **الطيف الكهرومغناطيسي**
    
- **غير مرئي للعين البشرية**
    

### ✔ كيف يعمل IR؟

- الجهاز يحتوي على:
    
    - **LED** يولّد أشعة IR
        
    - **Sensor** يستقبل الأشعة
        
    - يحولها إلى **إشارة كهربائية**
        

---

# 🟢 **استخدامات IR في الـ IoT**

### 🔸 1. **Sensors / Gathering Data**

يُستخدم في جمع بيانات مثل:

- قياس وجود السائل وارتفاعه
    
- مراقبة معدل ضربات القلب (انعكاس الدم)
    
- استشعار قرب الأجسام
    
- تجنب العقبات في الروبوت والمركبات
    

### 🔸 2. **Remote Controls**

أشهر استخدام:

- الريموت كنترول
    
- التلفزيون
    
- البروجيكتور
    
- أجهزة كثيرة تستخدمه للتحكم من بعيد
    

---

# 🟠 **مشاكل وقيود الـ IR**

### 1️⃣ **Line of Sight — LOS**

- لازم يكون في **خط مباشر** بين الجهازين
    
- لا يمكن للاشعة المرور عبر الحوائط أو العوائق
    

### 2️⃣ **التأثر بالبيئة**

- مصادر الضوء القريبة
    
- الغبار  
    → تسبب تقليل دقة القراءة
    

---

# 🔴 **حل حديث: Scatter Mode**

- بعض الأجهزة الجديدة تستخدم وضع اسمه **Scatter Mode**
    
- يعمل على **عكس الأشعة** عن الأسطح القريبة  
    لتخطي العوائق الصغيرة.
    

---

# 🔵 **معيار IR الرسمي**

- يتم تحديده بواسطة منظمة:
    
    - **IrDA — Infrared Data Association**
        

---

# 🎯 **ملخص سريع جدًا**

|التكنولوجيا|التردد|الاستخدام|المزايا|العيوب|
|---|---|---|---|---|
|**Wireless USB (UWB)**|3.1–10.6 GHz / 2.4 / 5 / 60 GHz|ماوس – أجهزة USB لاسلكية|سرعة – سهولة|يحتاج باور – مسافة قصيرة|
|**IR – Infrared**|أقل من الضوء المرئي|Sensors – Remote control|دقيق – رخيص|يحتاج Line of Sight – يتأثر بالضوء والغبار|