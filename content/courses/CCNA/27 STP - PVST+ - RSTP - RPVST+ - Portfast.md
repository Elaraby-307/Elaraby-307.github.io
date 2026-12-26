---
order: 26
---


## 1. ما هو Spanning Tree Protocol؟

الـ **Spanning Tree Protocol (STP)** هو مجموعة من البروتوكولات التي تعمل على الـ **Switches**، والهدف الأساسي منها هو:

> **منع الـ Layer 2 Loops مع الحفاظ على الـ Redundancy في الشبكة.**

يعني لو عندي أكثر من مسار بين الـ Switches، STP يقوم باختيار مسار معيّن ويقوم بعمل **Blocking** لبعض الـ Ports حتى يمنع حدوث Loop.

وفي حالة حدوث مشكلة في الـ Active Link، يستطيع STP إعادة تشغيل الـ Port الذي كان معمول له Blocking تلقائيًا، وبالتالي تستمر الشبكة في العمل.

---

# 2. Redundancy

الـ **Redundancy** معناها وجود أكثر من وسيلة أو مسار لتحقيق نفس الوظيفة.

مثلاً، بدل ما يكون عندي:

```
Switch ───── Core Switch
```

ممكن أعمل أكثر من Link:

```
Switch ───── Core Switch
   ╲         ╱
    ╲       ╱
```

الهدف هنا أن لو Link وقع، يبقى عندي Link آخر أستخدمه.

الـ Redundancy مهمة جدًا في تصميم الشبكات، لأنها تمنع أن يكون عندي **Single Point of Failure**.

لكن المشكلة أن الـ Redundancy في Layer 2 ممكن تؤدي إلى **Loops**.

---

# 3. Layer 2 Loops

عندما يكون عندي أكثر من مسار بين الـ Switches، ممكن تتكون حلقة:

```
       SW1
      /   \
     /     \
   SW2 ─── SW3
```

لو الـ Switches كلها Forwarding، فالـ Broadcast Frames ممكن تلف داخل الشبكة باستمرار.

مثلاً الجهاز يرسل Broadcast، والـ Switch يستقبله ويعمل له Flooding من باقي الـ Ports.

الـ Frame ممكن يرجع مرة أخرى لنفس الشبكة، ويستمر في الدوران.

وهذا يسمى:

**Layer 2 Loop**

---

# 4. مشاكل Layer 2 Loops

الـ Layer 2 Loop ممكن يسبب مشاكل خطيرة، أهمها:

### 1. Broadcast Storm

الـ Broadcast Frames تستمر في الدوران داخل الشبكة، مما يؤدي إلى استهلاك كبير للـ Bandwidth.

### 2. MAC Table Instability

الـ Switch يبدأ يستقبل نفس الـ MAC Address من أكثر من Interface، وبالتالي تحدث مشاكل في الـ **MAC Address Table**.

### 3. CPU Utilization

الـ Switches تضطر لمعالجة كمية ضخمة من الـ Frames، مما يؤدي إلى ارتفاع استهلاك الـ CPU.

إذن:

ال Redundancy مهمه لكن بدون STP يمكن ان تسبب Layer 2 Loops 

---

# 5. لماذا Router لا يعاني من نفس المشكلة؟

في الـ Layer 3 يوجد شيء مهم في الـ IP Header اسمه:

**TTL – Time To Live**

قيمة الـ TTL تقل بمقدار 1 كلما مر الـ Packet على Router.

مثلاً:

```
TTL = 5

Router 1 → 4
Router 2 → 3
Router 3 → 2
Router 4 → 1
Router 5 → 0
```

عندما تصل إلى 0 يتم التخلص من الـ Packet.

وبالتالي الـ TTL يساعد في إيقاف الـ Layer 3 Loops.

أما الـ Ethernet Frame في Layer 2 فلا يوجد فيه TTL بنفس الطريقة.

لذلك نحتاج إلى **STP** لمنع Layer 2 Loops.

---

# 6. وظيفة STP

فكرة STP بسيطة جدًا:

لو اكتشف أن هناك Loop، يقوم بعمل **Blocking** لأحد الـ Ports.

مثلاً:

```
       SW1
      /   \
     /     \
   SW2 ─── SW3
          ↑
       Blocked
```

الـ Link موجود فعليًا، لكن الـ Port لا يقوم بتمرير Data Frames.

ولو حصلت مشكلة:

```
       SW1
      /   
     /     
   SW2 ─── SW3
```

يستطيع STP إعادة تشغيل الـ Port الذي كان Blocked.

وبالتالي:

**STP = Prevent Loops + Maintain Redundancy**

---

# 7. أنواع الـ Ports في STP

بعد أن يقوم STP بعملية Election، تكون لدينا ثلاثة أنواع رئيسية من الـ Ports:

### Root Port (RP)

هو الـ Port الموجود على الـ **Non-Root Switch** والذي يمثل أفضل طريق للوصول إلى الـ Root Switch.

ويكون في حالة:

**Forwarding**

### Designated Port (DP)

هو الـ Port الذي يتم اختياره لكل Link ليكون هو الـ Port المسؤول عن Forwarding على هذا الـ Segment.

ويكون أيضًا:

**Forwarding**

### Alternate Port

هو الـ Port الذي يمثل مسارًا بديلًا، ويتم عمل:

**Blocking**

إذن:

```
Root Port       → Forwarding
Designated Port → Forwarding
Alternate Port  → Blocking
```

---

# 8. كيف يختار STP؟

عملية الـ Election تعتمد على مجموعة من المعايير.

بالترتيب:

1. **Lowest Bridge Priority**
2. **Lowest MAC Address**
3. **Lowest Root Path Cost**
4. **Lowest Port ID**

أي عندما يكون هناك أكثر من اختيار، نبدأ بالمعيار الأول، وإذا حدث Tie ننتقل للمعيار التالي.

---

# 9. BPDU

الـ Switches تستخدم رسائل تسمى:

**BPDU – Bridge Protocol Data Unit**

عندما تبدأ الـ Switches العمل، تقوم بإرسال BPDUs لكي تتبادل معلومات STP.

الـ BPDU تحتوي على معلومات عن الـ Switch، مثل:

- Bridge Priority
- MAC Address
- معلومات خاصة بالـ STP

ومن خلالها تستطيع الـ Switches تحديد:

- من هو الـ Root Bridge؟
- ما هو أفضل Path؟
- أي Port سيكون Root Port؟
- أي Port سيكون Designated؟
- أي Port سيتم عمل Blocking له؟

---

# 10. Bridge ID

كل Switch له شيء يسمى:

**Bridge ID**

والـ Bridge ID يعتمد على:

```
Bridge ID =
Priority + MAC Address
```

الـ MAC المقصود هنا هو **MAC الخاص بالـ Switch نفسه**، وليس MAC Address الخاص بأحد الـ Ports.

والـ MAC Address عبارة عن:

**48 bits**

ويكتب عادةً باستخدام Hexadecimal.

مثال:

```
00:1A:2B:3C:4D:5E
```

---

# 11. Bridge Priority

الـ Priority في STP تكون مرتبطة بالـ **System ID Extension**، والذي يمثل رقم الـ VLAN في حالة PVST+.

القيمة الافتراضية للـ Priority هي:

**32768**

والـ Priority تكون على شكل Multiples of:

**4096**

مثل:

```
0
4096
8192
12288
16384
...
32768
...
```

وكلما كانت الـ Priority أقل، كانت فرصة الـ Switch في أن يصبح **Root Bridge** أكبر.

مثلاً:

```
SW1 → Priority 32768
SW2 → Priority 4096
SW3 → Priority 32768
```

فالـ SW2 سيكون هو الـ Root Bridge لأنه يمتلك أقل Priority.

---

# 12. اختيار Root Bridge

أول Election يقوم بها STP هي:

**Root Bridge Election**

ويتم اختيار الـ Switch الذي يمتلك **أقل Bridge ID**.

وبالتالي نبدأ بـ:

```
Lowest Priority
```

ولو الـ Priority متساوية، نستخدم:

```
Lowest MAC Address
```

مثلاً:

```
SW1
Priority = 32768
MAC = AA:AA:AA:AA:AA:AA

SW2
Priority = 32768
MAC = BB:BB:BB:BB:BB:BB
```

الـ SW1 يصبح Root لأن الـ Priority متساوية، ولكن MAC Address الخاص به أقل.

---

# 13. STP Cost

كل Link لها **Cost** يعتمد على سرعة الـ Interface.

حسب المحاضرة:

|Speed|STP Cost|
|---|---|
|10 Mbps|100|
|100 Mbps|19|
|1 Gbps|4|
|10 Gbps|2|

إذن كلما زادت سرعة الـ Link، قل الـ Cost.

وبالتالي:

**Lower Cost = Better Path**

---

# 14. Root Path Cost

الـ **Root Path Cost** هو مجموع الـ Costs الموجودة في الطريق من الـ Switch إلى الـ Root Bridge.

مثلاً:

```
SW2 ─── SW1
```

لو الـ Link:

```
Cost = 19
```

إذن:

```
Root Path Cost = 19
```

لكن لو عندي طريق آخر:

```
SW2 ─── SW3 ─── SW1
  19       19
```

فالـ Root Path Cost:

```
19 + 19 = 38
```

إذن الطريق الأول أفضل لأنه:

```
19 < 38
```

---

# 15. Root Port

كل **Non-Root Switch** يجب أن يختار **Root Port**.

الـ Root Port هو الـ Port الذي يوفر أفضل طريق للوصول إلى الـ Root Bridge.

نقارن باستخدام:

**Lowest Root Path Cost**

مثلاً:

```
Port F0/1 → Cost 19
Port F0/2 → Cost 38
```

إذن:

```
F0/1 = Root Port
```

لأنه يقدم أقل Cost.

ولا تعتمد على شكل الرسم فقط.

ممكن يكون الطريق شكله أطول، لكنه يستخدم Gigabit Ethernet، وبالتالي يكون Cost الخاص به أقل.

---

# 16. Designated Port

على كل Link يجب أن يكون هناك **Designated Port**.

والـ Root Bridge كل الـ Ports الخاصة به تكون Designated Ports.

بالنسبة للـ Links الأخرى، يتم عمل Election لتحديد الـ Designated Port.

إذا كان هناك Tie، ننتقل إلى المعايير التالية:

1. Lowest Priority
2. Lowest MAC
3. Lowest Cost
4. Lowest Port ID

---

# 17. Port ID

كل Port له **Port ID**.

في المثال الموجود بالمحاضرة يكون:

```
128 + Port Number
```

مثلاً:

```
F0/1 → 128.1
F0/2 → 128.2
```

ولو كان لدينا Tie في الـ Cost، نستخدم Port ID.

والـ **Lowest Port ID wins**.

مثلاً:

```
F0/1 → 128.1
F0/2 → 128.2
```

إذن:

```
F0/1 wins
```

---

# 18. عدد الـ Root Ports

لو عندنا:

```
Number of Switches = N
```

فعدد الـ Root Ports يكون:

```
N - 1
```

لأن الـ Root Switch نفسه لا يوجد عليه Root Port.

مثلاً لو عندي:

```
3 Switches
```

فعدد الـ Root Ports:

```
3 - 1 = 2
```

---

# 19. حالات الـ STP Ports

الـ STP التقليدي يمر بعدة حالات:

```
Blocking
Listening
Learning
Forwarding
```

وهناك أيضًا:

**Disabled**

---

# 20. Blocking

في حالة **Blocking**:

- الـ Port لا يمرر Data.
- لا يتعلم MAC Addresses.
- لا يضع MAC Addresses في الـ MAC Table.
- يستقبل BPDUs.
- لا يقوم بتمرير Data Frames.

الهدف الأساسي هو منع الـ Loop.

---

# 21. Listening

في مرحلة **Listening** يبدأ الـ Switch في عملية الـ STP Election.

يقوم بتحديد:

- Root Bridge
- Root Ports
- Designated Ports
- Ports التي سيتم Blocking لها

وفي هذه المرحلة لا يتم بناء MAC Address Table بعد.

---

# 22. Learning

بعد الـ Listening تأتي مرحلة:

**Learning**

في هذه المرحلة يبدأ الـ Switch في تعلم الـ MAC Addresses وبناء:

**MAC Address Table**

لكن الـ Port لم يصل بعد إلى Forwarding.

---

# 23. Forwarding

في حالة **Forwarding**:

- الـ Port يمرر Data Frames.
- يتعلم MAC Addresses.
- يستخدم MAC Address Table.
- يستمر في التعامل مع BPDUs.

إذن:

```
Blocking  → No Data
Listening → STP Election
Learning  → Learn MAC Addresses
Forwarding → Forward Data
```

---

# 24. STP Timers

في STP التقليدي توجد Timers مهمة.

### Forward Delay

الـ Forward Delay افتراضيًا:

**15 seconds**

وتوجد مرحلة Listening وLearning، وكل واحدة تأخذ 15 ثانية.

إذن:

```
Listening = 15 sec
Learning  = 15 sec

Total = 30 sec
```

وهذا أحد أسباب أن STP التقليدي بطيء نسبيًا في الـ Convergence.

---

# 25. Max Age

الـ Root Bridge يرسل BPDUs بشكل دوري.

حسب المحاضرة:

```
BPDU every 2 seconds
```

والـ **Max Age** الافتراضي:

**20 seconds**

إذا لم يستقبل الـ Switch BPDU من الـ Root خلال هذه الفترة، يفترض أن هناك مشكلة في الـ Root أو الـ Path، وتبدأ عملية Election من جديد.

---

# 26. لماذا STP التقليدي بطيء؟

لو الـ Root Bridge وقع، قد يحتاج STP إلى:

```
Max Age = 20 sec
+
Listening = 15 sec
+
Learning = 15 sec
----------------
Total = 50 sec
```

إذن الـ Convergence قد يستغرق وقتًا طويلًا.

وهذا كان من أهم أسباب تطوير:

**Rapid Spanning Tree Protocol (RSTP)**

---

# 27. STP و PVST+

في أجهزة Cisco، البروتوكول المستخدم ليس الـ STP التقليدي بالشكل الموجود في الـ Standard STP، وإنما Cisco طورت:

**PVST+ – Per-VLAN Spanning Tree Plus**

والـ PVST+ يعمل على مستوى الـ VLAN.

يعني كل VLAN يمكن أن يكون لها:

- Root Bridge مختلف
- Root Ports مختلفة
- Designated Ports مختلفة
- Blocking Ports مختلفة

مثلاً:

```
VLAN 10 → SW1 is Root
VLAN 20 → SW2 is Root
```

وبالتالي نفس الـ Switch يمكن أن يكون:

```
Root بالنسبة لـ VLAN 10
Non-Root بالنسبة لـ VLAN 20
```

---

# 28. مشكلة PVST+

لو عندي عدد كبير من الـ VLANs، فإن PVST+ يقوم بعمل STP Election لكل VLAN.

مثلاً:

```
100 VLANs
```

يعني عدد كبير من عمليات STP.

وهذا يؤدي إلى استهلاك موارد أكبر على الـ Switches.

لذلك ظهر:

**MST – Multiple Spanning Tree**

فكرته أنه يمكن تجميع عدة VLANs داخل Instance واحدة.

مثلاً:

```
Instance 0:
VLAN 1
VLAN 10
VLAN 20
```

وبالتالي لا نحتاج إلى Election منفصلة لكل VLAN.

---

# 29. تطور STP

التطورات الأساسية التي ذكرتها المحاضرة:

### Standards

```
802.1D
   ↓
RSTP
   ↓
MSTP
```

### Cisco

```
PVST+
   ↓
Rapid PVST+
   ↓
MST
```

والـ RSTP تم تطويره لحل مشكلة الـ Slow Convergence في STP التقليدي.

---

# 30. RSTP

**Rapid Spanning Tree Protocol**

تم تطويره لتسريع عملية الـ Convergence.

في STP التقليدي، كان لدينا:

```
Listening → 15 sec
Learning  → 15 sec
```

أما RSTP فيقوم بتحسين هذه العملية بحيث لا يعتمد على الانتظار التقليدي لنفس الـ Timers.

وبالتالي:

**RSTP = Faster Convergence**

---

# 31. Port Roles في RSTP

الـ Root Port والـ Designated Port يظل مفهومهما موجودًا.

لكن هناك اختلاف في الـ Backup/Alternate Roles.

حسب المحاضرة:

في STP التقليدي:

```
Blocking Port
```

وفي RSTP تظهر أدوار مثل:

```
Alternate Port
Backup Port
```

والهدف هو توفير مسار احتياطي بسرعة أكبر عند حدوث Failure.

---

# 32. Trunk بين الـ Switches

عندما يكون عندي أكثر من VLAN بين Switches، فالـ Links بين الـ Switches تكون عادةً:

**Trunk Links**

مثلاً:

```
SW1 ===== SW2
      Trunk
```

ومن أمثلة الإعداد الموجود في المحاضرة:

```
interface range f0/1,f0/2
switchport mode trunk
```

وبذلك تصبح الـ Interfaces Trunk Ports.

---

# 33. اختيار Root Bridge يدويًا

لو عايز Switch معين يكون هو الـ Root Bridge، عندي طريقتان أساسيتان.

### الطريقة الأولى: تغيير Priority

نقلل الـ Priority للـ Switch.

مثلاً:

```
spanning-tree vlan 1 priority 4096
```

بما أن الـ Priority أصبحت أقل، تزيد فرصة الـ Switch في أن يصبح Root.

---

# 34. Root Primary

Cisco توفر Command لتحديد الـ Switch كـ Root Primary:

```
spanning-tree vlan 1 root primary
```

هذا الـ Command يقوم بتعديل الـ Priority تلقائيًا لجعل الـ Switch مرشحًا قويًا ليكون Root.

---

# 35. PortFast

الـ PortFast يستخدم على الـ Ports المتصلة بـ **End Devices** مثل:

```
PC
Printer
Server
```

المشكلة أن لو PC اتوصل بالـ Switch، الـ Port في STP التقليدي ممكن يمر بمراحل:

```
Listening
Learning
Forwarding
```

وبالتالي الجهاز ينتظر قبل أن يبدأ الاتصال.

لكن الـ End Device مثل PC لا يحتاج STP Election.

لذلك نستخدم:

**PortFast**

مثلاً:

```
interface f0/3
switchport mode access
spanning-tree portfast
```

وبالتالي الـ Port ينتقل بسرعة إلى Forwarding.

---

# 36. لماذا PortFast خطر على Switch Port؟

مهم جدًا:

**PortFast يجب استخدامه على Ports المتصلة بـ End Devices فقط.**

لو فعلته على Port متصل بـ Switch، يمكن أن تسبب Layer 2 Loop؛ لأنك جعلت الـ Port يتجاوز مراحل STP الطبيعية.

لذلك نستخدم معه:

**BPDU Guard**

---

# 37. BPDU Guard

فكرة BPDU Guard:

> إذا كان PortFast Port يستقبل BPDU، فهذا يعني غالبًا أن جهاز Switch تم توصيله بهذا الـ Port، وليس End Device.

في هذه الحالة يقوم **BPDU Guard** بوضع الـ Port في حالة تعطيل/err-disabled لحماية الشبكة من الـ Loop.

مثلاً:

```
PC
 |
 | PortFast + BPDU Guard
 |
Switch
```

لو شخص فصل الـ PC ووصل Switch:

```
Switch
 |
 | BPDU
 |
PortFast Port
```

الـ Port يستقبل BPDU، فيقوم BPDU Guard بحماية الشبكة وإغلاق الـ Port.

---

# 38. الخلاصة المهمة جدًا

احفظ الصورة الكبيرة بالشكل ده:

```
Redundancy
     ↓
Layer 2 Loop
     ↓
Broadcast Storm
     ↓
MAC Table Instability
     ↓
CPU Utilization
     ↓
STP
     ↓
Root Bridge Election
     ↓
Port Election
     ↓
Root Port + Designated Port
     ↓
Alternate/Blocking Port
```

وأهم القواعد:

- **Lowest Bridge ID → Root Bridge**
- **Lowest Priority wins**
- لو الـ Priority متساوية → **Lowest MAC wins**
- **Lowest Root Path Cost → Root Port**
- كل Link لها **Designated Port**
- الـ Port الذي يتم استبعاده من الـ Forwarding path يكون **Alternate/Blocking**
- **Root Port + Designated Port → Forwarding**
- **Alternate/Blocking → لا يمرر Data**
- **PortFast → End Devices**
- **BPDU Guard → حماية PortFast من توصيل Switch**
- **RSTP → Faster Convergence**
- **PVST+ → STP لكل VLAN**
- **MST → تجميع عدة VLANs داخل Instances**