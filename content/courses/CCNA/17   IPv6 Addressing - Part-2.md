---
order: 16
---



**ICMPv6**

في IPv4، كان ICMP بيُستخدم في:

- `ping`
- `traceroute`

وفي IPv6، ICMPv6 له استخدامات إضافية، ومن أهمها **Neighbor Discovery** وعمليات الـ Automatic Address Configuration.

عندنا 3 طرق أساسية لتكوين IPv6 Address بشكل تلقائي:

1. **SLAAC**
2. **SLAAC + Stateless DHCPv6**
3. **Stateful DHCPv6**

---

# 2. SLAAC

SLAAC اختصار لـ:

**Stateless Address Autoconfiguration**

ومعناها إن الجهاز يقدر يكوّن الـ IPv6 Address الخاص به بشكل تلقائي، من غير ما يكون عندنا DHCP Server مسؤول عن توزيع الـ IP Address نفسه.

الفكرة ببساطة:

الـ Router يكون عنده IPv6 Global Address، ومن خلال الـ Router Advertisement يعلن عن الـ Network Prefix للأجهزة الموجودة على الشبكة.

مثلاً لو الـ Router عنده:

`2001:DB8:ACAD:1::/64`

الجهاز يعرف من خلال الـ Router Advertisement أن الـ Network Prefix هو:

`2001:DB8:ACAD:1::/64`

إذن أول 64 bits أصبحوا معروفين.

المتبقي هو:

**Interface ID = 64 bits**

والجهاز يقوم بتكوين الـ Interface ID بنفسه.

---

# 3. Router Solicitation – RS

عندما يدخل جهاز IPv6 إلى الشبكة، يحتاج إلى معرفة معلومات عن الـ Router والـ Network Prefix.

لذلك الجهاز يرسل رسالة اسمها:

**Router Solicitation (RS)**

وهي رسالة من ICMPv6.

الفكرة:

**Host → Router Solicitation → Router**

في IPv4 كان عندنا Broadcast، لكن في IPv6:

> لا يوجد Broadcast.

IPv6 يعتمد على **Multicast** بدلًا من Broadcast.

لذلك الـ Router Solicitation يتم إرسالها باستخدام Multicast بحيث تصل إلى الـ Routers الموجودة على نفس الـ Link.

---

# 4. Router Advertisement – RA

بعد أن يستقبل الـ Router رسالة Router Solicitation، يقوم بإرسال:

**Router Advertisement (RA)**

الـ RA تحتوي على معلومات عن الشبكة، وأهم شيء بالنسبة لنا هو الـ **Network Prefix**.

مثلاً:

`2001:DB8:ACAD:1::/64`

الـ Router يقول للجهاز بشكل غير مباشر:

> أنت موجود في الشبكة `2001:DB8:ACAD:1::/64`.

وبالتالي الجهاز أصبح يعرف أول 64 bits من الـ IPv6 Address.

لكن ما زال يحتاج إلى:

**Interface ID**

وهو آخر 64 bits.

---

# 5. تكوين الـ Interface ID

بعد الحصول على الـ Network Prefix، الجهاز يحتاج إلى تكوين الـ Interface ID.

المحاضرة وضحت طريقتين:

### الطريقة الأولى: EUI-64

يتم تكوين الـ Interface ID اعتمادًا على الـ MAC Address.

### الطريقة الثانية: Random Generation

الجهاز يقوم بتكوين الـ Interface ID بشكل عشوائي.

الأنظمة الحديثة مثل Windows تستخدم الـ Random/Privacy-based Interface IDs، بينما أجهزة الشبكات مثل Routers يمكن أن تستخدم EUI-64.

---

# 6. EUI-64

الـ MAC Address حجمه:

**48 bits**

بينما الـ IPv6 Interface ID حجمه:

**64 bits**

إذن نحتاج إلى تحويل:

**48 bits → 64 bits**

وهذا هو دور **EUI-64**.

## خطوات EUI-64

نفترض أن الـ MAC Address هو:

`12:34:56:78:9A:BC`

### الخطوة الأولى: تقسيم الـ MAC إلى نصفين

```
12:34:56 | 78:9A:BC
```

### الخطوة الثانية: وضع FFFE في المنتصف

```
12:34:56:FF:FE:78:9A:BC
```

أصبح لدينا الآن 64 bits.

### الخطوة الثالثة: تعديل الـ U/L Bit

يتم عمل Flip للـ Universal/Local bit الموجود في أول Byte.

وبالتالي نحصل على الـ Interface ID النهائي.

إذن احفظ العملية بالشكل ده:

```
48-bit MAC
     ↓
Split into two halves
     ↓
Insert FFFE
     ↓
Flip U/L bit
     ↓
64-bit Interface ID
```

---

# 7. Random Interface ID

بدل استخدام الـ MAC Address، الجهاز ممكن يقوم بتكوين الـ Interface ID بشكل Random.

مثلاً:

```
2001:DB8:ACAD:1:xxxx:xxxx:xxxx:xxxx
```

الجزء الأخير يتم توليده بشكل عشوائي.

الميزة المهمة هنا هي الخصوصية، لأن الـ Interface ID لا يكون مرتبطًا مباشرة بالـ MAC Address الخاص بالجهاز.

ولهذا نجد في أنظمة Windows الحديثة Interface IDs تبدو Random بدل ما تكون ناتجة من MAC Address.

---

# 8. Duplicate Address Detection – DAD

بعد ما الجهاز يكوّن الـ IPv6 Address، لا يستخدمه مباشرة.

لازم الأول يتأكد:

> هل يوجد جهاز آخر يستخدم نفس الـ IPv6 Address؟

هذه العملية اسمها:

**Duplicate Address Detection (DAD)**

وهي جزء من IPv6 Neighbor Discovery.

الجهاز يرسل:

**Neighbor Solicitation (NS)**

ويستخدم Multicast Address خاص بالـ IPv6 Address الذي يريد اختباره.

إذا لم يحصل على رد، يعتبر أن الـ Address متاح ويمكن استخدامه.

أما إذا حصل على:

**Neighbor Advertisement (NA)**

فهذا يعني أن هناك جهازًا آخر يستخدم نفس الـ Address.

إذن الجهاز يعرف أن هناك:

**Duplicate Address / Address Conflict**

ويحتاج إلى اختيار Address آخر.

---

# 9. لماذا نحتاج DAD؟

تخيل أن جهازين قام كل واحد منهما بتكوين نفس الـ IPv6 Address.

سيصبح عندنا:

```
PC1 → 2001:DB8:ACAD:1::10

PC2 → 2001:DB8:ACAD:1::10
```

وده طبعًا يسبب مشكلة.

لذلك قبل استخدام الـ Address، الجهاز يقوم بعملية DAD للتأكد أن الـ Address غير مستخدم بالفعل.

---

# 10. DAD في IPv4

في IPv4 لا يوجد DAD بنفس طريقة IPv6.

في IPv4 يمكن استخدام:

**Gratuitous ARP**

للكشف عن وجود جهاز آخر يستخدم نفس الـ IP Address.

مثلاً لو الجهاز حصل على:

`192.168.1.10`

يمكنه إرسال Gratuitous ARP إلى الأجهزة الموجودة على نفس الشبكة ويقول بشكل أساسي:

> أنا أستخدم `192.168.1.10`، هل يوجد جهاز آخر يستخدمه؟

إذا ظهر جهاز آخر بنفس الـ IP، نعرف أن هناك IP Conflict.

---

# 11. استخدامات Gratuitous ARP

المحاضرة وضحت استخدامين مهمين لـ Gratuitous ARP:

### 1. Duplicate Address Detection

التأكد من عدم وجود جهاز آخر يستخدم نفس الـ IPv4 Address.

### 2. Gateway / MAC Notification

لو حصل تغيير في الـ Gateway أو الـ MAC Address الخاص به، يمكن إرسال Gratuitous ARP لتنبيه الأجهزة الموجودة على الشبكة بتغيير الـ MAC المرتبط بالـ IP.

وده يساعد الأجهزة في تحديث الـ ARP Cache.

---

# 12. IPv6 لا يستخدم ARP

في IPv4:

**ARP**

يُستخدم لمعرفة:

> ما هو الـ MAC Address المقابل لهذا الـ IP؟

أما IPv6 فلا يستخدم ARP.

بدلًا منه يستخدم:

**Neighbor Discovery Protocol – NDP**

والـ NDP يعتمد على ICMPv6.

ومن خلاله توجد رسائل مثل:

- Neighbor Solicitation
- Neighbor Advertisement
- Router Solicitation
- Router Advertisement

---

# 13. هل SLAAC يعطي الجهاز كل ما يحتاجه؟

لا.

الجهاز يحتاج أكثر من مجرد IPv6 Address.

الجهاز يحتاج مثلًا:

- IPv6 Address
- Prefix
- Default Gateway
- DNS Server
- Other Options

مثلاً لو كتبت في المتصفح:

`www.facebook.com`

الجهاز يحتاج إلى DNS Server لكي يحول اسم الموقع إلى IP Address.

إذن:

> الحصول على IPv6 Address وحده لا يعني أن الجهاز حصل على كل معلومات الشبكة.

---

# 14. SLAAC + Stateless DHCPv6

هنا نستخدم:

**SLAAC + Stateless DHCPv6**

الفكرة أن كل جزء له وظيفة مختلفة.

### SLAAC

مسؤول عن تكوين:

**IPv6 Address**

### Stateless DHCPv6

مسؤول عن توفير:

**Additional Options**

مثل:

- DNS Server
- معلومات Configuration إضافية

يعني:

```
Router
   ↓
Router Advertisement
   ↓
Network Prefix
   ↓
SLAAC
   ↓
IPv6 Address

Stateless DHCPv6
   ↓
Additional Options
```

---

# 15. لماذا اسمه Stateless؟

لأن DHCPv6 هنا لا يقوم بتوزيع الـ IPv6 Address نفسه.

الجهاز هو الذي يقوم بتكوين الـ Address باستخدام SLAAC.

الـ DHCPv6 Server يقوم فقط بإعطاء الـ Options.

إذن:

**Stateless DHCPv6 = Options فقط**

بينما:

**SLAAC = Address**

---

# 16. Stateful DHCPv6

الطريقة الثالثة هي:

**Stateful DHCPv6**

هنا DHCPv6 Server يكون مسؤولًا عن إعطاء الجهاز:

- IPv6 Address
- Options

يعني DHCPv6 Server هو الذي يقوم بتوزيع الـ Address نفسه.

بالتالي:

```
Stateful DHCPv6
       ↓
IPv6 Address
       +
Options
```

وهذا قريب من فكرة DHCP في IPv4.

---

# 17. مقارنة الطرق الثلاث

|الطريقة|من يعطي الـ IPv6 Address؟|من يعطي الـ Options؟|
|---|---|---|
|SLAAC|الجهاز باستخدام Prefix من Router|Router Advertisement|
|SLAAC + Stateless DHCPv6|SLAAC|Stateless DHCPv6|
|Stateful DHCPv6|DHCPv6 Server|DHCPv6 Server|

احفظها بالشكل ده:

**SLAAC**

> Router يعطيني الـ Prefix وأنا أكمل الـ Address.

**Stateless DHCPv6**

> SLAAC يعطيني الـ Address، وDHCPv6 يعطيني الـ Options.

**Stateful DHCPv6**

> DHCPv6 يعطيني الـ Address والـ Options.

---

# 18. IPv6 Link-Local Address

كل IPv6 Interface تقريبًا يحتاج إلى **Link-Local Address**.

الـ Link-Local Address يبدأ بـ:

`FE80::/10`

مثال:

`FE80::1234:5678:ABCD:EF01`

الـ Link-Local Address يستخدم داخل الـ Local Link.

يعني لا يتم استخدامه كـ Global Address للوصول إلى شبكات بعيدة.

---

# 19. تكوين الـ Link-Local Address

عند تفعيل IPv6 على Interface، الجهاز يستطيع تكوين Link-Local Address تلقائيًا.

الـ Network Prefix يكون:

`FE80::/10`

والجزء المتبقي هو الـ Interface ID.

والـ Interface ID يمكن أن يتم تكوينه:

- باستخدام EUI-64
- أو بطريقة Random حسب النظام.

مثلاً Router يمكن أن يكون عنده:

`FE80::xxxx:xxxx:xxxx:xxxx`

---

# 20. مثال على Router

لو عندنا Router وInterface مثل:

`F0/0`

ونريد وضع Global IPv6 Address عليه، يمكن أن يكون مثل:

```
2001:DB8:ACAD:1::1/64
```

وفي نفس الوقت يكون عنده Link-Local Address مثل:

```
FE80::1
```

إذن نفس الـ Interface يمكن أن يكون عليه:

```
Global IPv6 Address
+
Link-Local Address
```

والـ Link-Local Address يمكن أيضًا أن يتم تكوينه بشكل Static.

مثلاً:

```
ipv6 address FE80::1 link-local
```

---

# 21. أكثر من Global IPv6 Address على نفس Interface

في IPv4، كان من المعتاد أن يكون للـ Interface عنوان IP واحد أساسي.

أما IPv6، فيمكن أن يكون للـ Interface أكثر من **Global IPv6 Address**.

مثلاً Interface واحد يمكن أن يحتوي على:

```
2001:DB8:ACAD:1::1/64
2001:DB8:ACAD:2::1/64
FE80::1
```

أي أن نفس الـ Interface يمكن أن يكون متصلًا بأكثر من IPv6 Network.

---

# 22. Primary وSecondary Address في IPv6

عندما يكون عندك أكثر من IPv6 Global Address على نفس Interface، فإن العنوان الذي يتم إضافته أخيرًا يصبح هو الـ **Primary Address** حسب شرح المحاضرة، بينما العناوين الأخرى تعتبر Secondary.

وهذا يختلف عن الفكرة المعتادة في IPv4.

---

# 23. IPv6 Multicast

من أهم الاختلافات بين IPv4 وIPv6:

**IPv4 يستخدم Broadcast.**

أما:

**IPv6 لا يستخدم Broadcast.**

ويعتمد بدلًا منه على:

**Multicast**

أي IPv6 يستبدل العديد من استخدامات Broadcast باستخدام Multicast Groups.

---

# 24. شكل IPv6 Multicast Address

IPv6 Multicast Addresses تبدأ بـ:

```
FF00::/8
```

يعني أي IPv6 Address يبدأ بـ:

```
FF
```

هو Multicast Address.

في IPv4، Multicast يكون في Range:

```
224.0.0.0 → 239.255.255.255
```

أما IPv6:

```
FF00::/8
```

---

# 25. أهم IPv6 Multicast Addresses

## FF02::1

يمثل:

**All Nodes**

أي جميع الأجهزة الموجودة على نفس الـ Link.

بالتالي عندما يتم إرسال رسالة إلى:

`FF02::1`

فهي موجهة إلى كل IPv6 Nodes على نفس الشبكة.

---

## FF02::2

يمثل:

**All Routers**

أي جميع الـ Routers الموجودة على نفس الـ Link.

فإذا أرسل الجهاز رسالة إلى:

`FF02::2`

فالمقصود بها هو الـ Routers الموجودة على الشبكة.

---

# 26. Multicast الخاص ببعض Routing Protocols

الـ Multicast مش مقتصر على All Nodes وAll Routers.

بعض Routing Protocols تستخدم Multicast Addresses خاصة بها.

مثلًا:

- OSPF يستخدم Multicast Addresses معينة.
- RIPng يستخدم Multicast Address معين.

فكرة الـ Multicast هي:

> إرسال Packet إلى مجموعة محددة من الأجهزة بدل إرسالها إلى جهاز واحد فقط أو إلى كل الأجهزة.

---

# 27. Solicited-Node Multicast Address

دي من أهم النقاط في المحاضرة.

عندنا نوع مهم من IPv6 Multicast يسمى:

**Solicited-Node Multicast Address**

الغرض منه تقليل كمية الـ Traffic الناتج عن Neighbor Discovery.

---

# 28. لماذا نحتاج Solicited-Node Multicast؟

افترض أن عندك شبكة فيها:

**1000 جهاز**

وأنت تريد معرفة الـ MAC Address لجهاز معين.

في IPv4، كان ARP Request يتم إرساله كـ Broadcast، وبالتالي يصل إلى جميع الأجهزة.

في IPv6 لا يوجد Broadcast.

لو استخدمنا Multicast عام، قد تصل الرسالة لعدد كبير من الأجهزة.

لكن IPv6 لديه طريقة أكثر كفاءة:

**Solicited-Node Multicast**

---

# 29. Neighbor Solicitation

لنفترض أن الجهاز يريد الوصول إلى:

`2001:DB8:ACAD:1::2`

لكنه لا يعرف الـ MAC Address الخاص بهذا الجهاز.

فيقوم بإرسال:

**Neighbor Solicitation (NS)**

لكن بدل ما يرسل الرسالة لكل الأجهزة، يرسلها إلى الـ **Solicited-Node Multicast Address** الخاص بالـ Destination.

وبالتالي الرسالة تصل إلى الجهاز المقصود بشكل أكثر كفاءة.

---

# 30. كيف يتم تكوين Solicited-Node Multicast Address؟

يتم تكوينه باستخدام:

**آخر 24 bits من الـ IPv6 Address**

والـ Solicited-Node Multicast Prefix هو:

```
FF02::1:FF00:0/104
```

ثم نضيف آخر 24 bits من الـ IPv6 Address.

مثلاً لو الـ IPv6 Address يحتوي في النهاية على:

```
...0000:0002
```

فإن الـ Solicited-Node Multicast Address سيكون مبنيًا على آخر 24 bits.

الفكرة الأساسية:

```
IPv6 Address
     ↓
Take last 24 bits
     ↓
Combine with Solicited-Node Multicast Prefix
     ↓
Solicited-Node Multicast Address
```

---

# 31. MAC Address الخاص بـ IPv6 Multicast

عندما نستخدم IPv6 Multicast، نحتاج في النهاية إلى Multicast MAC Address على مستوى Data Link Layer.

في IPv6، Multicast MAC Addresses تبدأ بـ:

```
33:33
```

ثم يتم استخدام الجزء المناسب من الـ IPv6 Multicast Address لتكوين باقي الـ MAC Address.

مثلاً بشكل عام:

```
IPv6 Multicast
      ↓
Multicast MAC
      ↓
33:33:xx:xx:xx:xx
```

وهذا يشبه فكرة IPv4 Multicast MAC، لكن IPv6 يستخدم:

**33:33**

في بداية الـ MAC Address.

---

# 32. لماذا Solicited-Node Multicast مفيد؟

لأننا عندما نريد معرفة الـ MAC Address لجهاز معين، لا نحتاج إلى إرسال الرسالة إلى كل الأجهزة.

بدل:

```
Host
 ↓
كل الأجهزة
 ↓
الجهاز المطلوب
```

نستخدم:

```
Host
 ↓
Solicited-Node Multicast
 ↓
الأجهزة المهتمة بهذا الـ Address
```

وبالتالي نقلل الـ Unnecessary Traffic.

---

# 33. العلاقة بين Neighbor Solicitation وNeighbor Advertisement

عندما يريد جهاز معرفة الـ MAC Address الخاص بجهاز آخر:

### الجهاز الأول

يرسل:

**Neighbor Solicitation**

ويقول بشكل منطقي:

> من صاحب الـ IPv6 Address ده؟

### الجهاز الثاني

يرد:

**Neighbor Advertisement**

ويخبره بالـ MAC Address الخاص به.

بعد ذلك يستطيع الجهاز الأول إرسال الـ Frames إلى الـ Destination MAC الصحيح.

إذن:

```
Neighbor Solicitation
        ↓
"Who has this IPv6 Address?"
        ↓
Neighbor Advertisement
        ↓
"This is my MAC Address"
```

---

# 34. Neighbor Discovery في IPv6

Neighbor Discovery يقوم بعدة وظائف مهمة، منها:

- Router Discovery
- Neighbor Discovery
- Address Resolution
- Duplicate Address Detection
- Router Advertisement
- Router Solicitation

وكل هذه الوظائف تعتمد على:

**ICMPv6**

بدلًا من الاعتماد على ARP الموجود في IPv4.

---

# 35. IPv6 Subnetting

ننتقل الآن إلى الـ Subnetting في IPv6.

IPv6 Address يتكون من 128 bits.

وغالبًا يتم تقسيمه إلى:

1. **Global Routing Prefix**
2. **Subnet ID**
3. **Interface ID**

بشكل مبسط:

```
| Global Routing Prefix | Subnet ID | Interface ID |
```

في الشبكات التقليدية، غالبًا يكون الـ Interface ID:

**64 bits**

وبالتالي يتبقى:

**64 bits**

للـ Network/Subnet portion.

---

# 36. مثال على IPv6 Prefix

لو الـ ISP أعطاك:

`2001:DB8:ACAD::/48`

هذا يعني أن أول:

**48 bits**

هي الـ Global Routing Prefix.

ويبقى عندك:

**64 - 48 = 16 bits**

يمكن استخدامها كـ Subnet ID.

إذن:

```
128 bits
│
├── 48 bits → Global Routing Prefix
├── 16 bits → Subnet ID
└── 64 bits → Interface ID
```

---

# 37. عدد الـ Subnets

إذا كان عندك:

**16 bits**

للـ Subnet ID، فيمكنك إنشاء:

**2^16 = 65,536 Subnets**

يعني Prefix مثل:

`2001:DB8:ACAD::/48`

يمكن تقسيمه إلى عدد ضخم من `/64` Subnets.

كل Subnet يمكن أن يكون له قيمة مختلفة في الـ Subnet ID.

مثلاً:

```
2001:DB8:ACAD:0000::/64
2001:DB8:ACAD:0001::/64
2001:DB8:ACAD:0002::/64
2001:DB8:ACAD:0003::/64
...
```

وهكذا.

---

# 38. مثال على تقسيم شبكة IPv6

لو عندنا:

`2001:DB8:ACAD::/48`

ونريد إنشاء عدة شبكات `/64`.

يمكن أن تكون:

```
Network 1:
2001:DB8:ACAD:0001::/64

Network 2:
2001:DB8:ACAD:0002::/64

Network 3:
2001:DB8:ACAD:0003::/64

Network 4:
2001:DB8:ACAD:0004::/64
```

وهكذا نستمر في تغيير الـ Subnet ID.

---

# 39. أهم الأفكار التي يجب حفظها

## Automatic IPv6 Addressing

عندنا 3 طرق:

**1. SLAAC**

الجهاز يأخذ الـ Prefix من Router ويكوّن الـ Interface ID بنفسه.

**2. SLAAC + Stateless DHCPv6**

SLAAC يعطي الـ Address، وDHCPv6 يعطي الـ Options.

**3. Stateful DHCPv6**

DHCPv6 يعطي الـ Address والـ Options.

---

## أهم رسائل ICMPv6

### Router Solicitation

الجهاز يسأل الـ Router عن معلومات الشبكة.

### Router Advertisement

الـ Router يرسل معلومات الشبكة والـ Prefix.

### Neighbor Solicitation

الجهاز يستخدمها لاكتشاف Neighbor أو معرفة الـ MAC Address المرتبط بـ IPv6 Address.

### Neighbor Advertisement

الـ Neighbor يرد بالمعلومات المطلوبة.

---

## DAD

**Duplicate Address Detection**

يستخدم للتأكد أن الـ IPv6 Address غير مستخدم بواسطة جهاز آخر.

---

## EUI-64

يحول:

**48-bit MAC → 64-bit Interface ID**

عن طريق:

1. تقسيم الـ MAC إلى نصفين.
2. إضافة `FFFE` في المنتصف.
3. عمل Flip للـ U/L Bit.

---

## IPv6 Multicast

IPv6 لا يستخدم Broadcast.

IPv6 Multicast يبدأ بـ:

`FF`

ومن أهم العناوين:

`FF02::1` → All Nodes

`FF02::2` → All Routers

والـ IPv6 Multicast MAC يبدأ بـ:

`33:33`

---

## Solicited-Node Multicast

يُستخدم بشكل أساسي في Neighbor Discovery.

ويتم تكوينه باستخدام:

**آخر 24 bits من IPv6 Address**

والهدف الأساسي منه هو جعل عملية الوصول إلى الـ Neighbor أكثر كفاءة بدل إرسال الرسائل إلى كل الأجهزة.

---

## IPv6 Subnetting

IPv6 Address:

```
Global Routing Prefix
        +
Subnet ID
        +
Interface ID
```

ولو عندك:

`/48`

وتريد `/64`:

```
64 - 48 = 16 bits
```

إذن لديك:

```
2^16 = 65,536
```

Subnet.

وده من أهم أسباب قوة IPv6 في عملية الـ Addressing والـ Subnetting.