---
order: 33
---




## 1. ما هي الـ WAN؟

الـ **WAN – Wide Area Network** هي نوع من الشبكات هدفه الأساسي **ربط شبكات أو Sites متباعدة جغرافيًا** ببعض.

مثلاً شركة لديها:

- فرع في القاهرة.
- فرع في أوروبا.
- فرع في أمريكا.

من غير المنطقي أن نحاول مد كابل مباشر بين كل هذه الفروع، لذلك نستخدم **WAN** لربط الـ Sites ببعضها من خلال مزود خدمة **ISP – Internet Service Provider**.

### الفرق الأساسي بين LAN و WAN

**LAN:**

- تربط End Devices داخل منطقة محدودة.
- مثل أجهزة الكمبيوتر والطابعات والسيرفرات داخل الشركة.
- عادةً تكون الشبكة تحت إدارتك.
- السرعات تكون عالية.
- لا تدفع اشتراكًا لمزود خدمة مقابل مجرد إنشاء LAN داخل شركتك.

**WAN:**

- تربط Sites أو فروعًا متباعدة.
- تعتمد غالبًا على Service Provider.
- تحتاج عادةً إلى اشتراك مع الـ ISP.
- سرعتها تاريخيًا أقل من LAN، لكن ميزتها الأساسية هي **الوصول لمسافات جغرافية كبيرة جدًا**.

---

# 2. أنواع الـ WAN

الـ WAN يمكن تقسيمها بشكل أساسي إلى:

### Private WAN

شبكة WAN خاصة تربط فروع الشركة من خلال خدمة مخصصة من الـ Service Provider.

مثلاً:

**Cairo Branch ↔ ISP ↔ Alexandria Branch**

تكون لديك خدمة مخصصة ومتحكم فيها بشكل أكبر، وغالبًا يكون لها SLA واضح.

### Public WAN

أشهر مثال عليها هو:

**The Internet**

الإنترنت شبكة عامة ومشتركة بين عدد هائل من المستخدمين.

لذلك بدأت الشركات الحديثة تعتمد بشكل أكبر على:

**Public WAN + VPN**

بدلاً من الاعتماد على Private WAN بشكل كامل، لأن الـ Private WAN عادةً أكثر تكلفة.

---

# 3. لماذا نستخدم WAN؟

الهدف الأساسي:

> **Connecting geographically distributed sites.**

أي ربط الفروع والمواقع المختلفة للشركة مهما كانت المسافة بينها.

مثال:

```
Cairo Branch
      |
     WAN
      |
Alexandria Branch
      |
     WAN
      |
  Europe Branch
      |
     WAN
      |
 America Branch
```

---

# 4. WAN Topologies

هناك عدة أشكال يمكن استخدامها لربط الـ Sites.

## A. Point-to-Point

في الـ **Point-to-Point** يكون هناك اتصال مباشر بين موقعين.

```
Site A -------- Site B
```

إذا أردت ربط عدة Sites ببعض بشكل مباشر:

```
       Site A
      /      \
   Site B---Site C
      \      /
       Site D
```

كل Site يحتاج إلى Connections مستقلة مع المواقع الأخرى.

### المشكلة

كلما زاد عدد الـ Sites، زاد عدد الـ Links المطلوبة.

وبالتالي:

- Cost عالي.
- عدد Connections كبير.
- Management أصعب.

---

# 5. Hub-and-Spoke

بدلاً من توصيل كل Site بكل Site، نضع Site مركزي يسمى:

**Hub**

وباقي الفروع تسمى:

**Spokes**

مثلاً:

```
           Branch
              |
              |
Branch ---- HUB ---- Branch
              |
              |
           Branch
```

كل فرع يحتاج Connection واحدة إلى الـ Hub.

### المميزات

- أقل تكلفة.
- عدد الـ Links أقل.
- أسهل في الإدارة.

### العيب الرئيسي

وجود:

**Single Point of Failure**

إذا حدثت مشكلة في الـ Hub أو الـ Connection الرئيسية:

```
       Branch
          |
Branch -- HUB -- Branch
          |
       Branch
```

قد تفقد كل الـ Spokes الاتصال ببعضها.

كذلك الـ Spoke عادةً لا يتواصل مباشرةً مع Spoke آخر.

إذا أراد:

```
Spoke A → Spoke B
```

فالـ Traffic يمر غالبًا:

```
Spoke A → Hub → Spoke B
```

---

# 6. Dual-Homed / Dual Connections

يمكننا زيادة الـ Redundancy باستخدام أكثر من Connection.

مثلاً:

```
             ISP
            /   \
           /     \
        Router   Router
           \     /
            \   /
             Site
```

الفكرة هي أنه إذا فشل أحد الـ Connections، يمكن استخدام الآخر.

### الهدف

- **Redundancy**
- **High Availability**
- وأحيانًا **Load Balancing**

---

# 7. Full Mesh

في الـ **Full Mesh** كل Site يتصل مباشرةً بكل الـ Sites الأخرى.

مثلاً:

```
       A -------- B
       |\        /|
       | \      / |
       |  \    /  |
       |   \  /   |
       |    \/    |
       |    /\    |
       |   /  \   |
       |  /    \  |
       | /      \ |
       C -------- D
```

### المميزات

- أعلى مستوى من Redundancy.
- كل Site يستطيع الوصول مباشرةً إلى الـ Sites الأخرى.
- لا يعتمد على Hub واحد.

### العيب

**Very expensive**

لأن عدد الـ Connections المطلوبة كبير جدًا.

---

# 8. Partial Mesh

هو حل وسط بين Full Mesh و Hub-and-Spoke.

نربط بعض الـ Sites ببعض مباشرة، بينما Sites أخرى لا تكون متصلة مباشرة.

```
A -------- B
|          |
|          |
C -------- D
     \
      E
```

ليس كل Site متصلًا بكل الـ Sites.

### الهدف

الحصول على:

- Redundancy جيدة.
- Cost أقل من Full Mesh.

---

# 9. Single Carrier vs Dual Carrier

عندما تتصل الشركة بالـ Service Provider، يمكن أن يكون الاتصال:

### Single Carrier

تستخدم ISP واحدًا.

مثلاً:

```
Company ---- ISP 1
```

### Dual Carrier

تستخدم أكثر من Service Provider.

مثلاً:

```
             ISP 1
              |
Company -------+
              |
             ISP 2
```

مثلاً:

- Connection من WE.
- Connection من Orange.

الفائدة الأساسية هي **Redundancy**.

إذا حدثت مشكلة عند ISP الأول، يمكن استخدام الثاني.

---

# 10. SLA – Service Level Agreement

عندما تتعاقد الشركة مع Service Provider، يكون هناك اتفاق يسمى:

**SLA – Service Level Agreement**

وهو يحدد مستوى الخدمة المتوقع من الـ ISP.

مثل:

- Availability.
- Latency.
- Packet Loss.
- Bandwidth.
- Response time.

ومن التقنيات المستخدمة لمراقبة جودة المسار:

**IP SLA**

وهو يسمح للـ Router بقياس أشياء مثل:

- Reachability.
- Delay.
- Packet loss.

وبناءً على النتائج يمكن اتخاذ قرار باستخدام ISP1 أو ISP2.

---

# 11. تطور شبكات المؤسسات

يمكن أن تبدأ الشركة بشبكة صغيرة جدًا:

```
Internet
   |
DSL Modem
   |
Router / Access Point
   |
Users
```

ثم تكبر الشركة.

## Campus Area Network – CAN

عندما يكون لديك عدة أقسام أو مبانٍ داخل نفس الـ Campus:

```
Marketing
Finance
Engineering
     |
  Network
     |
 Firewall
```

---

# 12. MAN – Metropolitan Area Network

إذا أصبحت فروع الشركة موجودة داخل نفس المدينة أو المنطقة الحضرية، يمكن استخدام مفهوم:

**MAN – Metropolitan Area Network**

مثلاً:

```
Branch A – Cairo
       |
Branch B – Nasr City
       |
Branch C – Airport
```

المسافات هنا أكبر من LAN ولكنها ليست على مستوى WAN العالمي.

---

# 13. WAN Standards

شبكات الـ WAN تعتمد على Standards وتقنيات متعددة.

ومن الجهات التي تضع Standards للشبكات:

- **IEEE**
- **ITU-T**
- **IETF**

والـ WAN technologies يمكن أن تعمل بشكل أساسي على:

- **Layer 1 – Physical Layer**
- **Layer 2 – Data Link Layer**

---

# 14. WAN – Physical Layer

في الـ WAN القديمة كان هناك اعتماد كبير على:

- Copper.
- Serial connections.

أما الشبكات الحديثة فأصبح هناك اعتماد ضخم على:

- Fiber Optics.
- Wireless.
- Broadband technologies.

---

# 15. SDH و SONET

من تقنيات الـ WAN على الـ Physical Layer:

### SDH

**Synchronous Digital Hierarchy**

تقنية لنقل البيانات باستخدام Fiber.

### SONET

**Synchronous Optical Networking**

تقنية مشابهة جدًا لـ SDH، وكانت منتشرة بشكل كبير في أمريكا الشمالية.

بينما SDH انتشرت بشكل أكبر عالميًا.

---

# 16. DWDM

**DWDM – Dense Wavelength Division Multiplexing**

بدلاً من إرسال Light Signal واحدة فقط عبر Fiber، يمكن إرسال عدة Wavelengths في نفس الـ Fiber.

بمعنى:

```
Fiber
 ├── λ1
 ├── λ2
 ├── λ3
 ├── λ4
 └── λ5
```

### الميزة

نستطيع زيادة الـ Capacity بشكل ضخم **بدون الحاجة إلى مد Fiber جديد لكل Signal**.

---

# 17. WAN Data Link Technologies

على Layer 2 توجد تقنيات كثيرة، منها تقنيات قديمة وأخرى حديثة.

### Traditional / Legacy

- HDLC
- PPP
- Frame Relay
- ATM
- ISDN

### Modern

- Metro Ethernet
- MPLS
- Broadband technologies

---

# 18. WAN Terminology

هناك مجموعة مصطلحات مهمة جدًا في الـ WAN.

## DTE

**Data Terminal Equipment**

غالبًا يكون هو جهاز الـ Router الموجود عند العميل.

```
Company Router = DTE
```

---

## DCE

**Data Circuit-terminating Equipment**

هو الجهاز الذي يوفر أو يحدد الـ Clocking في الـ Serial connection.

في بعض الأمثلة التعليمية يكون:

```
DTE Router ---- DCE ---- ISP
```

الـ DCE هو المسؤول عن الـ Clocking.

---

# 19. CPE

**Customer Premises Equipment**

هو الـ Equipment الموجود في موقع العميل وتحت مسؤوليته.

مثلاً:

- Router.
- Modem.
- Firewall.

---

# 20. Demarcation Point

هي النقطة التي تفصل بين مسؤولية العميل ومسؤولية الـ ISP.

```
Customer Network
      |
     CPE
      |
Demarcation Point
      |
     ISP
```

قبل الـ Demarcation Point:

**Customer responsibility**

بعدها:

**ISP responsibility**

---

# 21. Local Loop

الـ **Local Loop** هو الـ Link الذي يربط Customer premises بشبكة الـ Service Provider.

بشكل مبسط:

```
Customer
   |
Local Loop
   |
ISP
```

---

# 22. CO – Central Office

الـ **Central Office** هو موقع تابع للـ Service Provider يحتوي على معدات الشبكة التي تجمع Connections الخاصة بالعملاء.

---

# 23. Backhaul و Backbone

يمكن تخيل شبكة الـ ISP بشكل هرمي:

```
Customer
   |
Local Loop
   |
Access / Backhaul
   |
Backbone
   |
Core / International Network
```

### Backhaul

يجمع Traffic من شبكات ومناطق أصغر وينقله إلى الشبكة الرئيسية.

### Backbone

شبكة عالية السعة تربط أجزاء كبيرة من شبكة الـ ISP ببعضها.

---

# 24. Serial vs Parallel

## Serial

يتم إرسال الـ Bits بشكل متتابع:

```
1 → 0 → 1 → 1 → 0 → 1
```

على قناة واحدة.

## Parallel

يتم إرسال عدة Bits في نفس الوقت على عدة خطوط:

```
1 ─────
0 ─────
1 ─────
1 ─────
```

### لماذا نستخدم Serial في WAN؟

لأن الـ Serial communication مناسبة أكثر للمسافات الطويلة.

أما Parallel فتواجه مشاكل أكبر مع:

- Synchronization.
- Timing.
- Signal skew.

لذلك تاريخيًا كانت WAN connections تعتمد بشكل كبير على Serial links.

---

# 25. Circuit Switching

في **Circuit Switching** يتم إنشاء Circuit مخصص أثناء الاتصال.

مثلاً:

```
Branch A ===== ISP ===== Branch B
```

يتم حجز مسار للاتصال أثناء الـ Session.

مثال شهير:

**Traditional telephone network – PSTN**

### المميزات

- Dedicated connection.
- Bandwidth predictable.
- لا يوجد Sharing لنفس الـ Circuit أثناء الاتصال.

### العيوب

- Cost عالي.
- الموارد قد تظل محجوزة حتى لو لم يكن هناك Traffic.

---

# 26. Packet Switching

في **Packet Switching** لا يتم حجز Circuit مخصص لكل اتصال.

الـ Links تكون Shared بين عدة مستخدمين.

```
              Branch A
                 |
                 |
Branch B ---- ISP ---- Branch C
                 |
                 |
              Branch D
```

يمكن أن يستخدم نفس الـ Network resources أكثر من فرع.

### المميزات

- أقل تكلفة.
- أكثر Efficient.
- يسمح بمشاركة الـ Bandwidth.

### العيب

الـ Performance يمكن أن يتأثر بالـ Traffic الموجود على الشبكة.

---

# 27. Circuit Switching vs Packet Switching

|Circuit Switching|Packet Switching|
|---|---|
|Dedicated resources|Shared resources|
|تكلفة أعلى|تكلفة أقل|
|Bandwidth أكثر ثباتًا|Bandwidth مشتركة|
|أقل مرونة|أكثر مرونة|
|قد يهدر الموارد|أكثر كفاءة|
|قديم نسبيًا|هو الأساس في الشبكات الحديثة|

---

# 28. Leased Line

الـ **Leased Line** عبارة عن Connection مخصصة بين موقعين.

```
Branch A ================= Branch B
```

وهي من أشكال **Dedicated WAN connections**.

### المميزات

- Point-to-Point.
- Dedicated.
- Stable.
- High availability.
- Performance predictable.

### العيوب

**Cost مرتفع جدًا.**

كذلك قد تكون الخيارات المتاحة محدودة حسب المنطقة.

---

# 29. T-Carrier و E-Carrier

في الـ Traditional WAN كان هناك Standards مختلفة حسب المنطقة.

### أمريكا الشمالية

استخدمت:

- T1
- T3

T1 تقريبًا:

**1.544 Mbps**

T3 تقريبًا:

**44.736 Mbps**

### أوروبا

استخدمت:

- E1
- E3

E1:

**2.048 Mbps**

E3:

**34.368 Mbps**

---

# 30. Frame Relay و ATM

من تقنيات **Packet-Switched WAN** القديمة:

- Frame Relay
- ATM

وهذه التقنيات تعتبر اليوم **Legacy Technologies** مقارنةً بالتقنيات الحديثة.

---

# 31. DLCI

في Frame Relay كان هناك Addressing يسمى:

**DLCI – Data-Link Connection Identifier**

وهو Identifier يستخدم لتمييز الـ Virtual Circuit.

مثلاً:

```
Router A
   |
 DLCI 100
   |
Frame Relay Cloud
   |
 DLCI 200
   |
Router B
```

### نقطة مهمة

في الـ Point-to-Point leased line التقليدية لا تحتاج إلى DLCI لأن الاتصال نفسه مخصص بين الطرفين.

أما في Frame Relay، لأن الشبكة Shared ويمكن أن تحتوي على عدة Virtual Circuits، نحتاج إلى Identifier مثل DLCI.

---

# 32. PVC

في Frame Relay يمكن إنشاء:

**PVC – Permanent Virtual Circuit**

وهو Virtual Circuit منطقي بين Sites.

مثلاً:

```
Branch A
   |
   +---- PVC ---- Branch B
   |
   +---- PVC ---- Branch C
```

وهكذا تستطيع استخدام نفس Physical infrastructure لإنشاء عدة Virtual Connections.

---

# 33. Metro Ethernet

مع تطور الشبكات ظهرت تقنية:

**Metro Ethernet**

بدلاً من استخدام Serial WAN connection، يمكن استخدام Ethernet technology عبر شبكة الـ Service Provider.

### الميزة الأساسية

**High speed**

وأصبحت أسرع بكثير من تقنيات WAN القديمة مثل:

- Frame Relay.
- ATM.
- Traditional Serial WAN.

---

# 34. MPLS

**MPLS – Multiprotocol Label Switching**

من التقنيات المهمة جدًا في شبكات الـ Service Providers.

يمكن استخدامها لربط فروع الشركة المختلفة حتى لو كانت طرق الوصول إلى كل فرع مختلفة.

مثلاً:

```
Branch A → DSL
Branch B → Fiber
Branch C → Metro Ethernet
Branch D → Cable
        ↓
       MPLS
        ↓
  All branches connected
```

الـ ISP يمكن أن يستخدم MPLS داخل Core network الخاصة به.

---

# 35. Modern WAN

مع تطور التكنولوجيا، بدأت الشركات تعتمد أكثر على:

- Fiber.
- Metro Ethernet.
- MPLS.
- Broadband.
- Internet.
- VPN.

وبدأت تقنيات مثل:

- Circuit Switching.
- Frame Relay.
- ATM.

تقل بشكل كبير وأصبحت **Legacy**.

---

# 36. Public WAN + VPN

بدلاً من شراء Private WAN غالية جدًا، يمكن للشركة استخدام:

```
Branch A
   |
Internet
   |
 VPN
   |
Internet
   |
Branch B
```

الـ Internet هنا هو **Public WAN**.

والـ VPN يوفر:

- Encryption.
- Authentication.
- Confidentiality.
- Secure communication.

---

# 37. VPN Tunneling

الـ VPN يعمل من خلال إنشاء Tunnel منطقي عبر الـ Public Network.

بشكل مبسط:

```
Original Packet
      ↓
Encrypted
      ↓
Encapsulated
      ↓
Internet
      ↓
Decapsulated
      ↓
Original Data
```

وبالتالي البيانات تكون محمية أثناء عبورها عبر Internet.

---

# 38. Site-to-Site VPN

يتم إنشاء VPN بين موقعين.

```
Branch A
   |
 VPN
   |
Internet
   |
 VPN
   |
Branch B
```

غالبًا يكون الـ VPN Tunnel بين:

- Routers
- Firewalls
- VPN Gateways

---

# 39. Remote Access VPN

هنا المستخدم نفسه يتصل بشبكة الشركة.

```
Laptop
   |
Internet
   |
VPN
   |
Company Network
```

الفرق:

**Site-to-Site VPN**

يربط **Network ↔ Network**

بينما:

**Remote Access VPN**

يربط **User/Device ↔ Network**

---

# 40. أنواع Internet Connections

حسب عدد الـ Connections والـ ISPs، لدينا:

### Single-Homed

Connection واحدة مع ISP واحد:

```
Company ---- ISP
```

### Dual-Homed

أكثر من Connection مع نفس الـ ISP:

```
       ISP
      /   \
     /     \
Company
```

### Multi-Homed

Connections مع أكثر من ISP:

```
       ISP 1
         |
      Company
         |
       ISP 2
```

### Dual Multi-Homed

أكثر من Connection مع أكثر من ISP.

```
          ISP 1
         /     \
        /       \
    Company
        \       /
         \     /
          ISP 2
```

الهدف الأساسي من هذه التصميمات هو:

**Redundancy + High Availability**

---

# 41. DSL

**DSL – Digital Subscriber Line**

تقنية تسمح باستخدام خط الهاتف لنقل:

- Voice.
- Internet Data.

في نفس الوقت باستخدام Frequencies مختلفة.

الفكرة:

```
Telephone Line
      |
      +---- Voice
      |
      +---- Data
```

---

# 42. DSL Frequency Division

الـ DSL يستخدم أجزاء مختلفة من الـ Frequency Spectrum للـ Voice والـ Data.

لذلك يمكن استخدام:

```
Voice + Internet
```

على نفس الـ Copper pair.

---

# 43. ADSL و SDSL

## ADSL

**Asymmetric DSL**

سرعة Download أكبر من Upload.

مثلاً:

```
Download >>> Upload
```

وهو مناسب للاستخدام المنزلي التقليدي لأن المستخدم غالبًا يقوم بتحميل Data أكثر مما يرفع.

## SDSL

**Symmetric DSL**

Upload و Download بسرعات متقاربة/متساوية.

```
Upload ≈ Download
```

---

# 44. DSL Modem و DSLAM

في منزل العميل يوجد:

**DSL Modem**

يقوم بتحويل الإشارة المناسبة للـ Network.

وفي جهة الـ ISP يوجد:

**DSLAM – Digital Subscriber Line Access Multiplexer**

وهو يجمع عددًا كبيرًا من DSL connections.

```
Home 1 ----\
Home 2 -----\
Home 3 ------ DSLAM ---- ISP
Home 4 -----/
```

---

# 45. Splitter

في المنزل يمكن استخدام **Splitter** لفصل:

- Voice.
- DSL Data.

```
Telephone Line
      |
   Splitter
    /     \
Phone     DSL Modem
```

---

# 46. PPPoE

**PPPoE – Point-to-Point Protocol over Ethernet**

هو دمج بين:

**PPP + Ethernet**

حيث يتم تشغيل PPP فوق Ethernet.

### PPP يوفر وظائف مثل:

- Authentication.
- Session management.
- Configuration.

وبالتالي يستخدم كثيرًا في Broadband/DSL environments.

---

# 47. Cable Internet

هناك طريقة أخرى للاتصال بالإنترنت وهي:

**Cable Internet**

وتستخدم Coaxial cable، وهي نفس الفكرة المستخدمة تاريخيًا في Cable TV.

في جهة الـ ISP يوجد:

**CMTS – Cable Modem Termination System**

وفي منزل العميل:

**Cable Modem**

```
ISP
 |
Fiber
 |
Optical Node
 |
Coaxial
 |
Cable Modem
 |
User
```

---

# 48. Fiber to the Home – FTTH

من أحدث وأهم طرق الوصول للإنترنت:

**FTTH – Fiber to the Home**

أي أن الـ Fiber يصل حتى منزل العميل.

### المميزات

- Very high speed.
- Long distance.
- Low interference.
- High bandwidth.

### العيب

التكلفة والبنية التحتية قد تكون أعلى من بعض البدائل.

---

# 49. Wireless WAN

يمكن الوصول إلى Internet أو WAN باستخدام Wireless technologies مثل:

- 3G
- 4G
- 5G
- Satellite
- WiMAX

الميزة الأساسية:

**لا تحتاج إلى مد Cable إلى المكان.**

وهذا مفيد جدًا في الأماكن التي يصعب فيها إنشاء Infrastructure.

---

# 50. Satellite

الـ Satellite communication مفيدة جدًا في الأماكن النائية.

مثلاً:

- الصحاري.
- البحر.
- المناطق التي لا توجد فيها Fiber infrastructure.

### المميزات

- تغطية جغرافية واسعة جدًا.
- لا تحتاج إلى تمديد كابلات لمسافات ضخمة.

### العيوب

- Cost.
- Latency قد تكون مرتفعة في بعض الأنظمة.
- تعتمد على ظروف وتقنيات الاتصال المستخدمة.

---

# 51. مقارنة أهم تقنيات WAN الحديثة

|Technology|أهم ميزة|أهم عيب|
|---|---|---|
|Leased Line|Dedicated & predictable|غالية|
|Frame Relay|أرخص من Leased Line قديمًا|Legacy|
|ATM|Performance جيدة تاريخيًا|Legacy|
|Metro Ethernet|High speed|قد تكون مكلفة|
|MPLS|ربط فروع الشركات بكفاءة|Service Provider dependent|
|DSL|رخيصة ومتاحة|Distance limitation|
|Cable|سرعة جيدة|Shared bandwidth|
|FTTH|سرعة عالية جدًا|Infrastructure cost|
|Cellular|Mobility|يعتمد على التغطية|
|Satellite|تغطية واسعة جدًا|Cost/Latency|
|Internet + VPN|Cost effective & secure|يعتمد على Internet|

---

# 52. أهم فكرة في تطور الـ WAN

يمكن تلخيص تطور الـ WAN بالشكل التالي:

```
Traditional WAN
      ↓
Leased Lines
      ↓
Circuit Switching
      ↓
Frame Relay / ATM
      ↓
Metro Ethernet / MPLS
      ↓
Broadband + Fiber
      ↓
Internet-based WAN
      ↓
Internet + VPN
```

فالاتجاه العام كان:

**من Dedicated وExpensive WANs**

إلى:

**Shared + High-Speed + Internet-based WANs**

مع استخدام **VPN** لتوفير Security.

---

# 53. الخلاصة المهمة للمذاكرة

احفظ الـ WAN بالشكل ده:

```
WAN
│
├── Purpose
│   └── Connect geographically separated Sites
│
├── Types
│   ├── Private WAN
│   └── Public WAN
│
├── Topologies
│   ├── Point-to-Point
│   ├── Hub-and-Spoke
│   ├── Full Mesh
│   ├── Partial Mesh
│   └── Dual-Homed
│
├── Switching
│   ├── Circuit Switching
│   └── Packet Switching
│
├── Traditional
│   ├── Leased Line
│   ├── PSTN
│   ├── ISDN
│   ├── Frame Relay
│   └── ATM
│
├── Modern
│   ├── Metro Ethernet
│   ├── MPLS
│   ├── Broadband
│   └── Fiber
│
├── Internet Access
│   ├── DSL
│   ├── Cable
│   ├── FTTH
│   ├── Cellular
│   ├── WiMAX
│   └── Satellite
│
└── Security
    └── VPN
        ├── Site-to-Site
        └── Remote Access
```

### أهم المصطلحات التي لازم تكون فاهمها

**DTE** → غالبًا Router العميل  
**DCE** → يوفر Clocking في Serial connection  
**CPE** → معدات العميل  
**Demarcation Point** → الحد الفاصل بين Customer و ISP  
**Local Loop** → الوصلة بين العميل والـ ISP  
**CO** → Central Office  
**Backhaul** → تجميع الـ Traffic من مناطق أصغر  
**Backbone** → شبكة الـ Core عالية السعة  
**DLCI** → Identifier في Frame Relay  
**PVC** → Permanent Virtual Circuit  
**SLA** → اتفاق مستوى الخدمة  
**IP SLA** → قياس خصائص الاتصال لاتخاذ قرارات Routing/Failover  
**PPPoE** → PPP over Ethernet  
**DSLAM** → يجمع DSL connections  
**CMTS** → يجمع Cable connections  
**MPLS** → تقنية يستخدمها الـ Service Provider لربط الشبكات/الفروع بكفاءة  
**VPN** → تأمين الاتصال عبر Public Network