---
order: 23
---




المحاضرة بتشرح بشكل أساسي **إزاي الـ Switch بيتعلم الأجهزة الموجودة على الشبكة، وإزاي بيقرر يخرج الـ Frame من أنهي Port**، بالإضافة إلى الفرق بين **Ingress و Egress**، وموضوع **Flooding**، وطريقة الـ Forwarding، والـ Broadcast/Collision Domains، وأخيرًا الـ Buffering والـ Congestion.

## 1. MAC Address Table

الـ Switch عنده جدول اسمه:

**MAC Address Table**

وممكن تسمعه باسم:

**CAM Table**

وظيفة الجدول إنه يربط بين:

**MAC Address → Switch Port**

مثلاً:

```
MAC Address        Port
00:0A              Fa0/1
00:0B              Fa0/2
00:0C              Fa0/3
```

بالتالي لما الـ Switch يستقبل Frame موجهة إلى `00:0B`، يقدر يعرف إن الجهاز ده موجود على `Fa0/2`، وبالتالي يرسل الـ Frame من الـ Port ده بدل ما يبعتها لكل الـ Ports.

---

# 2. إزاي الـ Switch بيتعلم الـ MAC Addresses؟

في البداية الـ Switch بيكون الـ MAC Address Table بتاعه فاضي أو مش مكتمل.

لما Frame تدخل الـ Switch، الـ Switch يبص على:

**Source MAC Address**

ويتعلم منه.

مثلاً:

```
PC-A
MAC = 00:0A
       |
       | Frame
       ↓
    Switch
```

لو الـ Frame دخلت من `Port 1`، الـ Switch يسجل:

```
00:0A → Port 1
```

يعني أصبح عارف إن الجهاز صاحب MAC `00:0A` موجود على Port 1.

### نقطة مهمة جدًا

الـ Switch **يتعلم من Source MAC**، لكنه يستخدم **Destination MAC** علشان يقرر هيطلع الـ Frame من أنهي Port.

يعني:

```
Source MAC
    ↓
Learning

Destination MAC
    ↓
Forwarding Decision
```

ودي من أهم النقاط في Switching.

---

# 3. MAC Address Aging

الـ MAC Address Table مش بيحتفظ بالـ entries للأبد.

لو جهاز سجلناه:

```
00:0A → Port 1
```

وبعد كده الجهاز **مبعتش Traffic لفترة**، الـ Switch في النهاية يشيل الـ entry من الـ MAC Address Table.

المحاضرة بتذكر **5 دقائق** كمدة للـ record في المثال المستخدم.

فالفكرة ببساطة:

```
Device talks
     ↓
Switch learns MAC
     ↓
MAC stored in table
     ↓
No traffic for aging period
     ↓
Entry removed
```

---

# 4. Ingress و Egress

دي نقطة مهمة جدًا.

### Ingress Port

هو الـ Port **اللي الـ Frame دخلت منه إلى الـ Switch**.

مثلاً:

```
PC-A
  |
  | Frame
  ↓
Port 1
  ↓
Switch
```

هنا:

**Port 1 = Ingress Port**

### Egress Port

هو الـ Port **اللي الـ Switch هيخرج منه الـ Frame**.

مثلاً:

```
Switch
   |
   ↓
Port 5
   |
   ↓
PC-B
```

هنا:

**Port 5 = Egress Port**

إذن:

```
Ingress = دخول الـ Frame
Egress  = خروج الـ Frame
```

والـ Switch يستخدم الـ MAC Address Table علشان يحدد الـ **Egress Port** المناسب بناءً على الـ Destination MAC.

---

# 5. Forwarding

بعد ما الـ Switch يتعلم الـ MAC Addresses، يبدأ يدخل في عملية اسمها:

**Forwarding**

يعني يحدد:

> الـ Frame دي المفروض تخرج من أنهي Port؟

مثلاً عندنا:

```
PC-A                  PC-B
MAC 0A                MAC 0B
  |                     |
Port 1                Port 2
      \               /
        [ Switch ]
```

والـ MAC Table:

```
0A → Port 1
0B → Port 2
```

لو PC-A بعت Frame إلى PC-B:

```
Source MAC      = 0A
Destination MAC = 0B
```

الـ Switch يبص على:

```
Destination MAC = 0B
```

ويلاقي:

```
0B → Port 2
```

فيعمل:

```
Port 1 → Switch → Port 2
```

فهو **مش بيبعت الـ Frame لكل الأجهزة**؛ بيبعتها مباشرة للـ Egress Port المعروف.

---

# 6. ماذا يحدث لو الـ Switch لا يعرف Destination MAC؟

هنا بيظهر مفهوم مهم جدًا اسمه:

**Flooding**

مثلاً الـ Switch عنده:

```
0A → Port 1
0B → Port 2
```

لكن جاله Frame:

```
Source MAC      = 0A
Destination MAC = 0C
```

والـ Switch مش عارف `0C` موجود على أنهي Port.

في الحالة دي، الـ Switch يعمل **Flooding**.

يعني يرسل الـ Frame إلى باقي الـ Ports المناسبة، **ما عدا الـ Ingress Port اللي دخلت منه الـ Frame**.

مثلاً:

```
             PC-B
              |
              |
PC-A ─── [ SWITCH ] ─── PC-C
              |
              |
           Router
```

لو `0C` مش موجود في الـ MAC Table، الـ Switch يعمل Flooding للـ Ports الأخرى.

---

# 7. Flooding vs Broadcasting

الاتنين شكلهم ممكن يكون متشابه في النتيجة، لكن **السبب مختلف**.

## Broadcast

الـ Destination نفسه بيقول إن الرسالة Broadcast.

في Ethernet، الـ Broadcast MAC هو:

```
FF:FF:FF:FF:FF:FF
```

يعني الجهاز بيقول:

> ابعت الرسالة لكل الأجهزة في الـ Broadcast Domain.

---

## Flooding

الـ Destination MAC ممكن يكون **Unicast عادي**، لكن الـ Switch لا يعرف مكانه.

مثلاً:

```
Destination MAC = 00:0C
```

لكن `00:0C` مش موجود في الـ MAC Address Table.

فيقول:

> أنا مش عارف الجهاز ده موجود على أنهي Port، فهعمل Flooding.

إذن:

**Broadcast = طبيعة الـ Destination**

**Flooding = تصرف الـ Switch عندما لا يعرف الـ Destination MAC**

وده فرق مهم جدًا.

---

# 8. ماذا يحدث بعد الـ Flooding؟

خلينا نفترض:

```
PC-A → Destination = PC-C
```

والـ Switch مش عارف PC-C موجود فين.

فيعمل Flooding.

الأجهزة الأخرى تستقبل الـ Frame، لكن **الجهاز المقصود فقط هو اللي هيرد** لأن الـ Destination MAC بتاع الـ Frame مش بتاعهم.

لما PC-C يرد:

```
Source MAC      = 0C
Destination MAC = 0A
```

الـ Switch يتعلم من الـ Source MAC:

```
0C → Port 3
```

وبالتالي بعد كده لما PC-A يبعت إلى PC-C، الـ Switch أصبح عارف مكانه، ومش محتاج يعمل Flooding مرة أخرى.

---

# 9. Store-and-Forward vs Cut-Through

بعد كده المحاضرة بتنتقل لطريقة الـ Switch في التعامل مع الـ Frames.

في طريقتين أساسيتين:

1. **Store-and-Forward**
2. **Cut-Through**

---

## Store-and-Forward

الـ Switch يستقبل **الـ Frame كاملة** أولًا، وبعد كده يبدأ يفحصها قبل ما يخرجها من الـ Egress Port.

بالتالي:

```
Ingress
   ↓
Receive entire Frame
   ↓
Check Frame
   ↓
Forward
   ↓
Egress
```

ومن ضمن الحاجات اللي يقدر يفحصها:

**FCS / CRC**

وبالتالي يقدر يكتشف بعض أنواع الـ Frame errors قبل ما يعمل Forwarding.

### العيب

إنه بيحتاج يستنى وصول الـ Frame كاملة، وبالتالي عنده **Latency أعلى** من Cut-Through.

### الميزة

أكثر أمانًا في التعامل مع الـ Frames التالفة، ويتيح للـ Switch استخدام buffering أيضًا.

---

# 10. Cut-Through Switching

في الـ Cut-Through، الـ Switch مش بيستنى الـ Frame كاملة.

بمجرد ما يقرأ المعلومات اللازمة، خصوصًا:

**Destination MAC**

يقدر يبدأ في Forwarding.

```
Ingress
   ↓
Read Destination MAC
   ↓
Forward immediately
   ↓
Egress
```

عشان كده:

**Cut-Through أسرع من Store-and-Forward.**

لكن المشكلة إنه لا ينتظر الـ Frame كاملة، وبالتالي لا يستطيع إجراء نفس مستوى فحص الأخطاء الذي يستطيع Store-and-Forward عمله، خصوصًا فحص الـ FCS الموجود في نهاية الـ Frame.

وبالتالي ممكن يحصل **Error Propagation**؛ يعني Frame فيها error ممكن يتم تمريرها إلى الشبكة.

---

# 11. Fragment-Free

المحاضرة ذكرت طريقة وسط بين الاثنين:

**Fragment-Free**

بدل ما يستنى الـ Frame كلها، يقوم بفحص أول **64 Bytes** منها قبل الـ Forwarding.

الفكرة إن أول 64 Bytes مرتبطة باكتشاف بعض أنواع الـ collision-related errors / runt frames، لكنه لا يستطيع فحص الـ FCS بالكامل لأنه لا ينتظر نهاية الـ Frame.

فتقدر تعتبر:

```
Store-and-Forward
      ↓
أكثر فحصًا

Fragment-Free
      ↓
حل وسط

Cut-Through
      ↓
أسرع Forwarding
```

---

# 12. لماذا Store-and-Forward مفيد في اختلاف السرعات؟

دي نقطة مهمة جدًا.

تخيل:

```
Ingress = 1 Gbps
Egress  = 100 Mbps
```

الـ Frame داخلة بسرعة أكبر من السرعة اللي الـ Egress Port يقدر يطلعها.

إذن ممكن يحصل:

**Congestion**

لأن الـ Switch يستقبل Traffic أسرع مما يستطيع إخراجه.

هنا الـ **Buffering** يساعد.

الـ Switch يخزن الـ Frames مؤقتًا في Memory، وبعدها يرسلها تدريجيًا عندما يصبح الـ Egress Port قادرًا على إرسالها.

---

# 13. Buffering

الـ Buffer ببساطة عبارة عن مساحة في الـ Memory يتم فيها تخزين الـ Frames مؤقتًا.

مثلاً:

```
Incoming:
4 Frames/sec

Outgoing:
2 Frames/sec
```

عندك:

```
4 Frames داخلة
2 Frames خارجة
```

إذن فيه Frame زيادة ممكن تتخزن مؤقتًا في الـ Buffer بدل ما يتم إسقاطها مباشرة.

```
Ingress
   ↓
┌─────────────┐
│   Buffer    │
│ Frame       │
│ Frame       │
└─────────────┘
       ↓
    Egress
```

لكن لو الـ Buffer امتلأ والـ Traffic لسه أعلى من قدرة الـ Egress Port، في النهاية ممكن يحصل **Packet/Frame loss**.

---

# 14. Broadcast Domain

الـ **Broadcast Domain** هو مجموعة الأجهزة التي يمكن أن يصل إليها الـ Broadcast على مستوى الشبكة.

مثلاً:

```
        Switch
     /    |    \
   PC1   PC2   PC3
```

لو الأجهزة دي في نفس الـ VLAN، فهي في نفس الـ Broadcast Domain.

لو PC1 بعت Broadcast، الـ Broadcast ممكن يوصل إلى PC2 وPC3.

---

# 15. هل كل Port في Switch يعتبر Collision Domain؟

في الـ modern switched Ethernet، كل **Switch Port** يمثل Collision Domain مستقل.

مثلاً:

```
       Switch
      /   |   \
    PC1  PC2  PC3
```

عندك:

```
Port 1 → Collision Domain
Port 2 → Collision Domain
Port 3 → Collision Domain
```

لكن الـ Broadcast Domain ممكن يكون واحد، طالما الأجهزة في نفس الـ VLAN.

إذن:

**Switch → يفصل Collision Domains**

لكن **Switch عادي بدون VLANs → لا يفصل Broadcast Domain**.

---

# 16. Router و Broadcast Domains

الـ Layer 3 device مثل الـ Router يستطيع تقسيم الـ Broadcast Domains.

مثلاً:

```
Network A
   |
 Router
   |
Network B
```

هنا عندك:

```
Broadcast Domain 1
        |
      Router
        |
Broadcast Domain 2
```

فالـ Broadcast من Network A لا يتم تمريره بشكل طبيعي إلى Network B بواسطة الـ Router.

المحاضرة تؤكد أن الـ Layer 3 device هو الذي يقوم بعملية تقسيم الـ Broadcast Domains.

---

# 17. مشكلة الـ Large Broadcast Domain

كل ما تكبر الـ Broadcast Domain، عدد الأجهزة التي تستقبل الـ Broadcast يزيد.

مثلاً:

```
10 Devices
```

مختلف عن:

```
1000 Devices
```

لو عندك Broadcast:

```
PC
 ↓
Switch
 ↓
1000 Devices
```

عدد كبير من الأجهزة هيستقبل الرسالة.

وده يستهلك موارد من الشبكة والأجهزة.

من هنا تظهر أهمية **VLANs**، لأنها تسمح لك بتقسيم الـ Broadcast Domain إلى أجزاء أصغر.

---

# 18. Micro-Segmentation

من مميزات الـ Switches إنها بتعمل نوع من العزل بين الـ Ports، وده يُشار إليه في المحاضرة باسم:

**Micro-Segmentation**

الفكرة إن كل Port عنده اتصال مستقل نسبيًا عن الـ Ports الأخرى، بدل ما كل الأجهزة تتشارك نفس الـ Collision Domain كما يحدث مع Hub.

وده أحد الأسباب اللي بتخلي Switching أكثر كفاءة من الـ Hub.

---

# 19. Shared Memory

الـ Switch يحتاج Memory لمعالجة وتخزين الـ Frames، خصوصًا أثناء الـ Buffering.

لو عندك Traffic كبير داخل على Switch، والـ Egress Port أبطأ، الـ Switch يحتاج Memory يخزن فيها الـ Frames مؤقتًا.

كل ما الـ Buffering والـ Internal Switching يكونوا أفضل، تقل احتمالية فقد الـ Frames أثناء الـ traffic bursts.

---

# الخلاصة المهمة جدًا

لو عايز تحفظ المحاضرة كـ flow واحد، فكر في الـ Switch بالشكل ده:

```
              Frame
                ↓
          Ingress Port
                ↓
      Read Source MAC
                ↓
      Learn MAC Address
                ↓
       Update MAC Table
                ↓
      Read Destination MAC
                ↓
       ┌────────┴────────┐
       ↓                 ↓
 Destination          Destination
   Known               Unknown
       ↓                 ↓
  Forward to          Flood
  Egress Port       to other ports
```

والـ MAC Table شكلها:

```
MAC Address  →  Port
```

والـ terminology الأساسية:

- **Ingress** → الـ Frame دخلت من هنا.
- **Egress** → الـ Frame هتخرج من هنا.
- **Learning** → الـ Switch يتعلم الـ Source MAC.
- **Forwarding** → يحدد الـ Egress Port باستخدام Destination MAC.
- **Flooding** → الـ Destination MAC غير معروف، فيرسل الـ Frame لباقي الـ Ports المناسبة.
- **Broadcast** → الـ Destination نفسه Broadcast MAC.
- **Store-and-Forward** → يستقبل الـ Frame كاملة ويفحصها ثم يرسلها.
- **Cut-Through** → يبدأ الـ Forwarding مبكرًا بمجرد قراءة المعلومات اللازمة.
- **Buffering** → تخزين الـ Frames مؤقتًا عند وجود اختلاف في سرعة الـ Ingress والـ Egress أو أثناء الـ traffic bursts.
- **Collision Domain** → في الـ switched Ethernet، كل Port يمثل Collision Domain مستقل.
- **Broadcast Domain** → مجموعة الأجهزة التي يصل إليها الـ Broadcast، ويمكن تقسيمها باستخدام Layer 3 devices أو VLANs.