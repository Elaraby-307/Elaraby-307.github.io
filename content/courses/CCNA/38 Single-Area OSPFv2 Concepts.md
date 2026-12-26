---
order: 29
---



# OSPF — Open Shortest Path First

## 1. مقدمة عن OSPF

بعد ما اتعرفنا على مفهوم **Routing** ووظيفة الـ **Router** والطرق المختلفة للـ Routing، هنبدأ أول Dynamic Routing Protocol وهو:

**OSPF — Open Shortest Path First**

الـ OSPF من أهم وأشهر بروتوكولات الـ Dynamic Routing، ويُستخدم بشكل واسع داخل الشبكات الكبيرة.

OSPF يُدرس بطريقتين أساسيتين:

- **Single Area**
- **Multi Area**

في الأساسيات بنركز على **Single Area**، وبعد كده بننتقل لفكرة الـ Multi Area.

الهدف الأساسي من OSPF هو إنه يتعلم الـ Remote Networks، يحسب أفضل طريق للوصول إليها، وبعد ذلك يبني الـ **Routing Table** التي يستخدمها الـ Router في عملية الـ Forwarding.

---

# 2. OSPF هو Link-State Protocol

الـ OSPF يعتبر:

**Link-State Routing Protocol**

وده معناه إن الـ OSPF بيحسب أفضل Path اعتمادًا على حالة الـ **Links** والـ **Cost**، وليس فقط على عدد الـ Hops.

وده يختلف عن **RIP**.

### RIP

RIP يعتمد على:

**Hop Count**

يعني لو عندك طريقين:

- Path فيه 2 Routers
- Path فيه 4 Routers

فالـ RIP غالبًا يختار الطريق الذي يحتوي على عدد Hops أقل.

لكن OSPF لا يهتم فقط بعدد الـ Hops، وإنما يعتمد على الـ **Cost**، والذي يرتبط بالـ **Bandwidth**.

لذلك ممكن OSPF يختار Path فيه Routers أكثر إذا كان الـ Cost الكلي للطريق أقل.

---

# 3. Administrative Distance

لو عندك أكثر من Routing Protocol بيتعلم نفس الـ Network، فالـ Router ممكن يكون عنده أكثر من Route لنفس الشبكة.

مثلاً:

- RIP → AD = 120
- OSPF → AD = 110

الـ Router يختار الـ Route صاحب **Administrative Distance الأقل**.

لذلك:

**OSPF AD = 110**

أفضل من:

**RIP AD = 120**

وبالتالي Route الذي تعلمه OSPF سيكون هو الذي يتم اختياره للـ Routing Table، إذا لم توجد عوامل أخرى تغيّر الاختيار.

---

# 4. أهم مميزات OSPF

من أهم الأسباب التي جعلت OSPF منتشرًا:

### 1. Fast Convergence

يعني OSPF يستطيع اكتشاف التغييرات في الشبكة وإعادة حساب الـ Routes بسرعة نسبيًا.

لو Link وقع أو Topology اتغيرت، OSPF يستطيع إعادة حساب أفضل Path.

### 2. Scalability

RIP لديه مشكلة في الشبكات الكبيرة، لأنه يعتمد على Hop Count، والـ Maximum Hop Count فيه هو:

**15 Hops**

والـ 16 يعتبر:

**Unreachable**

أما OSPF فهو مناسب أكثر للشبكات الكبيرة.

ومع استخدام **Multi-Area OSPF** يمكن تقسيم الشبكة إلى Areas لتقليل حجم الـ Database والـ SPF calculations.

---

# 5. OSPF Tables / Databases

عندما تشغل OSPF على Router، يكون عندك 3 معلومات أساسية:

## 1. Neighbor Table

تحتوي على الـ Routers التي أصبح بينها وبين الـ Router الحالي علاقة OSPF Neighbor.

يمكن عرضها باستخدام:

```
show ip ospf neighbor
```

مثلاً Router 1 ممكن يكون عنده:

- Neighbor Router 2
- Neighbor Router 3

لكن Router 2 سيكون عنده Neighbor Table مختلفة حسب الجيران المتصلين به.

---

## 2. LSDB — Link-State Database

الـ LSDB تحتوي على معلومات عن الـ Network Topology التي تعلمها OSPF.

لو عندك Network فيها 50 Router، فالـ Router يحتاج معلومات عن الـ Routers والـ Links الموجودة في الـ OSPF Area الخاصة به.

في **Single Area** تكون معلومات الـ LSDB متقاربة/متطابقة بين Routers داخل نفس الـ Area بعد اكتمال الـ OSPF synchronization.

يمكن عرضها باستخدام:

```
show ip ospf database
```

---

## 3. Routing Table

دي النتيجة النهائية.

بعد ما OSPF:

1. يتعرف على الـ Neighbors
2. يتبادل معلومات الـ Link-State
3. يبني الـ LSDB
4. يشغل SPF Algorithm
5. يحسب أفضل Paths

يضع أفضل Routes في:

**Routing Table**

وتقدر تشوفها باستخدام:

```
show ip route
```

---

# 6. OSPF يعمل إزاي؟

عند تشغيل OSPF على مجموعة Routers، الـ Routers تبدأ تتواصل مع بعضها باستخدام مجموعة من الرسائل.

أهم OSPF Messages هي:

1. **Hello**
2. **Database Description — DBD**
3. **Link-State Request — LSR**
4. **Link-State Update — LSU**
5. **Link-State Acknowledgment — LSAck**

كل Message لها وظيفة مختلفة.

---

# 7. OSPF Router ID

أول شيء مهم في OSPF هو إن كل Router لازم يكون له:

**Router ID**

الـ Router ID هو Identifier يستخدمه OSPF لتمييز كل Router عن الآخر.

ويكون في صورة IPv4 Address، مثل:

```
1.1.1.1
```

أو:

```
10.10.10.10
```

---

# 8. كيف يختار OSPF الـ Router ID؟

حسب المحاضرة، الاختيار يكون بالترتيب:

### أولاً: Manual Router ID

لو أنت حددت Router ID بنفسك، يتم استخدامه.

مثلاً:

```
router ospf 1
 router-id 1.1.1.1
```

---

### ثانيًا: أعلى Loopback IP

لو لم تحدد Router ID يدويًا، ينظر OSPF إلى الـ Loopback Interfaces ويختار أعلى IP.

مثلاً:

```
Loopback0 = 1.1.1.1
Loopback1 = 11.11.11.11
```

فالـ Router ID سيكون:

```
11.11.11.11
```

---

### ثالثًا: أعلى Physical Interface IP

لو لا يوجد Manual Router ID ولا Loopback، يتم اختيار أعلى IP موجود على الـ Physical Interfaces.

مثلاً:

```
F0/0 = 10.0.0.1
F0/1 = 11.0.0.1
F0/2 = 13.0.0.1
```

سيكون:

```
Router ID = 13.0.0.1
```

---

# 9. تغيير Router ID

لو غيرت الـ Router ID، التغيير لا يظهر بالضرورة فورًا.

يمكن أن تحتاج إلى إعادة تشغيل OSPF أو الـ Router حتى يبدأ استخدام الـ Router ID الجديد.

مثال:

```
router ospf 1
 router-id 4.4.4.4
```

ومن الطرق المذكورة في المحاضرة لتطبيق التغيير:

- Restart للـ Router
- Reset للـ OSPF process
- انتظار إعادة إنشاء الـ OSPF process حسب الحالة

ومن الأوامر المستخدمة لإعادة تشغيل OSPF process:

```
clear ip ospf process
```

---

# 10. Neighbor Discovery

بعد تحديد Router ID، يبدأ OSPF في التعرف على الـ Neighbors.

المرحلة دي تسمى:

**Neighbor Discovery**

ويتم ذلك باستخدام:

**Hello Message**

الـ Router يرسل Hello إلى الـ Routers المتصلة به مباشرة.

إذا Router 1 أرسل Hello إلى Router 2، Router 2 يرد عليه بـ Hello.

وبكده يبدأ كل Router يعرف:

> مين الـ OSPF Routers المتصلين بيا؟

---

# 11. OSPF Hello Multicast Address

في OSPFv2، الـ Hello packets يتم إرسالها إلى:

```
224.0.0.5
```

وهذا هو عنوان Multicast الخاص بـ:

**All OSPF Routers**

---

# 12. Neighbor Table

بعد تبادل الـ Hello Messages، يبدأ Router في تكوين الـ Neighbor Table.

مثلاً Router 1 ممكن يكون عنده:

```
Neighbor ID
4.4.4.4
5.5.5.5
```

مع معلومات أخرى مثل الـ Interface التي يصل من خلالها إلى الـ Neighbor.

يمكن مشاهدة ذلك باستخدام:

```
show ip ospf neighbor
```

---

# 13. تبادل الـ Link-State Information

بعد اكتشاف الـ Neighbors، يبدأ Routers في مقارنة معلومات الـ OSPF الموجودة لديهم.

هنا تظهر مجموعة الرسائل:

### Database Description — DBD

الـ DBD تعطي Router فكرة عن محتويات الـ LSDB الموجودة عند Router آخر.

بمعنى بسيط:

> "إيه المعلومات اللي عندك في الـ Database؟"

بعد المقارنة، لو Router اكتشف إن عند الـ Neighbor معلومات هو لا يمتلكها، يطلبها.

---

# 14. Link-State Request — LSR

لو Router محتاج Information معينة من Neighbor، يرسل:

**LSR — Link-State Request**

بمعنى:

> "أنا محتاج الـ Link-State Information دي."

---

# 15. Link-State Update — LSU

الـ Neighbor يرد ويرسل المعلومات المطلوبة باستخدام:

**LSU — Link-State Update**

الـ LSU تحتوي على الـ LSA information المطلوبة.

---

# 16. Link-State Acknowledgment — LSAck

بعد استلام الـ Link-State information، Router يرسل:

**LSAck**

لتأكيد استلام المعلومات.

إذن العملية الأساسية:

**DBD → LSR → LSU → LSAck**

---

# 17. النتيجة: بناء LSDB

بعد تبادل الـ LSAs بين الـ Routers، كل Router يحصل على المعلومات التي يحتاجها عن الـ Topology.

في النهاية يصبح عنده:

**LSDB**

تحتوي على معلومات الـ OSPF الخاصة بالـ Area.

---

# 18. SPF Algorithm — Dijkstra

بعد بناء الـ LSDB، يأتي دور الـ:

**SPF Algorithm**

والـ Algorithm يعتمد على خوارزمية:

**Dijkstra**

الهدف منها حساب أفضل Path من الـ Router الحالي إلى باقي الشبكات.

الـ Router يحول معلومات الـ LSDB إلى صورة تشبه:

**Graph**

ثم يحسب الـ Cost لكل Path.

---

# 19. OSPF Cost

الـ OSPF يعتمد على:

**Cost**

والـ Cost مرتبط بالـ Bandwidth.

المعادلة المذكورة في المحاضرة:

```
Cost = Reference Bandwidth / Interface Bandwidth
```

والـ Reference Bandwidth التقليدي يكون:

```
10^8
```

أي:

```
100,000,000
```

---

## مثال: Fast Ethernet

لو عندنا:

```
Bandwidth = 100 Mbps
```

فإن:

```
Cost = 100,000,000 / 100,000,000
     = 1
```

إذن:

**FastEthernet Cost = 1**

---

## مثال: Gigabit Ethernet

لو:

```
Bandwidth = 1 Gbps
```

وباستخدام Reference Bandwidth التقليدي:

```
Cost = 100,000,000 / 1,000,000,000
     = 0.1
```

وبسبب طريقة تمثيل الـ OSPF للـ Cost، قد تحتاج إلى تعديل الـ Reference Bandwidth عند استخدام سرعات أعلى، حتى تظل الفروقات بين الـ Interfaces واضحة.

---

# 20. Reference Bandwidth

لو الشبكة تحتوي على Interfaces بسرعات عالية مثل:

- Gigabit Ethernet
- 10 Gigabit Ethernet

فقد تحتاج إلى تغيير الـ Reference Bandwidth حتى لا تحصل على نفس الـ Cost لعدة Interfaces مختلفة.

مثلاً:

```
auto-cost reference-bandwidth 10000
```

ويتم استخدام نفس قيمة الـ Reference Bandwidth بشكل متناسق بين Routers.

---

# 21. اختيار أفضل Path

بعد ما OSPF يرسم الـ Topology ويضع الـ Cost على كل Link، يبدأ يحسب مجموع الـ Costs.

مثلاً لو عندك Path:

```
R1 → R2 → Network
```

والـ Costs:

```
R1 → R2 = 1
R2 → Network = 1
```

إذن:

```
Total Cost = 1 + 1 = 2
```

لو Path آخر:

```
R1 → R3 → Network
```

والـ Costs:

```
1 + 3 = 4
```

فالـ OSPF يختار:

```
Cost 2
```

لأنه أفضل من:

```
Cost 4
```

---

# 22. Equal-Cost Load Balancing

لو OSPF وجد أكثر من Path لهم نفس الـ Cost، يمكنه استخدام:

**Equal-Cost Load Balancing**

مثلاً:

```
Path 1 = Cost 2
Path 2 = Cost 2
```

في الحالة دي يمكن للـ Router استخدام المسارين للوصول إلى نفس الـ Destination.

مثلاً:

```
Network 14
     ↙    ↘
   F1      F2
```

لو:

```
Cost via F1 = 2
Cost via F2 = 2
```

يمكن وضع المسارين في الـ Routing Table.

---

# 23. من LSDB إلى Routing Table

ممكن تلخص عملية OSPF بالشكل ده:

```
Hello
  ↓
Neighbor Discovery
  ↓
LSA Exchange
  ↓
LSDB
  ↓
SPF / Dijkstra
  ↓
SPF Tree
  ↓
Best Path
  ↓
Routing Table
  ↓
Forwarding
```

ودي من أهم الأفكار في المحاضرة.

---

# 24. OSPF Convergence

الـ Router يمر بمجموعة مراحل للوصول إلى حالة الـ Full.

أهم الـ OSPF Neighbor States المذكورة:

1. **Down**
2. **Init**
3. **2-Way**
4. **ExStart**
5. **Exchange**
6. **Loading**
7. **Full**

---

## Down

معناها إن الـ Router لا يوجد عنده Neighbor relationship فعالة.

بمعنى إن OSPF لم يبدأ Neighbor communication بشكل صحيح.

---

## Init

الـ Router استقبل Hello من Neighbor، لكن الـ Neighbor لم يظهر بعد في الـ Hello الذي يستقبله Router منه.

بمعنى بسيط:

> أنا شوفتك، لكن لسه مش متأكد إنك شايفني.

---

## 2-Way

هنا الـ Routers أصبحوا شايفين بعض.

يعني:

```
R1 → Hello → R2
R2 → Hello → R1
```

وبالتالي أصبح الاتصال:

**Two-Way**

---

## ExStart

هنا يبدأ الـ Routers في تحديد طريقة تبادل الـ Database.

في بعض أنواع الشبكات يتم تحديد:

- Master
- Slave

ويتم تحديد الـ Master بناءً على معايير OSPF الخاصة بالـ adjacency، ومنها Router ID.

---

## Exchange

هنا يتم تبادل:

**Database Description**

والـ Routers تبدأ تقارن الـ LSDB information.

---

## Loading

لو Router اكتشف إنه محتاج معلومات إضافية، يبدأ يطلبها باستخدام:

```
LSR
```

ويستقبل:

```
LSU
```

ثم يؤكد الاستلام باستخدام:

```
LSAck
```

---

## Full

الوصول إلى:

**Full**

يعني إن الـ OSPF adjacency أصبحت مكتملة وتمت مزامنة الـ LSDB بين الـ Neighbors.

---

# 25. نقطة مهمة جدًا في Troubleshooting

الـ OSPF State ممكن تساعدك جدًا في معرفة المشكلة.

مثلاً:

### لو الـ Router واقف عند Init

فده ممكن يشير إلى مشكلة في:

- Hello communication
- Network configuration
- Hello/Dead timers
- أو عدم وصول الـ Hello بالشكل المتوقع

---

### لو واقف عند ExStart

ركز على عملية:

**Master / Slave election**

ومشاكل الـ MTU من أشهر الأشياء التي تُفحص عمليًا عند مشاكل ExStart/Exchange.

---

### لو وصل Loading

فهذا يعني إن الـ Routers وصلوا لمراحل متقدمة، لكن ما زال هناك LSAs يتم طلبها وتحميلها.

---

### لو وصل Full

فده معناه إن الـ OSPF adjacency اكتملت.

---

# 26. Hello Timer و Dead Timer

بعد تكوين الـ Neighbor relationship، يستمر OSPF في إرسال Hello Messages.

حسب المحاضرة:

```
Hello Interval = 10 seconds
```

والـ Dead Interval:

```
Dead Interval = 40 seconds
```

أي:

```
Dead = 4 × Hello
```

وظيفة الـ Hello بعد تكوين الـ Neighbor هي التأكد من أن الـ Neighbor ما زال موجودًا ويعمل.

لو الـ Router لم يستقبل Hello خلال الـ Dead Interval، يعتبر الـ Neighbor Down.

---

# 27. Point-to-Point Network

في الـ Point-to-Point Network يكون عندك Routerين فقط على الـ Link.

في هذه الحالة لا تحتاج إلى انتخاب:

- DR
- BDR

لأن العلاقة مباشرة بين Routerين.

ويتم اختيار:

- Master
- Slave

لعملية Database Exchange.

في المحاضرة تم توضيح أن الـ Priority في Point-to-Point تكون:

```
0
```

ولذلك لا تستخدم Priority لاختيار DR/BDR على هذا النوع من الشبكات.

---

# 28. Broadcast Network

الوضع يختلف عندما تكون الشبكة:

**Broadcast Multi-Access Network**

مثل Ethernet LAN.

لو عندك عدد كبير من Routers على نفس الشبكة، لو كل Router أرسل LSA مباشرة إلى كل Router آخر، عدد الـ Adjacencies والرسائل سيزيد جدًا.

لذلك OSPF يستخدم:

- **DR — Designated Router**
- **BDR — Backup Designated Router**
- **DROther**

---

# 29. DR Election

في Broadcast Network يتم عمل Election لاختيار:

**DR**

و:

**BDR**

والـ Routers الباقية تصبح:

**DROther**

---

# 30. OSPF Priority

الـ OSPF Interface Priority في Broadcast Network تكون افتراضيًا:

```
1
```

والقيم الممكنة:

```
0 – 255
```

### Priority = 0

لو خليت:

```
ip ospf priority 0
```

فالـ Router:

**لن يشارك في DR/BDR Election**

ويصبح:

**DROther**

---

# 31. كيف يتم اختيار DR؟

الاختيار يكون بناءً على:

1. أعلى **OSPF Priority**
2. إذا كانت الـ Priority متساوية → أعلى **Router ID**

مثلاً:

```
R1 → Priority 1
R2 → Priority 1
R3 → Priority 200
```

إذن:

```
R3 = DR
```

ولو الـ Priority متساوية، ننتقل إلى Router ID.

---

# 32. DR Election تتم لكل Network بشكل مستقل

دي نقطة مهمة جدًا.

الـ DR Election ليست على مستوى الـ Router كله.

بل تتم:

**Per Network / Per Segment**

يعني Router واحد ممكن يكون:

```
DR في Network A
```

وفي نفس الوقت:

```
BDR أو DROther في Network B
```

حسب الـ Priority والـ Router IDs الموجودة في كل Segment.

---

# 33. وظيفة الـ DR والـ BDR

الهدف الأساسي من DR/BDR هو تقليل كمية الـ OSPF Adjacencies والـ LSA Exchange على الـ Broadcast Network.

بدل ما كل Router يعمل Full adjacency مع كل Router آخر، يتم تنظيم عملية التبادل عن طريق:

**DR / BDR**

الـ DR يعمل كأنه نقطة تجميع وتوزيع لمعلومات الـ Link-State على الـ Segment.

---

# 34. Multicast Addresses المهمة

في OSPFv2:

### 224.0.0.5

يستخدم للتواصل مع:

**All OSPF Routers**

---

### 224.0.0.6

يستخدم للتواصل مع:

**All OSPF DR/BDR Routers**

بالتالي:

```
224.0.0.5 → All OSPF Routers
224.0.0.6 → DR / BDR
```

ودي من الأسئلة المهمة جدًا في الـ Interviews.

---

# 35. لماذا نستخدم DR و BDR؟

تخيل عندك:

```
7 Routers
```

على نفس Broadcast Network.

لو كل Router عمل adjacency مباشرة مع كل Router آخر، عدد العلاقات هيكون كبير.

عدد الـ Pairwise Relationships:

```
N × (N - 1) / 2
```

مثلاً:

```
7 × 6 / 2 = 21
```

بدل ما يكون عندك Full adjacency بين كل Router وكل Router، الـ DR/BDR يقلل الـ Adjacencies المطلوبة وينظم عملية تبادل الـ LSAs.

---

# 36. BDR

الـ BDR هو:

**Backup Designated Router**

وظيفته إنه يكون البديل للـ DR.

لو الـ DR وقع:

```
BDR → DR
```

وبعد ذلك يتم انتخاب BDR جديد.

وده مهم جدًا لأن الشبكة تفضل قادرة على استمرار عملية الـ OSPF بدون الحاجة لإعادة بناء كل شيء من البداية.

---

# 37. OSPF Packet Types

احفظ الخمسة دول كويس:

### 1. Hello

تستخدم في:

- Neighbor Discovery
- المحافظة على الـ Neighbor relationship

---

### 2. DBD

**Database Description**

تستخدم في وصف/مقارنة محتويات الـ LSDB.

---

### 3. LSR

**Link-State Request**

تطلب معلومات ناقصة من الـ Neighbor.

---

### 4. LSU

**Link-State Update**

تحمل الـ LSAs المطلوبة.

---

### 5. LSAck

**Link-State Acknowledgment**

تؤكد استلام الـ LSAs.

---

# 38. OSPFv2 و OSPFv3

المحاضرة تفرق بين:

### OSPFv2

يستخدم مع:

**IPv4**

### OSPFv3

يستخدم أساسًا مع:

**IPv6**

الميكانيزم الأساسي متشابه، لكن توجد اختلافات في طريقة التعامل مع العناوين وبعض تفاصيل البروتوكول.

في OSPFv3 يتم استخدام IPv6 Link-Local Addresses في الـ Neighbor communication.

---

# 39. OSPFv3 Multicast

في OSPFv3 يتم استخدام:

```
FF02::5
```

لـ All OSPF Routers.

و:

```
FF02::6
```

للـ DR/BDR.

يعني مقارنة سريعة:

```
OSPFv2:
224.0.0.5 → All OSPF Routers
224.0.0.6 → DR/BDR

OSPFv3:
FF02::5 → All OSPF Routers
FF02::6 → DR/BDR
```

---

# 40. OSPF ليس TCP ولا UDP

OSPF لا يعمل باستخدام:

```
TCP
```

ولا:

```
UDP
```

بل هو Routing Protocol يعمل مباشرة فوق IP.

لذلك OSPF لا يستخدم TCP/UDP Port مثل بعض البروتوكولات الأخرى.

---

# 41. OSPF Authentication

يمكن استخدام Authentication لحماية OSPF communication.

المحاضرة تشير إلى استخدام:

**MD5**

بحيث يتم استخدام Authentication mechanism للتحقق من رسائل OSPF.

---

# 42. LSA Types

الـ LSU يمكن أن تحتوي على LSAs.

والمحاضرة تشير إلى وجود:

**11 LSA Types**

كل Type من الـ LSA له وظيفة ومكان استخدام مختلف.

التفاصيل الكاملة لأنواع الـ LSAs يتم تناولها بشكل أعمق في جزء لاحق.

---

# 43. Single Area OSPF

في **Single Area** تكون الـ Routers كلها داخل Area واحدة.

مثلاً:

```
Area 0

R1 —— R2 —— R3 —— R4
```

كل الـ Routers تشارك معلومات الـ Link-State داخل الـ Area.

ومع زيادة عدد الـ Routers، تكبر:

- LSDB
- SPF calculations
- Topology

وبالتالي يزيد الحمل.

---

# 44. Multi-Area OSPF

لحل مشكلة كبر الشبكات، يمكن تقسيم OSPF إلى:

**Multiple Areas**

مثلاً:

```
Area 1
   |
Area 0
   |
Area 51
```

بدل ما كل Router يحتفظ بكل تفاصيل كل الشبكة، يتم تقسيم الشبكة إلى Areas.

وده يقلل حجم الـ LSDB داخل كل Area ويقلل عمليات الـ SPF.

---

# 45. Area 0

في OSPF Multi-Area يوجد:

**Area 0**

وتسمى:

**Backbone Area**

والـ Areas الأخرى تكون مرتبطة بالـ Area 0 حسب تصميم OSPF.

مثلاً:

```
Area 1
   |
Area 0
   |
Area 51
```

---

# 46. Area Border Router — ABR

الـ Router الذي يربط بين Areas يسمى:

**ABR — Area Border Router**

مثلاً:

```
Area 1
   |
  R1
   |
Area 0
```

إذا كان R1 عضوًا في Area 1 وArea 0، فهو:

**ABR**

والـ ABR يحتاج يحتفظ بمعلومات مرتبطة بالـ Areas التي يربط بينها.

---

# 47. Virtual Link

لو حصل Design غير صحيح وأصبحت Area معينة غير متصلة بشكل مباشر بالـ Area 0، يمكن استخدام:

**Virtual Link**

فكرته إنه يجعل OSPF يتعامل مع Area 0 وكأن هناك اتصالًا منطقيًا بينها وبين Area التي لا ترتبط بها مباشرة.

بالتالي:

**Virtual Link = Logical connection used to provide/restore a logical path to Area 0**

والمحاضرة تؤكد أن استخدام Virtual Link يكون عند وجود مشكلة أو Constraint في الـ Design، وليس كحل طبيعي لتصميم الشبكة من البداية.

---

# 48. Autonomous System

الـ OSPF يعتبر:

**IGP — Interior Gateway Protocol**

ويستخدم داخل Autonomous System.

أما لو بتتكلم عن Routing بين Autonomous Systems مختلفة، فهنا يظهر:

**BGP**

---

# 49. Redistribution

لو عندك Autonomous Systems أو Routing Domains تستخدم Routing Protocols مختلفة، مثل:

```
OSPF
```

وفي جزء آخر:

```
EIGRP
```

أو:

```
IS-IS
```

يمكن استخدام:

**Route Redistribution**

بحيث يتم نقل Routes من Routing Protocol إلى Routing Protocol آخر.

مثلاً:

```
OSPF ←→ Redistribution ←→ EIGRP
```

والـ Router الذي يقوم بعملية الربط يمكن أن يكون Router عادي، وليس بالضرورة ABR.

---

# 50. الخلاصة النهائية للمحاضرة

عملية OSPF كلها ممكن تحفظها كـ Flow واحد:

```
1. Configure OSPF
        ↓
2. Select Router ID
        ↓
3. Send Hello
        ↓
4. Discover Neighbors
        ↓
5. Establish Adjacency
        ↓
6. Exchange Database Information
        ↓
7. Build LSDB
        ↓
8. Run SPF / Dijkstra
        ↓
9. Build SPF Tree
        ↓
10. Calculate Best Paths
        ↓
11. Install Routes
        ↓
12. Routing Table
        ↓
13. Forward Traffic
```

وأهم 3 Tables في OSPF:

```
Neighbor Table
      ↓
LSDB
      ↓
Routing Table
```

وأهم 5 OSPF Messages:

```
Hello
DBD
LSR
LSU
LSAck
```

وأهم Multicast Addresses في OSPFv2:

```
224.0.0.5 → All OSPF Routers
224.0.0.6 → DR / BDR
```

وأهم States:

```
Down
Init
2-Way
ExStart
Exchange
Loading
Full
```

وأهم فكرة في الحساب:

```
LSDB
  ↓
SPF / Dijkstra
  ↓
SPF Tree
  ↓
Best Path
  ↓
Routing Table
```

وأهم فرق في أنواع الشبكات:

```
Point-to-Point
→ No DR/BDR election

Broadcast
→ DR / BDR / DROther
```

وأهم فرق بين النسخ:

```
OSPFv2 → IPv4
OSPFv3 → IPv6
```