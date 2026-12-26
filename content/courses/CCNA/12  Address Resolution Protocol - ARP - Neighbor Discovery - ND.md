---
order: 11
---



# Chapter 9 — Address Resolution: ARP & IPv6 Neighbor Discovery

## 1. مقدمة: العلاقة بين IP Address و MAC Address

في هذا الـ Chapter سنتحدث عن موضوع مهم جدًا، وهو العلاقة بين:

- **IP Address**
    
- **MAC Address**
    

ولماذا نحتاج إلى بروتوكول مثل **ARP** في IPv4، وما البديل الموجود في IPv6.

الفكرة الأساسية هي أن الجهاز عندما يريد إرسال Data إلى جهاز آخر، فإنه يحتاج إلى معرفة:

1. **IP Address** الخاص بالـ Destination.
    
2. **MAC Address** الذي سيضعه في الـ Ethernet Frame.
    

فالـ IP Address يستخدم على مستوى **Network Layer**، بينما الـ MAC Address يستخدم على مستوى **Data Link Layer**.

---

# 2. عندما يكون الـ Destination في نفس الشبكة

افترض أن عندنا جهازين في نفس الـ Network:

```text
PC A ---------------- PC B
```

ولنفترض:

```text
PC A
IP  = 192.168.1.10
MAC = AAAA.AAAA.AAAA

PC B
IP  = 192.168.1.20
MAC = BBBB.BBBB.BBBB
```

إذا أراد PC A إرسال Packet إلى PC B:

### على مستوى IP

سيكون:

```text
Source IP      = 192.168.1.10
Destination IP = 192.168.1.20
```

والـ IP Addresses **لا تتغير أثناء انتقال الـ Packet من الجهاز المصدر إلى الجهاز النهائي**.

### على مستوى MAC

سيكون:

```text
Source MAC      = AAAA.AAAA.AAAA
Destination MAC = BBBB.BBBB.BBBB
```

لأن الجهاز الآخر موجود في نفس الـ Local Network.

إذن الجهاز يحتاج إلى معرفة الـ MAC Address الخاص بالـ Destination.

---

# 3. عندما يكون الـ Destination خارج الشبكة

هنا تبدأ النقطة المهمة.

افترض أن عندي:

```text
PC A -------- Router -------- Internet
```

والـ PC يريد الوصول إلى جهاز موجود خارج الـ Local Network.

مثلاً:

```text
Source IP      = 192.168.1.10
Destination IP = 10.10.10.10
```

الـ Destination IP هو الجهاز البعيد.

لكن ماذا يحدث للـ MAC Addresses؟

هنا الجهاز **لن يضع MAC Address الخاص بالجهاز البعيد**.

بدلًا من ذلك، سيضع:

```text
Source MAC      = MAC الخاص بالـ PC
Destination MAC = MAC الخاص بالـ Default Gateway
```

أي أن الـ PC يرسل الـ Frame إلى الـ Router.

---

# 4. لماذا تتغير الـ MAC Addresses؟

عندما يقوم الـ Router بعمل Routing، فإن الـ Router يستقبل الـ Frame ويزيل الـ old Layer 2 Header، ثم يقوم بعمل Encapsulation جديد.

لذلك يمكن أن تتغير الـ MAC Addresses عند الانتقال من Network إلى Network.

مثلاً:

```text
PC A → Router 1 → Router 2 → PC B
```

قد يكون:

### من PC A إلى Router 1

```text
Source MAC      = MAC PC A
Destination MAC = MAC Router 1
```

ثم Router 1 يرسل Frame جديد:

```text
Source MAC      = MAC Router 1
Destination MAC = MAC Router 2
```

ثم Router 2:

```text
Source MAC      = MAC Router 2
Destination MAC = MAC PC B
```

لكن الـ IP Addresses تظل:

```text
Source IP      = IP PC A
Destination IP = IP PC B
```

وهذه من أهم النقاط:

> **MAC Addresses تتغير من Hop إلى Hop، بينما Source/Destination IP Addresses عادةً تظل كما هي أثناء عملية الـ Routing.**

---

# 5. كيف أعرف الـ MAC Address الخاص بجهازي؟

على Windows يمكن استخدام:

```text
ipconfig /all
```

ستجد شيئًا اسمه:

```text
Physical Address
```

وهذا يمثل الـ **MAC Address** الخاص بالـ Network Interface.

مثلاً:

```text
Physical Address : 00-1A-2B-3C-4D-5E
```

---

# 6. معرفة MAC Address على Cisco Router

يمكنك الدخول على الـ Interface المطلوب.

مثلاً:

```text
interface FastEthernet 0/1
```

ولمعرفة معلومات الـ Interface يمكن استخدام:

```text
show interfaces
```

وسيظهر الـ Hardware/MAC Address الخاص بالـ Interface.

---

# 7. المشكلة الأساسية: الجهاز يعرف الـ IP ولكن لا يعرف الـ MAC

وهنا نصل إلى سبب وجود **ARP**.

افترض أن:

```text
PC A
IP = 192.168.1.10
```

يريد التحدث مع:

```text
PC B
IP = 192.168.1.50
```

PC A يعرف:

```text
Destination IP = 192.168.1.50
```

لكن لا يعرف:

```text
Destination MAC = ?
```

إذن السؤال هو:

> كيف أعرف الـ MAC Address المرتبط بالـ IP Address؟

الإجابة في IPv4:

# ARP — Address Resolution Protocol

---

# 8. وظيفة ARP

الـ ARP وظيفته الأساسية هي:

> **Mapping an IPv4 Address to a MAC Address.**

أي أنه عندما يكون عندي:

```text
IP Address
```

وأحتاج إلى:

```text
MAC Address
```

أستخدم ARP.

مثلاً:

```text
192.168.1.50 → BBBB.BBBB.BBBB
```

---

# 9. ARP Table

كل جهاز Network يمكن أن يحتفظ بمعلومات عن الـ IP-to-MAC mappings في جدول يسمى:

```text
ARP Table
```

مثلاً:

|IP Address|MAC Address|
|---|---|
|192.168.1.20|AAAA.AAAA.AAAA|
|192.168.1.50|BBBB.BBBB.BBBB|
|192.168.1.1|CCCC.CCCC.CCCC|

الجهاز عندما يحتاج إلى إرسال Packet، يمكنه أولًا البحث في الـ ARP Table.

---

# 10. ماذا يحدث عندما تكون ARP Table فارغة؟

افترض أن PC A يريد التواصل مع:

```text
192.168.1.50
```

ولكن لا يوجد Entry لهذا الـ IP في الـ ARP Table.

ماذا يفعل؟

يبدأ بإرسال:

# ARP Request

لكن الـ ARP Request تكون:

> **Broadcast**

أي أنها تصل إلى كل الأجهزة الموجودة في نفس الـ Broadcast Domain.

---

# 11. شكل ARP Request

عندما يرسل PC A الـ ARP Request:

```text
Source MAC      = MAC PC A
Destination MAC = FF:FF:FF:FF:FF:FF
```

والـ:

```text
FF:FF:FF:FF:FF:FF
```

هو الـ Broadcast MAC Address.

ومعنى الرسالة بشكل مبسط:

> "Who has 192.168.1.50?"

أي:

> "مين عنده الـ IP ده؟ واديني الـ MAC Address بتاعه."

---

# 12. ماذا تفعل الأجهزة الأخرى؟

لنفترض أن الـ Broadcast وصل إلى:

```text
PC B
PC C
Router
```

كل هذه الأجهزة تستقبل الـ ARP Request.

لكن الجهاز الذي يكون الـ Target IP مختلفًا عن IP الخاص به لا يرد.

مثلاً:

```text
ARP Request:

Who has 192.168.1.50?
```

إذا كان PC C:

```text
IP = 192.168.1.30
```

فهو يعرف أن:

```text
192.168.1.30 ≠ 192.168.1.50
```

لذلك يتجاهل الرسالة:

```text
Discard
```

---

# 13. الجهاز المطلوب يستقبل ARP Request

إذا كان PC B هو:

```text
IP = 192.168.1.50
```

فهو يعرف أن الـ Request موجه إليه.

فيبدأ أولًا بالاستفادة من المعلومات الموجودة في الـ ARP Request.

فيستطيع أن يتعلم:

```text
IP PC A → MAC PC A
```

ويضعها في الـ ARP Table.

ثم يرسل:

# ARP Reply

---

# 14. ARP Reply

الـ ARP Reply يخبر الجهاز:

> "أيوه، الـ IP 192.168.1.50 موجود عندي، والـ MAC Address بتاعي هو كذا."

والـ ARP Reply تكون:

> **Unicast**

لأن الجهاز أصبح يعرف MAC Address الخاص بالجهاز الذي أرسل الـ Request.

مثلاً:

```text
Source MAC      = MAC PC B
Destination MAC = MAC PC A
```

---

# 15. بعد وصول ARP Reply

PC A يستقبل الـ ARP Reply.

الآن أصبح لديه:

```text
192.168.1.50 → BBBB.BBBB.BBBB
```

ويضيف هذه المعلومة إلى:

```text
ARP Table
```

وبالتالي يستطيع إرسال الـ Data إلى PC B.

---

# 16. ملخص ARP Process

عندما يريد جهاز A التواصل مع جهاز B:

### Step 1

الجهاز يعرف:

```text
Destination IP
```

لكن لا يعرف:

```text
Destination MAC
```

### Step 2

يفحص:

```text
ARP Table
```

### Step 3

إذا لم يجد الـ IP:

يرسل:

```text
ARP Request
```

وهي:

```text
Broadcast
```

### Step 4

الجهاز المطلوب يرد:

```text
ARP Reply
```

وهي:

```text
Unicast
```

### Step 5

الجهاز يسجل الـ mapping:

```text
IP → MAC
```

في:

```text
ARP Table
```

### Step 6

يستخدم الـ MAC Address لإرسال الـ Frame.

---



# 17. ال ARP عندما يكون ال Destination خارج ال Network

هذه نقطة مهمة جدًا.

افترض:

```text
PC
192.168.1.10
```

يريد الوصول إلى:

```text
10.10.10.10
```

الجهاز يكتشف من خلال الـ Subnet Mask أن:

```text
10.10.10.10
```

موجود خارج الـ Local Network.

إذن لا يبحث عن MAC Address الخاص بـ:

```text
10.10.10.10
```

لأنه جهاز بعيد.

بدلًا من ذلك يبحث عن MAC Address الخاص بالـ:

# Default Gateway

مثلاً:

```text
Default Gateway
IP = 192.168.1.1
```

---

# 18. ARP Request للـ Gateway

الجهاز يرسل:

```text
Who has 192.168.1.1?
```

وليس:

```text
Who has 10.10.10.10?
```

الـ ARP Request تكون Broadcast.

الـ Router يستقبلها ويرد:

```text
ARP Reply
```

ويعطي الجهاز MAC Address الخاص بالـ Gateway Interface.

مثلاً:

```text
192.168.1.1 → CCCC.CCCC.CCCC
```

---

# 19. بعد معرفة MAC Address الخاص بالـ Gateway

الـ PC يستطيع الآن إرسال الـ Frame إلى الـ Router.

فيكون:

```text
Source IP
= 192.168.1.10

Destination IP
= 10.10.10.10
```

لكن:

```text
Source MAC
= MAC PC

Destination MAC
= MAC Gateway
```

وهذه نقطة مهمة جدًا:

> **الـ Destination IP هو الجهاز النهائي، لكن الـ Destination MAC هو الـ next-hop device.**

---

# 20. ARP Table على الأجهزة

الـ ARP Table تحتفظ بالـ mappings التي تعلمها الجهاز.

والمحاضرة تشير إلى أن هذه المعلومات لها مدة صلاحية، وبعد فترة من عدم الاستخدام يتم حذفها من الجدول.

الهدف من ذلك أن الـ ARP Table لا تظل محتفظة بمعلومات قديمة إلى الأبد.

---

# 21. عرض ARP Table على Windows

يمكن استخدام:

```cmd
arp -a
```

لعرض الـ ARP Table.

مثلاً قد ترى:

```text
Internet Address      Physical Address
192.168.1.1           xx-xx-xx-xx-xx-xx
192.168.1.20          xx-xx-xx-xx-xx-xx
```

---

# 22. عرض ARP Table على Cisco Router

على Cisco IOS يمكن استخدام:

```text
show ip arp
```

لعرض الـ ARP Table.

مثلاً:

```text
Protocol  Address       Age       Hardware Addr
Internet  192.168.1.10  ...       AAAA.BBBB.CCCC
Internet  192.168.1.20  ...       DDDD.EEEE.FFFF
```

وبالتالي نستطيع معرفة:

```text
IP Address → MAC Address
```

---

# 23. ماذا يحدث أثناء Ping؟

عندما تقوم بعمل:

```text
ping
```

قد يحتاج الجهاز أولًا إلى معرفة MAC Address.

لذلك إذا كانت الـ ARP Table فارغة:

```text
Ping
 ↓
ARP Request
 ↓
ARP Reply
 ↓
ARP Table updated
 ↓
ICMP Echo Request
 ↓
ICMP Echo Reply
```

ولهذا يمكن أن تكون أول محاولة في الاتصال أبطأ قليلًا؛ لأن الجهاز يحتاج إلى تنفيذ Address Resolution أولًا.

---

# 24. Ping إلى جهاز داخل الـ Network

لو:

```text
PC A = 192.168.10.10
PC B = 192.168.10.20
```

وهما في نفس الشبكة.

عندما يعمل PC A:

```text
ping 192.168.10.20
```

فإنه يحتاج إلى:

```text
MAC Address of 192.168.10.20
```

فيستخدم:

```text
ARP
```

ثم:

```text
ARP Request → Broadcast
ARP Reply   → Unicast
```

ثم يبدأ إرسال الـ ICMP packets.

---

# 25. Ping إلى جهاز خارج الـ Network

لو PC A:

```text
192.168.10.10
```

يريد:

```text
10.1.2.10
```

والـ Destination خارج الشبكة.

الجهاز لا يبحث عن:

```text
MAC of 10.1.2.10
```

ولكن يبحث عن:

```text
MAC of Default Gateway
```

فتكون العملية:

```text
PC
 ↓
ARP Request
 ↓
Gateway
 ↓
ARP Reply
 ↓
PC learns Gateway MAC
 ↓
ICMP Packet sent to Gateway
```

بعد ذلك يقوم الـ Router بعملية Routing.

---

# 26. ARP Spoofing

الـ ARP يمكن أن يكون مصدرًا لبعض الهجمات الأمنية.

من أمثلة ذلك:

# ARP Spoofing

الفكرة أن المهاجم يحاول إرسال معلومات ARP مزيفة إلى جهاز داخل الشبكة.

افترض أن الـ PC لديه:

```text
Gateway IP = 192.168.1.1
Gateway MAC = 0000.DDDD
```

المفروض عندما يريد PC الوصول إلى Internet:

```text
Destination MAC = Gateway MAC
```

لكن المهاجم يستطيع محاولة إرسال ARP information مزيفة تقول:

```text
192.168.1.1 → 0000.CCCC
```

فيبدأ الضحية في الاعتقاد أن:

```text
0000.CCCC
```

هو MAC Address الخاص بالـ Gateway.

---

# 27. نتيجة ARP Spoofing

إذا نجح المهاجم في تغيير الـ ARP information عند الضحية، فقد تصبح الـ Frames الموجهة للـ Gateway متجهة إلى جهاز المهاجم.

وبالتالي يمكن للمهاجم أن يصبح في موقع يسمح له بالتدخل في حركة البيانات.

وقد يؤدي ذلك إلى:

- قطع الاتصال بالـ Internet.
    
- اعتراض Traffic.
    
- تنفيذ Man-in-the-Middle في ظروف مناسبة.
    

---

# 28. حماية الشبكة من ARP Spoofing

من التقنيات المستخدمة في شبكات Cisco للحماية من ARP Spoofing:

# Dynamic ARP Inspection — DAI

وهي تقنية تساعد الـ Switch في التحقق من ARP messages ومنع ARP information غير الموثوقة.

والمحاضرة تشير إلى أن تفاصيل هذه التقنية سيتم تناولها بشكل أوسع لاحقًا في دراسة Network Security.

---

# 29. ARP في IPv4

إذن حتى الآن:

```text
IPv4
 ↓
ARP
 ↓
IP Address → MAC Address
```

والـ ARP يعتمد على:

```text
Broadcast
```

لإرسال ARP Request.

---

# 30. ماذا يحدث في IPv6؟

هنا توجد نقطة مهمة.

في IPv6:

> **لا يوجد ARP.**

لماذا؟

لأن IPv6 لا يستخدم Broadcast بنفس الطريقة الموجودة في IPv4.

لذلك IPv6 يستخدم آلية أخرى تسمى:

# Neighbor Discovery Protocol — NDP

وهي جزء من آليات IPv6.

---

# 31. Neighbor Discovery

الـ Neighbor Discovery يقوم بوظائف مشابهة لفكرة ARP، ومنها معرفة الـ MAC Address المرتبط بالـ IPv6 Neighbor.

بمعنى:

### IPv4

```text
IPv4 Address
      ↓
     ARP
      ↓
MAC Address
```

### IPv6

```text
IPv6 Address
      ↓
Neighbor Discovery
      ↓
MAC Address
```

---

# 32. لماذا لا يستخدم IPv6 Broadcast؟

في IPv6 لا يوجد Broadcast mechanism مثل IPv4.

بدلًا من ذلك يعتمد IPv6 على:

# Multicast

لإرسال بعض رسائل Neighbor Discovery إلى الأجهزة المعنية.

وهذا يساعد على تقليل فكرة إرسال الرسالة إلى كل الأجهزة بشكل عام كما يحدث مع Broadcast.

---

# 33. Neighbor Solicitation

عندما يحتاج جهاز IPv6 إلى معرفة معلومات عن Neighbor، يستخدم رسالة تسمى:

# Neighbor Solicitation — NS

الفكرة بشكل مبسط:

> "أنا أريد التواصل مع الـ IPv6 Address هذا، وأحتاج معرفة الـ MAC Address الخاص به."

بدلًا من استخدام ARP Request في IPv4.

---

# 34. Neighbor Advertisement

الجهاز المطلوب يستطيع الرد برسالة:

# Neighbor Advertisement — NA

أي:

> "الـ IPv6 Address الذي تسأل عنه موجود عندي، وهذه معلومات الـ Link-Layer Address الخاص بي."

---

# 35. ARP مقابل Neighbor Discovery

يمكن تلخيص الفرق:

|IPv4|IPv6|
|---|---|
|ARP|Neighbor Discovery|
|ARP Table|Neighbor Table|
|ARP Request|Neighbor Solicitation|
|ARP Reply|Neighbor Advertisement|
|يستخدم Broadcast في الـ Request|يستخدم Multicast|
|يعمل مع IPv4|يعمل مع IPv6|

---

# 36. Neighbor Table

في IPv6 يتم الاحتفاظ بالمعلومات المتعلقة بالـ Neighbors في:

```text
Neighbor Table
```

بدل:

```text
ARP Table
```

مثلاً:

```text
IPv6 Address
      ↓
MAC Address
```

---

# 37. عرض Neighbor Table على Windows

يمكن استخدام:

```cmd
netsh interface ipv6 show neighbors
```

لعرض الـ IPv6 Neighbor information.

إذا لم يظهر شيء، قد يكون السبب أن الجهاز لم يتواصل بعد مع أي Neighbor.

لذلك يمكن تنفيذ:

```cmd
ping <IPv6 Address>
```

وبعد حدوث الاتصال يمكن فحص الـ Neighbor Table مرة أخرى.

---

# 38. Neighbor Table على Cisco Router

يمكن استخدام الأمر الخاص بعرض IPv6 Neighbor information:

```text
show ipv6 neighbors
```

وسيظهر الـ IPv6 neighbors التي تعلم عنها الـ Router.

---

# 39. مثال على IPv6 داخل نفس الشبكة

افترض:

```text
PC A
IPv6 = 2001:DB8:ACAD:1::A

PC B
IPv6 = 2001:DB8:ACAD:1::B
```

PC A يريد التواصل مع PC B.

PC A يحتاج إلى معرفة:

```text
MAC Address of PC B
```

في IPv4 كان سيستخدم:

```text
ARP Request
```

لكن في IPv6 يستخدم:

```text
Neighbor Solicitation
```

والرسالة يتم إرسالها باستخدام:

```text
Multicast
```

بدل Broadcast.

الجهاز B يستقبل الرسالة لأنه هو الـ Neighbor المطلوب، ثم يرسل:

```text
Neighbor Advertisement
```

وبعد ذلك يتم تسجيل المعلومات في:

```text
Neighbor Table
```

ثم يمكن إرسال الـ Data.

---

# 40. IPv6 عندما يكون الـ Destination خارج الشبكة

نفس الفكرة التي رأيناها مع IPv4 تنطبق من ناحية الـ Next Hop.

إذا كان الـ Destination IPv6 موجودًا خارج الـ Local Network، فإن الجهاز يحتاج إلى معرفة معلومات الـ:

```text
Default Gateway / Next Hop
```

وليس MAC Address الخاص بالجهاز البعيد نفسه.

فيستخدم Neighbor Discovery لمعرفة معلومات الـ Next Hop.

---

# 41. مثال كامل على IPv6 Ping

لو جهاز IPv6 يريد:

```text
ping
```

إلى جهاز آخر في نفس الشبكة:

```text
PC A
   |
Neighbor Solicitation
   ↓
Neighbor
   |
Neighbor Advertisement
   ↓
PC A
   |
ICMPv6 Echo Request
   ↓
PC B
   |
ICMPv6 Echo Reply
```

بعد ذلك تكون معلومات الـ Neighbor موجودة في:

```text
Neighbor Table
```

---

# 42. ماذا يحدث في Packet Tracer؟

عند استخدام Packet Tracer Simulation Mode ومراقبة الاتصال، يمكن رؤية رسائل Neighbor Discovery أثناء محاولة الأجهزة معرفة الـ Link-Layer Address.

إذا كان الجهاز يريد الوصول إلى جهاز خارج الـ Network، قد يبدأ أولًا بعمل Neighbor Discovery لمعرفة MAC Address الخاص بالـ Router/Next Hop.

بعد ذلك يتم إرسال الـ Data إلى الـ Router.

الـ Router نفسه قد يحتاج إلى تنفيذ Neighbor Discovery على الـ Interface الأخرى لمعرفة MAC Address الخاص بالـ Next Hop أو Destination الموجود على الشبكة الأخرى.

---

# 43. مثال على Routing مع Neighbor Discovery

افترض:

```text
PC A -------- Router -------- PC B
```

والشبكات IPv6.

عندما يريد PC A الوصول إلى PC B:

### أولًا

PC A يعرف أن PC B خارج الـ Local Network.

### ثانيًا

PC A يحتاج إلى MAC Address الخاص بالـ Router.

### ثالثًا

يستخدم:

```text
Neighbor Discovery
```

للحصول على معلومات الـ Gateway.

### رابعًا

يرسل الـ IPv6 Packet إلى Router.

### خامسًا

Router يقوم بعملية Routing.

### سادسًا

Router يحتاج إلى معرفة Link-Layer information للـ Next Hop، فيستخدم Neighbor Discovery إذا كانت المعلومة غير موجودة.

---

# 44. أهم Concept في المحاضرة

هناك فرق بين:

### IP Address

يحدد:

> **من هو الـ Source والـ Destination على مستوى Layer 3؟**

### MAC Address

يحدد:

> **إلى أي جهاز/Next Hop سيتم إرسال الـ Frame على الـ Local Link؟**

لذلك عندما يكون الجهاز البعيد خارج الشبكة:

```text
Destination IP
= Remote Device
```

ولكن:

```text
Destination MAC
= Next Hop / Gateway
```

---

# 45. الخلاصة النهائية

## IPv4

نستخدم:

```text
ARP
```

لتحويل:

```text
IPv4 Address
        ↓
MAC Address
```

والـ ARP Request يستخدم:

```text
Broadcast
```

والـ ARP Reply غالبًا:

```text
Unicast
```

والبيانات يتم تخزينها في:

```text
ARP Table
```

على Windows:

```cmd
arp -a
```

وعلى Cisco:

```text
show ip arp
```

---

## IPv6

لا يوجد:

```text
ARP
```

ويتم استخدام:

```text
Neighbor Discovery Protocol
```

ومن أهم رسائله:

```text
Neighbor Solicitation
Neighbor Advertisement
```

ويعتمد على:

```text
Multicast
```

بدل Broadcast.

والمعلومات يتم تخزينها في:

```text
Neighbor Table
```

على Windows:

```cmd
netsh interface ipv6 show neighbors
```

وعلى Cisco:

```text
show ipv6 neighbors
```

---

# 46. جدول الحفظ المهم جدًا

|العنصر|IPv4|IPv6|
|---|---|---|
|Address Resolution|ARP|Neighbor Discovery|
|Protocol|ARP|NDP|
|Request|ARP Request|Neighbor Solicitation|
|Reply|ARP Reply|Neighbor Advertisement|
|Broadcast|نعم|لا يوجد Broadcast|
|Multicast|ليس الأساس في ARP|يستخدم Multicast|
|Table|ARP Table|Neighbor Table|
|Windows command|`arp -a`|`netsh interface ipv6 show neighbors`|
|Cisco command|`show ip arp`|`show ipv6 neighbors`|

---

# 47. أهم أسئلة ممكن تتسأل في الامتحان

### Q1: What is the purpose of ARP?

الإجابة:

> ARP is used to resolve an IPv4 address to its corresponding MAC address.

---

### Q2: What happens if the destination is outside the local network?

الجهاز لا يبحث عن MAC Address الخاص بالـ remote destination.

بل يبحث عن:

> **MAC Address of the Default Gateway / Next Hop.**

---

### Q3: What is the destination MAC of an ARP Request?

```text
FF:FF:FF:FF:FF:FF
```

لأنه Broadcast.

---

### Q4: Is ARP Request Broadcast or Unicast?

```text
Broadcast
```

---

### Q5: Is ARP Reply Broadcast or Unicast?

عادةً:

```text
Unicast
```

لأن الجهاز أصبح يعرف MAC Address الخاص بالـ requester.

---

### Q6: Does MAC Address remain the same across routers?

لا.

الـ MAC Addresses تتغير من Hop إلى Hop.

---

### Q7: Do the IP Addresses change when a normal packet is routed?

عادةً لا.

```text
Source IP → remains
Destination IP → remains
```

بينما الـ MAC Addresses تتغير.

---

### Q8: Does IPv6 use ARP?

لا.

IPv6 يستخدم:

```text
Neighbor Discovery
```

---

### Q9: Why doesn't IPv6 use ARP Broadcast?

لأن IPv6 لا يستخدم Broadcast، ولذلك يعتمد Neighbor Discovery على Multicast.

---

### Q10: What is ARP Spoofing?

هو هجوم يتم فيه إرسال ARP information مزيفة بهدف جعل جهاز الضحية يربط IP معينًا، مثل الـ Gateway، بـ MAC Address خاطئ.

---

### Q11: What technology can help protect against ARP Spoofing on Cisco switches?

```text
Dynamic ARP Inspection (DAI)
```

---

# 48. الصورة الذهنية النهائية

احفظها بالشكل ده:

```text
                 IPv4
                   │
                   ▼
                  ARP
                   │
                   ▼
            IP Address → MAC
                   │
                   ▼
              ARP Table
```

وفي IPv6:

```text
                 IPv6
                   │
                   ▼
          Neighbor Discovery
                   │
          ┌────────┴────────┐
          ▼                 ▼
 Neighbor Solicitation   Neighbor Advertisement
          │                 │
          └────────┬────────┘
                   ▼
            Neighbor Table
```

وأهم قاعدة في المحاضرة كلها:

```text
SAME NETWORK
    ↓
Destination MAC = MAC of Destination Device

DIFFERENT NETWORK
    ↓
Destination MAC = MAC of Default Gateway / Next Hop
```

أما الـ IP:

```text
Source IP      = Original Source
Destination IP = Final Destination
```

وهكذا تكون الصورة الكاملة لـ **ARP في IPv4 و Neighbor Discovery في IPv6**.