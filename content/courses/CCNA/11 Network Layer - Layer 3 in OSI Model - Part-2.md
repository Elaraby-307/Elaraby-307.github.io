---
order: 10
---


# محاضرة Network Layer — IPv6 & Routing

## أولًا: IPv6 Address

### 1. ما هو IPv6؟

الـ **IPv6 (Internet Protocol Version 6)** هو الإصدار السادس من بروتوكول الـ IP، وتم تطويره بشكل أساسي للتغلب على المشاكل الموجودة في IPv4، وأهمها مشكلة **نفاد عناوين IP**.

* IPv4 يستخدم عناوين بحجم **32 bits**.
* IPv6 يستخدم عناوين بحجم **128 bits**.
* وبالتالي مساحة العناوين في IPv6 أكبر بكثير جدًا من IPv4.

الـ IPv6 يتم كتابته باستخدام **Hexadecimal** بدلًا من Decimal مثل IPv4.

---

# 2. شكل IPv6 Address

عنوان IPv6 يتكون من:

* **8 Groups**
* كل Group حجمه **16 bits**
* كل Group يتم تمثيله بـ **4 Hexadecimal digits**

وبالتالي:

**8 × 16 = 128 bits**

مثال على IPv6 Address:

```text
2001:0DB8:0000:0000:0000:0000:0000:0001
```

لاحظ أن الـ Groups يتم الفصل بينها باستخدام:

```text
:
```

---

# 3. اختصار IPv6 Address

يوجد **3 قواعد أساسية** لاختصار IPv6.

## القاعدة الأولى: حذف الـ Leading Zeros

يمكن حذف الأصفار الموجودة في بداية كل Group.

مثال:

```text
0DB8
```

تصبح:

```text
DB8
```

ومثال:

```text
0001
```

تصبح:

```text
1
```

لكن لا نحذف الأصفار الموجودة في المنتصف أو النهاية.

---

## القاعدة الثانية: استبدال مجموعة الأصفار

إذا كان Group يحتوي بالكامل على أصفار:

```text
0000
```

يمكن كتابته:

```text
0
```

مثال:

```text
2001:0DB8:0000:0001
```

يمكن أن تصبح:

```text
2001:DB8:0:1
```

---

## القاعدة الثالثة: استخدام Double Colon `::`

إذا كان لدينا مجموعة متتالية من Groups التي تحتوي على أصفار، يمكن استبدالها بـ:

```text
::
```

مثال:

```text
2001:DB8:0:0:0:0:0:1
```

يمكن اختصارها إلى:

```text
2001:DB8::1
```

### مهم جدًا:

الـ `::` يمكن استخدامها **مرة واحدة فقط** داخل IPv6 Address.

لا يصح كتابة:

```text
2001::1::5
```

لأن الجهاز لن يستطيع معرفة عدد الـ Zero Groups الموجودة في كل مكان.

---

# 4. لماذا ظهر IPv6؟

كان IPv4 يعاني من عدة مشاكل.

## أول مشكلة: IPv4 Address Depletion

المقصود بـ **Depletion** هو استنفاد عناوين IPv4.

IPv4 يحتوي على مساحة عناوين محدودة بسبب استخدام:

```text
32 bits
```

ومع زيادة عدد الأجهزة المتصلة بالإنترنت أصبحت عناوين IPv4 غير كافية.

---

# 5. مشكلة End-to-End Connectivity

من المشاكل الأخرى المرتبطة بـ IPv4 مشكلة **End-to-End Connectivity**.

ولحل مشكلة نقص الـ IP Addresses تم استخدام تقنيات مثل:

### NAT — Network Address Translation

الـ NAT يسمح لعدد من الأجهزة داخل شبكة خاصة باستخدام عدد محدود من الـ Public IP Addresses.

لكن استخدام NAT يؤدي إلى زيادة التعقيد في الشبكات وعمليات الـ Configuration.

أما IPv6 فيوفر مساحة عناوين ضخمة جدًا، وبالتالي يقل الاحتياج إلى NAT.

---

# 6. لماذا لم ينتشر IPv6 مباشرة؟

الانتقال من IPv4 إلى IPv6 يسمى:

**Migration**

وهذه العملية ليست سهلة؛ لأن العالم كان يعتمد بالفعل على IPv4.

فلكي يتم الانتقال إلى IPv6 يجب أن تكون الأجهزة وأنظمة التشغيل والـ Routers والـ Network Devices قادرة على دعمه.

لذلك ما زال من المهم أن يكون مهندس الشبكات قادرًا على التعامل مع:

* IPv4
* IPv6

لأن الاثنين يتم استخدامهما في الشبكات.

---

# IPv6 Header

## 7. حجم IPv6 Header

من أهم الاختلافات بين IPv4 وIPv6:

| IPv4                            | IPv6                                        |
| ------------------------------- | ------------------------------------------- |
| Header حجمه الأساسي 20 Bytes    | Header حجمه ثابت 40 Bytes                   |
| يحتوي على Fields أكثر           | أبسط من حيث الـ Fields                      |
| Fragmentation موجود داخل Header | Fragmentation يتم باستخدام Extension Header |
| Header Checksum موجود           | Header Checksum غير موجود                   |

رغم أن IPv6 Header أكبر من IPv4 Header، إلا أن تصميمه **أبسط**.

---

# 8. Fields التي تم حذفها من IPv6 Header

تم إزالة بعض الـ Fields التي كانت موجودة داخل IPv4 Header، مثل:

* Flags
* Fragment Offset
* Header Checksum

والفكرة هي عدم وضع معلومات داخل الـ Main Header إلا إذا كانت مطلوبة.

إذا احتجنا وظيفة معينة، يمكن إضافة **Extension Header**.

---

# 9. أهم IPv6 Header Fields

## Version

يوضح إصدار الـ IP المستخدم.

في IPv6 تكون القيمة:

```text
6
```

---

## Traffic Class

يُستخدم للتعامل مع تصنيف الـ Traffic والمساعدة في تطبيق سياسات مثل:

**Quality of Service (QoS)**

---

## Flow Label

يستخدم لتحديد الـ Flow أو مجموعة من الـ Packets التي تنتمي إلى نفس الـ Traffic Flow.

---

## Payload Length

يوضح حجم الـ Payload الموجود بعد الـ IPv6 Header.

---

## Next Header

يشير إلى الـ Header أو البروتوكول التالي.

مثل:

* TCP
* UDP
* ICMPv6

---

## Hop Limit

يقابل تقريبًا الـ **TTL** الموجود في IPv4.

وظيفته تحديد عدد الـ Hops التي يمكن أن تمر بها الـ Packet.

كل Router تمر عليه الـ Packet يقلل قيمة Hop Limit.

---

# 10. Extension Headers

بدلًا من وضع كل الوظائف داخل الـ Main Header، يمكن استخدام:

**IPv6 Extension Headers**

وهي Headers إضافية يتم وضعها عند الحاجة.

ومن أمثلتها:

* Fragmentation
* Security
* Mobility Support

وبالتالي IPv6 يحافظ على Main Header أبسط، ويتم إضافة الوظائف الإضافية فقط عندما تكون مطلوبة.

---

# 11. Fragmentation في IPv6

في IPv4 كان يمكن التعامل مع Fragmentation من خلال الـ Main Header.

أما في IPv6، إذا احتجنا إلى Fragmentation يتم استخدام:

**Fragment Extension Header**

أي أن الـ Fragmentation أصبحت وظيفة إضافية وليست جزءًا أساسيًا من الـ Main Header.

---

# IPv6 وPacket Analysis

عند استخدام Wireshark لمشاهدة Packet تعمل بـ IPv6، سنجد في الـ IPv6 Header معلومات مثل:

```text
Version = 6
Traffic Class
Flow Label
Payload Length
Next Header
Hop Limit
Source Address
Destination Address
```

والـ IPv6 Header الأساسي حجمه:

```text
40 Bytes
```

---

# Routing على جهاز الكمبيوتر

الـ Computer عندما يريد إرسال Packet لديه عدة احتمالات:

1. يتحدث مع نفسه.
2. يتحدث مع جهاز داخل نفس الشبكة.
3. يتحدث مع جهاز خارج الشبكة.

---

# 12. التواصل مع النفس — Loopback

إذا كان الجهاز يريد إرسال Traffic إلى نفسه، يستخدم:

### IPv4

```text
127.0.0.1
```

### IPv6

يستخدم عنوان الـ IPv6 Loopback:

```text
::1
```

الـ Loopback يعني أن الـ Traffic لا يحتاج إلى الخروج من الجهاز أصلًا.

---

# 13. التواصل مع جهاز داخل نفس الشبكة

إذا كان الـ Destination موجودًا داخل نفس الشبكة، يستطيع الجهاز إرسال الـ Traffic مباشرة داخل الـ Local Network.

مثلًا:

```text
Source:      192.168.10.10
Destination: 192.168.10.200
```

إذا كان الجهاز `192.168.10.200` موجودًا في نفس الشبكة، فلا يحتاج الجهاز إلى إرسال الـ Packet إلى الـ Default Gateway لكي يصل إليه.

---

# 14. التواصل مع جهاز خارج الشبكة

إذا كان الـ Destination موجودًا خارج الـ Local Network، يقوم الجهاز بإرسال الـ Traffic إلى:

**Default Gateway**

والـ Default Gateway غالبًا يكون Router.

الـ Router هو الجهاز المسؤول عن ربط الشبكة الداخلية بشبكات أخرى.

---

# 15. ما هو الـ Default Gateway؟

افترض أن لدينا Router لديه:

```text
10.0.0.1
```

متصل بشبكة داخلية.

إذا كان جهاز الكمبيوتر موجودًا في هذه الشبكة ويريد الوصول إلى شبكة خارجية، فإنه يرسل الـ Traffic إلى:

```text
10.0.0.1
```

إذن:

**Default Gateway = عنوان الـ Router الموجود في نفس شبكة الجهاز والذي يستخدمه الجهاز للخروج إلى الشبكات الأخرى.**

---

# Routing Table

## 16. كيف يعرف الكمبيوتر أين يرسل الـ Packet؟

كل Computer لديه **Routing Table**.

الـ Routing Table تحتوي على معلومات تساعد الجهاز في تحديد:

* هل الـ Destination موجود على نفس الجهاز؟
* هل هو موجود في نفس الشبكة؟
* هل يجب إرسال الـ Packet إلى الـ Gateway؟
* كيف يصل إلى الشبكات المختلفة؟

يمكن عرض الـ Routing Table في Windows باستخدام:

```text
route print
```

أو:

```text
netstat -r
```

---

# 17. Routing Tables الموجودة على الكمبيوتر

الجهاز يمكن أن يحتوي على معلومات Routing تخص:

### IPv4 Routing Table

تحدد كيفية الوصول إلى شبكات IPv4.

### IPv6 Routing Table

تحدد كيفية الوصول إلى شبكات IPv6.

بالإضافة إلى معلومات مرتبطة بالـ Network Interfaces والـ MAC Addresses.

---

# Network Layer

## 18. وظائف الـ Network Layer

الـ Network Layer لها وظيفتان أساسيتان تم شرحهما في المحاضرة:

### أولًا: Routed Protocol

مثل:

* IPv4
* IPv6

وظيفته تجهيز الـ Packet ووضع:

```text
Source IP
Destination IP
```

ثم إرسال الـ Packet إلى الـ Data Link Layer.

---

### ثانيًا: Routing Protocol

مثل:

* OSPF
* EIGRP
* RIP
* IS-IS

وظيفته مساعدة الـ Routers على تبادل معلومات الشبكات واختيار أفضل مسار للوصول إلى الـ Destination.

---

# Routing

## 19. ما معنى Routing؟

الـ **Routing** هو عملية اختيار المسار المناسب الذي ستسلكه الـ Packet للوصول إلى الـ Destination.

الـ Router يستقبل Packet، وينظر إلى:

```text
Destination IP
```

ثم يبحث داخل:

**Routing Table**

ليحدد أين يرسل الـ Packet بعد ذلك.

---

# 20. Routing Table في الـ Router

هناك فرق مهم جدًا بين:

### Switch

الـ Switch لديه:

**MAC Address Table**

وتحتوي على معلومات عن الـ MAC Addresses والمنافذ المرتبطة بها.

### Router

الـ Router لديه:

**Routing Table**

وتحتوي أساسًا على معلومات عن:

**Networks**

وليس MAC Addresses الخاصة بكل الأجهزة الموجودة في الشبكة.

---

# 21. كيف يتعلم الـ Router الشبكات؟

يمكن بناء الـ Routing Table باستخدام:

### Static Routing

المهندس يقوم بإضافة الـ Routes يدويًا.

أو:

### Dynamic Routing

يتم استخدام Routing Protocol مثل:

* OSPF
* EIGRP
* RIP

والـ Routers تتبادل معلومات الشبكات فيما بينها.

---

# 22. مكونات Routing Table الأساسية

وفقًا للمحاضرة، يمكن تقسيم الـ Routes الموجودة في الـ Routing Table إلى ثلاث مجموعات أساسية:

## 1. Directly Connected Networks

وهي الشبكات المتصلة مباشرة بالـ Router.

يتم تعلمها تلقائيًا عندما نقوم بإعداد IP Address على Interface وتشغيل الـ Interface.

---

## 2. Remote Networks

وهي الشبكات الموجودة بعيدًا عن الـ Router.

لكي يعرفها الـ Router، يجب أن يتعلمها إما عن طريق:

* Static Route
* Dynamic Routing Protocol

---

## 3. Default Route

وهي المسار الذي يستخدمه الـ Router عندما لا يجد Route أكثر تحديدًا للـ Destination.

بمعنى:

> "إذا لم أجد Route مناسبًا، أرسل الـ Traffic من هنا."

---

# 23. Directly Connected Route

عندما نقوم بإعطاء Interface عنوان IP وتشغيله، يقوم الـ Router بإضافة الشبكة المتصلة به إلى Routing Table.

مثلًا:

```text
interface g0/0
ip address 192.168.10.1 255.255.255.0
no shutdown
```

سيعرف الـ Router أن الشبكة:

```text
192.168.10.0/24
```

متصلة مباشرة به.

وفي Routing Table تظهر غالبًا بالرمز:

```text
C
```

والـ C تعني:

**Connected**

---

# 24. Local Route

عندما نضع IP Address على Interface، يظهر أيضًا Route خاص بعنوان الـ Interface نفسه.

ويظهر بالرمز:

```text
L
```

أي:

**Local**

مثلًا إذا كان Interface لديه:

```text
192.168.10.1
```

فيمكن أن يظهر:

```text
L 192.168.10.1/32
```

وهذا يمثل عنوان الـ Interface نفسه.

---

# Static Routing

## 25. ما هو Static Routing؟

في الـ Static Routing، يقوم Network Engineer بإضافة الـ Route يدويًا.

يتم استخدام الأمر:

```text
ip route
```

الصيغة العامة:

```text
ip route destination-network subnet-mask next-hop
```

مثال:

```text
ip route 10.1.2.0 255.255.255.0 209.165.200.2
```

معنى الأمر:

> للوصول إلى شبكة `10.1.2.0/24`، أرسل الـ Traffic إلى الـ Next Hop الذي عنوانه `209.165.200.2`.

---

# 26. Next-Hop Address

الـ **Next Hop** هو عنوان الـ IP الخاص بالـ Router التالي الذي سيتم إرسال الـ Packet إليه.

مثلًا:

```text
209.165.200.2
```

إذا كان هذا هو عنوان Router 2، فيمكن لـ Router 1 استخدامه للوصول إلى الشبكات الموجودة خلف Router 2.

---

# 27. Static Route باستخدام Exit Interface

يمكن أيضًا تحديد الـ Exit Interface بدلًا من Next-Hop IP.

مثلًا:

```text
ip route 10.1.2.0 255.255.255.0 g0/1
```

وهنا نقول للـ Router:

> للوصول إلى الشبكة `10.1.2.0/24`، أخرج من Interface `g0/1`.

إذن يمكن أن يكون الـ Static Route باستخدام:

* Next-Hop Address
* Exit Interface

---

# 28. كيف يظهر Static Route؟

عند استخدام:

```text
show ip route
```

يظهر الـ Static Route بالرمز:

```text
S
```

أي:

**Static**

---

# Dynamic Routing

## 29. ما هو Dynamic Routing؟

في الـ Dynamic Routing لا يحتاج الـ Network Engineer إلى إدخال كل Remote Network يدويًا.

بدلًا من ذلك يتم تشغيل Routing Protocol مثل:

```text
OSPF
EIGRP
RIP
```

والـ Routers تتبادل معلومات الـ Networks فيما بينها.

---

# 30. OSPF

إذا ظهر في Routing Table رمز:

```text
O
```

فهذا يعني أن الـ Route تم تعلمه عن طريق:

**OSPF**

أي أن الشبكة Remote Network وتم تعلمها بشكل Dynamic.

---

# 31. Default Route

الـ Default Route يستخدم عندما لا يوجد Route أكثر تحديدًا يطابق الـ Destination.

الصيغة:

```text
ip route 0.0.0.0 0.0.0.0 next-hop
```

مثل:

```text
ip route 0.0.0.0 0.0.0.0 209.165.200.2
```

معناه:

> أي شبكة لا أعرف طريقًا محددًا إليها، أرسل الـ Traffic إلى `209.165.200.2`.

---

# 32. رمز Default Route

عند عرض Routing Table:

```text
show ip route
```

قد يظهر Default Route بالشكل:

```text
S*
```

حيث:

* `S` = Static
* `*` = Candidate Default Route

---

# 33. أمر عرض Routing Table

على Cisco Router نستخدم:

```text
show ip route
```

وهو من أهم الأوامر لفهم كيفية توجيه الـ Router للـ Packets.

---

# أهم الرموز في Routing Table

| الرمز | المعنى                           |
| ----- | -------------------------------- |
| C     | Connected                        |
| L     | Local                            |
| S     | Static                           |
| O     | OSPF                             |
| S*    | Static Default Route             |
| *     | يشير إلى Candidate Default Route |

---

# مثال عملي على شبكة

افترض أن لدينا:

```text
PC1 ---- Router1 ---- Router2 ---- Internet
```

والشبكات:

```text
192.168.10.0/24
```

بين PC1 وRouter1.

والشبكة:

```text
209.165.200.0/24
```

بين Router1 وRouter2.

والشبكة:

```text
10.1.2.0/24
```

موجودة خلف Router2.

---

# 34. إعداد Router 1

واجهة الشبكة الداخلية:

```text
192.168.10.1
```

والواجهة المتجهة إلى Router2:

```text
209.165.200.1
```

بعد تشغيل الـ Interfaces باستخدام:

```text
no shutdown
```

سيظهر في Routing Table:

```text
C 192.168.10.0/24
C 209.165.200.0/24
```

---

# 35. إعداد Router 2

Router2 لديه:

```text
209.165.200.2
```

على الرابط مع Router1.

ولديه شبكة أخرى:

```text
10.1.2.0/24
```

وبالتالي Router2 يعرف الشبكات المتصلة به.

---

# 36. جعل Router1 يصل إلى شبكة Router2

Router1 لا يعرف تلقائيًا الشبكة:

```text
10.1.2.0/24
```

لأنها Remote Network بالنسبة له.

إذا كنا نستخدم Static Routing، نكتب:

```text
ip route 10.1.2.0 255.255.255.0 209.165.200.2
```

الآن Router1 يعرف:

> للوصول إلى `10.1.2.0/24` أرسل الـ Packet إلى Router2.

وسيظهر الـ Route في Routing Table بالرمز:

```text
S
```

---

# 37. جعل Router1 يصل إلى الإنترنت

إذا أردنا أن Router1 يرسل أي Traffic غير معروف إلى Router2، نستخدم Default Route:

```text
ip route 0.0.0.0 0.0.0.0 209.165.200.2
```

وبالتالي:

```text
Unknown Destination
        ↓
Default Route
        ↓
209.165.200.2
        ↓
Router2
```

---

# 38. Router2 يحتاج أيضًا إلى Routes للعودة

هذه نقطة مهمة جدًا.

لو PC1 أرسل Packet إلى جهاز موجود خلف Router2، فالـ Packet ستذهب:

```text
PC1
 ↓
Router1
 ↓
Router2
 ↓
Destination
```

لكن الـ Destination عندما يرد، يجب أن يعرف أيضًا كيف يعود إلى شبكة PC1.

لذلك يجب أن يعرف Router2 الطريق إلى:

```text
192.168.10.0/24
```

مثلًا باستخدام:

```text
ip route 192.168.10.0 255.255.255.0 209.165.200.1
```

وهكذا يصبح هناك **Return Path**.

---

# 39. أهم فكرة في الـ Routing

لكي ينجح الاتصال بين جهازين، لا يكفي أن يعرف Router واحد الطريق.

يجب أن يكون هناك طريق مناسب في **الاتجاهين**:

```text
Source
  ↓
Router
  ↓
Destination

Destination
  ↓
Router
  ↓
Source
```

أي أن وجود Route للذهاب فقط لا يعني بالضرورة أن الـ Ping أو الاتصال سينجح.

---

# 40. Loopback Interface

في المحاضرة تم استخدام:

```text
interface loopback 0
```

وهي Interface افتراضية/منطقية وليست Physical Interface عادية.

يمكن إعطاؤها IP Address واستخدامها في تجارب الـ Routing.

مثلًا:

```text
interface loopback 0
ip address 40.0.0.1 255.0.0.0
```

فتصبح لدينا شبكة يمكن استخدامها كشبكة بعيدة لاختبار الـ Routing.

---

# 41. مثال على Routing Table

بعد إعداد الشبكة يمكن أن نجد شيئًا مشابهًا:

```text
C    192.168.10.0/24
C    209.165.200.0/24
S    10.1.2.0/24
S*   0.0.0.0/0
```

وهذا يعني:

* `192.168.10.0/24` → Directly Connected
* `209.165.200.0/24` → Directly Connected
* `10.1.2.0/24` → Static Route
* `0.0.0.0/0` → Default Route

---

# الخلاصة النهائية للمحاضرة

## IPv6

* IPv6 يستخدم **128 bits**.
* يتكون من **8 Groups**.
* كل Group = **16 bits**.
* يستخدم Hexadecimal.
* يمكن اختصار الـ IPv6 باستخدام:

  1. حذف Leading Zeros.
  2. تحويل `0000` إلى `0`.
  3. استخدام `::` مع مجموعة متتالية من الـ Zero Groups.
* لا يمكن استخدام `::` أكثر من مرة في نفس العنوان.
* IPv6 يوفر مساحة IP Addresses ضخمة.
* يقلل الحاجة إلى NAT.
* الـ IPv6 Header حجمه **40 Bytes**.
* الـ IPv6 Header أبسط من IPv4 Header.
* بعض الوظائف مثل Fragmentation يتم التعامل معها باستخدام Extension Headers.
* `Hop Limit` يقابل `TTL` في IPv4.
* `Next Header` يحدد البروتوكول أو الـ Header التالي.

## Network Layer

لها وظيفتان أساسيتان:

### Routed Protocol

مثل:

```text
IPv4
IPv6
```

وهو المسؤول عن الـ Packets وعناوين:

```text
Source IP
Destination IP
```

### Routing Protocol

مثل:

```text
OSPF
EIGRP
RIP
IS-IS
```

وهو يساعد الـ Routers في معرفة الشبكات واختيار المسارات.

---

# Routing Table

الـ Routing Table تحتوي بشكل أساسي على:

1. **Directly Connected Networks**
2. **Remote Networks**
3. **Default Route**

### أهم الرموز:

```text
C  → Connected
L  → Local
S  → Static
O  → OSPF
S* → Static Default Route
```

### أهم الأوامر:

على Windows:

```text
route print
netstat -r
```

على Cisco:

```text
show ip route
```

إضافة Static Route:

```text
ip route network subnet-mask next-hop
```

إضافة Default Route:

```text
ip route 0.0.0.0 0.0.0.0 next-hop
```

والفكرة الأساسية التي يجب أن تثبت هي:

**الـ Router يستقبل الـ Packet → ينظر إلى Destination IP → يبحث في Routing Table → يحدد أفضل Route → يرسل الـ Packet في الاتجاه المناسب.**
