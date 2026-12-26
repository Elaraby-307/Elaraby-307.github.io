---
order: 37
---



## 1. Network Design

في الشابتر ده بنتعلم إزاي نعمل **Design للشبكة**، يعني:

- إزاي أحدد شكل الشبكة.
- أحط الـ **Switches** فين.
- أختار أي Switch مناسب لكل مكان.
- أختار أي Router مناسب.
- أحدد إمكانيات كل Device حسب الـ Role بتاعه.

الفكرة الأساسية إن **مش كل Device ينفع يتحط في أي مكان**؛ كل Layer في الشبكة لها وظيفة معينة، وبالتالي لها Devices مناسبة.

---

# 2. Network Hierarchy

لما أصمم شبكة، لازم أفكر فيها بشكل **Hierarchical**.

يعني الشبكة بتتقسم إلى Layers، وكل Layer لها وظيفة معينة.

أشهر Design هو:

**3-Tier Network**

ويتكون من:

1. **Access Layer**
2. **Distribution Layer**
3. **Core Layer**

---

# 3. Access Layer

الـ **Access Layer** هي أقرب Layer للمستخدمين والأجهزة النهائية.

مثلاً عندي مبنى فيه 3 أدوار:

- الدور الأول → Access Switches
- الدور الثاني → Access Switches
- الدور الثالث → Access Switches

الـ Access Switch هو اللي بتوصل عليه الـ **End Devices** مثل:

- PCs
- IP Phones
- Cameras
- Access Points

يعني ببساطة:

**End Devices → Access Switch**

---

# 4. Distribution Layer

بعد ما يكون عندي مجموعة من Access Switches، ببدأ أجمعهم على Switches رئيسية.

الـ Switches دي موجودة في:

**Distribution Layer**

مثلاً:

```
PCs
 │
Access Switch
 │
Access Switch
 │
Access Switch
 │
Distribution Switch
```

فالـ **Distribution Switch** مسؤول عن تجميع الـ Access Switches.

---

# 5. Core Layer

لو الشبكة كبيرة وفيها أكثر من Building، بيكون عندي Distribution Switch لكل Building.

وبعدين أجمع الـ Buildings كلها على:

**Core Layer / Core Switch**

مثلاً:

```
Building 1
   │
Distribution
   │
   ├──────── Core Switch ────────┐
   │                             │
Distribution                  Distribution
Building 2                    Building 3
```

إذن:

- **Access Layer** → توصل End Devices.
- **Distribution Layer** → تجمع Access Switches.
- **Core Layer** → تربط الـ Distribution Layers والـ Buildings ببعض.

والـ Core ممكن يكون هو الطريق اللي من خلاله الشبكة تتصل بالـ Router والخارج.

---

# 6. 3-Tier Network

إذن الـ **3-Tier Network** تتكون من:

**Access → Distribution → Core**

وده مناسب بشكل خاص للشبكات الكبيرة أو الـ Enterprise Networks.

---

# 7. Two-Tier Network

مش لازم كل شبكة تكون 3-Tier.

في الشبكات الأصغر ممكن نستخدم:

**Two-Tier Network**

وفيها بنعمل دمج بين:

**Distribution + Core**

في Device واحد.

والـ Device ده ممكن يتسمى:

**Collapsed Core / Collapsed Switch**

الشكل يكون تقريباً:

```
       Access Switch
             │
       Access Switch
             │
       Access Switch
             │
      Collapsed Core
             │
           Router
             │
         Internet
```

إذن بدل ما أجيب:

- Distribution Switch
- Core Switch

ممكن أستخدم Device واحد يقوم بالدورين.

وده مناسب للشبكات الأصغر.

---

# 8. Why Hierarchical Design?

لو عملت الشبكة بطريقة عشوائية أو على شكل سلسلة طويلة من الـ Switches، ممكن تحصل مشكلة كبيرة.

مثلاً:

```
Switch 1
   │
Switch 2
   │
Switch 3
   │
Switch 4
   │
Router
```

لو **Switch 2** وقع، كل الأجهزة اللي بعده ممكن تفقد الاتصال بالـ Router والإنترنت.

لذلك بنحاول نصمم الشبكة بطريقة:

**Hierarchical**

بحيث يكون عندنا Structure واضح، وDevices رئيسية تجمع الـ Devices الفرعية.

---

# 9. Scalability

من أهم مبادئ تصميم الشبكات:

## Scalability

الـ **Scalability** معناها إن تصميم الشبكة يكون قابل للتوسع.

يعني لو الشبكة كبرت:

- عدد المستخدمين زاد.
- عدد الـ Devices زاد.
- عدد الـ Buildings زاد.
- الـ Traffic زاد.

أقدر أوسع الشبكة من غير ما أضطر أعمل Design جديد بالكامل.

### أمثلة على الـ Scalability

بدل ما يكون عندي:

```
Device
  │
  └── Single Connection
```

أقدر أستخدم أكثر من Connection حسب الحاجة.

وكذلك لو الشبكة بتستخدم Routing Protocol مثل **OSPF**، ومع زيادة حجم الشبكة، ممكن التفكير في استخدام **Multi-Area** بدل الاعتماد على Single Area فقط.

الفكرة الأساسية:

> Design الشبكة من البداية بحيث تستوعب النمو المستقبلي.

---

# 10. Types of Switches

المحاضرة قسمت الـ Switches إلى 3 أشكال أساسية:

1. **Fixed Switch**
2. **Modular Switch**
3. **Stackable / StackWise Switch**

---

# 11. Fixed Switch

الـ **Fixed Switch** هو Switch بعدد Ports ثابت.

مثلاً:

**24-Port Switch**

الـ 24 Port دول جزء ثابت من الـ Switch.

لا أقدر أفتح الجهاز وأضيف Module يحوله مثلاً إلى عدد Ports أكبر.

مثال:

```
[ Port Port Port Port ]
[ Port Port Port Port ]
[ Port Port Port Port ]
```

فالـ Ports ثابتة.

لذلك الـ Fixed Switch مناسب غالباً للـ **Access Layer**.

---

# 12. Modular Switch

الـ **Modular Switch** مختلف.

هنا عندي:

**Chassis**

وبقدر أركب داخله **Modules**.

مثلاً:

```
+-----------------------+
|       Chassis         |
|                       |
|   [ Module ]          |
|   [ Module ]          |
|   [ Module ]          |
+-----------------------+
```

الميزة هنا إنني أقدر:

- أضيف Modules.
- أشيل Modules.
- أغير نوع الـ Ports.
- أزيد عدد الـ Ports حسب احتياجات الشبكة.

مثلاً ممكن أستخدم Module يحتوي على:

**24 Fast Ethernet Ports**

وبعد ذلك أستبدله بـ Module يحتوي على:

**24 Gigabit Ethernet Ports**

إذن الـ Modular Switch يعطيك **مرونة أعلى** في تصميم الشبكة.

---

# 13. Stackable / StackWise Switch

الـ **Stacking** فكرته مختلفة.

بدل ما أعتبر كل Switch جهاز مستقل، أقدر أوصل مجموعة Switches ببعض باستخدام **Stacking Technology** بحيث تعمل كأنها:

**Switch واحد**

مثلاً عندي 4 Switches:

```
Switch 1
Switch 2
Switch 3
Switch 4
```

باستخدام الـ StackWise:

```
      STACK
┌─────────────────┐
│ Switch 1        │
│ Switch 2        │
│ Switch 3        │
│ Switch 4        │
└─────────────────┘

       ↓

  Logical Switch
```

فالـ Switches الأربعة يتم التعامل معها كـ **واحد منطقيًا**.

وده يسمح بزيادة:

- عدد الـ Ports.
- قدرات الـ Forwarding.
- إمكانيات الشبكة.

بشرط أن الـ Switches تدعم الـ **Stacking Technology** وأن تتوفر الـ Stack Ports والـ Stack Cables المناسبة.

---

# 14. Where Do We Use Each Switch?

بشكل عام:

### Fixed Switch

مناسب أكثر للـ:

**Access Layer**

لأن الـ Access Layer تحتاج عدد كبير من الـ Ports لتوصيل المستخدمين والأجهزة.

### Modular Switch

مناسب للـ:

**Distribution / Core**

لأنه يوفر:

- Scalability
- High Port Density
- Flexibility

### Stackable Switch

مفيد عندما أريد:

- زيادة عدد الـ Ports.
- تجميع أكثر من Switch.
- الحصول على قدرات أكبر من خلال Stack.

---

# 15. Access Switch vs Multilayer Switch

الـ **Access Switch** غالباً يكون:

**Layer 2 Switch**

ويتعامل بشكل أساسي مع Switching.

أما:

**Multilayer Switch**

فيمكنه القيام بـ:

- Switching
- Routing

يعني Multilayer Switch قادر على فهم الـ **Layer 3 Routing** بالإضافة إلى Switching.

---

# 16. Multilayer Switch

الـ Multilayer Switch يمكن استخدامه في:

- Distribution Layer
- Core Layer

خصوصاً عندما نحتاج إلى Routing داخل الشبكة.

مثلاً عندي:

- VLAN 10
- VLAN 20
- VLAN 30

وأريد أن الأجهزة الموجودة في الـ VLANs المختلفة تتواصل مع بعضها.

هنا الـ Multilayer Switch يستطيع عمل **Inter-VLAN Routing**.

---

# 17. SVI

علشان الـ Multilayer Switch يعمل Gateway للـ VLANs، بنستخدم:

**SVI — Switch Virtual Interface**

مثلاً:

```
VLAN 10 → SVI
VLAN 20 → SVI
VLAN 30 → SVI
```

وبالتالي الـ Multilayer Switch يمكن أن يعمل كـ Gateway لكل VLAN.

مثلاً:

```
VLAN 10
   │
   ├── Gateway → SVI VLAN 10

VLAN 20
   │
   ├── Gateway → SVI VLAN 20

VLAN 30
   │
   ├── Gateway → SVI VLAN 30
```

وبالتالي يستطيع الـ Multilayer Switch عمل Routing بين:

**VLAN 10 ↔ VLAN 20 ↔ VLAN 30**

---

# 18. هل الـ Multilayer Switch يوصّلني بالإنترنت؟

هنا نقطة مهمة جداً.

الـ **Multilayer Switch** يستطيع عمل Routing داخلي بين الشبكات، لكنه ليس هو الـ Device المقصود في المحاضرة للاتصال بالـ WAN/Internet.

للاتصال بالخارج نستخدم:

**Router**

مثلاً:

```
VLAN 10 ─┐
VLAN 20 ─┼── Multilayer Switch ── Router ── Internet
VLAN 30 ─┘
```

فالـ Multilayer Switch يعمل **Internal Routing**، والـ Router يتولى الاتصال بالـ WAN/Internet حسب تصميم الشبكة.

---

# 19. SFP

في بعض الـ Switches ستجد فتحات لا تشبه الـ Ethernet Ports التقليدية.

دي ممكن تكون فتحات خاصة بتركيب:

**SFP**

الـ SFP يتم تركيبه داخل الـ Slot، وبعد ذلك يتم توصيل الـ Fiber Cable به باستخدام الـ Patch Cords المناسبة.

الفكرة:

```
Switch
  │
[SFP]
  │
Fiber
  │
Distribution/Core
```

وده مفيد خصوصاً في الـ Uplinks بين الـ Switches، لأننا غالباً نحتاج Link سريع بين Access وDistribution/Core.

---

# 20. Cisco Meraki

المحاضرة تحدثت أيضاً عن نوع مختلف من إدارة الـ Network Devices، وهو:

**Cisco Meraki**

بدلاً من الاعتماد بشكل أساسي على الدخول إلى الـ Device باستخدام:

**Console + CLI**

يمكن إدارة أجهزة Meraki من خلال:

**Web Application / GUI**

ومن خلالها يمكن عمل Configuration للشبكة وإدارة العديد من الإعدادات مثل:

- VLANs
- Inter-VLAN configuration
- Spanning Tree
- وغيرها من إعدادات الشبكة.

والميزة الأساسية هنا هي سهولة الإدارة المركزية، خصوصاً عندما يكون لديك عدد كبير من الأجهزة.

---

# 21. Cisco Catalyst vs Nexus

المحاضرة أشارت إلى وجود عائلات مختلفة من Cisco Switches.

## Catalyst

تستخدم بشكل واسع في شبكات الـ Enterprise.

وقد تجد منها:

- Fixed
- Modular
- Stackable

## Nexus

تستخدم بشكل أساسي في بيئات مثل:

**Data Centers**

وتتميز بإمكانيات كبيرة جداً وPort Density مرتفع، وتوجد منها أجهزة Modular تحتوي على عدد كبير من الـ Ports.

---

# 22. PoE

من التقنيات المهمة جداً:

## PoE — Power over Ethernet

الفكرة ببساطة:

بدلاً من أن يكون الجهاز محتاج:

- Data Cable
- Power Cable

يمكن للـ Ethernet Connection أن ينقل:

**Data + Power**

في نفس الوقت.

---

# 23. استخدامات PoE

من الأجهزة التي يمكن توصيلها باستخدام PoE:

### IP Phone

بدلاً من وجود Power Adapter منفصل:

```
Switch
   │
   │ Data + Power
   ↓
IP Phone
```

### IP Camera

نفس الفكرة:

```
PoE Switch
    │
    │ Data + Power
    ↓
IP Camera
```

وده مفيد جداً عندما يكون مكان الجهاز لا يحتوي على مصدر كهرباء قريب.

لكن الـ PoE Switch يكون عادةً أغلى من Switch ينقل Data فقط بسبب الإمكانيات الإضافية.

---

# 24. Factors Affecting Switch Selection

لما أجي أشتري Switch، مش المفروض أبص للسعر فقط.

لازم أشوف احتياجات الشبكة.

من العوامل المهمة:

### 1. Number of Ports

كام جهاز محتاج أوصل؟

### 2. Port Speed

هل الـ Ports:

- Fast Ethernet
- Gigabit Ethernet
- 10G
- 100G

### 3. PoE Support

هل محتاج أوصل:

- IP Phones
- IP Cameras
- Access Points

بحيث تحتاج Power من الـ Switch؟

### 4. Reliability

هل الـ Switch مناسب لبيئة تحتاج Reliability عالية؟

### 5. RAM / Resources

إمكانيات الـ Switch الداخلية.

### 6. Scalability

هل أقدر أوسع الشبكة مستقبلاً؟

### 7. Modularity

هل أقدر أضيف أو أغير Modules؟

كلما زادت الإمكانيات والـ Port Density والـ Scalability، غالباً يزيد سعر الـ Switch.

---

# 25. Router

الـ **Router** وظيفته الأساسية هي الربط بين الشبكات.

مثلاً:

```
LAN ─── Router ─── WAN
```

أو:

```
WAN ─── Router ─── WAN
```

والـ Router هو الجهاز المستخدم في التصميم للوصول من شبكة الشركة إلى الـ WAN/Internet.

---

# 26. Types of Cisco Routers

المحاضرة قسمت الـ Routers إلى فئتين أساسيتين:

1. **ISR Router**
2. **ASR Router**

---

# 27. ISR Router

**ISR = Integrated Services Router**

يستخدم بشكل أساسي في:

**Branch / Enterprise Networks**

مثلاً:

```
Company Branch
      │
     ISR
      │
     WAN
```

لو عندي شركة ولها عدة Branches، ممكن يكون عند كل Branch:

**ISR Router**

---

# 28. ASR Router

**ASR = Aggregation Services Router**

يستخدم عندما نحتاج إلى تجميع عدد كبير من الشبكات أو الـ Routers.

فكرته:

```
Branch Router ─┐
Branch Router ─┤
Branch Router ─┼── ASR
Branch Router ─┤
Branch Router ─┘
```

يعني الـ ASR يعمل كـ **Aggregation Router** يقوم بتجميع العديد من الاتصالات والشبكات.

ويستخدم بشكل أكبر في البيئات الكبيرة مثل:

**Service Provider Networks**

---

# 29. Small Business Routers

في الشركات الصغيرة أو الشبكات الصغيرة، مش لازم أستخدم Router ضخم.

ممكن استخدام Router مناسب للـ:

**Small Business**

وبعض الأجهزة الصغيرة يمكن أن توفر وظائف متعددة في نفس الجهاز، مثل:

- Routing
- Switching
- WAN connectivity
- PoE في بعض الموديلات

لكن لو الشبكة كبيرة وعدد الأجهزة كبير، الإمكانيات المحدودة للجهاز الصغير قد لا تكون مناسبة.

---

# 30. Router Selection

عند اختيار Router لازم أحدد أولاً:

**هو هيستخدم فين؟**

هل هو:

- Branch Router؟
- Enterprise Router؟
- Aggregation Router؟
- Service Provider Router؟
- Small Business Router؟

وبعدين أشوف:

- عدد الـ Ports.
- سرعة الـ Interfaces.
- نوع الـ WAN Connections.
- عدد الأجهزة المتوقع.
- الـ Scalability.
- الـ Features المطلوبة.

---

# 31. الخلاصة المهمة للمحاضرة

احفظ الـ Hierarchy دي كويس:

```
                 INTERNET
                    │
                  Router
                    │
                Core Layer
                    │
          ┌─────────┴─────────┐
          │                   │
   Distribution         Distribution
      Layer                Layer
          │                   │
     Access Layer        Access Layer
          │                   │
       End Devices       End Devices
```

### أهم العلاقات:

**End Devices → Access Switch**

**Access Switches → Distribution Switch**

**Distribution → Core**

**Core → Router**

**Router → WAN / Internet**

---

## أهم المصطلحات

| المصطلح                | المعنى                                    |
| ---------------------- | ----------------------------------------- |
| **Access Layer**       | Layer توصيل الـ End Devices               |
| **Distribution Layer** | تجميع الـ Access Switches                 |
| **Core Layer**         | ربط الـ Distribution Layers/Buildings     |
| **3-Tier Network**     | Access + Distribution + Core              |
| **Two-Tier Network**   | دمج Distribution + Core                   |
| **Fixed Switch**       | Ports ثابتة                               |
| **Modular Switch**     | Switch يمكن إضافة Modules له              |
| **StackWise**          | تشغيل عدة Switches كـ Logical Switch واحد |
| **Multilayer Switch**  | Switching + Routing                       |
| **SVI**                | Interface افتراضي للـ VLAN                |
| **SFP**                | Module يستخدم للـ Uplink/Fiber حسب النوع  |
| **PoE**                | نقل Power + Data عبر Ethernet             |
| **ISR**                | Router مناسب غالباً للـ Branch/Enterprise |
| **ASR**                | Router للـ Aggregation والبيئات الكبيرة   |
| **Scalability**        | قابلية الشبكة للتوسع                      |
