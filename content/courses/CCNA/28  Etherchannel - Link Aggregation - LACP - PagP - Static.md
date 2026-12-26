---
order: 27
---




## 1. ما هو EtherChannel؟

**EtherChannel**، ويُسمى أيضًا **Link Aggregation**، هو تقنية تسمح لنا بتجميع أكثر من وصلة Physical Link بين سويتشين وجعلهم يظهروا للشبكة كأنهم **وصلة Logical Link واحدة**.

الفكرة ببساطة:

بدل ما يكون عندي:

```
Switch A
   |
   | 100 Mbps
   |
Switch B
```

وأحتاج Bandwidth أكبر، أقدر أضيف وصلة أخرى:

```
Switch A
   |\
   | \
   |  \ 100 Mbps
   |   \
   |    \
Switch B
```

لكن هنا تظهر مشكلة مهمة وهي **Spanning Tree Protocol (STP)**.

---

# 2. مشكلة إضافة أكثر من Link

لو عندي سويتشين بينهم أكثر من Cable، فإن وجود أكثر من مسار بين نفس الأجهزة ممكن يؤدي إلى حدوث **Layer 2 Loop**.

ولمنع الـ Loop، يقوم **STP** بحظر أحد الـ Links.

يعني بدل ما أستفيد من الكابل الثاني وأزود الـ Bandwidth، STP ممكن يعتبره مسارًا زائدًا ويقوم بعمل:

```
Forwarding Link
      |
      |
      |
    Switch
      X
   Blocked Link
```

وبالتالي الكابل الإضافي لا يُستخدم في نقل الـ Traffic بالشكل الذي نريده.

---

# 3. كيف يحل EtherChannel المشكلة؟

هنا يأتي دور **EtherChannel**.

EtherChannel يقوم بعمل **Grouping** لعدة Physical Links ويجعلها تظهر بالنسبة إلى STP كأنها **Logical Link واحدة**.

مثلاً لو عندي:

```
Switch A
 | | | |
 | | | |
Switch B
```

بدل ما STP يرى 4 Links مختلفة، يراهم كالتالي:

```
Switch A
    |
    |  Port-Channel
    |
Switch B
```

لكن فعليًا يوجد 4 كابلات.

وبالتالي نستطيع:

- زيادة الـ **Bandwidth**
- الاستفادة من أكثر من Cable
- توفير **Redundancy**
- تجنب مشكلة الـ STP Blocking الناتجة عن وجود عدة Links منفصلة.

---

# 4. EtherChannel والـ Load Balancing

EtherChannel لا يعني أن كل Packet سيتم إرسالها بالتساوي على كل الكابلات.

بدل ذلك، يتم اختيار الـ Link التي سيستخدمها الـ Traffic باستخدام **Load Balancing Algorithm**.

ومن الطرق التي يمكن الاعتماد عليها:

- Source MAC
- Destination MAC
- Source + Destination MAC
- Source IP
- Destination IP
- Source + Destination IP
- Source Port
- Destination Port
- Source + Destination Port

المحاضرة تذكر أن الـ **default** المستخدم هو **Source MAC**.

---

# 5. فكرة الـ Load Balancing

لنفترض أن عندي **2 Links**.

يمكن تمثيل الـ Links باستخدام Bit واحد:

```
0 → Link 0
1 → Link 1
```

ولو عندي **4 Links** نحتاج إلى 2 Bits:

```
00 → Link 0
01 → Link 1
10 → Link 2
11 → Link 3
```

ولو عندي **8 Links** نحتاج إلى 3 Bits:

```
000 → Link 0
001 → Link 1
010 → Link 2
011 → Link 3
100 → Link 4
101 → Link 5
110 → Link 6
111 → Link 7
```

وبالتالي يتم استخدام جزء من الـ value الناتج عن الـ Load Balancing لتحديد أي Link سيتم استخدامها.

---

# 6. مثال على Source MAC

لنفترض أن الجهاز لديه Source MAC ينتهي بـ:

```
0A
```

الرقم:

```
A = 10
```

والـ Binary الخاص بـ 10 هو:

```
1010
```

لو عندي **2 Links**، نحتاج إلى Bit واحد لتحديد الـ Link.

آخر Bit هنا:

```
1010
   ↑
   0
```

إذن يتم اختيار:

```
Link 0
```

أما لو عندي **8 Links**، فنحتاج إلى آخر 3 Bits:

```
1010
 ↑↑↑
010
```

وبالتالي يتم اختيار الـ Link التي يمثلها:

```
010
```

وهكذا يتم توزيع الـ Traffic على الـ Links.

---

# 7. Source + Destination MAC

يمكن أيضًا أن نعتمد على:

**Source MAC + Destination MAC**

مثلاً:

```
Source MAC = 0A
Destination MAC = 0C
```

نحوّل القيم إلى Binary.

```
A = 10 = 1010
C = 12 = 1100
```

ثم يتم إجراء عملية **XOR** بين القيم المستخدمة.

قاعدة XOR:

|A|B|A XOR B|
|---|---|---|
|0|0|0|
|0|1|1|
|1|0|1|
|1|1|0|

إذن:

```
1010
1100
----
0110
```

والقيمة الناتجة يتم استخدامها في تحديد الـ Link التي سيتم إرسال الـ Traffic عليها.

> الفكرة المهمة هنا: **الـ Load Balancing يحدد أي Member Link سيحمل الـ Traffic، وليس تقسيم الـ Packet نفسها على عدة Links.**

---

# 8. لماذا لا يحدث Loop؟

الميزة المهمة في EtherChannel أن السويتش يتعامل مع مجموعة الـ Links على أنها **Logical Link واحدة**.

يعني لو عندي:

```
       Cable 1
Switch -------- Switch
       Cable 2
```

STP لا يتعامل معها كمسارين مستقلين بالطريقة المعتادة، بل يتعامل مع الـ EtherChannel كـ:

```
Switch -------- Switch
       Logical
        Link
```

وبالتالي يمكن استخدام الـ Physical Links الموجودة داخل الـ Channel بدل أن يقوم STP بحظرها بسبب Loop.

---

# 9. شروط EtherChannel

عند إنشاء EtherChannel، هناك مجموعة من الشروط المهمة.

## أولًا: نفس نوع الـ Interface

لا يمكن أن تكون Member Links مختلفة في السرعة.

مثلاً:

```
FastEthernet + GigabitEthernet
```

❌ لا يصح.

لكن:

```
FastEthernet + FastEthernet
```

أو:

```
GigabitEthernet + GigabitEthernet
```

✔️ صحيح.

ويجب أن تكون الـ Interfaces متوافقة في **Speed و Duplex** أيضًا.

---

# 10. عدد الـ Links

المحاضرة توضح أن الـ Channel Group يمكن أن تحتوي على **حتى 8 Physical Links**.

مثلاً:

```
2 Links
4 Links
6 Links
8 Links
```

والـ 8 Links تحتاج إلى:

```
3 Bits
```

لأن:

```
2³ = 8
```

وبالتالي كلما زاد عدد الـ Links زاد الـ aggregate bandwidth المتاح للـ EtherChannel.

مثال:

لو عندي:

```
8 × 1 Gbps
```

فالـ EtherChannel يمكن أن يوفر Aggregate bandwidth يصل إلى:

```
8 Gbps
```

مع ملاحظة أن **جلسة واحدة/Flow واحدة لا تحصل بالضرورة على 8 Gbps**؛ لأن الـ Load Balancing يختار Member Link معينة للـ Flow.

---

# 11. Layer 2 EtherChannel

يمكن عمل EtherChannel على مستوى **Layer 2** بين السويتشات.

في هذه الحالة، لو الـ Links بين السويتشات عبارة عن Trunk، فيجب أن تكون إعدادات الـ Trunk متوافقة.

مثلاً:

```
Switch A
    ||
    || EtherChannel
    ||
Switch B
```

يجب أن تكون الـ Channel نفسها Trunk.

---

# 12. Native VLAN

إذا كان الـ Trunk يستخدم Native VLAN معينة، يجب أن تكون متطابقة على الطرفين.

مثلاً:

```
Switch A → Native VLAN 99
Switch B → Native VLAN 99
```

✔️ صحيح.

لكن:

```
Switch A → Native VLAN 99
Switch B → Native VLAN 10
```

❌ خطأ.

---

# 13. Allowed VLANs

كذلك الـ **Allowed VLANs** يجب أن تكون متوافقة بين الطرفين.

مثلاً:

```
Switch A:
Allowed VLANs = 10,20,30

Switch B:
Allowed VLANs = 10,20,30
```

✔️ صحيح.

أما لو كانت مختلفة، فقد تحدث مشاكل في مرور الـ VLAN traffic.

---

# 14. EtherChannel Protocols

هناك طرق مختلفة لإنشاء EtherChannel.

المحاضرة تناولت:

### 1. PAgP

**Port Aggregation Protocol**

وهو بروتوكول خاص بـ **Cisco**.

### 2. LACP

**Link Aggregation Control Protocol**

وهو Standard وليس خاصًا بـ Cisco، ويُعرف في سياق المحاضرة بالـ standard:

```
802.3ad
```

### 3. Static EtherChannel

يمكن أيضًا تشغيل EtherChannel بشكل **Static** باستخدام وضع:

```
ON
```

وفي هذه الحالة لا يتم استخدام PAgP أو LACP للتفاوض.

---

# 15. PAgP Modes

بالنسبة إلى PAgP، لدينا وضعان أساسيان للتفاوض:

### Desirable

الجهاز يحاول **بدء negotiation** وإنشاء EtherChannel.

### Auto

الجهاز ينتظر الطرف الآخر ليبدأ negotiation.

إذن:

```
Desirable + Desirable
```

✔️ يعمل

```
Desirable + Auto
```

✔️ يعمل

لكن:

```
Auto + Auto
```

❌ لا يعمل

لأن الاثنين ينتظران الطرف الآخر ليبدأ.

---

# 16. LACP Modes

بالنسبة إلى LACP لدينا:

### Active

يقوم ببدء عملية negotiation.

### Passive

ينتظر الطرف الآخر ليبدأ.

إذن:

```
Active + Active
```

✔️ يعمل

```
Active + Passive
```

✔️ يعمل

لكن:

```
Passive + Passive
```

❌ لا يعمل

لأن الطرفين في وضع انتظار.

---

# 17. Static ON Mode

عند استخدام:

```
mode on
```

فأنت لا تستخدم:

```
PAgP
```

ولا:

```
LACP
```

ولا يوجد Negotiation Protocol بين الطرفين.

أنت تقول للسويتش بشكل مباشر:

> هذه الـ Interfaces جزء من EtherChannel.

لذلك يجب أن تكون الإعدادات متوافقة يدويًا على الطرفين.

---

# 18. جدول مهم جدًا للـ Modes

|Protocol|Mode 1|Mode 2|النتيجة|
|---|---|---|---|
|PAgP|Desirable|Desirable|✅|
|PAgP|Desirable|Auto|✅|
|PAgP|Auto|Auto|❌|
|LACP|Active|Active|✅|
|LACP|Active|Passive|✅|
|LACP|Passive|Passive|❌|
|Static|ON|ON|✅|

واحفظ القاعدة:

**لازم يكون عندي طرف واحد على الأقل هو الذي يبدأ الـ negotiation.**

---

# 19. Channel Group

عندما نريد تجميع مجموعة Interfaces، نضعهم داخل:

```
Channel Group
```

مثلاً:

```
interface range f0/1 - 2
channel-group 1 mode active
```

هنا:

```
F0/1
F0/2
```

أصبحوا Members في:

```
Channel Group 1
```

ويتم إنشاء Interface منطقي يسمى:

```
Port-channel 1
```

---

# 20. Port-Channel

بعد إنشاء EtherChannel، يظهر Interface منطقي يسمى:

```
Port-channel
```

مثلاً:

```
Port-channel 1
```

وهو يمثل الـ Physical Interfaces الموجودة تحته.

مثلاً:

```
Port-channel 1
      /     \
    F0/1   F0/2
```

فالسويتش يتعامل مع:

```
F0/1 + F0/2
```

كـ EtherChannel واحد.

---

# 21. لماذا نعمل Trunk على Port-Channel؟

لو الـ EtherChannel بين Switches والهدف هو نقل عدة VLANs، فسيكون الـ Port-Channel عبارة عن **Trunk**.

والأفضل أن نطبق إعداد الـ Trunk على:

```
Port-channel
```

بدلًا من التعامل مع كل Physical Interface بشكل منفصل.

مثلاً:

```
interface port-channel 1
 switchport mode trunk
```

وإذا أردت تحديد Native VLAN:

```
switchport trunk native vlan 99
```

وإذا أردت تحديد الـ Allowed VLANs:

```
switchport trunk allowed vlan 10,20,30
```

---

# 22. مثال Configuration باستخدام LACP

على Switch A:

```
interface range f0/1 - 2
 channel-group 1 mode active

interface port-channel 1
 switchport mode trunk
```

وعلى Switch B:

```
interface range f0/1 - 2
 channel-group 1 mode passive

interface port-channel 1
 switchport mode trunk
```

هنا:

```
Active + Passive
```

إذن الـ LACP EtherChannel سيعمل.

---

# 23. مثال باستخدام PAgP

على Switch A:

```
interface range f0/1 - 2
 channel-group 1 mode desirable
```

وعلى Switch B:

```
interface range f0/1 - 2
 channel-group 1 mode auto
```

وهنا:

```
Desirable + Auto
```

إذن الـ PAgP EtherChannel سيعمل.

---

# 24. مثال Static EtherChannel

لو استخدمنا Static:

على الطرف الأول:

```
interface range f0/1 - 2
 channel-group 1 mode on
```

وعلى الطرف الثاني:

```
interface range f0/1 - 2
 channel-group 1 mode on
```

وهنا:

```
ON + ON
```

يعمل EtherChannel بدون PAgP أو LACP.

---

# 25. أوامر التحقق

بعد الانتهاء من Configuration نحتاج إلى التأكد أن EtherChannel يعمل.

من الأوامر المهمة:

```
show etherchannel summary
```

هذا الأمر يعرض ملخص الـ EtherChannels الموجودة.

مثلاً قد ترى:

```
Po1
Po2
Po3
```

وتستطيع معرفة الـ Interfaces الموجودة داخل كل Channel.

ويمكن أيضًا استخدام:

```
show running-config
```

لمراجعة الـ Configuration.

---

# 26. رموز EtherChannel في `show etherchannel summary`

عند تنفيذ:

```
show etherchannel summary
```

ستظهر مجموعة من الرموز التي تعطيك معلومات عن حالة الـ Ports.

منها:

```
S
```

وتشير إلى **Layer 2 EtherChannel**.

وكذلك:

```
U
```

تشير إلى أن الـ Port-Channel **In Use / Up**.

و:

```
P
```

تعني أن الـ Port موجود كـ **Member of the Port-Channel**.

---

# 27. أهم نقطة في اللاب

لما تعمل EtherChannel بين سويتشين:

```
        F0/1 ===== F0/1
Switch A             Switch B
        F0/2 ===== F0/2
```

لا تتعامل مع:

```
F0/1
F0/2
```

بعد إنشاء الـ Channel باعتبار كل واحد Link مستقلة.

بل يصبح عندك:

```
        Port-Channel 1
Switch A ============ Switch B
```

والـ Port-Channel هو الـ **Logical Interface** الذي يمثل الـ Physical Links الموجودة تحته.

---

# الخلاصة

احفظ EtherChannel بالشكل ده:

**EtherChannel = تجميع عدة Physical Links في Logical Link واحدة.**

والهدف الأساسي:

1. **زيادة الـ Bandwidth**
2. **توفير Redundancy**
3. **استغلال أكثر من Cable**
4. **منع STP من التعامل مع الـ Links كـ Paths منفصلة**

### أهم البروتوكولات:

```
PAgP → Cisco Proprietary
LACP → Open Standard
ON   → Static
```

### Modes:

```
PAgP:
Desirable ↔ Desirable
Desirable ↔ Auto
Auto      ↔ Auto ❌
```

```
LACP:
Active   ↔ Active
Active   ↔ Passive
Passive  ↔ Passive ❌
```

```
Static:
ON ↔ ON
```

### أهم الشروط:

- نفس الـ Speed
- نفس الـ Duplex
- نفس نوع الـ Interface
- إعدادات الـ VLAN متوافقة
- Native VLAN متطابقة
- Allowed VLANs متوافقة
- لو الـ Channel Trunk → إعدادات الـ Trunk تكون متوافقة
- الـ Physical Interfaces تكون أعضاء في نفس الـ Channel Group.

وأهم Concept في المحاضرة:

```
Physical Links
     ↓
Channel Group
     ↓
Port-Channel
     ↓
Logical Link
```

يعني **EtherChannel يخلي السويتش يتعامل مع عدة كابلات كأنهم Link واحدة Logical، بينما فعليًا هم عدة Physical Links.**