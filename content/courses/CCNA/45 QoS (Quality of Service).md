---
order: 35
---




# 1. يعني إيه Quality of Service؟

تخيل عندك Router، والـRouter ده متصل بالـInternet عن طريق Link واحد.

وفي نفس الوقت عندك أجهزة كثيرة بتبعت Traffic:

- IP Phones → Voice
- Video conferencing → Video
- Computers → Data
- Servers → Data

كل الـTraffic دي في النهاية ممكن تضطر تخرج من **نفس الـinterface**.

![https://images.openai.com/static-rsc-4/Ky2cNaG3fjOwb2N061tadTaZ6hzGCXVlhwkOr0ui1B6RUwnMOaewOu4rN4zeeyBmKv1Kl3Ipd7-x1PwxVomS0bnnsTp-fU26Ydh7qtkVrZ3DsT22pEi9hRX3x9AAg8NbUcfsspMekGs8DOrLVA_Js1qcZMK0u51JaduDnp5P5DfVp_urH5qaEhuATe_OmHg0?purpose=fullsize](https://images.openai.com/static-rsc-4/bSmGpE3LZmPUTsqkmc49dY5V4kQ3zg1o0inRVqN9q6jM7uyUsGVW5y64GIpZsQoO2RMqqHKzswLHpBLkhDdL4ZaZ5CzTCGVZYqbnchYog6EFBskQHY2K--Pnh0oXAT6eE7ECTYtzz3WPX9UKkW-cDcutBAkMovu6iPUeIUOmAbs?purpose=inline)

![https://images.openai.com/static-rsc-4/nlCllqWDUG7VR5HRmvuGWKpaEpUm3HmssLkxn69iPGQn2mO-LDcRrZbjxnXMTQ_ryixViVLcMsNpFFG5EcJt0qr98lYXLG46vgJ1zU1fOCOOq57IEZHm-w-0JnMKNKVTN8ScBYfYGX1mAXkqtHm6v19yqSaLOTtwA34os2LP1NmT6vvCeagjQSxBSvrRKZ1G?purpose=fullsize](https://images.openai.com/static-rsc-4/e2FVdYh0FmmdaSUr6TdcrbIv8gcNK_ArYIEetp4jW-9ZN8s5vS-MVrWiLYhLGyTKIyV8RPaF7g6rSjEAOLuvCCzqSkyDB1s8O_nIk1qSBikJg1EQ-DQ8BhkVgAaDSRGJF5rLF4L3O5OqysDFVkseX9LCs6zFOoFlwLqpDCWkslI?purpose=inline)

![https://images.openai.com/static-rsc-4/u_7165wUrKSyso8oDOrCRxo7_23Xq1aXx0Hu8VWRQGEoGnwAyWVUfUwWoqF9QvNtn-Go2L0htUhxr42jWlVBiIJ4FI_wUt9OUgl3TL7rQa-ptv7GVThPZIOfWDpteqQmwxzlB9EWOM259ijUvI9CpSKbrhL5g9pT-w5Pxm86A-zi308iQ0gIHyqJjxjtEam3?purpose=fullsize](https://images.openai.com/static-rsc-4/X11yu7Ifgh6qKRHkUtIjgupIKSUmytWHiy6tB4R-stcmHrapy7ebL6U_ISGelUQK26498SJgWw5mP8i10CtSrO0h2Asmer2eL0zyiHQjdtJOb_gQkKiuROCYOLZxEMWqIA6U_KcvcEUtD7xMb89o0tHszIzvaqHNPA7O61iur84?purpose=inline)

5

المشكلة هنا:

لو الـinterface قدرته مثلًا **100 Mbps**، لكن الأجهزة بتحاول تبعت **300 Mbps**:

```
Incoming Traffic = 300 Mbps
        ↓
     Router
        ↓
Output Link = 100 Mbps
```

الـRouter مش هيقدر يخرج الـ300 Mbps كلها.

إذن يحصل:

**Congestion**

والـpackets تبدأ تدخل **Queue/Buffer**، ولو الـBuffer اتملى، بعض الـpackets يحصل لها **Drop**.

وهنا يظهر دور QoS.

---

# 2. إيه اللي QoS بيعمله؟

QoS مش معناه ببساطة "يزود سرعة الشبكة".

هو بيعمل حاجتين مهمين جدًا:

### أولًا: Prioritization

يحدد:

> مين يخرج الأول ومين يستنى؟

مثلًا:

```
Voice       → High Priority
Video       → Medium/High Priority
Normal Data → Low Priority
```

ليه؟

لأن مش كل Traffic حساس بنفس الدرجة للـDelay.

---

### ثانيًا: التعامل مع Congestion

لو حصل Congestion ومضطر أعمل Drop:

مش منطقي أتعامل مع كل الـPackets بنفس الطريقة.

ممكن أضحي بـNormal Data قبل Voice.

إذن:

> QoS بيساعدني أتحكم في الـTraffic أثناء الـCongestion وأحدد مين له أولوية ومين ممكن أضحي به.

وده هو جوهر المحاضرة.

---

# 3. يعني إيه Congestion؟

الـCongestion غالبًا يحصل لما يكون عندك:

**Fast source → Slow destination/link**

مثال:

```
LAN
1 Gbps
   ↓
 Router
   ↓
WAN
100 Mbps
```

الـLAN قادرة تبعت 1 Gbps.

لكن الـWAN قادرة تطلع 100 Mbps فقط.

إذن:

```
Traffic > Bandwidth
```

فيبدأ الـQueue يكبر، وبعد امتلاء الـBuffer تبدأ Packet Loss.

---

# 4. Bandwidth vs Traffic

دي نقطة مهمة جدًا.

### Bandwidth

هي قدرة الـLink القصوى.

مثلًا:

```
Interface = 1 Gbps
```

إذن الـBandwidth = 1 Gbps.

### Traffic

هي كمية البيانات التي يتم إرسالها فعليًا.

مثلًا:

```
Bandwidth = 1 Gbps
Traffic = 500 Mbps
```

هنا مفيش مشكلة Congestion لأن:

```
Traffic < Bandwidth
```

لكن لو:

```
Traffic = 1.5 Gbps
Bandwidth = 1 Gbps
```

هنا:

```
Traffic > Bandwidth
```

فتبدأ المشكلة.

---

# 5. أنواع الـDelay

المحاضرة دخلت بعد كده في أنواع مختلفة من الـDelay.

والـDelay ببساطة هو:

> الوقت الذي تستغرقه البيانات أثناء انتقالها وتجهيزها من المصدر إلى الوجهة.

وفي المحاضرة اتكلمنا عن عدة أنواع.

---

## A. Processing Delay

الجزء اللي المحاضرة سمته **Code Delay** المقصود به غالبًا Processing Delay.

وهو الوقت الذي يستغرقه الجهاز في معالجة البيانات.

مثلًا:

- تجهيز الـData
- Compression
- Encryption
- Formatting
- Processing headers

يعني:

```
Data arrives
    ↓
Processing
    ↓
Ready to transmit
```

---

# 6. Packetization / Encapsulation

بعد تجهيز الـData، البيانات تنزل خلال الـLayers ويتم إضافة الـHeaders.

مثلًا:

```
Application Data
      ↓
Transport Header
      ↓
IP Header
      ↓
Ethernet Header
```

والعملية دي مرتبطة بالـEncapsulation.

---

# 7. Queuing Delay

ده مهم جدًا في QoS.

لو الـRouter مش قادر يبعث Packet فورًا لأن الـLink مشغول:

```
Packet
  ↓
Queue
  ↓
Waiting
  ↓
Transmit
```

الوقت اللي الـPacket تقضيه مستنية في الـQueue اسمه:

**Queuing Delay**

وده بالذات QoS بيحاول يتحكم فيه عن طريق تنظيم الـQueues.

---

# 8. Serialization Delay

ده الوقت اللازم لتحويل الـFrame إلى bits وإرسالها فعليًا على الـLink.

يعني:

```
Frame
 ↓
Encoding
 ↓
Bits
 ↓
Transmission on link
```

فالـSerialization Delay مرتبط بحجم الـFrame وسرعة الـLink.

بشكل مبسط:

**كل ما الـFrame أكبر → Serialization time أكبر**

وكل ما الـLink أسرع → Serialization time أقل.

---

# 9. Propagation Delay

بعد ما الـbits خرجت على الـwire، بتحتاج وقت عشان تنتقل من جهاز لجهاز.

```
Router A ---------------- Router B
           propagation
```

الوقت ده:

**Propagation Delay**

يعني الوقت الذي تستغرقه الإشارة في الانتقال خلال الوسط الفيزيائي.

---

# 10. Jitter

دي من أهم الحاجات في الـVoice وVideo.

الـJitter هو:

> الاختلاف في الـDelay بين الـPackets المتتالية.

مثال:

```
Packet 1 → 20 ms
Packet 2 → 21 ms
Packet 3 → 20 ms
Packet 4 → 22 ms
```

الـDelay قريب من بعضه → Jitter قليل.

لكن:

```
Packet 1 → 20 ms
Packet 2 → 50 ms
Packet 3 → 10 ms
Packet 4 → 80 ms
```

هنا الـJitter عالي جدًا.

---

# 11. ليه Jitter مشكلة في Voice؟

تخيل إنك بتتكلم:

```
"Hello how are you?"
```

الصوت بيتحول إلى Packets.

لو الـPackets وصلت بمواعيد منتظمة:

```
P1 P2 P3 P4 P5
↓  ↓  ↓  ↓  ↓
```

الصوت هيطلع طبيعي.

لكن لو:

```
P1 → سريع
P2 → متأخر
P3 → سريع
P4 → متأخر جدًا
```

الصوت ممكن يبقى:

```
Hello ...    how .... are you
```

فيحصل تقطيع وتشويش.

عشان كده:

**Voice sensitive to Delay and Jitter.**

---

# 12. Packet Loss

إمتى يحصل Packet Loss؟

لما الـTraffic اللي داخل على الـRouter يكون أكبر من قدرة الـLink والـBuffer.

مثلًا:

```
Incoming = 300 Mbps
Output = 100 Mbps
Buffer = Full
```

الـPackets الجديدة مش هتلاقي مكان.

فتعمل:

```
DROP
```

وهنا QoS يساعدني أحدد:

> أي Traffic أضحي بيه؟

مثلاً:

```
Voice       → Keep
Video       → Keep if possible
Normal Data → Drop first
```

---

# 13. Voice Traffic

الـVoice من أكثر أنواع الـTraffic حساسية.

لأن الإنسان ممكن يتحمل فقدان بسيط في بعض الـVoice packets، لكن لا يتحمل تأخير كبير أو Jitter عالي.

المحاضرة ذكرت أرقامًا تقريبية للـVoice:

- Delay/Latency حساس جدًا
- Jitter يجب أن يكون منخفضًا
- يحتاج تقريبًا **30 Kbps** حسب السياق المذكور في المحاضرة

والأهم تحفظ الفكرة:

> **Voice = Delay-sensitive + Jitter-sensitive**

---

# 14. Video Traffic

الـVideo أيضًا حساس للـDelay والـJitter، لكنه يحتاج Bandwidth أكبر بكثير من Voice.

المحاضرة ذكرت حوالي:

**384 Kbps**

كـBandwidth تقريبي للفيديو في السياق الذي تم شرحه.

الفكرة الأساسية:

```
Voice → very delay sensitive
Video → delay sensitive + high bandwidth
Data → mainly cares about correctness
```

---

# 15. Normal Data

هنا الفرق المهم.

لو أنت بتفتح Website:

مش مهم قوي إن الصفحة تتأخر:

```
2 seconds
```

بدل:

```
0.5 seconds
```

المهم إن البيانات توصل **كاملة وصحيحة**.

لكن في Voice:

لو Packet اتأخرت جدًا، ممكن تكون عديمة الفائدة.

إذن:

### Voice

```
Low Delay
Low Jitter
Low Loss
```

### Data

```
Reliable delivery
Delay is less critical
```

---

# 16. Queueing Techniques

المحاضرة بدأت بعد كده تتكلم عن طرق تنظيم الـQueue.

أهمهم:

1. FIFO
2. WFQ
3. CBWFQ
4. LLQ

---

# 17. FIFO

FIFO =

**First In, First Out**

يعني:

> أول Packet تدخل الـQueue هي أول Packet تخرج.

مثال:

```
Packet A
Packet B
Packet C
Packet D
```

الترتيب:

```
A → B → C → D
```

مفيش Priority.

كل الـTraffic متساوي.

---

## مشكلة FIFO

لو الـQueue فيها:

```
Voice
Data
Video
Data
Voice
```

والـData موجودة قبل الـVoice:

الـVoice تستنى.

وده سيئ جدًا لأن Voice حساسة للـDelay.

إذن:

> FIFO مناسب عندما لا تحتاج إلى QoS متقدم، لكنه غير مناسب عندما يكون عندك Voice/Video حساس للـDelay.

---

# 18. WFQ

WFQ =

**Weighted Fair Queuing**

الفكرة إنك بدل ما تقول:

> كل الـPackets زي بعض.

أبدأ أميز الـTraffic وأتعامل معاها بشكل مختلف.

ممكن classification بناءً على:

- IP
- Protocol
- Ports
- QoS markings

يعني مثلًا:

```
Voice → Higher treatment
Video → Medium
Data → Lower
```

---

# 19. CBWFQ

CBWFQ =

**Class-Based Weighted Fair Queuing**

هنا أنا بعمل Classes للـTraffic.

مثلاً:

```
Class 1 → Voice
Class 2 → Video
Class 3 → Data
```

وأحدد لكل Class طريقة تعامل معينة.

الميزة هنا إنك تقدر تتحكم بشكل أكثر في الـTraffic classes.

---

# 20. LLQ

LLQ =

**Low Latency Queuing**

ودي مهمة جدًا للـVoice.

الفكرة إنك تعمل:

```
Priority Queue
```

للـTraffic الحساسة للـDelay.

مثلاً:

```
Voice
  ↓
Priority Queue

Video
  ↓
Other Queue

Data
  ↓
Other Queue
```

فالـVoice تحصل على Priority عالية جدًا لتقليل الـLatency.

المحاضرة أشارت إلى LLQ باعتبارها مرتبطة بالـPriority للـVoice.

---

# 21. QoS Models

المحاضرة قسمت الـQoS Models إلى 3:

### 1. Best Effort

### 2. Integrated Services

### 3. Differentiated Services

---

# 22. Best Effort Model

ده أبسط Model.

معناه:

> الشبكة لا تعمل QoS حقيقي.

كل الـTraffic تقريبًا يتعامل بنفس الطريقة.

```
Voice = Data = Video
```

إمتى يكون ده مناسب؟

لما:

```
Traffic < Bandwidth
```

مثلاً:

```
Bandwidth = 1 Gbps
Traffic = 500 Mbps
```

مفيش Congestion.

فمش محتاج تعقّد الشبكة بـQoS.

---

# 23. Integrated Services

الفكرة هنا إنك تعمل QoS بشكل end-to-end.

يعني:

```
Source
 ↓
Router
 ↓
Router
 ↓
Router
 ↓
Destination
```

تحاول تحافظ على QoS عبر المسار كله.

المحاضرة ربطت ده بالـLayer 3 / IP.

---

# 24. Differentiated Services

هنا بدل ما أتعامل مع كل Traffic بنفس الشكل، أعمل **Classification/Marking** وأخلي الأجهزة في الشبكة تتعامل مع الـTraffic بناءً على الـMark.

وده بيقودنا لأهم جزء في المحاضرة:

# Classification & Marking

---

# 25. Classification

يعني:

> أحدد نوع الـTraffic.

مثلاً:

```
Packet → Voice
Packet → Video
Packet → Data
```

أو أميز بناءً على:

- Source/Destination IP
- Protocol
- Port
- Interface
- VLAN
- Existing markings

---

# 26. Marking

بعد ما عرفت نوع الـTraffic:

أحط عليها **Label/Mark**.

يعني بدل ما كل Router كل مرة يحلل الـPacket من البداية، يكون عليها Mark يقول:

```
I'm Voice
I'm Video
I'm Normal Data
```

وده يسهل عملية الـQoS في باقي الشبكة.

---

# 27. Layer 2 Marking

على Layer 2 ممكن نستخدم الـVLAN Tag.

وفي الـ802.1Q VLAN Tag يوجد:

**Priority bits**

وعددهم:

**3 bits**

والـ3 bits دول اسمهم:

**CoS — Class of Service**

يعني:

```
3 bits → 8 possible values
```

من:

```
0 → 7
```

كل قيمة ممكن تستخدم لتحديد أولوية الـTraffic.

---

# 28. Layer 3 Marking

على Layer 3 نستخدم الـIP Header.

وفي IPv4 يوجد:

**ToS / DS field**

وفي IPv6 يوجد:

**Traffic Class**

ومن هنا ظهر مفهوم:

**DSCP**

وهو:

**Differentiated Services Code Point**

وهو **6 bits**.

يعني:

```
DSCP = 6 bits
```

وده يسمح بعدد أكبر من تصنيفات الـTraffic مقارنة بـCoS.

---

# 29. CS و DSCP

الـDSCP يمكن تمثيله بطريقة تسمى:

**Class Selector (CS)**

فمثلًا:

```
CS0
CS1
CS2
...
CS7
```

وده يسمح بتحديد Classes مختلفة للـTraffic.

المحاضرة أشارت إلى إن Layer 3 يوفر Classification أكثر مرونة من Layer 2.

---

# 30. AF — Assured Forwarding

دي نقطة مهمة جدًا في المحاضرة.

AF تعني:

**Assured Forwarding**

والـAF notation ممكن يكون مثل:

```
AF31
AF32
AF33
```

الرقم الأول:

**Class**

والرقم الثاني:

**Drop Preference**

مثال:

```
AF31
AF32
AF33
```

كلهم نفس الـClass:

```
Class 3
```

لكن يختلفوا في أولوية الـDrop.

---

# 31. AF31 vs AF32 vs AF33

لو حصل Congestion واضطرينا نعمل Drop:

الـLower Drop Preference يتم الحفاظ عليه أكثر، بينما الأعلى يكون أكثر عرضة للـDrop.

بشكل مبسط في المثال:

```
AF31 → أقل احتمال للـDrop
AF32 → متوسط
AF33 → أعلى احتمال للـDrop
```

إذن لو عندي:

```
AF31
AF32
AF33
```

وضروري أضحي بواحد:

```
AF33 أولًا
ثم AF32
ثم AF31
```

الفكرة دي مهمة جدًا.

---

# 32. QoS مش Queueing بس

دي من أهم أفكار المحاضرة.

QoS مش مجرد:

> مين يدخل الـQueue الأول؟

لأ.

QoS يشمل حاجات كثيرة:

```
Classification
      ↓
Marking
      ↓
Queuing
      ↓
Congestion Avoidance
      ↓
Congestion Management
      ↓
Shaping / Policing
```

---

# 33. Congestion Management

لو حصل Congestion، ممكن أتعامل معاه عن طريق الـQueueing.

مثلاً:

```
WFQ
CBWFQ
LLQ
```

وبحدد مين ياخد Priority.

---

# 34. Congestion Avoidance

الفكرة هنا إني أحاول أمنع الـQueue من الوصول لحالة سيئة جدًا.

وفي TCP مثلًا، لما يحصل Congestion، الـTCP ممكن يقلل معدل الإرسال عن طريق تقليل الـCongestion Window.

بمعنى:

```
Congestion detected
       ↓
TCP reduces sending rate
       ↓
Less traffic
```

المحاضرة أشارت إلى **TCP Congestion Management** وتقليل الـWindow Size ومعدل الإرسال.

---

# 35. Shaping vs Policing

آخر نقطة مهمة جدًا.

## Traffic Shaping

الـShaping يحاول يجعل معدل الإرسال **أكثر سلاسة**.

بدل:

```
100
300
50
400
100
```

يحاول يخلي الإرسال أقرب إلى:

```
200
200
200
200
200
```

يعني بيعمل **buffering/delay** للـexcess traffic بدل ما يرميه مباشرة.

---

# 36. Traffic Policing

الـPolicing بيحدد Rate معين.

مثلاً:

```
Allowed = 100 Mbps
```

لو الـTraffic وصل:

```
150 Mbps
```

الـ50 Mbps الزيادة ممكن يتم:

- Drop
- أو Mark down

حسب الـconfiguration.

فبالتالي:

### Shaping

```
Excess traffic
      ↓
Buffer
      ↓
Send later
```

### Policing

```
Excess traffic
      ↓
Drop / Remark
```

والمحاضرة ختمت إن QoS يشمل **Shaping و Policing** بجانب الـClassification والـQueuing.

---

# الخلاصة الكبيرة للمحاضرة

لو عايز تجمع الشابتر كله في دماغك، فكر في السيناريو ده:

```
Many Devices
     ↓
Voice / Video / Data
     ↓
      Router
     ↓
   Congestion?
      ↓
 ┌────┴─────┐
 No         Yes
 ↓           ↓
Send      Classification
Normally       ↓
             Marking
                ↓
             Queuing
                ↓
        ┌───────┼───────┐
       Voice   Video    Data
        ↓       ↓        ↓
      High    Medium     Low
     Priority Priority Priority
                ↓
       Congestion Management
                ↓
       Congestion Avoidance
                ↓
       Shaping / Policing
```

وأهم حاجات تحفظها:

|Concept|معناه|
|---|---|
|**QoS**|التحكم في طريقة معاملة الـTraffic|
|**Congestion**|Traffic أكبر من قدرة الـLink|
|**Queuing Delay**|وقت انتظار الـPacket في الـQueue|
|**Jitter**|اختلاف الـDelay بين الـPackets|
|**FIFO**|أول Packet تدخل = أول Packet تخرج|
|**WFQ**|Fair Queueing مع أوزان/أولوية|
|**CBWFQ**|Queueing مبني على Classes|
|**LLQ**|Priority Queue للـLow-Latency Traffic|
|**CoS**|Layer 2 marking، 3 bits|
|**DSCP**|Layer 3 marking، 6 bits|
|**Classification**|تحديد نوع الـTraffic|
|**Marking**|وضع Label يحدد طريقة التعامل|
|**Shaping**|تأخير/Buffer الـexcess traffic لتنظيم الـrate|
|**Policing**|فرض Rate والـexcess غالبًا يُـdrop أو يُـremark|
|**Best Effort**|مفيش QoS خاص|
|**Integrated Services**|QoS end-to-end|
|**Differentiated Services**|Traffic classes مختلفة حسب الـmarking|

**الفكرة الأساسية جدًا:**  
QoS موجود لأن **مش كل الـTraffic متساوي في احتياجاته**. الـVoice مثلًا محتاج Delay وJitter قليلين، بينما الـNormal Data أهم حاجة عنده إن البيانات توصل كاملة. ولما يحصل Congestion، QoS هو اللي يحدد **مين يستنى، مين يطلع الأول، ومين ممكن نضحي بيه**.