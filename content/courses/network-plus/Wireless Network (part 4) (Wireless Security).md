---
order: 25
---
هنتكلم هن ال 

### <span style="color: royalblue;">Wi-Fi Network Security</span> 

ال Wi-Fi Security هي مكونه من حاجتين Authentication & Encryption و الاتنين على بعض اسمهم 
==Security Scheme== 

#### 🎯 **ما معنى Authentication في الواي-فاي؟**

**Authentication = عملية التحقق من هوية الجهاز قبل ما يدخل شبكة الواي فاي.**

يعني قبل ما الجهاز يرتبط بالراوتر، لازم الراوتر يسأله:

> “إنت مين؟ مسموحلك تدخل ولا لأ؟”

والـ Wi-Fi عنده **3 طرق** أساسية لعملية التحقق:

1. **Open Authentication**
    
2. **Shared Key Authentication**
    
3. **802.1X Authentication (Enterprise Wi-Fi)**
    

---

#### 1) 🔓 **Open Authentication**

اسمها يوحي إنها “مفتوحة”، وده فعلاً اللي بيحصل.

 ✔️ ازاي بيشتغل؟

- الراوتر يسمح لأي جهاز يعمل **Authentication** بدون أي نوع من التحقق.
    
- بعدها لو الشبكة فيها **WEP/WPA/WPA2**، الجهاز يدخل كلمة السر في مرحلة **Association**… مش في authentication.
    

**يعني الـ Authentication هنا فعليًا = “ادخل يا باشا”.**

 ✔️ تستخدم فين؟

- Wi-Fi Cafes
    
- Guest networks
    
- Open access points (بدون باسورد)
    

 ✔️ الميزة

- سهلة وبسيطة
    

 ❌ العيب

- **مفيش أي أمان لو الشبكة بدون Password**
    
- كل حاجة ممكن تتعمل sniffing
    

---

 #### 2) 🔑 **Shared Key Authentication (WEP)**

ده النوع القديم جدًا اللي كان موجود في **WEP**.

 ✔️ ازاي بيشتغل؟

يستخدم **Challenge-Response**:

1. الجهاز يطلب يدخل الشبكة
    
2. الراوتر يرسل له **challenge (نص عشوائي)**
    
3. الجهاز يشفره باستخدام مفتاح WEP السري
    
4. الجهاز يرجّع النص المشفّر
    
5. الراوتر يفكّه ويشوف هل مطابق ولا لا
    

لو طلع صح → يوافق على دخول الجهاز  
لو غلط → يرفضه

 ❌ المشاكل (المهمة جدًا)

- العملية نفسها **تسرب معلومات** تسهل على المهاجم تخمين الـ WEP key
    
- أسهل protocol في العالم يتم اختراقه
    

 ⛔ علشان كده:

Shared Key Authentication اتمنع ومبقاش يُستخدم دلوقتي.

 ✔️ موجود فين اليوم؟

- شبكات قديمة جدًا (WEP)
    
- لا يتم استخدامه في أي شبكة حديثة
    

---

 #### 3) 🛡 **802.1X Authentication (Enterprise Wi-Fi)**

ده أقوى وأأمن نوع وهو اللي بنستخدمه في الشركات والجامعات.

✔️ مين الأطراف اللي بتشارك؟

فيه 3 أطراف رئيسية:

 1) **Supplicant**

جهاز المستخدم (اللاب، الموبايل…)

 2) **Authenticator**

الراوتر/Access Point

 3) **Authentication Server**

عادة يكون RADIUS server  
(مثلاً: Microsoft NPS)

---

 ✔️ ازاي العملية بتتم؟

(ملخص بسيط جدًا)

1. جهازك يقول: “عايز أدخل الشبكة”
    
2. الـ AP ينقلك للـ RADIUS
    
3. الـ RADIUS يطلب منك:
    
    - Username/Password  
        أو
        
    - Certificate
        
4. لو صح → يدخلك
    
5. لو غلط → يمنعك
    

---

 ✔️ مميزات 802.1X

- أعلى مستوى حماية
    
- استخدام **Certificates**
    
- دعم EAP methods
    
- كل مستخدم له **username/password** مستقل
    
- مناسب جدًا للشركات والجامعات
    

---

 🔎 مقارنة سريعة بين الأنواع الثلاثة

|النوع|الأمان|الاستخدام|الميزة|العيب|
|---|---|---|---|---|
|**Open**|ضعيف جدًا|شبكات عامة|سهل|بدون حماية|
|**Shared Key (WEP)**|ضعيف|شبكات قديمة|تحقق بسيط|سهل جدًا للاختراق|
|**802.1X**|قوي جدًا|مؤسسات|حماية عالية|إعداد معقد|


### <span style="color: royalblue;">Security Scheme</span>

#### 🔐 **1) WEP (Wired Equivalent Privacy)** — قديم وضعيف جدًا

##### ✔️ **Encryption (التشفير):**

- يستخدم **RC4 stream cipher**
    
- طول المفتاح:
    
    - **40-bit** (WEP-64)
        
    - **104-bit** (WEP-128)
        
- يستخدم **IV = Initialization Vector** طوله 24-bit
    
- المشكلة: الـ IV صغير ويتكرر بسرعة → الهكر يفك التشفير بسهولة جدًا
    

##### ✔️ **Authentication (التحقق):**

يستخدم نوعين:

 1) **Open Authentication**

مفيش تحقق → أي جهاز يعمل authenticate.

 2) **Shared Key Authentication (WEP)**

- الراوتر يرسل challenge
    
- الجهاز يشفّره بـ WEP key
    
- الراوتر يتحقق  
    ❗ لكن العملية نفسها **تسرّب معلومات عن المفتاح** → أسهل اختراق في التاريخ.
    

## ❌ النتيجة:

**أسوأ نظام حماية – تم إلغاؤه رسميًا**

---

#### 🔐 **2) WPA (Wi-Fi Protected Access)** — حل مؤقت

ظهر كحل سريع بعد انهيار WEP.

##### ✔️ **Encryption:**

يستخدم:

 **TKIP = Temporal Key Integrity Protocol**

- مبني على RC4 برضه (زي WEP)
    
- لكن مع تحسينات:
    
    - مفاتيح بتتغير لكل Packet (Per-Packet Key Mixing)
        
    - MIC للتحقق من سلامة البيانات
        
- رغم كده:  
    **غير آمن اليوم ويمكن اختراقه.**
    

##### ✔️ **Authentication:**

 نسختين:

- **WPA-Personal (PSK)** → كلمة سر عادية
    
- **WPA-Enterprise (802.1X + RADIUS)**
    

---

#### 🔐 **3) WPA2 — المعيار الذهبي لسنين طويلة**

##### ✔️ **Encryption:**

ظهر فيه AP مهم جدًا:

 **AES-based CCMP**

- أقوى بكثير من RC4
    
- غير قابل للاختراق عمليًا
    
- أصبح هو **المعيار الأساسي**
    

(802.11i = WPA2)

**TKIP مازال موجود لكن deprecated وغير آمن.**

##### ✔️ **Authentication:**

### نوعين:

 1) **WPA2-Personal (PSK)**

- كلمة سر Shared
    
- سهل الإعداد
    
- ممكن يتعرض لـ dictionary attacks لو كلمة السر ضعيفة
    

 2) **WPA2-Enterprise (802.1X)**

- يعتمد على RADIUS
    
- لكل مستخدم credentials مختلفة
    
- أقوى وأعلى مستوى حماية
    

---

#### 🔐 **4) WPA3 — أحدث وأقوى معيار**

##### ✔️ **Encryption:**

 1) **SAE: Simultaneous Authentication of Equals**

بديل للـ PSK

- تحمي من offline dictionary attacks
    
- تقوم على **Dragonfly Key Exchange**
    
- حتى لو حد سمع الترافيك → مايقدرش يخمّن الباسورد أونلاين
    

 2) **GCMP-256 (AES-GCMP)**

في وضع Enterprise تستخدم:

- **256-bit encryption**
    
- **384-bit hashing**  
    من أقوى الأنظمة اليوم.
    

##### ✔️ **Authentication:**

### نسختين:

 1) **WPA3-Personal (SAE)**

بديل كامل لـ PSK

 2) **WPA3-Enterprise**

- معزز بـ 802.1X
    
- تشفير أقوى (256-bit)
    

---

 📊 _**مقارنة شاملة: Encryption + Authentication**_

|النوع|نوع التشفير|نوع الأوثنتيكيشن|مستوى الأمان|
|---|---|---|---|
|**WEP**|RC4 + IV 24-bit|Open أو Shared-Key|❌ ضعيف جدًا – مُلغى|
|**WPA**|TKIP (RC4 محسّن)|PSK أو 802.1X|❌ قابل للاختراق|
|**WPA2**|AES-CCMP|PSK أو 802.1X|✔️ قوي جدًا (لو PSK قوي)|
|**WPA3**|SAE + AES-GCMP-256|SAE أو 802.1X|⭐ الأعلى والأحدث|

![[net-013.png]]