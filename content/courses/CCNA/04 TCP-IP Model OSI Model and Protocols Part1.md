---
order: 3
---


# 📚 Chapter 3 Summary – Protocols & OSI Model

## 1️⃣ يعني إيه Protocol؟

الـ **Protocol** هو مجموعة من القواعد (Rules) اللي بتخلي الأجهزة تقدر تتواصل مع بعض.

مثال:

- لما تفتح موقع ويب، المتصفح والسيرفر لازم يتفقوا على طريقة إرسال واستقبال البيانات.
- الاتفاق ده اسمه **Protocol**.

---

# 2️⃣ ليه محتاجين OSI Model؟

بدل ما كل البرامج تعمل كل حاجة بنفسها، تم تقسيم عملية الاتصال إلى **7 Layers**.

كل Layer لها وظيفة محددة.

```
Application
Presentation
Session
Transport
Network
Data Link
Physical
```

احفظهم من فوق لتحت.

---

# 3️⃣ وظائف كل Layer

## Layer 7 - Application

أقرب Layer للمستخدم.

مسؤولة عن التطبيقات التي تتعامل مع الشبكة.

أمثلة:

- HTTP
- FTP
- SMTP
- DNS

---

## Layer 6 - Presentation

مسؤولة عن:

- Encryption
- Compression
- Translation

يعني تجهيز البيانات بالشكل المناسب.

---

## Layer 5 - Session

مسؤولة عن إنشاء وإدارة وإنهاء الاتصال بين جهازين.

مثل جلسة اتصال (Session).

---

## Layer 4 - Transport

أهم وظائفها:

- تقسيم البيانات إلى Segments
- إعادة ترتيبها
- التأكد من وصولها
- التحكم في الأخطاء

وتستخدم أرقام المنافذ (Ports).

أشهر البروتوكولات:

- TCP
- UDP

---

## Layer 3 - Network

مسؤولة عن:

- IP Address
- Routing
- اختيار أفضل مسار

الجهاز الذي يعمل هنا:

> Router

---

## Layer 2 - Data Link

مسؤولة عن:

- MAC Address
- Framing
- اكتشاف الأخطاء داخل الشبكة المحلية

الجهاز الذي يعمل هنا:

> Switch

---

## Layer 1 - Physical

هي الطبقة الخاصة بالوسيط الفيزيائي.

مثل:

- الكابلات
- الإشارات الكهربائية
- الفايبر
- الواي فاي

وهي تنقل الـ Bits فقط (0 و1).

---

# 4️⃣ رحلة البيانات

عند الإرسال:

```
Application
    ↓
Presentation
    ↓
Session
    ↓
Transport
    ↓
Network
    ↓
Data Link
    ↓
Physical
```

وعند الاستقبال يحدث العكس.

---

# 5️⃣ أسماء البيانات في كل Layer (PDU)

|Layer|اسم البيانات|
|---|---|
|Application / Presentation / Session|Data|
|Transport|Segment (TCP) / Datagram (UDP)|
|Network|Packet|
|Data Link|Frame|
|Physical|Bits|

---

# 6️⃣ العناوين المهمة

يوجد نوعان أساسيان:

### IP Address

- يعمل في Layer 3.
- يستخدم للوصول إلى أجهزة في شبكات مختلفة.

مثال:

```
192.168.1.10
```

---

### MAC Address

- يعمل في Layer 2.
- عنوان ثابت لكارت الشبكة.
- يستخدم داخل نفس الـ LAN.

---

# 7️⃣ الأجهزة وعلاقتها بالـ Layers

|الجهاز|يعمل في|
|---|---|
|Hub|Layer 1|
|Switch|Layer 2|
|Router|Layer 3|

---

# 8️⃣ Encapsulation

عند نزول البيانات من Layer 7 إلى Layer 1، كل Layer تضيف Header خاص بها.

```
Data
↓
Segment
↓
Packet
↓
Frame
↓
Bits
```

---

# 9️⃣ Decapsulation

عند وصول البيانات للطرف الآخر:

كل Layer تزيل الـ Header الخاص بها حتى تصل البيانات للتطبيق.

---

# 🔟 أهم نقاط ركز عليها

✅ معنى Protocol.

✅ أسماء طبقات الـ OSI بالترتيب.

✅ وظيفة كل Layer.

✅ الفرق بين:

- IP Address
- MAC Address

✅ الأجهزة:

- Hub
- Switch
- Router

✅ أسماء الـ PDU:

- Data
- Segment
- Packet
- Frame
- Bits

✅ الفرق بين:

- Encapsulation
- Decapsulation

---

# 📝 ملخص للحفظ قبل الامتحان

```
OSI Layers

7- Application
6- Presentation
5- Session
4- Transport
3- Network
2- Data Link
1- Physical

PDU

Data
Segment
Packet
Frame
Bits

Devices

Hub      → Layer 1
Switch   → Layer 2
Router   → Layer 3

Addresses

MAC → Layer 2
IP  → Layer 3

Transport

TCP → Reliable
UDP → Faster

Network

IP + Routing

Data Link

MAC + Frame

Physical

Bits + Cable
```