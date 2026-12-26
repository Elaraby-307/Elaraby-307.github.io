---
order: 7
---


# Data Link Layer

## مقدمة

طبقة **Data Link Layer** هي **Layer 2** في نموذج **OSI Model**، وتقع بين:

- **Network Layer (Layer 3)**
- **Physical Layer (Layer 1)**

أما في نموذج **TCP/IP** فإن طبقتي:

- Data Link
- Physical

يتم دمجهما معًا داخل طبقة واحدة تسمى:

> **Network Access Layer**

---

# وظائف الـ Data Link Layer

الـ Data Link Layer لها ثلاث وظائف رئيسية:

## أولاً: Hop-to-Hop Delivery

وظيفتها نقل الـ **Frame** من الجهاز الحالي إلى **أول جهاز متصل به (Next Hop)**.

بمعنى آخر:

- الكمبيوتر لا يرسل البيانات مباشرة إلى الجهاز النهائي.
- بل يرسلها لأول جهاز في الطريق (Router أو Switch حسب الحالة).

---

## ثانياً: Physical Addressing

كل Frame يجب أن يحتوي على:

- Source MAC Address
- Destination MAC Address

### Source MAC

هو عنوان الجهاز المرسل.

### Destination MAC

هو عنوان أول جهاز سيستقبل الـ Frame (Next Hop).

لاحظ أن:

> الـ MAC Address يمثل عنوان Layer 2 وليس Layer 3.

---

## ثالثاً: Error Detection

قبل إرسال الـ Frame يتم إنشاء قيمة تسمى:

- CRC
- أو FCS

وتوضع داخل الـ Trailer.

هذه القيمة تستخدم لاكتشاف أي تغيير حدث أثناء انتقال البيانات.

---

# تكوين الـ Frame

عندما تستلم الـ Data Link Layer Packet من الـ Network Layer تقوم بعمل Encapsulation.

يتحول الـ Packet إلى:

```
Header
+
Data
+
Trailer
```

---

## الـ Header يحتوي على

أهم المعلومات الموجودة فيه:

- Source MAC
- Destination MAC

وقد يحتوي على معلومات أخرى حسب البروتوكول المستخدم.

---

## الـ Data

وهي الـ Packet القادمة من الـ Network Layer.

---

## الـ Trailer

يحتوي على قيمة الـ CRC أو FCS المستخدمة في اكتشاف الأخطاء.

---

# فكرة الـ Hashing

المحاضرة شرحت أن الـ CRC يعتمد على فكرة الـ Hash.

يمكن استخدام خوارزميات مثل:

- Checksum
- MD5
- SHA-1
- SHA-2

---

## خصائص الـ Hash

### 1) الناتج ثابت الحجم

مهما كان حجم البيانات:

- كلمة واحدة
- صفحة كاملة
- ملف كبير

سيكون حجم الـ Hash ثابت.

---

### 2) One-Way Function

يمكن تحويل البيانات إلى Hash.

لكن لا يمكن استخراج البيانات الأصلية من الـ Hash.

---

# كيف يتم اكتشاف الأخطاء؟

قبل الإرسال:

1. يحسب الجهاز قيمة Hash.
2. يضعها داخل الـ Trailer.
3. يرسل الـ Frame.

عند الاستقبال:

يقوم المستقبل بحساب Hash جديد لنفس البيانات.

ثم يقارن:

Hash الجديد

مع

Hash الموجود داخل الـ Trailer.

إذا كانا متساويين:

✔ البيانات سليمة.

أما إذا اختلفا:

فهذا يعني أن البيانات تغيرت أثناء النقل.

وبالتالي:

يتم رفض الـ Frame (Reject).

---

# تقسيم الـ Data Link Layer

تنقسم إلى طبقتين فرعيتين:

```
Data Link Layer

│

├── LLC

└── MAC
```

---

# أولاً: LLC Sub Layer

وظيفتها:

ربط الـ Data Link Layer بالـ Network Layer.

فهي تعتبر:

حلقة الوصل بين Layer 3 وLayer 2.

كما أنها تسلم الـ Packet إلى الـ MAC Layer.

---

# ثانياً: MAC Sub Layer

وظائفها:

## 1) تحويل Packet إلى Frame

تقوم بإضافة:

- Header
- Trailer

ليصبح لدينا Frame كامل.

---

## 2) Media Access Control

قبل وضع الـ Frame على الوسط الناقل يجب تحديد:

من المسموح له بالإرسال الآن؟

وهذه هي وظيفة الـ Media Access Control.

---

# بروتوكولات الـ MAC Layer

البروتوكول يعتمد على نوع الوسط المستخدم.

إذا كانت الشبكة:

### Wired

يستخدم:

Ethernet

---

### Wireless LAN

يستخدم:

Wireless LAN Protocol

---

### Bluetooth

يستخدم:

Wireless PAN

---

كما توجد بروتوكولات أخرى مثل:

- PPP
- HDLC

---

# كيف يعمل الـ Router؟

عند وصول Frame إلى الراوتر:

ينظر أولاً إلى:

Destination MAC.

إذا كان يطابق MAC الخاص بالراوتر:

يقبل الـ Frame.

ثم يقوم بإزالة التغليف.

بعدها يعيد التغليف مرة أخرى.

ويضع:

- Source MAC جديد.
- Destination MAC جديد.

وهذه العملية تسمى:

> Re-encapsulation

لاحظ:

الـ Router يغير عناوين الـ MAC فقط.

أما الـ IP Address فيظل كما هو حتى يصل إلى الوجهة النهائية.

---

# الفرق بين Router وSwitch

## Router

يقوم بعمل:

Re-encapsulation.

ويغير الـ MAC Address.

---

## Switch

لا يغير محتويات الـ Frame.

بل يمرره كما هو.

---

# المنظمات المسؤولة عن المعايير

أشهر المنظمات:

- IEEE
- ISO
- ITU

وهي المسؤولة عن وضع معايير بروتوكولات الشبكات.

---

# Physical Topology و Logical Topology

## Physical Topology

تعبر عن:

شكل توصيل الأجهزة الحقيقي.

---

## Logical Topology

تعبر عن:

طريقة انتقال البيانات داخل الشبكة.

قد تكون الشبكة فيزيائياً Star بينما تعمل منطقياً Bus.

---

# أنواع شبكات WAN

## 1) Point-to-Point

عبارة عن:

ربط فرعين مباشرة.

كل فرع يحتاج خط اتصال خاص به.

---

## 2) Hub and Spoke

يتكون من:

- Headquarters
- Branches

كل الفروع تتصل بالمركز الرئيسي فقط.

ولا تتصل ببعضها مباشرة.

أي اتصال بين فرعين يمر أولاً على الـ Headquarter.

---

## 3) Full Mesh

كل فرع متصل بجميع الفروع الأخرى.

الميزة:

وجود أكثر من مسار.

العيب:

تكلفة مرتفعة جداً.

---

# أشكال LAN Topology

## Star Topology

جميع الأجهزة متصلة بسويتش واحد.

وهو الشكل الأكثر انتشاراً.

---

## Extended Star

مجموعة Switches متصلة ببعضها.

---

## Bus Topology

منطقياً:

إذا أرسل جهاز Frame فإن الجميع يستقبله.

ولهذا كان يستخدم مع الـ Hub.

---

## Ring Topology

كل جهاز يمرر البيانات للجهاز التالي حتى تصل للوجهة.

وتستخدم نفس الفكرة في بعض شبكات:

- Ad-hoc
- IoT

حيث تمر البيانات بين الأجهزة حتى تصل إلى الـ Base Station.

---

# Half Duplex و Full Duplex

## Half Duplex

إرسال أو استقبال فقط.

وليس الاثنين معاً.

مثل:

Walkie Talkie.

يستخدم مع:

Hub.

---

## Full Duplex

إرسال واستقبال في نفس الوقت.

مثل:

الهاتف.

ويستخدم مع:

Switch.

---

# Media Access Control Methods

تستخدم قبل وضع الـ Frame على الوسط الناقل.

---

## أولاً: Contention-Based

تستخدم في شبكات Half Duplex.

وتضم:

### CSMA/CD

تستخدم مع:

Ethernet (Wired).

عند حدوث Collision:

- يتم إرسال Jam Signal.
- يحصل كل جهاز على Random Timer.
- أول جهاز ينتهي المؤقت الخاص به يعيد الإرسال.

---

### CSMA/CA

تستخدم مع:

Wireless LAN.

هدفها تقليل احتمالية حدوث Collision قبل الإرسال.

---

## ثانياً: Controlled Access

تستخدم في:

Ring Networks.

تعتمد على:

Token.

لا يسمح لأي جهاز بالإرسال إلا إذا كان يمتلك الـ Token.

وبذلك تمنع حدوث Collision.

---

# Collision Domain

هي:

المنطقة التي يمكن أن يحدث فيها Collision.

### في الـ Switch

كل منفذ يمثل Collision Domain مستقلة.

---

### في الـ Hub

جميع الأجهزة تشترك في Collision Domain واحدة.

---

# Data Link Protocols

تعتمد البروتوكولات المستخدمة على نوع الشبكة.

أمثلة:

LAN:

- Ethernet
- Wireless LAN

WAN:

- PPP
- HDLC
- Frame Relay

كل بروتوكول له شكل Frame مختلف.

---

# الشكل العام لأي Frame

أي Data Link Frame يتكون من:

```
Start Delimiter

↓

Header

↓

Data

↓

Trailer

↓

End Delimiter
```

---

## Start و End Delimiter

يستخدمهما الجهاز لمعرفة:

- أين يبدأ الـ Frame.
- وأين ينتهي.

---

## Address Field

يحتوي على عنوان Layer 2.

قد يكون:

- MAC Address في Ethernet.

أو أي عنوان آخر حسب البروتوكول.

---

## Type Field

يحدد بروتوكول الـ Network Layer الموجود داخل الـ Data.

مثل:

- IPv4
- IPv6
- OSPF
- EIGRP

وبالتالي فهو يمثل حلقة الوصل بين:

Network Layer

و

Data Link Layer.

---

## Control Field

يوجد في بعض البروتوكولات مثل:

- PPP
- HDLC

ويستخدم للتحكم في الاتصال وFlow Control.

---

## Data Field

يحتوي على الـ Packet القادمة من الـ Network Layer.

---

## Trailer

يحتوي على قيمة الـ CRC/FCS المستخدمة في Error Detection.

---

# هل يتغير الـ MAC Address أثناء انتقال البيانات؟

نعم.

عند كل Router:

- يتم إزالة الـ MAC القديم.
- إنشاء Source MAC جديد.
- إنشاء Destination MAC جديد.

أي أن:

**Layer 2 Address يتغير عند كل Hop.**

أما:

**Layer 3 (IP Address)**

فيظل ثابتًا حتى يصل إلى الجهاز النهائي.