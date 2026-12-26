---
order: 25
---


## 1. ما هي الـ LAN؟

الـ **LAN (Local Area Network)** هي مجموعة من الأجهزة المتصلة ببعضها داخل نطاق معين، مثل شركة أو مبنى، وغالبًا يتم ربط الأجهزة باستخدام **Layer 2 Switch**.

الأجهزة الموجودة داخل نفس الـ LAN تستطيع التواصل مع بعضها، وتكون ضمن نفس **Broadcast Domain**.

المشكلة تبدأ عندما يكبر حجم الشبكة؛ لأن الـ Broadcast Domain يصبح كبيرًا، وبالتالي أي Broadcast يتم إرساله يمكن أن يصل إلى عدد كبير جدًا من الأجهزة.

أمثلة على الـ Broadcast Traffic:

- DHCP Discover
- ARP Request

فكلما زاد عدد الأجهزة في نفس الـ Broadcast Domain، زاد الـ Broadcast Traffic وبالتالي زاد الضغط على الشبكة.

---

# 2. ما هي الـ VLAN؟

الـ **VLAN (Virtual Local Area Network)** تسمح لنا بتقسيم شبكة واحدة منطقيًا إلى عدة شبكات منفصلة.

مثلًا عندنا شركة بها:

- IT
- HR
- Sales

بدل ما كل الأجهزة تكون في نفس الـ Broadcast Domain، نستطيع عمل:

- VLAN 10 → IT
- VLAN 20 → HR
- VLAN 30 → Sales

وبالتالي أصبح لدينا **Segmentation** للشبكة.

### أهم أهداف الـ VLANs

1. **Network Segmentation**  
    تقسيم الأجهزة والمستخدمين إلى مجموعات منفصلة.
2. **تقليل حجم الـ Broadcast Domain**  
    الـ Broadcast الذي يحدث داخل VLAN معينة لا ينتشر إلى الـ VLANs الأخرى.
3. **تحسين كفاءة الشبكة والتحكم فيها**  
    لأننا أصبحنا نتحكم بشكل أفضل في الأجهزة التي تنتمي إلى كل مجموعة.

---

# 3. Access Port و Trunk Port

عند التعامل مع Switch، يوجد نوعان مهمان من الـ Ports:

## Access Port

الـ **Access Port** هو الـ Port المتصل غالبًا بـ **End Device** مثل:

- PC
- Printer
- Server
- IP Phone

والـ Access Port يكون عضوًا في **VLAN واحدة فقط**.

مثال:

```
PC ─── Access Port ─── Switch
             VLAN 10
```

إذا كان الـ PC موجودًا في VLAN 10، فالـ Port المتصل به سيكون Access Port في VLAN 10.

---

## Trunk Port

الـ **Trunk Port** يستخدم عادةً عندما يكون الـ Port متصلًا بـ:

- Switch آخر
- Router
- Layer 3 Switch

والـ Trunk يستطيع حمل Traffic الخاص بأكثر من VLAN.

مثلًا:

```
Switch 1 ───── Trunk ───── Switch 2
              VLAN 10
              VLAN 20
              VLAN 30
```

لذلك يمكن أن يمر من خلال نفس الـ Link Traffic خاص بـ VLAN 10 وVLAN 20 وVLAN 30.

---

# 4. لماذا نحتاج إلى Tagging؟

الـ Ethernet Frame في الأساس يحتوي على معلومات مثل:

- Destination MAC
- Source MAC
- Type
- Data
- FCS/CRC

لكن عندما يكون لدينا Trunk يحمل Traffic من أكثر من VLAN، نحتاج أن نعرف هذا الـ Frame تابع لأي VLAN.

هنا يأتي دور **VLAN Tagging**.

إذا كان الـ Frame تابعًا لـ VLAN 10، يتم إضافة Tag يوضح أن:

```
VLAN ID = 10
```

وعندما يصل الـ Frame إلى الجهة الأخرى، يستطيع الـ Switch معرفة الـ VLAN التي ينتمي إليها.

---

# 5. ISL و IEEE 802.1Q

هناك طريقتان تم ذكرهما في المحاضرة لنقل VLAN Information عبر الـ Trunk:

### ISL

اختصار:

**Inter-Switch Link**

وهو بروتوكول خاص بـ Cisco.

### IEEE 802.1Q

وهو الـ Standard المستخدم في VLAN Tagging، وبالتالي يستطيع العمل بين أجهزة من شركات مختلفة.

لذلك **802.1Q هو الاختيار الشائع والمستخدم كـ Standard**.

---

# 6. DTP

**DTP = Dynamic Trunking Protocol**

وهو بروتوكول من Cisco يستخدم للتفاوض بين الـ Switches لمعرفة هل الـ Link سيعمل كـ Trunk أم لا.

بدل ما تحدد يدويًا:

```
Access
```

أو:

```
Trunk
```

يمكن أن تستخدم Dynamic Negotiation.

---

# 7. حالات Switchport Mode

من أهم الحالات:

### Access

```
switchport mode access
```

يعني أن الـ Port يعمل كـ Access Port.

---

### Trunk

```
switchport mode trunk
```

يعني أن الـ Port يعمل كـ Trunk Port.

---

### Dynamic Auto

```
switchport mode dynamic auto
```

الـ Port يكون في وضع انتظار للتفاوض.

إذا كان الطرف الآخر قادرًا على إنشاء Trunk باستخدام DTP، يمكن أن يتحول الـ Link إلى Trunk.

أما إذا كان الطرفان:

```
Dynamic Auto
```

فلن يقوم أي منهما ببدء التفاوض، وبالتالي لن يتم إنشاء Trunk تلقائيًا.

---

# 8. Dynamic Desirable

في حالة:

```
switchport mode dynamic desirable
```

يقوم الـ Switch بمحاولة بدء DTP Negotiation مع الطرف الآخر.

مثلًا:

```
Switch A                 Switch B
Desirable    ────────    Auto
     │                    │
     └──── DTP ──────────┘
```

يتم إرسال DTP Request، وإذا تم الاتفاق، يصبح الـ Link Trunk.

ويمكن التأكد باستخدام:

```
show interfaces trunk
```

فتجد الـ Port يعمل كـ Trunk.

---

# 9. لماذا لا يُفضل الاعتماد على DTP؟

المشكلة في استخدام DTP هي أن الـ Port يمكن أن يدخل في Trunk Negotiation مع جهاز غير موثوق.

وبالتالي يمكن لمهاجم أن يحاول إرسال DTP Negotiation إلى الـ Switch ويجعله يعتقد أن الطرف الآخر Switch، وبالتالي يحاول إنشاء Trunk.

لو أصبح الـ Port Trunk، يمكن أن يصبح قادرًا على تمرير Traffic الخاص بعدة VLANs.

لذلك الأفضل أمنيًا أن تقوم بتحديد حالة الـ Ports **بشكل Static**:

```
End Device → Access
Switch/Network Device → Trunk
```

أي لا تعتمد على Dynamic Negotiation عندما لا تكون بحاجة إليها.

---

# 10. Interface Range

إذا كنت تريد تطبيق نفس الأمر على أكثر من Interface، بدل أن تدخل على كل Port بشكل منفصل، يمكنك استخدام:

```
interface range f0/2 - 3
```

وبالتالي تستطيع تطبيق نفس الإعدادات على أكثر من Interface في نفس الوقت.

مثلًا:

```
interface range f0/2 - 3
switchport mode access
```

---

# 11. معرفة الـ VLANs والـ Ports

الأمر:

```
show vlan brief
```

يعرض لك الـ VLANs الموجودة والـ Access Ports التابعة لكل VLAN.

أما:

```
show interfaces trunk
```

فيعرض الـ Trunk Ports.

ملاحظة مهمة:

الـ **Trunk Port لا يظهر كـ Access Port تابع لـ VLAN معينة** في `show vlan`؛ لأنه يستطيع حمل Traffic من عدة VLANs.

---

# 12. إنشاء VLAN

لو أردنا إنشاء VLAN 10 وVLAN 20:

```
vlan 10
exit

vlan 20
exit
```

ثم يمكننا وضع الـ Ports داخل الـ VLANs.

مثلًا:

```
interface f0/2
switchport mode access
switchport access vlan 10
```

و:

```
interface f0/3
switchport mode access
switchport access vlan 20
```

بعد ذلك:

```
show vlan brief
```

ستجد أن:

```
F0/2 → VLAN 10
F0/3 → VLAN 20
```

---

# 13. هل VLAN 10 تستطيع التواصل مع VLAN 20؟

**لا، ليس باستخدام Layer 2 Switching فقط.**

إذا كان عندنا:

```
PC0 → VLAN 10
PC1 → VLAN 10

PC2 → VLAN 20
PC3 → VLAN 20
```

فالنتيجة:

```
VLAN 10 ↔ VLAN 10    ✅
VLAN 20 ↔ VLAN 20    ✅
VLAN 10 ↔ VLAN 20    ❌
```

لأن كل VLAN تعتبر **Broadcast Domain منفصلة**.

إذا أردنا جعل VLAN 10 تتواصل مع VLAN 20، نحتاج إلى **Layer 3 device** يقوم بعملية Routing.

---

# 14. Inter-VLAN Routing

الـ **Inter-VLAN Routing** هو عملية Routing بين VLANs مختلفة.

مثلًا:

```
VLAN 10
10.0.0.0/24

       ↕
     Router
       ↕
VLAN 20
11.0.0.0/24
```

الـ Router يستطيع الربط بين الشبكتين.

---

# 15. الطريقة الأولى: Legacy Inter-VLAN Routing

في هذه الطريقة نستخدم Router بواجهة منفصلة لكل VLAN.

مثلًا:

```
Router
 ├── F0/0 → VLAN 10
 └── F0/1 → VLAN 20
```

على الـ Switch:

```
F0/3 → Access VLAN 10
F0/4 → Access VLAN 20
```

وعلى الـ Router:

```
F0/0 = 10.0.0.254
F0/1 = 11.0.0.254
```

وبالتالي:

```
VLAN 10 → Router → VLAN 20
```

الـ Router يرى الشبكتين كشبكتين مختلفتين ويقوم بعملية Routing بينهما.

---

# 16. Default Gateway

لكي يستطيع جهاز في VLAN 10 التواصل مع جهاز في VLAN 20، يجب أن يعرف الجهاز أين يرسل الـ Traffic المتجه إلى شبكة أخرى.

لذلك نضع **Default Gateway**.

مثلًا:

```
PC في VLAN 10
IP:      10.0.0.1
Gateway: 10.0.0.254
```

و:

```
PC في VLAN 20
IP:      11.0.0.2
Gateway: 11.0.0.254
```

الـ Gateway هو عنوان الـ Router Interface الموجود في نفس الشبكة.

---

# 17. ماذا يحدث للـ Frame أثناء Inter-VLAN Routing؟

افترض أن:

```
PC0 = 10.0.0.1
PC2 = 11.0.0.2
```

والـ PC0 يريد عمل:

```
ping 11.0.0.2
```

الـ Frame يخرج من الـ PC ويصل إلى الـ Switch.

عندما يدخل إلى Trunk، يتم وضع VLAN Tag:

```
VLAN ID = 10
```

عندما يصل إلى الـ Router من خلال الـ Access Port:

- يتم التعامل معه كـ Traffic خاص بـ VLAN 10.
- الـ Router يقوم بعملية Routing.
- ثم يخرج Traffic ناحية VLAN 20.
- يتم وضع VLAN 20 عند العودة إلى الـ Switch عبر الـ Trunk.

أي أن الـ Router هو المسؤول عن الانتقال من:

```
VLAN 10 → VLAN 20
```

---

# 18. ARP أثناء الـ Ping

عندما يريد جهاز الوصول إلى جهاز موجود في شبكة أخرى، فهو لا يستطيع ببساطة إرسال ARP Request إلى الشبكة البعيدة.

بدل ذلك، يحتاج إلى معرفة MAC Address الخاص بالـ **Default Gateway**.

لذلك قد ترى أول Ping يفشل أحيانًا، بينما الـ Pings التالية تنجح.

السبب أن الجهاز والـ Router يحتاجان أولًا إلى بناء **ARP Table**.

بعد معرفة الـ MAC Address، يصبح إرسال الـ Traffic أسرع وأكثر مباشرة.

---

# 19. مشكلة Legacy Inter-VLAN Routing

هذه الطريقة تصبح غير عملية عندما يكون لدينا عدد كبير جدًا من VLANs.

مثلًا لو عندنا:

```
100 VLANs
```

فقد نحتاج إلى عدد كبير من الـ Router Interfaces والـ Cables.

وهذا غير عملي.

لذلك ظهرت طريقة أفضل باستخدام **Subinterfaces**.

---

# 20. Router-on-a-Stick

في **Router-on-a-Stick** نستخدم Interface واحدة في الـ Router، ونقسمها إلى عدة **Subinterfaces**.

مثلًا:

```
F0/0
 ├── F0/0.10 → VLAN 10
 └── F0/0.20 → VLAN 20
```

بدل:

```
F0/0 → VLAN 10
F0/1 → VLAN 20
```

نستخدم Interface واحدة تحمل Traffic الخاص بكل VLAN.

---

# 21. لماذا اسمها Subinterface؟

لأن:

```
F0/0
```

هي الـ Physical Interface.

بينما:

```
F0/0.10
F0/0.20
```

هي **Virtual Subinterfaces** موجودة منطقيًا داخل نفس الـ Physical Interface.

كل Subinterface يتم ربطها بـ VLAN معينة.

---

# 22. Trunk بين Switch وRouter

بما أن نفس الـ Link سيحمل:

```
VLAN 10
VLAN 20
```

فإن الـ Port المتصل بالـ Router على الـ Switch يجب أن يكون:

```
Trunk
```

مثلًا:

```
interface f0/3
switchport mode trunk
```

---

# 23. إعداد Router-on-a-Stick

أولًا نقوم بإزالة الـ IP من الـ Physical Interface:

```
interface f0/0
no ip address
no shutdown
```

ثم ننشئ Subinterface لـ VLAN 10:

```
interface f0/0.10
encapsulation dot1q 10
ip address 10.0.0.254 255.255.255.0
```

ثم VLAN 20:

```
interface f0/0.20
encapsulation dot1q 20
ip address 11.0.0.254 255.255.255.0
```

الجزء المهم هنا:

```
encapsulation dot1q 10
```

معناه أن الـ Subinterface مرتبطة بـ:

```
VLAN 10
```

وبالمثل:

```
encapsulation dot1q 20
```

تعني:

```
VLAN 20
```

---

# 24. كيف يعمل Router-on-a-Stick؟

لو جهاز في VLAN 10 يريد الوصول إلى جهاز في VLAN 20:

```
PC
 ↓
Switch
 ↓
Trunk
 ↓
F0/0.10
 ↓
Router
 ↓
F0/0.20
 ↓
Trunk
 ↓
Switch
 ↓
PC
```

الـ Frame يدخل للـ Router وهو يحمل Tag الخاص بـ VLAN 10.

الـ Router يتعامل معه باستخدام الـ Subinterface الخاصة بـ VLAN 10، ثم يقوم بالـ Routing إلى شبكة VLAN 20.

بعد ذلك يخرج Traffic باستخدام الـ Subinterface:

```
F0/0.20
```

وبالتالي يصبح Traffic تابعًا لـ VLAN 20.

---

# 25. عيب Router-on-a-Stick

الميزة أنه يوفر عددًا كبيرًا من الـ Router Interfaces.

لكن المشكلة أن كل الـ Inter-VLAN Traffic يمر من خلال **Physical Interface واحدة**.

وبالتالي إذا كان لدينا عدد كبير جدًا من الأجهزة والـ VLANs، يمكن أن تصبح هذه الـ Interface:

```
Bottleneck
```

أي نقطة اختناق في الشبكة.

كلما زاد الـ Traffic، زاد الضغط على نفس الـ Interface.

---

# 26. الحل: Layer 3 Switch

في الشبكات الكبيرة، يمكن استخدام **Layer 3 Switch** بدل الاعتماد على Router خارجي لعملية Inter-VLAN Routing.

الـ Layer 3 Switch يستطيع القيام بوظيفتين:

```
Layer 2 Switching
+
Layer 3 Routing
```

أي أنه:

- يعمل كسويتش.
- ويستطيع عمل Routing بين الشبكات.

ولهذا غالبًا يتم وضعه في الـ **Core Layer** في تصميم الشبكات الكبيرة.

---

# 27. SVI

لكي يقوم الـ Layer 3 Switch بعملية Routing بين الـ VLANs، نستخدم:

**SVI = Switched Virtual Interface**

وهو Virtual Interface خاص بـ VLAN.

مثلًا:

```
VLAN 10
     ↓
SVI VLAN 10
IP: 10.0.0.254
```

و:

```
VLAN 20
     ↓
SVI VLAN 20
IP: 11.0.0.254
```

وبالتالي أصبح لدينا Gateway لكل VLAN داخل الـ Layer 3 Switch نفسه.

---

# 28. تفعيل Routing على Layer 3 Switch

أولًا نفعّل IP Routing:

```
ip routing
```

قبل تفعيلها لن يكون الـ Switch قادرًا على أداء وظيفة Router.

بعدها يمكن التأكد باستخدام:

```
show ip route
```

---

# 29. إنشاء SVI

VLAN 10:

```
interface vlan 10
ip address 10.0.0.254 255.255.255.0
no shutdown
```

VLAN 20:

```
interface vlan 20
ip address 11.0.0.254 255.255.255.0
no shutdown
```

الآن الـ Layer 3 Switch لديه:

```
10.0.0.0/24
11.0.0.0/24
```

ويستطيع عمل Routing بينهما.

---

# 30. لماذا Layer 3 Switch أفضل في الشبكات الكبيرة؟

لأن الـ Layer 3 Switch يستطيع القيام بالـ Switching والـ Routing داخل نفس الجهاز.

مثلًا:

```
           Layer 3 Switch
          /      |       \
       VLAN 10 VLAN 20 VLAN 30
```

وبالتالي لا نحتاج إلى Router Interface منفصل لكل VLAN.

وهذا يجعل التصميم أكثر مناسبة للشبكات الكبيرة.

---

# 31. الفرق بين Switch Port و Routing Port

في الـ Layer 3 Switch، يمكن أن يكون الـ Interface:

### Switching Interface

تعمل كـ Layer 2 Port.

```
switchport
```

وتتعامل مع:

- VLANs
- MAC Addresses
- Switching

---

### Routing Interface

يمكن تحويل الـ Port إلى Layer 3 Routing Interface باستخدام:

```
no switchport
```

بعدها يمكن وضع IP Address مباشرة على الـ Interface:

```
interface f0/3
no switchport
ip address 12.0.0.1 255.255.255.0
no shutdown
```

هنا أصبح الـ Port يعمل مثل Interface موجودة على Router.

---

# 32. Loopback Interface

يمكن إنشاء Loopback Interface على الـ Router أو Layer 3 Device.

مثلًا:

```
interface loopback 0
ip address 8.8.8.8 255.255.255.255
```

الـ Loopback تعتبر Logical Interface وليست Physical Interface.

وتستخدم في سيناريوهات كثيرة مثل:

- Testing
- Routing
- Management
- Router Identification

---

# 33. Static Routing

إذا كان Router متصلًا بشبكات معينة فقط، لكنه يريد الوصول إلى شبكة موجودة على Router آخر، فيجب أن يعرف المسار إليها.

مثلًا لدينا:

```
Router A
   |
12.0.0.0/24
   |
Router B
```

والـ Router A يحتاج الوصول إلى:

```
10.0.0.0/24
11.0.0.0/24
```

يمكن إضافة Static Routes تحدد الـ Next Hop أو الـ Exit Interface.

وفي حالة الاتصال بالإنترنت، غالبًا نستخدم **Default Route** بدل إنشاء Route لكل شبكة موجودة على الإنترنت.

---

# 34. Routing Table

الأمر:

```
show ip route
```

يعرض الـ **Routing Table**.

والـ Routing Table تخبر الجهاز:

> إذا أردت الوصول إلى هذه الشبكة، أرسل الـ Traffic من هذا الاتجاه.

مثال:

```
10.0.0.0/24 → Connected
11.0.0.0/24 → Connected
```

يعني أن الجهاز لديه Interfaces مباشرة في هذه الشبكات.

---

# 35. أهم نقطة في المحاضرة

يمكن تلخيص الموضوع كله بالشكل التالي:

```
                VLANs
                  │
        ┌─────────┴─────────┐
        │                   │
     VLAN 10             VLAN 20
        │                   │
   10.0.0.0/24         11.0.0.0/24
        │                   │
        └─────────┬─────────┘
                  │
          Inter-VLAN Routing
                  │
       ┌──────────┼──────────┐
       │          │          │
    Legacy    Router-on-   Layer 3
   Routing     a-Stick      Switch
```

### الخلاصة:

- **VLAN** → تقسيم الشبكة منطقيًا.
- **Access Port** → يحمل VLAN واحدة.
- **Trunk Port** → يحمل Traffic من عدة VLANs.
- **802.1Q** → يضيف VLAN Tag للـ Frame.
- **DTP** → يستخدم للتفاوض على الـ Trunk.
- **Inter-VLAN Routing** → يسمح بالتواصل بين VLANs مختلفة.
- **Legacy Routing** → Interface منفصلة لكل VLAN.
- **Router-on-a-Stick** → Interface واحدة + Subinterfaces.
- **SVI** → Virtual Interface للـ VLAN على Layer 3 Switch.
- **Layer 3 Switch** → يقوم بالـ Switching والـ Routing معًا.
- **`ip routing`** → تفعيل وظيفة Routing على Layer 3 Switch.
- **`no switchport`** → تحويل الـ Interface من Layer 2 Switching Port إلى Layer 3 Routing Port.