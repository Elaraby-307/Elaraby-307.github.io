---
order: 24
---


# 1. يعني إيه LAN؟

الـ **LAN (Local Area Network)** هي مجموعة أجهزة متصلة ببعض داخل شبكة محلية.

مثلاً عندي Switch ومتصل به 100 جهاز:

```
PC ──┐
PC ──┤
PC ──┤
PC ──┤── Switch
...  │
PC ──┘
```

كل الأجهزة دي تعتبر موجودة في نفس الـ LAN.

ولو عندي أكثر من Switch ووصلتهم ببعض:

```
PCs ── Switch 1 ── Switch 2 ── Switch 3 ── PCs
```

فالأجهزة الموجودة على السويتشات المختلفة ممكن تظل داخل **نفس الـ LAN** ونفس الـ **Broadcast Domain** طالما مفيش حاجة بتفصل الـ Broadcast Domain بينهم.

---

# 2. المشكلة: الـ Broadcast Domain الكبير

لما يكون عندي شبكة كبيرة وكل الأجهزة موجودة في نفس الـ Broadcast Domain، أي Broadcast Frame يتم إرساله هيصل لكل الأجهزة الموجودة في نفس الـ Broadcast Domain.

مثلاً جهاز عايز يرسل Broadcast:

```
             ┌── PC1
             ├── PC2
PC → Broadcast
             ├── PC3
             ├── PC4
             ├── PC5
             └── PC6
```

ومن أمثلة الـ Broadcasts المهمة:

- ARP
- DHCP Discover

فكلما زاد عدد الأجهزة والسويتشات في نفس الـ Broadcast Domain، زاد عدد الـ Broadcast Traffic المنتشر في الشبكة، وبالتالي ممكن يؤثر على الـ Network Performance.

---

# 3. الحل: VLANs

هنا تظهر فكرة الـ **VLAN – Virtual Local Area Network**.

بدل ما أعتبر كل الأجهزة الموجودة على السويتش في شبكة واحدة، أقدر أقسم السويتش منطقيًا إلى عدة شبكات.

مثلاً عندي:

```
              Switch
          ┌─────┼─────┐
       VLAN 10 VLAN 20 VLAN 30
          │       │       │
         IT      HR     Sales
```

بدل ما أحتاج Switch منفصل لكل Department، أقدر أستخدم Switch واحد وأقسمه باستخدام VLANs.

يعني الـ VLAN بتعمل **Logical Segmentation** للشبكة.

---

# 4. لماذا نستخدم VLANs؟

المحاضرة ركزت على مجموعة فوائد أساسية.

## 4.1 Network Segmentation

أقدر أقسم الشبكة حسب الأقسام.

مثلاً:

```
VLAN 10 → IT
VLAN 20 → HR
VLAN 30 → Sales
```

وبالتالي الأجهزة الموجودة في VLAN 10 تكون منفصلة Layer 2 عن الأجهزة الموجودة في VLAN 20 و VLAN 30.

---

## 4.2 تقليل حجم الـ Broadcast Domain

دي من أهم فوائد الـ VLANs.

لو عندي شبكة واحدة:

```
         VLAN 1
PC1 PC2 PC3 PC4 PC5 PC6
```

أي Broadcast من PC1 ممكن ينتشر لكل الأجهزة الموجودة في نفس الـ Broadcast Domain.

لكن لو قسمت الشبكة:

```
VLAN 10 → PC1 PC2
VLAN 20 → PC3 PC4
VLAN 30 → PC5 PC6
```

Broadcast من PC1 هيصل فقط للأجهزة الموجودة في **VLAN 10**.

لن يصل إلى VLAN 20 أو VLAN 30.

---

# 5. VLAN والـ Broadcast Domain

في الـ traditional network كنا بنقول إن الـ **Layer 3 Device** مثل الـ Router هو اللي بيفصل الـ Broadcast Domains.

مثلاً:

```
Network 1 ── Router ── Network 2
```

الـ Router يفصل الـ Broadcast Domain الأول عن الثاني.

لكن الـ VLANs بتسمح لي بعمل Segmentation داخل الـ Switch نفسه.

```
             Switch
        ┌──────┼──────┐
      VLAN10 VLAN20 VLAN30
```

كل VLAN تعتبر **Broadcast Domain منفصل** على مستوى Layer 2.

> ملاحظة مهمة: لو عايز أجهزة في VLAN مختلفة تتواصل مع بعضها، هتحتاج **Layer 3 routing** بين الـ VLANs.

---

# 6. أهم مميزات VLANs

حسب المحاضرة، أهم المميزات:

### 1. Smaller Broadcast Domain

الـ Broadcast ينتشر في نطاق أصغر.

### 2. Better Performance

لأن كمية الـ Broadcast Traffic اللي بتنتشر في الشبكة بتقل.

### 3. Better Security

أقدر أعزل مجموعات من الأجهزة عن بعضها.

### 4. Better Management

أقدر أنظم الشبكة حسب الـ Departments أو نوع المستخدم.

### 5. Cost Reduction

بدل ما أشتري Switch لكل قسم، أقدر أستخدم Switch واحد وأقسمه إلى VLANs.

---

# 7. مثال عملي على VLANs

افترض عندي:

```
VLAN 10 → Students
VLAN 20 → Faculty
VLAN 30 → Guests
```

وكلهم موجودين على نفس الـ Switch.

ممكن يكون عندي:

```
F0/1  → VLAN 10
F0/2  → VLAN 10

F0/3  → VLAN 20
F0/4  → VLAN 20

F0/5  → VLAN 30
F0/6  → VLAN 30
```

لو الجهاز الموجود على F0/1 عمل Broadcast:

```
Broadcast
    ↓
VLAN 10
 ┌──┴──┐
PC1   PC2
```

لن ينتقل إلى VLAN 20 أو VLAN 30.

---

# 8. أنواع الـ VLANs

المحاضرة تناولت عدة أنواع:

1. **Default VLAN**
2. **Data VLAN**
3. **Management VLAN**
4. **Voice VLAN**

---

# 9. Default VLAN

الـ **Default VLAN** هي VLAN رقم **1** بشكل افتراضي.

عند إنشاء Switch جديد وعدم عمل أي VLAN configuration، تكون الـ Switch Ports في الـ Default VLAN.

لذلك لو عندي Switch جديد:

```
F0/1 → VLAN 1
F0/2 → VLAN 1
F0/3 → VLAN 1
...
```

الأجهزة المتصلة بالـ ports دي تستطيع التواصل مع بعضها لأنها موجودة في نفس VLAN.

المحاضرة تستخدم أيضًا مصطلح **Native VLAN** في سياق الـ Trunk، والـ Default Native VLAN تكون VLAN 1 افتراضيًا.

---

# 10. Data VLAN

الـ **Data VLAN** هي الـ VLAN التي نضع فيها الـ End Devices الخاصة بالـ Data Traffic.

مثلاً:

```
VLAN 10 → Students
```

والـ PCs الخاصة بالـ Students تكون متصلة بـ Access Ports داخل VLAN 10.

مثال:

```
F0/1 ── PC1 → VLAN 10
F0/2 ── PC2 → VLAN 10
F0/3 ── PC3 → VLAN 10
```

---

# 11. Management VLAN

الـ **Management VLAN** تستخدم لإدارة الـ Switch عن طريق الـ IP.

بنستخدم **SVI – Switch Virtual Interface**.

مثلاً:

```
interface vlan 99
 ip address 192.168.99.2 255.255.255.0
```

وبالتالي يصبح عندي IP أقدر أستخدمه للوصول إلى الـ Switch وإدارته عن بُعد.

المحاضرة ربطت الـ Management VLAN بالـ SVI واستخدامها في الـ Remote Management.

---

# 12. Voice VLAN

الـ **Voice VLAN** مخصصة للـ Voice Traffic القادم من الـ IP Phones.

مثلاً:

```
Data VLAN 20
Voice VLAN 150
```

الـ PC يستخدم VLAN 20، بينما الـ IP Phone يستخدم VLAN 150.

السبب في تخصيص VLAN للـ Voice هو أن الـ Voice Traffic حساس جدًا للـ **Delay** والـ **Jitter**، ولذلك نقدر نستخدم QoS لإعطاء الـ Voice Traffic أولوية أعلى.

المحاضرة أشارت إلى أن الـ Voice يحتاج أولوية لأن التأخير يؤثر بشكل واضح على جودة المكالمة.

---

# 13. Access Port

الـ **Access Port** هو Port يكون عضوًا في **VLAN واحدة** بالنسبة للـ Data.

مثلاً:

```
F0/18 → VLAN 20
```

الـ PC المتصل بـ F0/18 يكون موجودًا في VLAN 20.

إذن:

```
Access Port
     ↓
VLAN واحدة
     ↓
End Device
```

والـ Access Port يستخدم عادةً مع:

- PC
- Printer
- Server
- End Device

المحاضرة تؤكد أن الـ Access Port يكون مرتبطًا بـ VLAN واحدة، بينما الـ Trunk يحمل عدة VLANs.

---

# 14. Trunk Port

الـ **Trunk Port** مختلف عن الـ Access Port.

الـ Trunk يسمح بمرور Traffic من **عدة VLANs** عبر نفس الـ Link.

مثلاً عندي Switch 1 و Switch 2:

```
Switch 1                    Switch 2

VLAN 10 ──┐              ┌── VLAN 10
VLAN 20 ──┼── Trunk ─────┼── VLAN 20
VLAN 30 ──┘              └── VLAN 30
```

بدل ما أحتاج Cable منفصل لكل VLAN:

```
VLAN 10 → Cable
VLAN 20 → Cable
VLAN 30 → Cable
```

أستخدم Trunk واحد يحمل الـ VLANs المختلفة.

---

# 15. Access vs Trunk

احفظ الفرق ده كويس:

|Access Port|Trunk Port|
|---|---|
|VLAN واحدة|Multiple VLANs|
|غالبًا End Device|غالبًا Switch-to-Switch|
|Frames تخرج منه Untagged|يحمل Traffic خاص بعدة VLANs|
|PC / Printer / Server|Switch / Router / Network Device|

مثال:

```
PC ── Access ── Switch
```

لكن:

```
Switch ── Trunk ── Switch
```

---

# 16. 802.1Q

لما يكون عندي Trunk يحمل Traffic من أكثر من VLAN، لازم الـ Switch المستقبل يعرف الـ Frame دي تابعة لأي VLAN.

هنا يأتي دور:

**IEEE 802.1Q**

وهو الـ standard المستخدم لعمل **VLAN Tagging** على الـ Frames أثناء عبورها عبر الـ Trunk.

المحاضرة ذكرت أن ISL كان Cisco proprietary، بينما 802.1Q هو الـ standard المستخدم بشكل واسع.

---

# 17. VLAN Tagging

الـ Ethernet Frame العادية تحتوي بشكل أساسي على:

```
Destination MAC
Source MAC
Type
Data
FCS
```

عندما تمر Frame من VLAN معينة عبر Trunk، يتم إضافة **802.1Q Tag**.

بالتالي يصبح الشكل بشكل مبسط:

```
Destination MAC
Source MAC
802.1Q Tag
Type
Data
FCS
```

الـ Tag حجمه **4 Bytes**.

والمحاضرة توضح أن الـ Tag يتم وضعه بين:

```
Source MAC
     ↓
802.1Q Tag
     ↓
Type
```

---

# 18. VLAN ID

من أهم المعلومات الموجودة داخل الـ 802.1Q Tag:

**VLAN ID**

وهو الذي يحدد الـ VLAN التي ينتمي إليها الـ Frame.

مثلاً:

```
Frame من VLAN 10
       ↓
Trunk
       ↓
802.1Q Tag
VLAN ID = 10
```

الـ Switch المستقبل يعرف أن الـ Frame دي تخص VLAN 10.

فلا يرسلها إلى VLAN 20 أو VLAN 30.

---

# 19. حجم VLAN ID

الـ VLAN ID يستخدم **12 bits**.

وبالتالي عدد القيم الممكنة نظريًا:

```
2¹² = 4096
```

أي أن VLAN IDs تمتد من:

```
1 → 4095
```

مع وجود أرقام Reserved لأغراض معينة.

---

# 20. Reserved VLANs

من الـ VLANs المحجوزة التي ذكرتها المحاضرة:

```
VLAN 1
VLAN 1002
VLAN 1003
VLAN 1004
VLAN 1005
```

والـ VLANs من 1002 إلى 1005 مرتبطة باستخدامات قديمة مثل:

- FDDI
- Token Ring

أما VLAN 1 فهي الـ Default VLAN، وتدخل أيضًا في سياق الـ Native VLAN حسب الإعداد الافتراضي.

---

# 21. 802.1Q Tag ومكوناته

الـ 802.1Q Tag حجمه 4 Bytes، ويحتوي على معلومات مهمة، منها:

- TPID
- Priority
- CFI/DEI
- VLAN ID

المحاضرة ركزت خصوصًا على:

### VLAN ID

لتحديد الـ VLAN.

### Priority

تستخدم في الـ QoS لتحديد أولوية الـ Traffic.

مثلاً Voice Traffic ممكن يحصل على Priority أعلى من Data Traffic.

---

# 22. Native VLAN

الـ **Native VLAN** لها وضع خاص على الـ Trunk.

بشكل افتراضي تكون:

```
Native VLAN = VLAN 1
```

والـ Traffic الخاص بالـ Native VLAN يعبر الـ Trunk **Untagged**.

يعني لو الـ Native VLAN هي VLAN 1:

```
VLAN 1 Traffic
      ↓
Trunk
      ↓
Untagged
```

بينما Traffic الخاص بالـ VLANs الأخرى يتم Tagging له باستخدام 802.1Q.

---

# 23. تغيير الـ Native VLAN

مش لازم الـ Native VLAN تفضل VLAN 1.

ممكن أغيرها مثلاً إلى:

```
VLAN 99
```

فتصبح:

```
Native VLAN = 99
```

وعندها الـ Untagged Traffic على الـ Trunk يتم التعامل معه على أنه تابع للـ Native VLAN 99.

ولو غيرت الـ Native VLAN على Trunk بين Switchين، لازم تكون متطابقة على الطرفين.

مثلاً:

```
Switch 1                  Switch 2

Native VLAN 99 ── Trunk ── Native VLAN 99
```

لو واحد VLAN 99 والثاني VLAN 1، سيحدث **Native VLAN mismatch**.

---

# 24. Allowed VLANs

الـ Trunk بشكل افتراضي ممكن يسمح بمرور كل الـ VLANs.

لكن أنا مش لازم أسمح لكل VLANs إنها تعدي.

أقدر أحدد الـ VLANs المسموح لها بالمرور.

مثلاً:

```
Allowed VLANs:
10,20,30
```

وبالتالي:

```
VLAN 10 → Allowed
VLAN 20 → Allowed
VLAN 30 → Allowed
VLAN 40 → Not Allowed
VLAN 50 → Not Allowed
```

وده يساعد في التحكم في الـ Traffic وتقليل الـ VLANs غير الضرورية التي تمر عبر الـ Trunk.

---

# 25. مثال كامل على Trunk

عندي:

```
VLAN 10 → Students
VLAN 20 → HR
VLAN 30 → Sales
VLAN 99 → Native
```

وعندي:

```
Switch 1 ───────── Switch 2
            Trunk
```

أريد أن يكون:

```
Native VLAN = 99
Allowed VLANs = 10,20,30
```

إذن الـ Trunk يسمح بـ:

```
VLAN 10 ✓
VLAN 20 ✓
VLAN 30 ✓
VLAN 99 → Native
```

لكن VLAN 1 مثلاً لن تمر إذا لم تكن ضمن الـ Allowed VLANs.

---

# 26. Voice VLAN مع Access Port

دي نقطة مهمة جدًا.

ممكن يكون عندي Port واحد متصل به:

```
IP Phone
   │
   └── PC
```

أنا محتاج:

```
PC       → Data VLAN 20
IP Phone → Voice VLAN 150
```

هل أحول الـ Port إلى Trunk؟

**لا.**

المحاضرة توضح أن الـ Port يظل Access، لكن يمكن أن يكون له:

```
Data VLAN 20
Voice VLAN 150
```

---

# 27. كيف تعمل Voice VLAN؟

الـ IP Phone يرسل الـ Voice Traffic بشكل Tagged.

مثلاً:

```
Voice Frame
VLAN ID = 150
```

وعندما يستقبل الـ Switch Frame عليها VLAN 150، يعرف أنها Voice Traffic، ويمكن تطبيق QoS عليها.

أما الـ Data Traffic القادم من الـ PC فيكون مرتبطًا بالـ Data VLAN.

بالتالي نفس الـ Port يستطيع التعامل مع:

```
Data → VLAN 20
Voice → VLAN 150
```

---

# 28. CDP و LLDP

إزاي الـ Switch يعرف إن الجهاز المتصل بالـ Port هو IP Phone؟

المحاضرة ذكرت:

### CDP

**Cisco Discovery Protocol**

يستخدم مع أجهزة Cisco.

### LLDP

**Link Layer Discovery Protocol**

وهو standard يستخدم مع الأجهزة المختلفة.

عن طريق هذه البروتوكولات يستطيع الـ Switch اكتشاف الـ Neighbor ومعرفة نوع الجهاز المتصل بالـ Port، مثل IP Phone.

---

# 29. VLAN Database

الـ Switch عنده Database خاصة بالـ VLANs.

في الـ Cisco IOS التقليدي يتم تخزين الـ VLANs في ملف:

```
vlan.dat
```

والملف يكون موجودًا في الـ **Flash Memory**.

وده مهم جدًا لأن:

```
Running Configuration
        ≠
VLAN Database
```

يعني لو مسحت الـ Running Configuration أو Startup Configuration، مش بالضرورة تكون مسحت الـ VLAN Database.

---

# 30. Normal Range و Extended Range

المحاضرة قسمت الـ VLANs إلى:

### Normal Range

تقريبًا:

```
1 – 1005
```

والـ VLAN Database الخاصة بها يتم تخزينها في:

```
vlan.dat
```

### Extended Range

تقريبًا:

```
1006 – 4095
```

والـ Extended VLANs يتم التعامل معها من خلال الـ Configuration وليس بنفس طريقة الـ Normal VLAN Database.

---

# 31. إنشاء VLAN

لو عندي Switch وأريد إنشاء:

```
VLAN 20
```

أدخل:

```
enable
configure terminal
vlan 20
```

ولو عايز أديها اسم:

```
name Student
```

فتصبح:

```
VLAN 20 → Student
```

المحاضرة وضحت أن إنشاء الـ VLAN هو الخطوة الأولى قبل وضع الـ Ports داخلها.

---

# 32. وضع Port داخل VLAN

بعد إنشاء VLAN 20، عندي مثلاً:

```
F0/18 → PC
```

أدخل:

```
interface f0/18
switchport mode access
switchport access vlan 20
```

كده:

```
F0/18 → Access Port → VLAN 20
```

وبالتالي الـ PC المتصل بالـ Port أصبح عضوًا في VLAN 20.

---

# 33. أوامر مهمة للـ VLAN

## عرض كل الـ VLANs

```
show vlan brief
```

يعرض الـ VLANs والـ Ports الموجودة داخلها.

---

## معرفة VLAN معينة

يمكنك استخدام:

```
show vlan id 20
```

لعرض معلومات عن VLAN 20.

---

## معرفة إعدادات Port

```
show interface f0/18 switchport
```

وده من أهم الـ Commands لأنه يوضح معلومات مثل:

- Administrative Mode
- Operational Mode
- Access VLAN
- Voice VLAN
- Trunk information

المحاضرة استخدمت الأمر ده عدة مرات لفحص الـ Ports.

---

# 34. إرجاع Port إلى Default VLAN

لو عندي:

```
F0/18 → VLAN 20
```

وأريد إرجاعه للـ Default:

```
interface f0/18
no switchport access vlan
```

فيعود للـ Default VLAN.

المحاضرة وضحت أن إزالة أمر الـ Access VLAN تجعل الـ Port يعود إلى VLAN 1 في الوضع الافتراضي.

---

# 35. حذف VLAN

لو عايز أحذف VLAN 20 نفسها:

```
no vlan 20
```

وبالتالي يتم حذف VLAN 20 من الـ VLAN Database.

أما لو أردت حذف الـ VLAN Database بالكامل فيمكن حذف ملف:

```
vlan.dat
```

الموجود في الـ Flash.

---

# 36. إعداد Trunk Port

لو عندي:

```
F0/1
```

وأريده Trunk:

```
interface f0/1
switchport mode trunk
```

كده الـ Port أصبح Trunk.

---

# 37. تغيير Native VLAN

لو عايز أخلي Native VLAN هي VLAN 99:

```
interface f0/1
switchport trunk native vlan 99
```

وبالتالي:

```
Native VLAN = 99
```

ويجب أن يكون الطرف الثاني من الـ Trunk أيضًا Native VLAN 99.

---

# 38. تحديد Allowed VLANs

مثلاً أريد السماح فقط بـ:

```
VLAN 10
VLAN 20
VLAN 30
```

أستخدم:

```
switchport trunk allowed vlan 10,20,30
```

أما لو أردت إعادة السماح لكل الـ VLANs إلى الوضع الافتراضي:

```
no switchport trunk allowed vlan
```

---

# 39. مثال Configuration كامل

عندي:

```
VLAN 10 → Students
VLAN 20 → HR
VLAN 30 → Sales
VLAN 99 → Native
```

## إنشاء الـ VLANs

```
enable
configure terminal

vlan 10
name Students

vlan 20
name HR

vlan 30
name Sales

vlan 99
name Native
```

## Access Ports

```
interface f0/2
switchport mode access
switchport access vlan 10
```

```
interface f0/10
switchport mode access
switchport access vlan 20
```

```
interface f0/18
switchport mode access
switchport access vlan 30
```

## Trunk Port

```
interface f0/1
switchport mode trunk
switchport trunk native vlan 99
switchport trunk allowed vlan 10,20,30
```

والـ Switch الثاني لازم يكون عنده نفس الـ VLANs ونفس إعدادات الـ Trunk الأساسية، خصوصًا الـ Native VLAN.

---

# 40. DTP — Dynamic Trunking Protocol

**DTP = Dynamic Trunking Protocol**

وهو Protocol خاص بـ Cisco يستخدم للتفاوض بين الـ Switches وتحديد هل الـ Link سيكون:

```
Access
```

أم:

```
Trunk
```

بدل ما أضبط كل Port يدويًا، ممكن أستخدم Dynamic Modes ويحدث Negotiation بين الـ Switches.

---

# 41. Dynamic Auto vs Dynamic Desirable

عندنا وضعان مهمان:

### Dynamic Auto

الـ Port يكون في وضع انتظار، ولا يبدأ هو بعملية التفاوض كطرف مبادر.

### Dynamic Desirable

الـ Port يحاول بدء الـ DTP Negotiation.

بالتالي:

```
Dynamic Desirable
        ↓
    DTP Request
        ↓
Dynamic Auto
        ↓
    DTP Reply
        ↓
      Trunk
```

المحاضرة أوضحت أن **Desirable هو الذي يبادر** بينما **Auto ينتظر**.

---

# 42. أهم حالات DTP

من الأمثلة المهمة:

|الطرف الأول|الطرف الثاني|النتيجة|
|---|---|---|
|Auto|Auto|Access|
|Auto|Desirable|Trunk|
|Desirable|Desirable|Trunk|
|Auto|Trunk|Trunk|
|Desirable|Trunk|Trunk|
|Access|أي وضع|Access|
|Trunk|أي وضع مناسب|Trunk|

أهم حالة لازم تحفظها:

```
Auto + Auto = Access
```

لأن الاثنين ينتظران ولا يوجد طرف يبدأ الـ Negotiation.

بينما:

```
Auto + Desirable = Trunk
```

لأن الـ Desirable يبدأ والـ Auto يستجيب.

---

# 43. Administrative Mode vs Operational Mode

دي نقطة مهمة جدًا.

## Administrative Mode

هو الوضع الذي **أنا قمت بتكوينه على الـ Port**.

مثلاً:

```
switchport mode dynamic desirable
```

إذن الـ Administrative Mode هو:

```
Dynamic Desirable
```

---

## Operational Mode

هو الوضع الذي **يعمل به الـ Port فعليًا بعد الـ Negotiation**.

مثلاً:

```
Administrative Mode = Dynamic Desirable
Administrative Mode = Dynamic Auto
```

بعد الـ DTP Negotiation:

```
Operational Mode = Trunk
```

يعني:

**Administrative = أنا طلبت إيه**

**Operational = البورت انتهى بيه إلى إيه فعليًا**.

---

# 44. إيقاف Dynamic Negotiation

لو أنا مش عايز الـ Port يعمل Dynamic Negotiation، ممكن أستخدم إعدادات Static مثل:

```
switchport mode access
```

أو:

```
switchport mode trunk
```

والمحاضرة أشارت أيضًا إلى إمكانية إغلاق الـ negotiation باستخدام إعدادات مثل:

```
switchport nonegotiate
```

الفكرة هنا أنني أحدد نوع الـ Port بنفسي بدل الاعتماد على DTP.

---

# 45. معرفة حالة الـ Trunk

من الأوامر المهمة:

```
show interfaces trunk
```

يعرض الـ Trunk Ports والـ VLANs المرتبطة بها.

ومن المعلومات المهمة التي يمكن معرفتها:

```
Port
Mode
Encapsulation
Status
Native VLAN
Allowed VLANs
```

المحاضرة استخدمت هذا الأمر لمعرفة الـ Trunk Port والـ Native VLAN والـ Allowed VLANs.

---

# 46. معرفة معلومات DTP

يمكن استخدام:

```
show dtp interface f0/1
```

لعرض معلومات الـ DTP الخاصة بالـ Interface.

وده يساعدني أعرف:

- الـ Administrative Mode
- هل DTP Negotiation شغال؟
- معلومات الـ Negotiation
- الحالة المتعلقة بالـ Trunking

---

# 47. الخلاصة المهمة جدًا

لو عايز تجمع المحاضرة كلها في دماغك، فكر فيها بالشكل ده:

```
                    VLANs
                      │
          ┌───────────┴───────────┐
          │                       │
   Segmentation          Smaller Broadcast
          │                       │
          └───────────┬───────────┘
                      │
                 Switch Ports
                      │
              ┌───────┴────────┐
              │                │
           Access             Trunk
              │                │
         VLAN واحدة       Multiple VLANs
              │                │
          End Device       Switch-to-Switch
                               │
                            802.1Q
                               │
                           VLAN Tag
                               │
                           VLAN ID
```

وأهم النقاط التي لازم تكون ثابتة عندك:

- **VLAN = Logical Segmentation**
- كل **VLAN تعتبر Broadcast Domain منفصل**
- **Access Port → VLAN واحدة**
- **Trunk Port → Multiple VLANs**
- **802.1Q → VLAN Tagging**
- الـ **VLAN ID → 12 bits**
- الـ **Native VLAN → Untagged Traffic**
- الـ **Default Native VLAN → VLAN 1**
- **Data VLAN → Data Devices**
- **Management VLAN → Management / SVI**
- **Voice VLAN → IP Phones / Voice Traffic**
- **CDP / LLDP → Neighbor Discovery**
- **vlan.dat → VLAN Database للـ Normal Range**
- **DTP → Dynamic Trunk Negotiation**
- **Dynamic Desirable → يبادر بالـ DTP**
- **Dynamic Auto → ينتظر**
- **Auto + Auto → Access**
- **Auto + Desirable → Trunk**
- **Administrative Mode ≠ Operational Mode**

وأهم Command flow عمليًا:

```
! Create VLAN
vlan 20
name HR

! Configure Access Port
interface f0/18
switchport mode access
switchport access vlan 20

! Configure Trunk
interface f0/1
switchport mode trunk

! Native VLAN
switchport trunk native vlan 99

! Allowed VLANs
switchport trunk allowed vlan 10,20,30

! Verification
show vlan brief
show interface f0/18 switchport
show interfaces trunk
show dtp interface f0/1
```

وده يلخص الجزء الأساسي من المحاضرة من إنشاء الـ VLANs، وتوزيع الـ Access Ports، وإنشاء الـ Trunks، والـ 802.1Q، والـ Native/Allowed VLANs، لحد DTP وطرق التحقق من الـ Configuration.