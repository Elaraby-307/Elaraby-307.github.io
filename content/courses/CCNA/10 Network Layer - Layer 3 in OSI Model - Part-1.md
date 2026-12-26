---
order: 9
---


# Network Layer — Lecture Notes

## 1. مقدمة عن الـ Network Layer

إحنا مستمرين في دراسة الـ **OSI Layers**.

اتكلمنا قبل كده عن:

* Physical Layer — Layer 1
* Data Link Layer — Layer 2

والنهارده هنبدأ نتكلم عن:

# Network Layer — Layer 3

الـ Network Layer لها أكثر من وظيفة، لكن عندنا **وظيفتان أساسيتان** مهمتان جدًا:

1. **IP Protocol / Logical Addressing**
2. **Routing**

والـ Routing هنأخده بتفصيل كبير لأنه جزء أساسي من شغل الـ Network Layer.

---

# 2. أهم وظائف الـ Network Layer

الـ Network Layer مسؤولة بشكل أساسي عن أربع وظائف:

### 1. Logical Addressing

وضع:

* Source IP Address
* Destination IP Address

### 2. Encapsulation / De-encapsulation

تقوم بإضافة الـ IP Header إلى الـ Segment لكي يتحول إلى:

**Packet**

وعند الاستقبال يتم إزالة الـ Header للوصول إلى الـ Segment الموجود بداخله.

### 3. Routing

اختيار أفضل مسار يمكن أن تسلكه الـ Packet للوصول إلى الـ Destination.

### 4. التعامل مع الـ Packets

الـ Network Layer تتعامل مع الـ Packet باعتبارها وحدة البيانات الخاصة بالـ Layer 3.

---

# 3. IP Protocol

الوظائف المتعلقة بالـ Logical Addressing والـ Packet يتم تنفيذها باستخدام:

# IP Protocol

والـ IP له إصدارات، وأهمها:

* IPv4
* IPv6

أما **IPv5** فلم يتم استخدامه كإصدار IP عادي كما حدث مع IPv4 وIPv6.

إذن الإصدارات التي نتعامل معها عمليًا هي:

```text
IPv4
IPv6
```

---

# 4. من يضع معايير الـ Protocols؟

الـ Protocols يتم تطويرها ووضع الـ Standards الخاصة بها من خلال جهات متخصصة مثل:

**IETF — Internet Engineering Task Force**

وهي من الجهات المهمة في وضع وتطوير معايير الإنترنت والبروتوكولات.

---

# 5. Routed Protocol vs Routing Protocol

دي من أهم النقاط في المحاضرة.

لازم نفرق جيدًا بين:

### Routed Protocol

و:

### Routing Protocol

---

## Routed Protocol

الـ **Routed Protocol** هو البروتوكول المسؤول عن نقل الـ Data على مستوى الـ Network Layer، وتكوين الـ Packet ووضع معلومات الـ IP داخلها.

أشهر مثال:

# IP

مثل:

* IPv4
* IPv6

الـ IP يقوم بإنشاء الـ Packet وإضافة:

```text
Source IP Address
Destination IP Address
```

---

# 6. Routing Protocol

أما الـ **Routing Protocol** فهو المسؤول عن مساعدة الـ Router في تحديد أفضل مسار للـ Packet.

أمثلة:

* OSPF
* EIGRP
* RIP
* IS-IS
* BGP
* IGRP

وظيفة الـ Routing Protocol هي مساعدة الـ Routers على معرفة الشبكات واختيار المسار المناسب للوصول إليها.

---

# 7. أمثلة على Routing Protocols

## OSPF

من البروتوكولات المهمة جدًا، وفي مستوى CCNA يتم التعرف عليه في صورة بسيطة مثل:

**Single Area OSPF**

وفي المستويات المتقدمة يتم دراسة تفاصيل أكثر عنه.

---

## EIGRP

من الـ Routing Protocols التي يمكن دراستها في مستويات متقدمة.

---

## RIP

Routing Information Protocol.

وهو من البروتوكولات المعروفة في دراسة الـ Routing.

---

## BGP

من أهم البروتوكولات المستخدمة في الـ Internet والـ Inter-Domain Routing.

---

## IS-IS

من بروتوكولات الـ Routing المتقدمة، ويتم التعرض له في مستويات متقدمة جدًا من دراسة الشبكات.

---

# 8. الفرق الأساسي

احفظ الفرق ده:

### Routed Protocol

يحدد **ماذا سيتم إرساله وكيف يتم تكوين الـ Packet**.

مثال:

```text
IP
```

### Routing Protocol

يساعد في تحديد:

**أين سيتم إرسال الـ Packet؟**

أمثلة:

```text
OSPF
EIGRP
RIP
BGP
IS-IS
```

بالتالي:

> **Routed Protocol = يحمل الـ Data**

> **Routing Protocol = يحدد الـ Route**

---

# 9. تكوين الـ IP Packet

الـ Data القادمة من الـ Upper Layers تمر إلى الـ Network Layer.

مثلًا:

```text
Application Data
       ↓
Transport Layer
       ↓
Segment
       ↓
Network Layer
       ↓
IP Header + Segment
       ↓
Packet
```

إذن:

**Segment + IP Header = IP Packet**

---

# 10. الـ Source IP والـ Destination IP

عندما يقوم الـ IP Protocol بإنشاء الـ Packet، يضع:

### Source IP

عنوان الجهاز الذي قام بإرسال الـ Packet.

### Destination IP

عنوان الجهاز النهائي الذي يريد الـ Sender الوصول إليه.

---

# 11. هل الـ IP Addresses تتغير أثناء الرحلة؟

دي نقطة مهمة جدًا.

لو عندنا:

```text
PC A → Router 1 → Router 2 → Router 3 → PC B
```

فالـ:

```text
Source IP
Destination IP
```

يظلان كما هما أثناء الرحلة من الـ Source إلى الـ Destination.

مثلًا:

```text
Source IP      = 192.168.1.10
Destination IP = 8.8.8.8
```

تظل هذه العناوين موجودة في الـ Packet أثناء انتقالها عبر الـ Routers.

---

# 12. ماذا يتغير في الـ Routers؟

الذي يتغير من Router إلى Router هو بشكل أساسي معلومات الـ **Data Link Layer**، وخصوصًا الـ MAC Addresses في كل Hop.

مثال:

```text
PC → Router 1
```

الـ Destination MAC هنا يكون MAC الخاص بالـ Next Hop.

ثم:

```text
Router 1 → Router 2
```

يتم تكوين Frame جديدة مناسبة للـ Link الجديد.

إذن:

### IP Address

يمثل الـ End-to-End communication.

### MAC Address

يستخدم في الـ Local Link / Hop-by-Hop communication.

---

# خصائص الـ IP Protocol

من أهم خصائص الـ IP Protocol:

1. Connectionless
2. Best Effort
3. Connection-Oriented? / No sequencing
4. Media Independent

وسنشرح كل واحدة.

---

# 13. Connectionless

الـ IP Protocol يعتبر:

# Connectionless Protocol

يعني الـ IP لا يقوم بإنشاء Connection أو Session قبل إرسال الـ Packet.

بمعنى أنه عندما يريد الجهاز إرسال Packet:

لا يقوم أولًا بعمل Connection مع الـ Destination ليقول:

> هل أنت موجود؟ هل تستطيع استقبال الـ Packet؟

ثم بعد ذلك يرسل.

لا.

الـ Packet يتم إرسالها مباشرة.

---

# 14. تشبيه الـ IP بالبريد

يمكن تشبيه الـ IP بالبريد.

لو أرسلت جوابًا لشخص:

هل البريد يعرف أن الشخص موجود في البيت لحظة وصول الرسالة؟

لا.

وهل البريد يحصل على Confirmation بأن الشخص استلم الرسالة؟

ليس بالضرورة.

نفس الفكرة في IP.

الـ IP يقوم بإرسال الـ Packet، لكنه لا يقوم بعمل Session مع الـ Destination قبل الإرسال.

---

# 15. هل الـ IP يعرف أن الـ Destination شغال؟

لا.

الـ IP Protocol نفسه لا يقوم بعمل Connection للتأكد من أن الـ Destination:

* يعمل
* متصل بالشبكة
* يستطيع استقبال البيانات

لذلك نستخدم Protocols أخرى لمساعدتنا في معرفة حالة الاتصال.

ومن أهمها:

# ICMP

---

# 16. ICMP

الـ **ICMP — Internet Control Message Protocol**

يُستخدم لأغراض مثل:

* Network diagnostics
* Error reporting
* اختبار إمكانية الوصول إلى جهاز آخر

وأشهر استخدام له هو:

# Ping

---

# 17. Ping

عندما تعمل:

```text
ping 8.8.8.8
```

يقوم الجهاز بإرسال:

**ICMP Echo Request**

إلى الجهاز الآخر.

إذا كان الطرف الآخر متاحًا ويستطيع الرد، يقوم بإرسال:

**ICMP Echo Reply**

وبالتالي نعرف أن هناك اتصالًا ناجحًا.

---

# 18. Best Effort

الخاصية الثانية:

# Best Effort

معنى Best Effort أن الـ IP سيبذل أفضل ما لديه لإرسال الـ Packet، لكنه **لا يضمن وصولها**.

مثال:

لدينا:

```text
Packet 1
Packet 2
Packet 3
```

أرسلنا الثلاثة.

وصل:

```text
Packet 1
Packet 3
```

لكن:

```text
Packet 2
```

تم إسقاطها في الطريق.

الـ IP نفسه لا يضمن لك أن Packet 2 وصلت.

---

# 19. هل IP يعيد إرسال الـ Packet؟

لا.

الـ IP Protocol نفسه لا يقوم بعمل Retransmission لضمان وصول الـ Packet.

لو احتجنا إلى Reliability وإعادة الإرسال، توجد Protocols أخرى مسؤولة عن ذلك.

مثل:

# TCP

فالـ TCP يستطيع التعامل مع موضوع:

* Acknowledgment
* Retransmission
* Reliability
* Ordering

بينما IP نفسه لا يقدم هذه الضمانات.

---

# 20. عدم وجود Sequencing في IP

الـ IP لا يقوم بترقيم الـ Packets بحيث يضمن ترتيب وصولها.

فلو أرسلنا:

```text
Packet 1
Packet 2
Packet 3
```

ليس هناك ضمان من IP وحده أن تصل بنفس الترتيب.

قد تصل مثلًا:

```text
Packet 1
Packet 3
Packet 2
```

والـ IP لا يقوم بنفسه بحل مشكلة ترتيب الـ Data.

---

# 21. Media Independent

الخاصية الرابعة:

# Media Independent

الـ IP Protocol لا يهتم بنوع الـ Physical Media التي يتم نقل الـ Data من خلالها.

يمكن أن يكون الـ Link باستخدام:

* Ethernet
* Fiber Optic
* Wireless
* وغيرها

الـ IP يستطيع العمل فوق أنواع مختلفة من الـ Media.

---

# 22. لماذا IP Media Independent؟

لأن الـ IP موجود في:

**Network Layer**

بينما نوع الـ Physical Media يتم التعامل معه في Layers أخرى، خاصة:

* Data Link Layer
* Physical Layer

لذلك الـ IP لا يحتاج أن يعرف هل الـ Data يتم إرسالها باستخدام:

```text
Copper
Fiber
Wireless
```

---

# Fragmentation

## 23. ما هي Fragmentation؟

من المشاكل التي يمكن أن تحدث أثناء انتقال الـ Packet اختلاف أحجام الـ Frames أو الـ MTU بين الـ Links.

قد يكون لدينا Link يسمح بحجم Packet أكبر، ثم نصل إلى Link يسمح بحجم أصغر.

مثلًا:

```text
Link 1 → MTU = 1500
Link 2 → MTU = 500
```

لدينا Packet حجمها:

```text
1500 Bytes
```

لكن الـ Link التالي لا يستطيع إرسال Packet بهذا الحجم.

---

# 24. ماذا يحدث؟

في IPv4 يمكن أن يتم عمل:

# Fragmentation

أي تقسيم الـ Packet الكبيرة إلى عدة Fragments أصغر.

مثلًا:

```text
Original Packet
      ↓
Fragment 1
Fragment 2
Fragment 3
```

إذا كان الحجم المطلوب 500 Bytes، يمكن تقسيم الـ Data إلى عدة أجزاء.

---

# 25. Fragmentation vs Segmentation

لا تخلط بينهم.

### Segmentation

تحدث على مستوى:

**Transport Layer**

مثل تقسيم الـ Data إلى Segments.

### Fragmentation

تحدث على مستوى:

**Network Layer**

عندما تحتاج الـ Packet إلى أن يتم تقسيمها إلى أجزاء أصغر بسبب الـ MTU.

إذن:

```text
Transport Layer → Segmentation
Network Layer  → Fragmentation
```

---

# 26. كيف يتم معرفة الـ Fragments؟

في IPv4 توجد Fields تساعد في التعامل مع الـ Fragmentation، أهمها:

* Identification
* Flags
* Fragment Offset

---

# 27. Identification

الـ Identification يستخدم لتمييز الـ Fragments التي تنتمي إلى نفس الـ Original Packet.

مثلًا لو الـ Original Packet لها:

```text
Identification = 200
```

فكل الـ Fragments الناتجة عنها سيكون لديها نفس الـ Identification.

مثل:

```text
Fragment 1 → ID 200
Fragment 2 → ID 200
Fragment 3 → ID 200
```

وبذلك يستطيع الطرف المستقبل معرفة أن هذه الـ Fragments كانت في الأصل Packet واحدة.

---

# 28. Flags

في IPv4 يوجد:

### Reserved

ويجب أن تكون:

```text
0
```

### DF — Don't Fragment

تحدد هل يسمح بعمل Fragmentation أم لا.

### MF — More Fragments

توضح هل هناك Fragments أخرى بعد هذا الـ Fragment أم لا.

---

# 29. More Fragments Flag

إذا كان:

```text
MF = 1
```

فهذا يعني:

> يوجد Fragment آخر بعد هذا الـ Fragment.

أما إذا كان:

```text
MF = 0
```

فهذا يعني:

> لا يوجد Fragment آخر بعد هذا الـ Fragment.

---

# 30. مثال على Flags

لدينا 3 Fragments.

### Fragment 1

```text
Reserved = 0
DF       = 0
MF       = 1
```

معنى MF = 1:

هناك Fragment أخرى قادمة.

---

### Fragment 2

```text
Reserved = 0
DF       = 0
MF       = 1
```

أيضًا يوجد Fragment بعدها.

---

### Fragment 3

```text
Reserved = 0
DF       = 0
MF       = 0
```

لا توجد Fragments أخرى.

---

# 31. Fragment Offset

الـ Fragment Offset يحدد مكان الـ Fragment بالنسبة للـ Original Packet.

في المثال التوضيحي:

```text
Fragment 1 → يبدأ من Byte 0
Fragment 2 → يبدأ من Byte 500
Fragment 3 → يبدأ من Byte 1000
```

إذن الـ Fragment Offset يساعد في معرفة مكان كل Fragment داخل الـ Original Packet.

> ملاحظة: في IPv4 القيمة الفعلية للـ Fragment Offset تُعبّر بوحدات من 8 Bytes، لذلك المثال السابق للتوضيح فقط إذا كنا نتعامل مع بدايات البيانات بالأرقام المباشرة.

---

# IPv4 Packet

## 32. شكل IPv4 Packet

عندما يكون لدينا:

```text
Segment
```

يقوم IPv4 بإضافة:

# IPv4 Header

فتصبح:

```text
IPv4 Header + Segment = Packet
```

---

# 33. حجم IPv4 Header

الـ IPv4 Header الأساسي حجمه:

# 20 Bytes

ويمكن أن توجد:

# Options

وحجم الـ Options يمكن أن يصل إلى:

# 40 Bytes

وبالتالي الحد الأقصى للـ IPv4 Header:

```text
20 + 40 = 60 Bytes
```

---

# 34. مكونات الـ IPv4 Packet

بشكل مبسط:

```text
+----------------------+
|     IPv4 Header      |
+----------------------+
|       Options        |  ← Optional
+----------------------+
|       Payload        |
|      (Segment)       |
+----------------------+
```

---

# أهم IPv4 Header Fields

## 35. Version

يحدد إصدار الـ IP.

في IPv4:

```text
Version = 4
```

وتظهر في Binary:

```text
0100
```

---

# 36. IHL — Internet Header Length

الـ IHL يحدد حجم الـ IPv4 Header.

إذا لم توجد Options:

```text
IHL = 20 Bytes
```

وإذا وجدت Options يمكن أن يصل الـ Header إلى:

```text
60 Bytes
```

مهم جدًا:

الـ IHL في الـ Header نفسه لا يتم تخزينه كعدد Bytes مباشرة، بل بوحدات 32-bit words.

مثلًا:

```text
IHL = 5
```

يعني:

```text
5 × 4 = 20 Bytes
```

---

# 37. DS Field

الـ DS Field يستخدم في التعامل مع:

# Quality of Service — QoS

والـ QoS يسمح لنا بتمييز أنواع مختلفة من الـ Traffic وإعطاء بعضها Priority أعلى.

مثلًا يمكن أن نريد إعطاء:

```text
Voice Traffic
```

أولوية أعلى من Traffic عادي.

---

# 38. مثال على QoS

لدينا:

```text
IP Phone Traffic
Computer Traffic
```

يمكن إعطاء الـ Voice Traffic Priority أعلى لأن المكالمات حساسة للـ:

* Delay
* Jitter
* Packet Loss

بينما بعض أنواع الـ Data العادية يمكن أن تتحمل Delay أكبر.

إذن الـ DS Field يمكن استخدامه في تصنيف الـ Traffic وتطبيق سياسات QoS.

---

# 39. Total Length

الـ Total Length يعبّر عن الحجم الكلي للـ IPv4 Packet.

أي:

```text
Total Length =
IPv4 Header + Payload
```

والـ Payload هنا يمكن أن يحتوي على الـ Segment.

---

# 40. MTU

من المصطلحات المهمة:

# MTU — Maximum Transmission Unit

وهو الحد الأقصى لحجم الـ Packet التي يمكن إرسالها عبر Link معين بدون الحاجة إلى تقسيمها بسبب حجم الـ MTU.

---

# 41. العلاقة بين MSS وMTU

### MSS

يتعلق بحجم الـ **TCP Segment Payload**.

### MTU

يتعلق بحجم الـ Packet التي يمكن أن تمر عبر الـ Link.

### MRU

يشير إلى:

**Maximum Receive Unit**

أي أقصى حجم يمكن للواجهة أو الجهاز استقباله وفقًا للسياق المستخدم.

---

# 42. Identification + Flags + Fragment Offset

هذه الـ Fields الثلاثة مرتبطة بشكل كبير بعملية:

# IPv4 Fragmentation

### Identification

يحدد الـ Original Packet التي ينتمي إليها الـ Fragment.

### Flags

تحدد معلومات مثل:

* هل يمكن عمل Fragmentation؟
* هل توجد Fragments أخرى؟

### Fragment Offset

يحدد مكان الـ Fragment في الـ Original Packet.

---

# TTL

## 43. ما هو TTL؟

من أهم الـ Fields في IPv4 Header:

# TTL — Time To Live

رغم أن اسمه يشير إلى Time، إلا أنه عمليًا يستخدم كعداد لعدد الـ **Hops** التي يمكن للـ Packet أن تمر بها.

---

# 44. كيف يعمل TTL؟

عندما يرسل الجهاز Packet:

مثلاً:

```text
TTL = 255
```

تصل إلى أول Router.

الـ Router يقوم بتقليلها:

```text
255 → 254
```

ثم يرسلها إلى Router التالي.

في Router آخر:

```text
254 → 253
```

وهكذا.

كل Router يمثل:

# One Hop

---

# 45. لماذا نحتاج TTL؟

أهم سبب هو منع:

# Layer 3 Routing Loops

---

# 46. Routing Loop

تخيل أن لدينا:

```text
Router 1 → Router 2 → Router 3
       ↑             ↓
       ←------------- 
```

بسبب خطأ في الـ Routing، يمكن أن تستمر الـ Packet في الدوران:

```text
R1 → R2 → R3 → R1 → R2 → R3 → ...
```

لو لم يوجد TTL، يمكن أن تستمر الـ Packet في الدوران داخل الشبكة إلى أجل غير محدد.

---

# 47. كيف يمنع TTL الـ Loop؟

كل Router يقلل TTL بمقدار:

```text
1
```

حتى تصل إلى:

```text
TTL = 1
```

ثم يقوم Router آخر بمحاولة تقليلها.

عندما تنتهي قيمة TTL، يتم:

# Drop

للـ Packet.

وبالتالي لا تستمر الـ Packet في الـ Loop إلى ما لا نهاية.

---

# 48. ماذا يحدث عندما يصل TTL إلى الصفر؟

الـ Router يقوم بإسقاط الـ Packet.

ويرسل رسالة Error إلى الـ Sender باستخدام:

# ICMP

والـ Sender قد يرى رسالة مثل:

```text
TTL expired
```

وهذا يساعد في معرفة أن الـ Packet لم تصل إلى الـ Destination بسبب انتهاء الـ TTL.

---

# 49. TTL واستخدام Ping

عندما نقوم مثلًا بعمل:

```text
ping 8.8.8.8
```

نرسل ICMP Echo Requests.

الـ Reply يمكن أن يعرض قيمة TTL التي وصلت بها الرسالة.

مثلًا:

```text
Reply from 8.8.8.8:
    bytes=32
    time=49ms
    TTL=116
```

---

# 50. حساب عدد الـ Hops من TTL

إذا افترضنا أن الـ Destination بدأ بقيمة:

```text
TTL = 128
```

ووصلت إلينا بقيمة:

```text
TTL = 116
```

فالفرق:

```text
128 - 116 = 12
```

إذن يوجد تقريبًا:

```text
12 Hops
```

بيننا وبين الـ Destination، بافتراض أن الـ Initial TTL كان فعلًا 128.

---

# 51. قيم Initial TTL

القيمة الابتدائية للـ TTL تختلف حسب نظام التشغيل والجهاز.

من القيم الشائعة:

```text
32
64
128
255
```

لذلك لا نستطيع دائمًا معرفة الـ Initial TTL من الـ Reply إلا إذا كان لدينا أساس منطقي لتخمين القيمة الأصلية.

---

# 52. Protocol Field

يوجد في IPv4 Header Field يسمى:

# Protocol

وهو يحدد الـ Upper-Layer Protocol الذي يحمل الـ IP Packet بياناته.

أمثلة:

```text
TCP
UDP
ICMP
```

مثلًا إذا كانت القيمة تشير إلى ICMP، فهذا يعني أن الـ Payload يحتوي على ICMP Message.

---

# 53. مثال: Ping

عندما تعمل:

```text
ping 8.8.8.8
```

فالـ Ping يستخدم:

# ICMP

وبالتالي في IPv4 Header نجد:

```text
Protocol = ICMP
```

---

# 54. Header Checksum

في IPv4 يوجد:

# Header Checksum

وظيفته اكتشاف الأخطاء التي قد تؤثر على الـ IPv4 Header أثناء انتقاله.

الفكرة بشكل مبسط:

1. يتم حساب Checksum للـ Header.
2. يتم وضع النتيجة في Header Checksum Field.
3. عند الاستقبال يتم حساب القيمة مرة أخرى.
4. يتم مقارنتها بالقيمة الموجودة.

إذا كانت النتيجة متوافقة، فهذا يشير إلى أن الـ Header لم يتغير بطريقة تسبب خطأ في البيانات التي يغطيها الـ Checksum.

---

# 55. Source IP Address

هذا الـ Field يحتوي على:

# عنوان الجهاز الذي أرسل الـ Packet

مثال:

```text
192.168.1.10
```

---

# 56. Destination IP Address

هذا الـ Field يحتوي على:

# عنوان الـ Destination النهائي

مثال:

```text
8.8.8.8
```

---

# 57. ترتيب أهم Fields في IPv4 Header

يمكنك حفظ الـ Fields الأساسية بالشكل التالي:

```text
Version
IHL
DS Field
Total Length

Identification
Flags
Fragment Offset

TTL
Protocol
Header Checksum

Source IP Address
Destination IP Address

Options
```

---

# استخدام Wireshark

## 58. لماذا نستخدم Wireshark؟

لو عايز تفهم البروتوكولات بشكل عملي، فإن:

# Wireshark

من أهم الأدوات التي تساعدك.

بدل ما تدرس الـ Header بشكل نظري فقط، يمكنك التقاط Packets حقيقية ومشاهدة الـ Fields الموجودة داخلها.

---

# 59. مثال باستخدام Ping

يمكننا عمل:

```text
ping 8.8.8.8
```

ثم تشغيل Packet Capture في Wireshark.

بعد ذلك نستخدم Filter مناسب لعرض الـ ICMP Packets.

سنجد Packets مثل:

```text
ICMP Echo Request
ICMP Echo Reply
```

---

# 60. ماذا نرى في Wireshark؟

عند فتح الـ Packet يمكن أن نجد:

```text
Internet Protocol Version 4
```

وبداخلها:

```text
Version
Header Length
DS Field
Total Length
Identification
Flags
Fragment Offset
TTL
Protocol
Header Checksum
Source Address
Destination Address
```

---

# 61. مثال عملي على IPv4 Packet

لو الجهاز لديه:

```text
Source IP:
192.0.2.11
```

ويرسل إلى:

```text
Destination:
8.8.8.8
```

ففي الـ IPv4 Header نجد:

```text
Version = 4
```

أي:

```text
0100
```

---

# 62. Header Length في Wireshark

إذا لم توجد Options:

```text
Header Length = 20 Bytes
```

أي:

```text
IHL = 5
```

لأن:

```text
5 × 4 = 20 Bytes
```

---

# 63. Fragmentation في Packet عادية

إذا كانت الـ Packet لم يتم عمل Fragmentation لها، نجد عادة:

```text
DF = 0
MF = 0
Fragment Offset = 0
```

وفقًا للمثال المستخدم في المحاضرة.

أما إذا حدثت Fragmentation، تبدأ قيم:

* Identification
* Flags
* Fragment Offset

في لعب دور أساسي في إعادة تجميع الـ Fragments.

---

# 64. TTL في Wireshark

قد ترى مثلًا:

```text
TTL = 128
```

عند إرسال الـ Packet.

ومع انتقالها عبر الـ Routers، تقل القيمة:

```text
128
↓
127
↓
126
↓
125
...
```

حتى تصل إلى الـ Destination.

---

# 65. Protocol في Packet الـ Ping

عند استخدام:

```text
ping
```

فإن الـ Protocol يكون:

```text
ICMP
```

لأن الـ Ping يعتمد على ICMP.

---

# 66. Source وDestination في Packet

في المثال:

```text
Source      = 192.0.2.11
Destination = 8.8.8.8
```

معنى ذلك:

```text
192.0.2.11
     ↓
   Network
     ↓
8.8.8.8
```

والـ IP Addresses تمثل الـ Endpoints الخاصة بالاتصال.

---

# أهم نقاط المحاضرة للمذاكرة

## Network Layer

* Layer 3 من OSI.
* من أهم وظائفها:

  * Logical Addressing
  * Encapsulation/De-encapsulation
  * Routing
  * التعامل مع الـ Packets

---

## IP Protocol

الـ IP هو:

# Routed Protocol

ويتعامل مع:

* IPv4
* IPv6

ويضع:

```text
Source IP
Destination IP
```

داخل الـ Packet.

---

## Routing Protocol

مسؤول عن تحديد أفضل Route.

أمثلة:

```text
OSPF
EIGRP
RIP
BGP
IS-IS
```

---

## أهم خصائص IP

### 1. Connectionless

لا ينشئ Connection قبل إرسال الـ Packet.

### 2. Best Effort

لا يضمن وصول الـ Packet.

### 3. لا يضمن الـ Ordering أو Reliability بنفسه

لا يقوم IP وحده بضمان:

* ترتيب الـ Packets
* إعادة الإرسال
* Acknowledgment

### 4. Media Independent

يمكنه العمل فوق أنواع مختلفة من الـ Media.

---

# IPv4 Fragmentation

الـ Fragmentation تحدث عندما تكون الـ Packet أكبر من الـ MTU الخاص بالـ Link التالي.

أهم الـ Fields المرتبطة بها:

```text
Identification
Flags
Fragment Offset
```

---

# TTL

* يقل بمقدار 1 في كل Router.
* يمنع الـ Routing Loops من الاستمرار إلى ما لا نهاية.
* عندما ينتهي يتم Drop للـ Packet.
* يتم استخدام ICMP لإرسال رسالة خطأ إلى الـ Sender.

---

# IPv4 Header

الـ Header الأساسي:

```text
20 Bytes
```

والـ Options يمكن أن تضيف حتى:

```text
40 Bytes
```

وبالتالي:

```text
Maximum IPv4 Header = 60 Bytes
```

أهم الـ Fields:

```text
Version
IHL
DS Field
Total Length
Identification
Flags
Fragment Offset
TTL
Protocol
Header Checksum
Source IP
Destination IP
Options
```

---

# أهم فرق يجب ألا تنساه

```text
Routed Protocol
       ↓
IP
       ↓
Carries the Packet
```

بينما:

```text
Routing Protocol
       ↓
OSPF / EIGRP / RIP / BGP / IS-IS
       ↓
Helps choose the Route
```

وأيضًا:

```text
Segmentation → Transport Layer

Fragmentation → Network Layer
```

وأخيرًا:

```text
MAC Address → Hop-by-Hop

IP Address → Source-to-Destination
```

ودي من أهم الأفكار اللي لازم تكون فاهمها قبل ما تدخل في تفاصيل الـ Routing والـ Routing Table.
