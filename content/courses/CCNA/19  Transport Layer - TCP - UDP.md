---
order: 18
---





المحاضرة دي بتشرح الـ **Transport Layer** بالتفصيل، ووظائفها الأساسية، والفرق بين **TCP و UDP**، بالإضافة إلى الـ Ports والـ Socket Pairs وآلية عمل الـ TCP Connection والـ Flow Control والـ Reliability.

---

## 1. مراجعة سريعة للـ Layers

في المحاضرات السابقة اتكلمنا عن:

- **Physical Layer**
- **Data Link Layer**
- **Network Layer**
    - IPv4
    - IPv6
- **Transport Layer**

والـ Transport Layer هي الطبقة اللي هنركز عليها هنا، وأهم البروتوكولات فيها:

- **TCP — Transmission Control Protocol**
- **UDP — User Datagram Protocol**

المحاضرة تركز بشكل أساسي على كيفية عمل TCP وUDP، ومتى نستخدم كل واحد منهما.

---

# 2. ما هي وظيفة الـ Transport Layer؟

الوظيفة الأساسية للـ Transport Layer هي توفير **Communication بين Applications الموجودة على Hosts مختلفة**.

مثلاً:

عندي جهاز عليه Application مثل Zoom، وجهاز آخر عليه نفس الـ Application.

الـ Transport Layer مسؤولة عن توفير طريقة للتواصل بين الـ Applications الموجودة على الجهازين.

### أهم وظائف الـ Transport Layer:

1. **Tracking / Identifying Traffic**
2. **Segmentation**
3. **Reassembly**
4. **Multiplexing**
5. استخدام الـ **Port Numbers** لتمييز الـ Applications.

---

# 3. مشكلة وجود أكثر من Application

تخيل أنك تستخدم الكمبيوتر وتعمل في نفس الوقت:

- Web Browsing
- Email
- Video Streaming
- Chat
- Download

كل هذه البيانات تمر من خلال نفس الجهاز ونفس الـ Network Connection.

فالسؤال:

**كيف يعرف الكمبيوتر أي Data تخص أي Application؟**

هنا يأتي دور الـ **Transport Layer**.

وهي تميز الـ Traffic باستخدام شيء اسمه:

## Port Number

مثلاً:

- Port 80 → HTTP
- Port 443 → HTTPS
- Port 25 → SMTP
- Port 53 → DNS

وبالتالي الـ Transport Layer تستطيع معرفة الـ Traffic الخاص بكل Application.

---

# 4. Segmentation

من أهم وظائف الـ Transport Layer عملية اسمها:

## Segmentation

الـ Data التي تنتجها الـ Application قد تكون كبيرة.

لذلك تقوم الـ Transport Layer بتقسيم الـ Data إلى أجزاء أصغر تسمى:

**Segments**

مثلاً:

```
Large Data
     ↓
-------------------------
| Segment 1 |
| Segment 2 |
| Segment 3 |
| Segment 4 |
-------------------------
```

### لماذا نقسم الـ Data؟

لأن إرسال Data صغيرة على شكل Segments يجعل التعامل معها أسهل.

ولو حدثت مشكلة في Segment معينة، يمكن التعامل مع هذه الـ Segment بدلًا من إعادة إرسال الـ Data كلها.

---

# 5. Reassembly

عندما تصل الـ Segments إلى الـ Receiver، يتم تجميعها مرة أخرى لإعادة تكوين الـ Original Data.

إذن:

```
Sender

Data
 ↓
Segmentation
 ↓
Segment 1
Segment 2
Segment 3
Segment 4


Receiver

Segment 1
Segment 2
Segment 3
Segment 4
 ↓
Reassembly
 ↓
Original Data
```

---

# 6. Sequence Number

عندما يتم تقسيم الـ Data إلى Segments، يتم وضع معلومات داخل الـ Header.

من أهم هذه المعلومات:

## Sequence Number

وظيفته الأساسية هي إعطاء كل Segment رقمًا يساعد الـ Receiver على معرفة ترتيب الـ Segments.

مثلاً:

```
Segment 1 → Sequence Number
Segment 2 → Sequence Number
Segment 3 → Sequence Number
Segment 4 → Sequence Number
```

وبالتالي لو وصلت الـ Segments بترتيب مختلف، يستطيع TCP معرفة ترتيبها الصحيح.

---

# 7. Multiplexing

تخيل أن الكمبيوتر عنده Connection واحدة للإنترنت، وفي نفس الوقت يقوم بـ:

- Web Browsing
- Email
- Video
- Chat
- Download

كل هذه الـ Traffic تمر من خلال نفس الاتصال.

عملية تجميع أنواع الـ Traffic المختلفة عبر نفس الـ Connection تسمى:

## Multiplexing

والـ Transport Layer تستخدم الـ **Port Numbers** لتمييز الـ Traffic المختلفة.

---

# 8. TCP و UDP

في الـ Transport Layer لدينا بروتوكولان أساسيان:

### TCP

**Transmission Control Protocol**

### UDP

**User Datagram Protocol**

وهما مختلفان جدًا في طريقة التعامل مع الـ Data.

---

# 9. متى أستخدم TCP ومتى أستخدم UDP؟

يعتمد ذلك على الـ **Application Protocol** الموجود في الـ Application Layer.

بعض الـ Applications تستخدم TCP، وبعضها تستخدم UDP.

مثلاً:

### Applications تعتمد على TCP:

- HTTP
- HTTPS
- FTP
- SMTP
- SSH

### Applications تعتمد على UDP:

- DHCP
- TFTP
- Voice
- Video Conferencing

أما DNS فيمكن أن يعمل باستخدام **TCP أو UDP** حسب الحالة.

---

# 10. TCP

TCP يعتبر:

## Reliable

أي أنه يهتم بأن الـ Data تصل بشكل صحيح.

ومن أهم خصائصه:

1. Reliable Delivery
2. Sequence Numbers
3. Acknowledgement
4. Retransmission
5. Ordered Delivery
6. Flow Control
7. Congestion Control
8. Connection-Oriented

---

# 11. Sequence Number في TCP

عندما يرسل TCP الـ Segments، يضع Sequence Number.

مثلاً:

```
Segment 1 → Sequence Number
Segment 2 → Sequence Number
Segment 3 → Sequence Number
Segment 4 → Sequence Number
```

لو وصلت الـ Segments بهذا الشكل:

```
1
2
4
3
```

يستطيع TCP معرفة أن:

```
3 يجب أن تأتي قبل 4
```

وبالتالي يستطيع ترتيب الـ Data قبل تسليمها للـ Application.

---

# 12. Acknowledgement

TCP لا يرسل الـ Data فقط وينتهي الأمر.

الـ Receiver يقوم بإرسال:

## ACK — Acknowledgement

ليخبر الـ Sender أن الـ Data وصلت.

مثلاً:

```
Sender → Segment 1
Receiver → ACK

Sender → Segment 2
Receiver → ACK

Sender → Segment 3
Receiver → ACK
```

وبالتالي يستطيع الـ Sender معرفة ما إذا كانت الـ Data وصلت أم لا.

---

# 13. Retransmission

ماذا يحدث إذا فقدت Segment؟

TCP يستطيع اكتشاف ذلك من خلال الـ Acknowledgement.

إذا لم يحصل على الـ ACK المتوقع، يقوم بعمل:

## Retransmission

أي إعادة إرسال الـ Segment.

مثلاً:

```
Sender → Segment 1
Sender → Segment 2
Sender → Segment 3

Segment 2 Lost ❌

Sender → Retransmit Segment 2
```

وهذه من أهم أسباب كون TCP Reliable.

---

# 14. TCP و Download

عندما تعمل Download لملف باستخدام TCP، يستطيع الـ TCP التعامل مع فقدان الـ Data.

لذلك يمكن أن ترى Download يتوقف ثم يستكمل مرة أخرى، لأن TCP يستطيع التعامل مع الـ Missing Segments وإعادة إرسالها.

---

# 15. Flow Control

TCP لا يهتم فقط بوصول الـ Data.

بل يهتم أيضًا بسرعة إرسال الـ Data.

لأن الـ Receiver قد لا يستطيع استقبال Data بنفس سرعة الـ Sender.

مثلاً:

```
Sender → 100 Mbps
Receiver → 20 Mbps
```

لو استمر الـ Sender في الإرسال بسرعة 100 Mbps، قد يحدث امتلاء للـ Buffer.

لذلك TCP يستخدم:

## Flow Control

لتنظيم كمية الـ Data التي يستطيع الـ Receiver استقبالها.

---

# 16. Congestion Control

هناك مشكلة أخرى وهي:

## Network Congestion

إذا كان هناك ازدحام داخل الشبكة، يستطيع TCP تقليل معدل إرسال الـ Data.

بمعنى:

```
No Congestion
     ↓
Increase Rate


Congestion
     ↓
Decrease Rate
```

وبالتالي TCP يحاول ضبط الـ Sending Rate بناءً على حالة الشبكة.

---

# 17. UDP

UDP مختلف تمامًا عن TCP.

UDP يعتبر:

## Connectionless

أي أنه لا يقوم بإنشاء Connection قبل إرسال الـ Data.

فهو ببساطة:

```
Send Data
   ↓
Done
```

ولا يهتم بشكل أساسي:

- هل وصلت الـ Data؟
- هل وصلت بالترتيب؟
- هل حدث فقد؟
- هل يجب إعادة الإرسال؟

---

# 18. TCP vs UDP

|TCP|UDP|
|---|---|
|Connection-Oriented|Connectionless|
|Reliable|لا يضمن Reliability|
|يستخدم Sequence Numbers|لا يستخدم Sequence Numbers بنفس طريقة TCP|
|يستخدم ACK|لا يستخدم ACK بنفس طريقة TCP|
|يستطيع إعادة الإرسال|لا يقوم بإعادة الإرسال|
|يرتب الـ Data|لا يرتب الـ Data|
|لديه Flow Control|لا يوفر نفس آليات TCP|
|أبطأ نسبيًا|أسرع وأخف|
|Header أكبر|Header أصغر|

---

# 19. لماذا UDP أسرع؟

TCP لديه Processes كثيرة:

- Connection Establishment
- Sequence Numbers
- ACK
- Retransmission
- Ordering
- Flow Control
- Congestion Control

بينما UDP أبسط بكثير.

لذلك UDP مناسب عندما تكون:

**Speed أهم من Reliability.**

---

# 20. أمثلة على استخدام TCP

### FTP

عند Download أو Upload لملف، المهم أن يصل الملف **سليمًا وكاملًا**.

حتى لو استغرق وقتًا أطول.

لذلك FTP يستخدم TCP.

### Web Browsing

عندما تفتح Website، تريد أن تصل الصفحة بشكل صحيح.

لا تريد أن يصل نصف الـ HTML فقط.

لذلك Web Browsing يعتمد على TCP في الأمثلة المذكورة بالمحاضرة.

### SMTP

في الـ Email، الأهم أن تصل الرسالة بشكل صحيح.

لذلك SMTP يستخدم TCP.

### SSH

عند عمل Remote Connection إلى Device، تحتاج إلى Reliable Communication.

لذلك SSH يعتمد على TCP.

---

# 21. لماذا Voice و Video تستخدم UDP؟

في الـ Voice Communication، السرعة مهمة جدًا.

لو حصل تأخير كبير، سيؤثر على الـ Conversation.

مثلاً:

```
Voice Packet 1
Voice Packet 2
Voice Packet 3
Voice Packet 4
```

لو Packet ضاعت، أحيانًا من الأفضل الاستمرار بدلًا من انتظار إعادة إرسالها.

لأن إعادة إرسالها بعد فترة قد يجعلها تصل متأخرة وغير مفيدة.

لذلك Voice وVideo Conferencing يمكن أن تعتمد على UDP.

---

# 22. DNS

DNS يستطيع العمل باستخدام:

- UDP
- TCP

مثلاً جهازك عندما يريد معرفة IP الخاص بـ:

```
www.example.com
```

يرسل Query إلى DNS Server.

والـ DNS Server يرد بالـ IP Address.

وفي المحاضرة تم توضيح أن DNS من البروتوكولات التي يمكن أن تعمل باستخدام UDP أو TCP حسب الحالة.

---

# 23. TCP Connection

من أهم خصائص TCP أنه:

## Connection-Oriented

أي أن TCP لا يبدأ بإرسال الـ Data مباشرة.

بل أولًا يقوم بإنشاء Session بين الطرفين.

وتتم عملية فتح الـ Connection باستخدام:

# 3-Way Handshake

وبعد الانتهاء من الاتصال يتم إغلاق الـ Connection باستخدام:

# 4-Way Handshake

---

# 24. 3-Way Handshake

الخطوات الأساسية:

### 1. SYN

الـ Client يرسل:

```
SYN
```

بمعنى:

> أريد فتح Connection معك.

### 2. SYN + ACK

الـ Server يرد:

```
SYN + ACK
```

بمعنى:

> موافق، وأنا أيضًا أريد إنشاء Connection.

### 3. ACK

الـ Client يرسل:

```
ACK
```

بمعنى:

> تم التأكيد.

بعد ذلك تصبح الـ Connection جاهزة لإرسال الـ Data.

الشكل:

```
Client                         Server

   | -------- SYN ------------> |
   | <------ SYN + ACK -------- |
   | -------- ACK ------------> |
   |                            |
   |       Connection Open      |
```

---

# 25. Initial Sequence Number

أثناء إنشاء الـ TCP Connection، كل طرف يختار:

## Initial Sequence Number — ISN

مثلاً:

```
Client ISN = 100
Server ISN = 200
```

إذا أرسل الـ Client Segment تبدأ عند Sequence Number معين، فإن الـ Server يستخدم الـ Acknowledgement Number ليخبره بما تم استقباله وما هو الرقم المتوقع بعد ذلك.

---

# 26. Acknowledgement Number

لو الـ Sender أرسل:

```
Sequence Number = 100
```

فالـ Receiver يمكن أن يرد:

```
ACK = 101
```

وهذا يعني:

> استقبلت الـ Data حتى 100، وأنا مستعد لاستقبال 101.

وهذه الفكرة مهمة جدًا لفهم TCP Reliability.

---

# 27. Window Size

من أهم الحقول في TCP:

## Window Size

وهي تعبر عن كمية الـ Data التي يستطيع الـ Receiver استقبالها قبل الحاجة إلى مزيد من التأكيدات.

مثلاً إذا كان:

```
Window Size = 2000 bytes
Segment Size = 500 bytes
```

فيمكن التعامل مع:

```
2000 ÷ 500 = 4 Segments
```

في المثال الموجود بالمحاضرة، اختلاف الـ Window Size بين الطرفين يؤثر على سرعة الإرسال، ويمكن أن تتغير قيمة الـ Window Size أثناء الـ Session.

---

# 28. TCP Header

عندما تكون الـ Application تستخدم TCP، يتم وضع TCP Header أمام الـ Data.

الـ TCP Header الأساسي حجمه:

## 20 Bytes

ومن أهم الحقول الموجودة فيه:

- Source Port
- Destination Port
- Sequence Number
- Acknowledgement Number
- Header Length
- Flags
- Window Size
- Checksum
- وغيرها

---

# 29. Source Port و Destination Port

### Source Port

يمثل الـ Port الخاص بالـ Application الموجودة عند الـ Sender.

### Destination Port

يمثل الـ Port الخاص بالـ Service التي نريد الوصول إليها.

مثلاً:

```
Client
IP: 192.168.1.10
Port: 50000

       ↓

Web Server
IP: 192.168.1.20
Port: 443
```

الـ Destination Port هنا هو:

```
443
```

لأننا نتعامل مع HTTPS.

---

# 30. TCP Flags

من المعلومات المهمة في TCP Header:

## Flags

ومنها:

- URG — Urgent
- ACK — Acknowledgement
- PSH — Push
- RST — Reset
- SYN — Synchronization
- FIN — Finalization

---

# 31. SYN Flag

يستخدم أثناء إنشاء الـ TCP Connection.

مثلاً:

```
Client → SYN
Server → SYN + ACK
Client → ACK
```

---

# 32. ACK Flag

يستخدم لتأكيد استقبال الـ Data أو رسائل الـ TCP.

بعد إنشاء الـ Connection، تكون رسائل الـ TCP العادية غالبًا مرتبطة بالـ ACK حسب عملية التواصل.

---

# 33. FIN Flag

يستخدم لإنهاء الـ TCP Connection بشكل طبيعي.

عند الرغبة في إغلاق الـ Session، يبدأ أحد الطرفين بإرسال:

```
FIN
```

ثم يتم تبادل رسائل الإنهاء والتأكيد حتى يتم إغلاق الـ Connection.

---

# 34. RST Flag

الـ RST يستخدم عند حدوث Reset للـ Connection.

مثلاً إذا حاول جهاز إنشاء Session والطرف الآخر لا يقبل هذا الاتصال، يمكن أن يرد باستخدام:

```
RST
```

أي أن الـ Connection غير مقبول أو يجب إنهاؤه بشكل فوري.

---

# 35. PSH Flag

الـ Push Flag يستخدم للإشارة إلى أن الـ Receiver ينبغي أن يتعامل مع الـ Data الموجودة بدل انتظار المزيد من الـ Data في الـ Buffer.

في المثال الموجود بالمحاضرة، عندما يصل Sender إلى نهاية مجموعة معينة من الـ Data، يمكن أن يستخدم PSH للإشارة إلى نهاية الـ Buffer.

---

# 36. URG Flag

الـ URG مرتبط بالـ Urgent Data، ويمكن استخدامه مع آليات مرتبطة بإعطاء أولوية لبعض الـ Traffic.

وتم ربطه في المحاضرة بمفهوم:

## Quality of Service — QoS

أي إعطاء بعض أنواع الـ Traffic معاملة أو أولوية مختلفة.

---

# 37. Checksum

يوجد في TCP Header:

## Checksum

ويستخدم للتحقق من سلامة الـ Data أثناء النقل.

الفكرة ببساطة:

```
Sender
   ↓
Calculate Checksum
   ↓
Send Data


Receiver
   ↓
Calculate/Check
   ↓
Compare
```

إذا كان هناك اختلاف، فهذا يدل على وجود مشكلة في الـ Data.

والـ UDP أيضًا يحتوي على Checksum.

---

# 38. UDP Header

الـ UDP Header أبسط بكثير من TCP.

حجمه:

## 8 Bytes

بينما TCP Header الأساسي:

## 20 Bytes

ومن حقول UDP Header:

- Source Port
- Destination Port
- Length
- Checksum

ولهذا UDP يعتبر Lightweight مقارنة بـ TCP.

---

# 39. Applications تستخدم UDP

من الأمثلة المذكورة في المحاضرة:

- DHCP
- DNS
- TFTP
- Voice over IP
- Video Conferencing

لأن هذه الـ Applications قد تحتاج إلى سرعة أكبر وتقليل الـ Overhead.

---

# 40. Port Number

الـ Port Number يتراوح من:

## 0 → 65535

والـ Port Number يستخدم لتحديد الـ Service أو الـ Application.

مثلاً:

```
IP Address → يحدد الجهاز
Port Number → يحدد الـ Application/Service
```

وهذه نقطة مهمة جدًا:

**IP يحدد الـ Host، والـ Port يحدد الـ Application/Service داخل الـ Host.**

---

# 41. Server يمكنه تشغيل أكثر من Service

يمكن أن يكون عندي Server واحد يعمل عليه:

- Web Server
- FTP Server
- Mail Server
- DNS Server

وكل Service تعمل على Port مختلف.

مثلاً:

```
Server
│
├── Web → 80
├── HTTPS → 443
├── FTP → 21
└── SSH → 22
```

وهكذا يستطيع الجهاز التمييز بين الـ Services المختلفة باستخدام الـ Ports.

---

# 42. Client يمكنه استخدام أكثر من Port

الجهاز نفسه يمكن أن يقوم في نفس الوقت بـ:

- Web Browsing
- Download
- Email
- Video Streaming

وبالتالي يستخدم عدة Ports في نفس الوقت.

لكن الجهاز نفسه يظل لديه IP Address وMAC Address محددان ضمن السياق الطبيعي للاتصال، بينما يمكن أن يكون لديه عدد كبير من الـ Ports المفتوحة/المستخدمة.

---

# 43. Socket Pair

من أهم المفاهيم:

## Socket Pair

والـ Socket في سياق المحاضرة يتم تحديده باستخدام:

```
IP Address + Port Number
```

مثلاً:

```
192.168.1.5 : 13005
```

يتصل بـ:

```
192.168.1.7 : 21
```

وبالتالي يمكن تمييز الـ Connection باستخدام معلومات الـ IP والـ Port للطرفين.

---

# 44. Port Ranges

الـ Port Numbers يتم تقسيمها إلى Ranges.

## 1. Well-Known Ports

من:

```
0 → 1023
```

وهي Ports معروفة ومخصصة لخدمات معروفة.

مثل:

|Protocol|Port|
|---|---|
|FTP|20, 21|
|SSH|22|
|Telnet|23|
|SMTP|25|
|DNS|53|
|DHCP|67, 68|
|TFTP|69|
|HTTP|80|
|HTTPS|443|

---

# 45. Registered Ports

هناك Ports تستخدمها Applications معينة، وتكون خارج نطاق الـ Well-Known Ports.

وهي مخصصة لخدمات أو Applications معينة.

---

# 46. Dynamic / Ephemeral Ports

الـ Client غالبًا يستخدم Port مؤقت من الـ Dynamic/Ephemeral range.

المحاضرة تشير إلى Range يبدأ تقريبًا من:

```
49000 → 65535
```

ويستخدمه الـ Client أثناء إنشاء Connections مؤقتة مع Servers.

---

# 47. TCP Connection — بالتفصيل

عندما يريد Client التواصل مع Server باستخدام TCP:

### Step 1

Client يرسل:

```
SYN
```

### Step 2

Server يرد:

```
SYN + ACK
```

### Step 3

Client يرد:

```
ACK
```

وبعد ذلك:

```
TCP Connection Established
```

ثم يبدأ إرسال الـ Data.

---

# 48. Sequence Numbers أثناء الـ Handshake

كل طرف يختار Initial Sequence Number.

مثلاً:

```
Client = 100
Server = 200
```

عندما يرسل Client:

```
SYN
Seq = 100
```

يرد Server:

```
SYN + ACK
Seq = 200
ACK = 101
```

ثم Client:

```
ACK = 201
```

وبذلك يكون الطرفان اتفقا على Sequence Numbers الخاصة بالاتصال.

---

# 49. TCP Flow Control باستخدام Window Size

لو كان:

```
Device A Window = 2000 bytes
Device B Window = 3000 bytes
```

وحجم الـ Segment:

```
500 bytes
```

إذن:

```
A → 2000 / 500 = 4 Segments

B → 3000 / 500 = 6 Segments
```

إذن B يستطيع استقبال كمية أكبر في نفس الفترة.

لو A لا يستطيع التعامل مع سرعة B، يتم تقليل الـ Sending Rate.

والـ Window Size ليست قيمة ثابتة بالضرورة؛ يمكن أن تتغير أثناء الـ Session حسب قدرة الـ Receiver.

---

# 50. 4-Way Handshake

عند الانتهاء من الاتصال، TCP يحتاج إلى إغلاق الـ Session.

يتم ذلك من خلال تبادل رسائل FIN وACK.

بشكل مبسط:

```
Client                     Server

   | -------- FIN --------> |
   | <------- ACK --------- |
   | <------- FIN --------- |
   | -------- ACK --------> |
```

وبذلك يتم إغلاق الـ TCP Connection بصورة طبيعية.

---

# 51. Reliable Delivery وترتيب الـ Segments

قد لا تصل الـ Segments بنفس ترتيب إرسالها.

مثلاً:

```
Sender:

1 → 2 → 3 → 4 → 5 → 6


Receiver:

1 → 2 → 5 → 6 → 4 → 3
```

TCP يستطيع التعامل مع هذا باستخدام الـ Sequence Numbers.

فيقوم بترتيب الـ Segments قبل تسليم الـ Data للـ Application.

أما UDP فلا يقوم بهذا النوع من الترتيب لأنه لا يعتمد على Sequence Numbers مثل TCP.

---

# 52. ماذا يحدث عند فقد Segment؟

افترض أن Sender أرسل:

```
1 2 3 4 5 6 7 8 9 10
```

لكن:

```
3 ❌
4 ❌
```

وصلت باقي الـ Segments.

في هذه الحالة يستطيع Receiver إخبار Sender بأنه استلم حتى 2 وينتظر 3.

وهنا توجد آليات مختلفة لإعادة الإرسال، منها:

## Go-Back-N

و:

## Selective Repeat

---

# 53. Go-Back-N

في المثال، إذا فقدت:

```
3
4
```

ففي Go-Back-N يقوم Sender بإعادة الإرسال بدايةً من الـ Segment المفقودة.

أي قد يعيد:

```
3
4
5
6
7
8
9
10
```

حتى لو كانت بعض الـ Segments بعد 4 قد وصلت بالفعل.

---

# 54. Selective Repeat

في Selective Repeat يتم إعادة إرسال الـ Segments المفقودة فقط.

إذا كان:

```
3 ❌
4 ❌

5 ✓
6 ✓
7 ✓
8 ✓
9 ✓
10 ✓
```

فيمكن للـ Sender إعادة:

```
3
4
```

فقط، ثم يكمل الإرسال من بعد ذلك.

وهذا أكثر كفاءة من إعادة إرسال كل الـ Segments التي جاءت بعد الـ Missing Segment.

---

# 55. MSS

من المصطلحات المهمة:

## MSS — Maximum Segment Size

وهو حجم الـ Data داخل TCP Segment.

المحاضرة تشير إلى قيمة شائعة:

```
MSS = 1460 Bytes
```

مع IPv4:

```
1460 Data
+ 20 TCP Header
+ 20 IPv4 Header
----------------
1500 Bytes
```

وهذا يرتبط بالـ MTU الشائع لـ Ethernet وهو 1500 Bytes.

---

# 56. TCP vs UDP — الخلاصة النهائية

## TCP

استخدمه عندما تكون **Reliability مهمة**.

مثل:

- Web
- FTP
- SMTP
- SSH

TCP:

- Connection-Oriented
- Reliable
- يستخدم Sequence Numbers
- يستخدم ACK
- يعيد إرسال الـ Lost Data
- يرتب الـ Segments
- يستخدم Flow Control
- يستخدم Congestion Control
- Header أكبر

---

## UDP

استخدمه عندما تكون **Speed وLow Overhead أهم**.

مثل:

- DHCP
- TFTP
- Voice
- Video Conferencing
- بعض استخدامات DNS

UDP:

- Connectionless
- لا يقوم بإنشاء TCP-like Session
- لا يعيد إرسال الـ Lost Data
- لا يرتب الـ Data مثل TCP
- Header أصغر
- أسرع وأخف

---

# أهم النقاط التي تحفظها من المحاضرة

### Transport Layer

مسؤولة بشكل أساسي عن:

**Application-to-Application Communication**

وتستخدم:

**Port Numbers**

لتمييز الـ Applications.

### TCP

```
Reliable
Connection-Oriented
Sequence Number
ACK
Retransmission
Ordering
Flow Control
Congestion Control
```

### UDP

```
Connectionless
Fast
Lightweight
No TCP-style Reliability
No TCP-style Ordering
```

### TCP Header

```
20 Bytes minimum
```

### UDP Header

```
8 Bytes
```

### TCP Connection

```
3-Way Handshake
SYN
SYN + ACK
ACK
```

### TCP Termination

```
4-Way Handshake
FIN
ACK
FIN
ACK
```

### Port Range

```
0 → 65535
```

### Well-Known Ports

```
0 → 1023
```

### أشهر Ports

```
FTP       → 20, 21
SSH       → 22
Telnet    → 23
SMTP      → 25
DNS       → 53
DHCP      → 67, 68
TFTP      → 69
HTTP      → 80
HTTPS     → 443
```

### Socket Pair

```
IP Address + Port
```

### MSS

```
1460 Bytes
```