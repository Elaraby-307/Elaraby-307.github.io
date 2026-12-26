---
order: 22
---




## 1. مقدمة عن السويتش

السويتش Switch هو جهاز أساسي في الشبكات، وبيشتغل بشكل أساسي في **Layer 2 – Data Link Layer**، وبيعتمد على **MAC Addresses** في عملية توصيل الـ Frames بين الأجهزة.

المحاضرة بتبدأ بالتركيز على:

- مكونات السويتش وطريقة تشغيله.
- الـ IOS والـ Boot Process.
- الـ Flash والـ Configuration Files.
- LEDs الموجودة في السويتش.
- الـ Mode Button.
- استرجاع الـ Password.
- Remote Management باستخدام SVI.
- ضبط الـ Speed والـ Duplex.
- Auto-Negotiation.
- مشاكل الـ Interfaces والـ Errors.
- Telnet وSSH.
- بعض أساسيات إعداد الـ Router.
- Loopback Interfaces.
- IPv4 وIPv6 Interfaces.

---

# 2. Switch Boot Process

لما توصل Power للسويتش، السويتش لا يبدأ مباشرة في تشغيل الـ IOS، ولكن بيمر بعدة مراحل.

الترتيب الأساسي:

**POST → Boot Loader → IOS → Startup Configuration → Running Configuration**

---

## أولاً: POST

POST اختصار لـ:

**Power-On Self-Test**

وهو أول اختبار بيتم عند تشغيل الجهاز.

وظيفته إنه يتأكد إن الـ Hardware Components الأساسية للسويتش تعمل بشكل صحيح.

بيختبر حاجات مثل:

- RAM
- Flash
- Interfaces / Ports
- Hardware Components

يعني ببساطة:

> POST = هل مكونات السويتش الأساسية سليمة وتقدر تشتغل؟

الـ POST موجود في الـ ROM.

---

# 3. Boot Loader

بعد انتهاء الـ POST، يبدأ الـ Boot Loader.

الـ Boot Loader موجود في الـ ROM، ووظيفته الأساسية هي تجهيز الجهاز للعثور على وتشغيل الـ IOS.

من مهامه:

1. تهيئة بعض أجزاء الـ Hardware.
2. تحديد الذاكرة المطلوبة.
3. البحث عن الـ IOS.
4. تحميل الـ IOS من الـ Flash Memory إلى RAM.

الـ IOS نفسه بيكون مخزن عادةً في الـ Flash Memory.

---

# 4. IOS

IOS اختصار لـ:

**Internetwork Operating System**

وهو الـ Operating System الخاص بأجهزة Cisco مثل:

- Routers
- Switches

والـ IOS بيكون موجود في الـ Flash Memory.

بعد تشغيل الـ IOS، الجهاز يبدأ بعد ذلك في التعامل مع الـ Configuration الخاصة به.

---

# 5. Startup Configuration

الـ Configuration اللي بنحفظها على السويتش يتم تخزينها في ملف داخل الـ Flash.

المحاضرة تشير إليه باسم:

**config.text**

والفكرة الأساسية هي:

- **Running-config** → موجود في RAM.
- **Startup-config** → configuration محفوظة بحيث يتم تحميلها عند إعادة تشغيل الجهاز.

مثلاً لو عملت:

hostname Switch1

فهذا التغيير يكون في الـ Running Configuration.

ولو عايز تحفظه بحيث يفضل موجود بعد Restart:

copy running-config startup-config

أو الاختصار الشائع:

write

أو:

wr

وبعد الحفظ يتم إنشاء/تحديث ملف الـ configuration في الـ Flash.

---

# 6. Boot System

لو الجهاز عنده أكثر من IOS، يمكن تحديد الـ IOS الذي يريد الجهاز تشغيله.

الأمر المرتبط بذلك هو:

boot system

والفكرة إنك بتحدد للـ switch أو router من أي IOS يبدأ عملية الـ Boot.

ويمكن استخدام:

show boot

لمعرفة معلومات الـ Boot الخاصة بالجهاز.

---

# 7. Flash Memory

الـ Flash Memory مهمة جداً لأنها تخزن ملفات مهمة مثل:

- IOS
- Configuration files

فلو عملت:

show flash

تقدر تشوف الملفات الموجودة في الـ Flash.

ومن الملفات المهمة:

config.text

والذي يحتوي على الـ Startup Configuration.

---

# 8. Switch LEDs

السويتش الحقيقي يحتوي على مجموعة LEDs تساعدك في معرفة حالة الجهاز والـ Ports.

من أهم الـ LEDs:

- System
- RPS / Redundancy
- Status
- Duplex
- Speed

والتنقل بينهم بيتم عن طريق:

**Mode Button**

---

# 9. System LED

الـ System LED بتوضح حالة السويتش بشكل عام.

### Green

لو الـ LED لونها أخضر:

يعني أن الـ System يعمل بصورة طبيعية.

### وجود مشكلة

لو الـ System LED مش في الحالة الطبيعية، فقد يشير ذلك إلى مشكلة في الـ Operating System أو حالة الجهاز.

---

# 10. Redundant Power Supply

بعض السويتشات تحتوي على أكثر من Power Supply.

الفكرة من الـ Redundant Power Supply هي زيادة الـ Availability.

يعني لو حصلت مشكلة في الـ Primary Power Supply، يكون هناك Power Supply آخر قادر على الاستمرار في تشغيل الجهاز.

الـ RPS LED تساعدك في معرفة حالة الـ Power Supply redundancy.

---

# 11. Status LED

الـ Status Mode بيعرض حالة الـ Ports.

أهم الحالات:

### LED Off

غالباً معناها أن الـ Port لا يوجد عليه جهاز أو Link فعال.

### Green

يعني أن الـ Port يعمل والـ Link موجود بشكل طبيعي.

### Amber / Orange

يشير إلى وجود مشكلة أو حالة غير طبيعية على الـ Port.

من أمثلة المشاكل:

- Errors
- CRC errors
- مشاكل مرتبطة بالـ STP
- Port في حالة غير طبيعية

---

# 12. Administrative Shutdown

لو الـ Port تم إغلاقه يدوياً باستخدام:

shutdown

فالـ Interface تكون في حالة:

**administratively down**

ولإعادة تشغيلها:

no shutdown

---

# 13. Duplex LED

الـ Duplex Mode بيوضح هل الـ Port يعمل:

### Half Duplex

الجهاز يستطيع:

**Send OR Receive**

يعني لا يقوم بالإرسال والاستقبال في نفس الوقت.

### Full Duplex

الجهاز يستطيع:

**Send AND Receive simultaneously**

أي الإرسال والاستقبال في نفس الوقت.

---

# 14. Speed LED

الـ Speed LED بتساعدك في معرفة سرعة الـ Port.

طبقاً للمثال الموجود في المحاضرة:

- Off → 10 Mbps
- Green → 100 Mbps
- Green blinking → 1000 Mbps

---

# 15. هل Gigabit Ethernet ممكن يشتغل بسرعة أقل؟

نعم، حسب الـ Negotiation والـ Device الموجود على الطرف الآخر.

مثلاً Port قادر على Gigabit Ethernet ممكن يتفاوض على سرعة أقل إذا كان الطرف الآخر أو الـ connection لا يدعم السرعة الأعلى.

الـ Switch بيعمل **Negotiation** مع الـ Neighbor لتحديد:

- Speed
- Duplex

---

# 16. Mode Button

الـ Mode Button له استخدامان أساسيان في المحاضرة:

### الاستخدام الأول

التنقل بين أوضاع الـ LEDs:

- System
- Redundancy
- Status
- Duplex
- Speed
- PoE

وبالتالي تقدر تعرف حالة الـ Switch والـ Ports.

### الاستخدام الثاني

في بعض أجهزة Cisco الحقيقية يمكن استخدامه أثناء عملية Password Recovery.

---

# 17. Password Recovery

لو نسيت الـ Password الخاصة بالـ Switch، لا تستطيع الدخول بشكل طبيعي من الـ Console.

في الـ Real Cisco Switch، عملية Password Recovery تعتمد على الدخول عن طريق:

**Console Port**

وليس Telnet.

والسبب إنك تحتاج للوصول للجهاز أثناء عملية الـ Boot نفسها.

المحاضرة توضح أن هذه العملية لا يمكن تطبيقها بنفس الشكل على Packet Tracer لأن Packet Tracer لا يحاكي زر الـ Mode الحقيقي أثناء عملية الـ Boot.

---

## فكرة Password Recovery

الفكرة الأساسية:

1. توصل الجهاز بالـ Console.
2. تدخل في عملية Boot.
3. تستخدم الـ Mode Button أثناء تشغيل الجهاز.
4. تمنع تحميل الـ Startup Configuration بشكل طبيعي.
5. تدخل إلى الجهاز.
6. تصل إلى الـ Configuration القديمة.
7. تغير الـ Password.
8. تعيد الـ Configuration إلى وضعها الطبيعي.
9. تحفظ الـ Configuration.

---

# 18. أهمية config.text في Password Recovery

الجهاز أثناء الـ Boot يبحث عن ملف الـ Configuration.

لو الملف موجود بالاسم المتوقع، يتم تحميله.

أما لو قمت بتغيير اسم الملف، فلن يجده الجهاز.

مثلاً لو كان:

config.text

وقمت بتغييره إلى اسم آخر، فعند الـ Boot لن يجد الـ Switch ملف الـ Startup Configuration.

وبالتالي سيبدأ بدون الـ Configuration المحفوظة.

بعد ذلك تستطيع تحميل الـ Configuration يدوياً إلى الـ Running Configuration، وتعديل الـ Password.

ثم تعيد اسم الملف إلى الاسم الطبيعي وتحفظ الـ Configuration الجديدة.

---

# 19. Remote Management للـ Switch

هنا نصل لنقطة مهمة جداً:

## لماذا لا أضع IP Address على Switch Port عادي؟

لأن الـ Physical Switch Ports في Layer 2 لا يتم التعامل معها مثل Router Interfaces في Layer 3.

لذلك لو أردت أن تعطي الـ Switch IP Address لإدارته عن بُعد، تستخدم:

**SVI – Switch Virtual Interface**

---

# 20. ما هو SVI؟

SVI اختصار لـ:

**Switch Virtual Interface**

وهو Interface منطقي يمثل VLAN.

مثلاً:

interface vlan 1

ثم:

ip address 192.168.100.2 255.255.255.0

ثم:

no shutdown

بهذا أصبح عندك IP Address خاص بالـ Switch نفسه للإدارة.

---

# 21. لماذا VLAN 1؟

في الوضع الافتراضي، Ports السويتش تكون أعضاء في:

**VLAN 1**

لذلك إذا لم تكن قد أنشأت VLANs أخرى، يمكنك استخدام:

interface vlan 1

كـ Management SVI.

لكن في الشبكات الحقيقية قد يتم استخدام Management VLAN منفصلة مثل:

interface vlan 99

حسب تصميم الشبكة.

---

# 22. Default Gateway للـ Switch

لو الـ Switch يريد التواصل مع أجهزة خارج الـ Local Network، يحتاج إلى:

**Default Gateway**

مثلاً:

ip default-gateway 192.168.1.1

الـ Default Gateway يكون عادةً IP Address الخاص بالـ Router الموجود على نفس الشبكة.

الفكرة:

PC

 ↓

Switch SVI

 ↓

Default Gateway

 ↓

Other Networks

بدون Default Gateway، يستطيع الـ Switch التواصل مع الأجهزة الموجودة في نفس الـ Subnet، لكن لن يستطيع إرسال Traffic إلى شبكات أخرى بشكل صحيح.

---

# 23. IPv4 SVI Configuration

مثال عام:

Switch(config)# interface vlan 1

Switch(config-if)# ip address 192.168.100.2 255.255.255.0

Switch(config-if)# no shutdown

Switch(config)# ip default-gateway 192.168.100.1

وبذلك يصبح الـ Switch قابل للإدارة باستخدام IP Address.

---

# 24. التحقق من الـ SVI

للـ IPv4:

show ip interface brief

ستجد مثلاً:

Vlan1    192.168.100.2    YES manual    up    up

وجود:

up/up

يعني أن الـ Interface والـ Protocol يعملان بصورة صحيحة.

---

# 25. IPv6 على الـ SVI

يمكن أيضاً استخدام IPv6.

الأمر:

show ipv6 interface brief

ويمكن أن يظهر للـ Interface أكثر من IPv6 Address.

أهم نوعين:

### Link-Local Address

يستخدم داخل الـ Local Link.

ويبدأ عادةً بـ:

FE80::

### Global Unicast Address

يمكن استخدامه للتواصل عبر الشبكات المختلفة.

---

# 26. Link-Local Address

من النقاط المهمة في المحاضرة أن الـ Interface يمكن أن يقوم بتكوين Link-Local Address تلقائياً.

ويمكن أن يتم تكوينه باستخدام آلية مرتبطة بـ:

**EUI-64**

حيث يتم الاعتماد على MAC Address في تكوين جزء من العنوان.

الفكرة الأساسية:

**MAC Address → EUI-64 → IPv6 Link-Local Address**

---

# 27. Speed وDuplex

كل Port له إعدادات أساسية أهمها:

### Speed

سرعة نقل البيانات.

مثل:

- 10 Mbps
- 100 Mbps
- 1000 Mbps

### Duplex

طريقة الإرسال والاستقبال:

- Half Duplex
- Full Duplex

---

# 28. Half Duplex vs Full Duplex

## Half Duplex

في Half Duplex:

Send OR Receive

لا يمكن للطرف أن يرسل ويستقبل في نفس الوقت.

وهذا يجعل إمكانية حدوث **Collision** موجودة.

## Full Duplex

في Full Duplex:

Send AND Receive

يمكن الإرسال والاستقبال في نفس الوقت.

وبالتالي لا توجد Collisions الناتجة عن CSMA/CD في بيئة Full-Duplex Ethernet.

---

# 29. Auto-Negotiation

السويتش يمكنه استخدام:

**Auto-Negotiation**

حتى يتفاوض مع الـ Neighbor على:

- Speed
- Duplex

مثلاً:

لو الطرف الآخر يستطيع العمل على:

100 Mbps Full Duplex

يمكن للطرفين الاتفاق على هذه الإعدادات.

---

# 30. Manual Configuration

يمكنك إيقاف الـ Auto-Negotiation وتحديد الإعدادات يدوياً.

مثلاً:

interface fastethernet 0/1

speed 100

duplex full

لكن يجب الانتباه إلى أن الطرف الآخر يجب أن يكون متوافقاً.

مثلاً:

Switch A → 100 Mbps Full

Switch B → 10 Mbps Half

هذا يؤدي إلى مشاكل في الاتصال.

---

# 31. Speed/Duplex Mismatch

من أشهر مشاكل الـ Switch Ports:

**Speed/Duplex Mismatch**

مثلاً:

Side A:

100 Mbps

Full Duplex

  

Side B:

100 Mbps

Half Duplex

هذا ممكن يؤدي إلى مشاكل Performance وErrors وCollisions.

لذلك يجب أن تكون إعدادات الطرفين متوافقة.

---

# 32. Fiber Ports

الـ Fiber Ports عادةً تعمل:

**Full Duplex**

ولا يتم التعامل معها بنفس طريقة Half Duplex الخاصة ببعض Ethernet ports القديمة.

كما أن سرعة الـ Fiber Port تكون مرتبطة بنوع الـ Fiber Interface نفسه.

مثلاً:

1000BASE-SX

يعني Gigabit Ethernet.

---

# 33. Auto-MDIX

من الخصائص المهمة:

**Auto-MDIX**

وهي تسمح للجهاز بالتعامل تلقائياً مع نوع الكابل المستخدم.

يعني لا تحتاج دائماً إلى التفكير:

- Straight-through
- Crossover

بعض الأجهزة الحديثة تستطيع اكتشاف نوع الاتصال وتعديل الإرسال والاستقبال تلقائياً.

المحاضرة تشير إلى دعم Auto-MDIX في بعض موديلات Cisco، بينما بعض الموديلات الأقدم تكون ملتزمة بقواعد الكابلات التقليدية.

الأمر المشار إليه لتفعيلها على Interface هو:

mdix auto

---

# 34. معرفة حالة Auto-MDIX

يمكن استخدام أمر مثل:

show controllers ethernet-controller

لمعرفة معلومات مرتبطة بالـ Ethernet Controller والـ Auto-MDIX.

المحاضرة تشير إلى أن بعض هذه المعلومات لا تظهر بنفس الشكل في Packet Tracer.

---

# 35. أوامر مهمة جداً على Switch

## معرفة الـ Interfaces

show interfaces

يعرض معلومات تفصيلية عن الـ Interfaces.

---

## معرفة IPv4 Interfaces

show ip interface brief

يعرض:

- Interface
- IP Address
- Status
- Protocol

---

## معرفة IPv6 Interfaces

show ipv6 interface brief

---

## معرفة الـ Flash

show flash

---

## معرفة الـ Version

show version

ويعطيك معلومات مثل:

- IOS Version
- Device Model
- Operating System
- بعض معلومات الـ Hardware

---

# 36. show history

الأمر:

show history

يعرض الأوامر التي قمت بكتابتها سابقاً في الـ CLI.

مثلاً يمكن أن يظهر:

enable

configure terminal

show flash

show version

show history

وهذا مفيد جداً بدل ما تعيد كتابة الأوامر.

كما يمكنك استخدام:

**↑ Up Arrow**

و:

**↓ Down Arrow**

للتنقل بين الأوامر السابقة.

---

# 37. show interfaces

من أهم أوامر الـ Troubleshooting:

show interfaces

أو Interface محدد:

show interfaces fastethernet 0/18

يعطيك معلومات كثيرة عن الـ Interface، مثل:

- حالة الـ Interface.
- حالة الـ Protocol.
- MAC Address.
- Speed.
- Duplex.
- Bandwidth.
- MTU.
- Input Errors.
- Output Errors.
- CRC.
- Collisions.
- Late Collisions.

---

# 38. Status vs Protocol

من أهم الحاجات في Troubleshooting إنك تفرق بين:

**Interface Status**

و

**Line Protocol**

مثلاً:

FastEthernet0/1 is up

line protocol is up

معناها:

**Up/Up**

والاتصال يعمل بشكل طبيعي.

---

## Down/Down

إذا كانت:

down/down

قد يكون السبب:

- Cable problem
- Device الطرف الآخر غير شغال
- Interface غير متصل

---

## Administratively Down

إذا ظهر:

administratively down

فهذا يعني أن الـ Interface تم إغلاقه باستخدام:

shutdown

والحل:

no shutdown

---

# 39. Input Errors

الـ Input Errors تعبر عن مشاكل حدثت أثناء استقبال البيانات.

ومن أمثلتها:

- Runt
- Giant
- CRC errors

---

# 40. Runt

الـ Runt هو Frame أصغر من الحجم المسموح به.

في Ethernet، الـ Minimum Frame Size هو:

**64 Bytes**

فإذا وصل Frame أصغر من ذلك، يمكن أن يتم اعتباره Runt.

---

# 41. Giant

الـ Giant هو Frame أكبر من الحد المتوقع.

المحاضرة تشير إلى Frames أكبر من:

**1518 Bytes**

كحالة Giant في Ethernet التقليدي.

---

# 42. CRC Error

CRC =

**Cyclic Redundancy Check**

وهي آلية تستخدم لاكتشاف أخطاء في البيانات.

لو حدث تغيير أو تلف في الـ Frame أثناء انتقاله، قد يفشل الـ CRC Check.

ومن الأسباب المحتملة:

- Bad Cable
- Electrical Interference
- Hardware problems
- Duplex mismatch

---

# 43. Collisions

الـ Collision تحدث عندما يحاول أكثر من جهاز الإرسال في نفس الوقت في بيئة Half Duplex.

مثلاً:

Device A → Send

Device B → Send

في نفس الوقت، فيحدث Collision.

لكن في Full Duplex:

Send + Receive simultaneously

لا توجد Collisions بالطريقة المرتبطة بـ Half Duplex Ethernet.

---

# 44. Late Collision

الـ Late Collision هي Collision تحدث بعد مرور وقت معين من بداية إرسال الـ Frame.

المحاضرة تربطها بفكرة أن أحد الأجهزة يبدأ الإرسال، والطرف الآخر لا يكون قد اكتشف الإرسال في الوقت المتوقع بسبب عوامل مثل:

- طول الكابل.
- مشاكل Duplex.
- مشاكل في الاتصال.

وتشير المحاضرة إلى حد **512 bits** في شرح توقيت اكتشاف الـ Collision.

---

# 45. أسباب Late Collision

من الأسباب التي يجب فحصها:

### 1. Cable Too Long

لو الكابل طويل جداً بالنسبة للبيئة المستخدمة، قد يتأخر وصول الإشارة.

### 2. Duplex Mismatch

مثلاً:

Side A → Full Duplex

Side B → Half Duplex

يمكن أن يؤدي ذلك إلى مشاكل وCollisions.

### 3. Physical Layer Problems

مثل:

- Bad cable
- Bad connector
- Interference

---

# 46. Troubleshooting باستخدام show interfaces

لما تواجه مشكلة في Port:

ابدأ بـ:

show interfaces

ثم افحص:

1. هل الـ Interface Up؟
2. هل الـ Protocol Up؟
3. ما هو الـ Speed؟
4. ما هو الـ Duplex؟
5. هل يوجد Input Errors؟
6. هل يوجد CRC Errors؟
7. هل يوجد Collisions؟
8. هل يوجد Late Collisions؟
9. هل يوجد Output Errors؟

---

# 47. ترتيب Troubleshooting

لو الـ Interface Down:

### أولاً: افحص الكابل

هل الكابل:

- موصل؟
- سليم؟
- النوع مناسب؟

### ثانياً: افحص Connectors

تأكد أن الـ Connectors مركبة بشكل صحيح.

### ثالثاً: افحص Speed

هل السرعة متوافقة بين الطرفين؟

### رابعاً: افحص Duplex

هل الطرفان يستخدمان نفس الـ Duplex؟

### خامساً: افحص Hardware

إذا كل شيء سليم وما زالت المشكلة موجودة، قد يكون هناك Hardware problem.

---

# 48. Telnet

Telnet هو Remote Access Protocol.

يستخدم:

**TCP Port 23**

لكن المشكلة الأساسية فيه أنه يعمل بدون تشفير قوي للبيانات، أي أن الـ Communication يكون **Plain Text**.

بالتالي إذا تم التقاط الـ Traffic باستخدام Packet Sniffer مثل Wireshark، يمكن رؤية البيانات الحساسة التي يتم إرسالها عبر Telnet.

---

# 49. SSH

SSH اختصار لـ:

**Secure Shell**

وهو البديل الآمن لـ Telnet في Remote Management.

SSH يوفر تشفيراً للـ Communication بين:

**Client ↔ Network Device**

وبالتالي البيانات لا تنتقل كـ Plain Text مثل Telnet.

---

# 50. SSH Versions

هناك:

- SSH Version 1
- SSH Version 2

والمحاضرة تشير إلى أن SSH يستخدم RSA في عملية التشفير، وأن زيادة حجم المفتاح ترتبط بمستوى أمان أعلى.

كما يتم استخدام:

show ip ssh

لمعرفة حالة SSH والـ Version المدعوم/المستخدم.

---

# 51. التأكد من دعم SSH

قبل إعداد SSH على Cisco device، يمكنك استخدام:

show version

للتأكد من:

- Model
- IOS Version
- IOS Image

وفي المثال الموجود بالمحاضرة يظهر اسم Image مثل:

2960 LAN BASE

ويتم استخدام وجود **K9** كمؤشر في الـ IOS image على دعم خصائص التشفير/SSH.

---

# 52. تفعيل SSH

الفكرة الأساسية لإعداد SSH:

1. وجود IP Address على الجهاز.
2. وجود Hostname.
3. إنشاء Domain Name.
4. إنشاء Local User.
5. توليد RSA Keys.
6. تحديد SSH Version.
7. إعداد VTY Lines.
8. تحديد أن الـ VTY تسمح بـ SSH.
9. استخدام `login local`.

مثال:

username mohamed secret 123

ثم على الـ VTY:

line vty 0 4

login local

transport input ssh

---

# 53. login local

الأمر:

login local

معناه أن الجهاز سيستخدم الـ **Local User Database** للمصادقة.

مثلاً:

username mohamed secret 123

ثم:

line vty 0 4

login local

transport input ssh

عند محاولة الدخول، سيطلب:

Username:

Password:

ثم يتحقق من البيانات من الـ Local Database.

---

# 54. منع Telnet والسماح بـ SSH فقط

الأمر:

transport input ssh

معناه أن الـ VTY Lines ستقبل SSH فقط.

وبالتالي:

SSH → Allowed

Telnet → Not Allowed

وهذا أفضل أمنياً من السماح بـ Telnet.

---

# 55. معرفة جلسات SSH الحالية

من الأوامر المذكورة:

show ssh

ويستخدم لمعرفة معلومات عن جلسات SSH الحالية.

يعني تستطيع معرفة من المتصل بالجهاز عبر SSH.

---

# 56. Basic Router Configuration

المحاضرة تنتقل بعد ذلك لبعض الـ Basic Router Configuration.

من الأشياء الأساسية:

### Hostname

hostname R1

### Enable Password

لتأمين الوصول إلى Privileged EXEC Mode.

### Console Password

line console 0

password ...

login

### VTY Password

line vty 0 4

password ...

login

### Encrypt Passwords

service password-encryption

### MOTD Banner

يمكن وضع رسالة تظهر للمستخدم عند الدخول.

---

# 57. Dual Stack

يمكن للجهاز أن يعمل بـ:

**IPv4 + IPv6**

في نفس الوقت.

وهذا يسمى:

**Dual Stack**

يعني نفس الـ Interface يمكن أن يكون عليه:

- IPv4 Address
- IPv6 Address

---

# 58. Interface Configuration على Router

يمكن الدخول إلى Interface:

interface gigabitethernet 0/0

ثم إعطاؤه IPv4:

ip address 192.168.1.1 255.255.255.0

ثم:

no shutdown

ويمكن إضافة Description:

description LAN Connection

والـ Description مفيدة في معرفة وظيفة الـ Interface.

---

# 59. Loopback Interface

الـ Loopback Interface هو:

**Logical / Virtual Interface**

يعني ليس Physical Port حقيقي.

مثلاً:

interface loopback 0

ثم:

ip address ...

---

# 60. لماذا نستخدم Loopback؟

من أهم الأفكار الموجودة في المحاضرة أن الـ Loopback Interface يمكن أن توفر Interface منطقية تظل غالباً:

**Up/Up**

طالما أن الـ Router نفسه يعمل.

وبالتالي يمكن استخدامها في العديد من الاستخدامات مثل:

- Management
- Routing Protocols
- Router Identification
- اختبار الاتصال
- توفير عنوان ثابت للـ Router

---

# 61. مثال Loopback

يمكن إنشاء أكثر من Loopback Interface.

مثلاً:

interface loopback 0

ip address 8.8.8.8 255.255.255.255

ثم عند استخدام:

show ip route

ستظهر الشبكة الخاصة بالـ Loopback كشبكة متصلة.

كما أن:

show ip interface brief

سيعرض الـ Loopback كـ Interface عادي وله IP وحالة Interface.

---

# 62. show ip route

الأمر:

show ip route

يعرض الـ Routing Table.

ومن أهم الرموز:

### C

تعني:

**Connected**

أي الشبكة متصلة مباشرة بالـ Router.

### L

تعني:

**Local**

وهي الـ Local Route الخاصة بعنوان الـ Interface نفسه.

المحاضرة تشير إلى أن ظهور الـ L أصبح واضحاً في إصدارات IOS الحديثة.

---

# 63. C و L في Routing Table

لو عندك Interface:

192.168.1.1/24

قد ترى:

C 192.168.1.0/24

L 192.168.1.1/32

معنى ذلك:

- `C` → الشبكة المتصلة مباشرة.
- `L` → عنوان الـ Interface نفسه.

ونفس الفكرة موجودة مع IPv6.

---

# 64. IPv6 على Router

عند تفعيل IPv6 على Interface، يمكن أن يكون عليه:

- Link-Local Address
- Global Unicast Address

والـ Link-Local يمكن أن يتم توليده تلقائياً.

أما الـ Global Unicast Address فيمكن تكوينه Static.

---

# 65. IPv6 Neighbor Discovery

المحاضرة تتطرق أيضاً إلى فكرة الـ **Solicited-Node Multicast Address**.

الفكرة أن IPv6 يستخدم Multicast Groups مرتبطة بالـ Interface Addresses، وتستخدم في آليات مثل Neighbor Discovery.

ومن خلال ذلك يستطيع الجهاز الوصول إلى الـ Neighbor بدون الاعتماد على Broadcast بالشكل المستخدم في IPv4.

---

# أهم Commands في المحاضرة

احفظ الأوامر دي كويس لأنها من أهم أجزاء المحاضرة:

show flash

عرض محتويات الـ Flash.

show boot

عرض معلومات الـ Boot.

show version

عرض IOS Version وDevice Information.

show history

عرض الأوامر السابقة.

show interfaces

عرض معلومات تفصيلية عن الـ Interfaces.

show ip interface brief

عرض حالة IPv4 Interfaces.

show ipv6 interface brief

عرض حالة IPv6 Interfaces.

show vlan brief

عرض الـ VLANs.

show ip route

عرض IPv4 Routing Table.

show ip ssh

عرض حالة SSH.

show ssh

عرض جلسات SSH.

---

# أهم Configuration Commands

## Management SVI

interface vlan 1

ip address 192.168.100.2 255.255.255.0

no shutdown

## Default Gateway

ip default-gateway 192.168.100.1

## Speed

interface fastethernet 0/1

speed 100

## Duplex

duplex full

## Auto-MDIX

mdix auto

## SSH

username mohamed secret 123

  

line vty 0 4

login local

transport input ssh

## Loopback

interface loopback 0

ip address X.X.X.X 255.255.255.255

---

# الخلاصة المهمة جداً للمحاضرة

لو عايز تحفظ المحاضرة كـ **mental map**، امشِ بالترتيب ده:

**Switch Boot**

POST  
↓  
Boot Loader  
↓  
IOS من Flash  
↓  
Startup Configuration  
↓  
Running Configuration

---

**Switch Management**

Switch  
↓  
SVI  
↓  
IP Address  
↓  
Default Gateway  
↓  
Remote Management

---

**Port Configuration**

Port  
↓  
Speed  
↓  
Duplex  
↓  
Auto-Negotiation  
↓  
Compatibility with Neighbor

---

**Troubleshooting**

`show interfaces`

↓

Up/Up → غالباً تمام

Down/Down → Physical/Link problem

Administratively Down → `no shutdown`

↓

افحص:

- Cable
- Connector
- Speed
- Duplex
- CRC
- Runt
- Giant
- Collisions
- Late Collisions

---

**Remote Access**

Telnet  
→ TCP 23  
→ Plain Text  
→ أقل أماناً

SSH  
→ Secure Remote Access  
→ Encryption  
→ Local Username/Password  
→ `login local`  
→ `transport input ssh`

---

**Router**

Physical Interface  
+  
Loopback Interface  
+  
IPv4  
+  
IPv6  
+  
Routing Table

وفي الـ Routing Table:

**C = Connected**

**L = Local**

وده يلخص الهيكل الأساسي للمحاضرة بالكامل.