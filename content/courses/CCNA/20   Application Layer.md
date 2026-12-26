---
order: 19
---



# Application Layer

## 1. مقدمة عن الـ Application Layer

الـ **Application Layer** هي آخر Layer في عملية إرسال الـ Data، وأول Layer نتعامل معها عند استقبال الـ Data.

لكن هنا لازم نفرق بين:

### TCP/IP Model

في الـ TCP/IP Model عندنا Layer واحدة اسمها:

**Application Layer**

### OSI Model

في الـ OSI Model، الـ Application Layer في TCP/IP تقابل 3 Layers:

1. Application Layer
2. Presentation Layer
3. Session Layer

يعني:

```
OSI Model              TCP/IP Model

Application Layer
Presentation Layer  →   Application Layer
Session Layer
```

وهنشرح وظيفة كل واحدة منهم والبروتوكولات التي تعمل معها.

---

# 2. Application Layer

الـ Application Layer تعتبر حلقة الوصل بين:

**User ↔ Network**

يعني هي الـ Layer التي تتعامل معها الـ Applications التي يستخدمها الـ User للوصول إلى خدمات الشبكة.

مثلاً عندما تفتح Browser وتدخل على Website، فالـ Application Layer هي التي تتعامل مع البروتوكول المستخدم للوصول إلى هذا الـ Website.

ومن أشهر البروتوكولات الموجودة في الـ Application Layer:

- DNS
- DHCP
- HTTP
- HTTPS
- FTP
- TFTP
- SMTP
- POP3
- IMAP
- SMB

---

# 3. Presentation Layer

الـ Presentation Layer لها 3 وظائف أساسية:

## 1. Data Formatting

تقوم بتحديد الـ **Format** المناسب للـ Data.

مثلاً:

- الصور → JPG / PNG
- الفيديو → MP4 / MOV / GIF
- أنواع أخرى من الـ Data لها Formats مختلفة.

أي أنها تهتم بكيفية تمثيل الـ Data بالشكل المناسب.

---

## 2. Compression

يمكن للـ Presentation Layer أن تقوم بضغط الـ Data لتقليل حجمها.

مثلاً:

```
Original Data
     ↓
Compression
     ↓
Smaller Data
```

وعند الـ Receiver يتم تنفيذ العملية العكسية:

```
Compressed Data
      ↓
Decompression
      ↓
Original Data
```

والهدف الأساسي هو تقليل حجم الـ Data وبالتالي تقليل الـ Bandwidth المطلوب لنقلها.

---

## 3. Encryption

من وظائف الـ Presentation Layer أيضًا:

**Encryption**

أي تشفير الـ Data قبل إرسالها.

مثلاً:

```
Original Data
      ↓
Encryption
      ↓
Encrypted Data
      ↓
Network
```

وعند الطرف الآخر يتم عمل:

```
Encrypted Data
      ↓
Decryption
      ↓
Original Data
```

ومن هنا يظهر الفرق بين HTTP وHTTPS.

---

# 4. HTTP و HTTPS

## HTTP

اختصار:

**HyperText Transfer Protocol**

وهو البروتوكول المستخدم في Web Browsing.

مثلاً عندما تفتح Website باستخدام Browser مثل:

- Google Chrome
- Firefox
- Edge

فأنت تستخدم HTTP أو HTTPS للتواصل مع الـ Web Server.

---

## HTTPS

HTTPS هو HTTP مع حماية للـ Data باستخدام التشفير.

بالتالي:

```
HTTP
↓
Data غير مشفرة

HTTPS
↓
Data مشفرة
```

ويرتبط HTTPS بتقنيات التشفير مثل:

- SSL
- TLS

والـ TLS هو التقنية الحديثة المستخدمة لتأمين الاتصال.

---

# 5. Session Layer

الـ Session Layer مسؤولة بشكل أساسي عن إدارة الـ **Session** بين الطرفين.

ولها 3 وظائف رئيسية:

### 1. Session Establishment

إنشاء الـ Session.

### 2. Session Maintenance

المحافظة على الـ Session أثناء الاتصال.

### 3. Session Termination

إنهاء الـ Session عند انتهاء الاتصال.

بالتالي يمكن تلخيصها:

```
Establishment
      ↓
Maintenance
      ↓
Termination
```

---

# DNS

# 6. ما هو DNS؟

DNS اختصار:

**Domain Name System**

وظيفته الأساسية هي تحويل أسماء الـ Domains إلى IP Addresses.

مثلاً أنت تكتب:

```
www.cisco.com
```

لكن الـ Network لا تتعامل مع اسم الموقع بهذه الصورة عند توجيه الـ IP packets.

نحن نحتاج إلى معرفة الـ IP Address الخاص بالـ Server.

لذلك:

```
www.cisco.com
       ↓
      DNS
       ↓
IP Address
```

---

# 7. لماذا نحتاج DNS؟

تخيل أنك في كل مرة تريد فتح Website يجب أن تحفظ الـ IP الخاص به.

مثلاً بدل:

```
www.cisco.com
```

تضطر إلى حفظ:

```
198.133.219.25
```

هذا صعب جدًا.

لذلك DNS يجعلنا نستخدم أسماء سهلة بدل حفظ الـ IP Addresses.

---

# 8. DNS Port

DNS يستخدم:

**Port 53**

ويمكن أن يستخدم:

- UDP
- TCP

في الاستخدام المعتاد للاستعلامات يتم استخدام UDP، بينما يمكن استخدام TCP في حالات معينة مثل بعض عمليات DNS بين الـ DNS Servers.

---

# 9. DNS Resolution

عندما تكتب:

```
www.cisco.com
```

الجهاز يحتاج إلى معرفة:

```
What is the IP Address of www.cisco.com?
```

فيقوم بعمل DNS Query.

الـ DNS Server يبحث عن الـ IP ويرجع الإجابة.

مثلاً:

```
Client
   |
   | DNS Query
   | www.cisco.com ?
   ↓
DNS Server
   |
   | DNS Response
   | 198.133.219.25
   ↓
Client
```

بعد ذلك يستطيع الجهاز إرسال الـ HTTP Request إلى الـ IP الذي حصل عليه من DNS.

---

# 10. أين يبحث الجهاز عن الـ Domain؟

عندما يريد الجهاز معرفة IP الخاص باسم معين، لا يذهب بالضرورة إلى DNS مباشرة.

يمر بعملية Resolution.

من الأماكن التي يمكن أن يبحث فيها:

### 1. Hosts File

يوجد على الجهاز Local File يسمى:

**hosts**

يمكن أن يحتوي على Mapping مثل:

```
127.0.0.1    localhost
```

فمثلًا:

```
localhost
```

يتم حله محليًا إلى:

```
127.0.0.1
```

بدون الحاجة إلى DNS Server.

---

## 11. DNS Cache

إذا لم يجد الجهاز المعلومة في الـ Hosts File، يمكنه البحث في:

**DNS Cache**

فإذا كنت قد زرت Website من قبل، فمن الممكن أن يكون الـ DNS Resolution الخاص به موجودًا في الـ Cache.

إذا وجد الجهاز الإجابة في الـ Cache، لا يحتاج إلى إرسال Query جديد إلى DNS Server.

---

# 12. Local DNS Server

إذا لم يجد الجهاز المعلومة في الـ Local Cache، يرسل Query إلى الـ DNS Server الذي تم تكوينه على الجهاز.

مثلاً قد يكون:

```
192.168.0.1
```

ويمكن أن يكون هذا الـ DNS Server هو الـ Home Router نفسه.

لكن بالطبع الـ Router لن يحتوي على جميع Domains الموجودة في العالم.

لذلك إذا لم يعرف الإجابة، يبدأ في سؤال DNS Servers أخرى.

---

# 13. Hierarchical DNS

الـ DNS ليس عبارة عن Server واحد يحتوي على كل Domains العالم.

إنما هو نظام **Hierarchical**.

بشكل مبسط:

```
Root DNS
   |
   +---- .com
   |
   +---- .org
   |
   +---- .edu
   |
   +---- .net
```

ثم تحت `.com` توجد معلومات تساعد في الوصول إلى الـ DNS Servers المسؤولة عن Domains معينة.

مثلاً:

```
Root
 ↓
.com
 ↓
cisco.com
 ↓
www.cisco.com
```

إذا لم يعرف DNS Server الإجابة، يمكنه الاستعانة بـ DNS Server آخر حتى يتم الوصول إلى الإجابة المطلوبة.

---

# 14. DNS Records

الـ DNS Server يحتوي على Database بها Records مختلفة.

من أهمها:

## A Record

يستخدم لربط Domain Name بـ IPv4 Address.

مثلاً:

```
www.example.com
        ↓
192.168.1.10
```

---

## AAAA Record

يستخدم لربط Domain Name بـ IPv6 Address.

```
www.example.com
        ↓
IPv6 Address
```

---

## NS Record

NS اختصار:

**Name Server**

ويحدد الـ DNS Server المسؤول عن Domain معين.

---

## MX Record

MX اختصار:

**Mail Exchange**

ويحدد الـ Mail Server المسؤول عن استقبال Email الخاص بالـ Domain.

---

## PTR Record

يستخدم في:

**Reverse DNS Lookup**

أي تحويل:

```
IP Address → Domain Name
```

بينما الـ Forward Lookup يكون:

```
Domain Name → IP Address
```

---

# 15. Forward Lookup vs Reverse Lookup

### Forward Lookup

```
Name
 ↓
IP
```

مثلاً:

```
www.google.com
       ↓
IP Address
```

### Reverse Lookup

```
IP
 ↓
Name
```

وهنا نستخدم غالبًا:

**PTR Record**

---

# 16. nslookup

من الأدوات المهمة لاختبار DNS:

```
nslookup
```

مثلاً:

```
nslookup www.google.com
```

سيقوم الجهاز بعمل DNS Query ويعرض الـ IP Address الخاص بالموقع.

ويمكن أيضًا استخدامه في Reverse Lookup.

مثلاً:

```
nslookup 8.8.8.8
```

لمحاولة معرفة الـ hostname المرتبط بالـ IP.

### لماذا nslookup مهم؟

يمكن استخدامه في Troubleshooting.

إذا كان الجهاز لا يستطيع فتح Website، يمكنك اختبار:

```
nslookup www.google.com
```

إذا حصلت على Response، فهذا مؤشر أن DNS Resolution يعمل.

أما إذا ظهر Timeout أو مشكلة في Resolution، فقد تكون المشكلة مرتبطة بالـ DNS Configuration أو DNS Server.

---

# DHCP

# 17. ما هو DHCP؟

DHCP اختصار:

**Dynamic Host Configuration Protocol**

وظيفته الأساسية هي إعطاء الأجهزة Network Configuration بشكل Automatic.

بدل أن تدخل على كل جهاز وتكتب:

```
IP Address
Subnet Mask
Default Gateway
DNS Server
```

يدويًا، DHCP يقوم بتوزيع هذه المعلومات تلقائيًا.

---

# 18. ماذا يعطي DHCP للـ Client؟

DHCP يمكن أن يعطي الجهاز:

- IP Address
- Subnet Mask
- Default Gateway
- DNS Server
- Other Options

مثلاً:

```
IP Address:
192.168.1.21

Subnet Mask:
255.255.255.0

Default Gateway:
192.168.1.1

DNS:
192.168.1.1
```

---

# 19. DHCP Ports

DHCP يستخدم:

**UDP**

والـ Ports:

```
Server → UDP 67
Client → UDP 68
```

أي:

```
DHCP Server = 67
DHCP Client = 68
```

---

# 20. DHCP DORA Process

أهم جزء في DHCP هو عملية:

**DORA**

وهي اختصار:

```
D → Discover
O → Offer
R → Request
A → Acknowledgement
```

---

## Step 1 — DHCP Discover

الجهاز لا يمتلك IP Address حتى الآن.

فيقوم بإرسال:

**DHCP Discover**

وهي Broadcast.

يقول فيها تقريبًا:

> هل يوجد DHCP Server يستطيع إعطائي IP؟

بما أن الجهاز لا يمتلك IP:

```
Source IP:
0.0.0.0
```

والـ Destination يكون Broadcast:

```
255.255.255.255
```

والـ Destination MAC:

```
FF:FF:FF:FF:FF:FF
```

---

# 21. DHCP Offer

الـ DHCP Server يستقبل الـ Discover.

إذا كان لديه IP متاح، يرسل:

**DHCP Offer**

مثلاً:

```
I can give you:

192.168.1.21
```

ويحتوي الـ Offer أيضًا على معلومات مثل:

- Subnet Mask
- Default Gateway
- DNS Server
- Other DHCP Options

---

# 22. DHCP Request

الـ Client يقول للـ DHCP Server:

> Yes, I want this IP Address.

مثلاً:

```
I want:
192.168.1.21
```

ويتم إرسال الـ Request بحيث يتم إعلام الـ DHCP Servers الموجودة بأن هذا الـ Client اختار هذا الـ Offer.

---

# 23. DHCP ACK

بعد ذلك يقوم الـ DHCP Server بتأكيد العملية ويرسل:

**DHCP ACK**

وبالتالي يصبح الـ Client قادرًا على استخدام الـ IP Address الذي حصل عليه.

الشكل الكامل:

```
Client                     DHCP Server

   | ---- DHCP Discover ---> |
   | <----- DHCP Offer ----- |
   | ---- DHCP Request ----> |
   | <------ DHCP ACK ------ |
```

احفظها:

**DORA**

---

# 24. DHCP Pool

الـ DHCP Server لديه:

**DHCP Pool**

وهو الـ Range الذي يستطيع DHCP توزيع IP Addresses منه.

مثلاً:

```
192.168.1.1 → 192.168.1.200
```

وقد يتم عمل Exclusion لبعض الـ Addresses.

مثلاً:

```
192.168.1.1 → Reserved
192.168.1.2 → Reserved
...
192.168.1.20 → Reserved
```

وبالتالي يبدأ DHCP في التوزيع من:

```
192.168.1.21
```

كما يحتفظ DHCP بمعلومات الـ Clients والـ IPs التي تم توزيعها في **Binding Table**.

---

# 25. ماذا يحدث إذا لم يوجد DHCP Server؟

إذا كان جهاز Windows مضبوطًا على DHCP لكنه لم يجد DHCP Server، يمكنه أن يقوم بتعيين IP لنفسه من Range خاص يسمى:

**APIPA**

وهو:

```
169.254.0.0/16
```

أي أن الجهاز يمكن أن يحصل على IP مثل:

```
169.254.x.x
```

---

# 26. هل APIPA يمكنه الوصول إلى الإنترنت؟

لا.

الـ APIPA Address:

**Non-Routable**

ولا يمكن الاعتماد عليه للتواصل مع شبكات خارجية.

يمكن أن يسمح بتواصل محدود بين أجهزة موجودة في نفس الـ Local Network إذا كانت تستخدم APIPA أيضًا، لكنه لا يعتبر بديلًا طبيعيًا عن DHCP.

لذلك:

```
169.254.x.x
       ↓
DHCP Problem likely
```

إذا وجدت جهاز Windows أخذ IP من 169.254.x.x، فهذه علامة قوية على أن الجهاز لم يحصل على IP من DHCP.

---

# HTTP

# 27. ما هو HTTP؟

HTTP:

**HyperText Transfer Protocol**

وهو البروتوكول الأساسي للتواصل بين:

**Web Client ↔ Web Server**

ويعمل باستخدام TCP في النموذج الذي تتناوله المحاضرة.

الـ HTTP يستخدم:

**Port 80**

بينما HTTPS يستخدم:

**Port 443**

---

# 28. كيف تفتح Website؟

لنفترض أنك كتبت:

```
https://www.cisco.com/index.html
```

هناك عدة خطوات.

### Step 1

الـ Browser يقرأ الـ URL.

### Step 2

الجهاز يحتاج معرفة IP الخاص بـ:

```
www.cisco.com
```

فيستخدم DNS.

### Step 3

بعد الحصول على الـ IP، يستطيع الجهاز إرسال الـ HTTP/HTTPS Request إلى الـ Server.

### Step 4

الـ Browser يرسل:

**GET Request**

ليطلب الصفحة.

### Step 5

الـ Server يرسل:

**HTTP Response**

---

# 29. HTTP GET

GET تستخدم لطلب Resource من الـ Server.

مثلاً:

```
GET /index.html
```

أي:

> أعطني صفحة index.html.

إذا كانت الصفحة موجودة، يرسل الـ Server Response.

---

# 30. HTTP Status Code — 200 OK

إذا نجح الـ Request وكانت الصفحة موجودة، يمكن أن يرد الـ Server:

```
200 OK
```

ثم يرسل الـ HTML الخاص بالصفحة.

الـ Browser يأخذ الـ HTML ويقوم بعرضه بالشكل الذي نراه على الشاشة.

---

# 31. HTTP Methods

من أهم الـ HTTP Methods:

## GET

للحصول على Resource.

```
GET
```

---

## POST

لإرسال Data إلى Server لإنشاء أو تنفيذ عملية معينة.

مثلاً عندما تكتب Comment وتقوم بإرساله.

```
POST
```

---

## PUT

يستخدم لإرسال/تحديث Resource بشكل كامل وفق دلالة الـ API.

مثلاً يمكن استخدامه في Upload أو Update حسب تصميم الـ Application.

---

## DELETE

لحذف Resource.

```
DELETE
```

---

# 32. HTTP vs HTTPS

الفرق الأساسي:

### HTTP

```
Port 80
Data غير مشفرة
```

### HTTPS

```
Port 443
Data مشفرة
```

فعندما تستخدم HTTPS، الشخص الذي يقوم بالتقاط الـ Traffic لن يستطيع ببساطة قراءة محتوى الـ HTTP Request/Response لأنه مشفر.

---

# Email Protocols

# 33. كيف تعمل عملية إرسال Email؟

لدينا عادة 3 بروتوكولات مهمة:

- SMTP
- POP3
- IMAP

---

# 34. SMTP

SMTP اختصار:

**Simple Mail Transfer Protocol**

وهو البروتوكول المستخدم في:

**Sending Email**

مثلاً:

```
Sarah → Gmail Server → Yahoo Mail Server
```

إرسال الرسالة من Mail Server إلى Mail Server يتم باستخدام SMTP.

الـ SMTP يستخدم تقليديًا:

**Port 25**

---

# 35. POP3

POP3 يستخدم في:

**Receiving Email**

والفكرة الأساسية فيه أن الـ Email يتم تنزيله من الـ Mail Server إلى الـ Client، وفي السيناريو التقليدي يمكن أن تتم إزالة النسخة من الـ Server حسب إعدادات العميل.

POP3 يستخدم:

**Port 110**

---

# 36. IMAP

IMAP أيضًا يستخدم لاستقبال Email.

لكن الفرق المهم:

**IMAP يحافظ على نسخة من الرسائل على الـ Server** ويقوم بمزامنة الرسائل وحالتها مع الـ Client.

لذلك يمكنك الوصول إلى نفس الرسائل من أكثر من جهاز.

---

# 37. POP3 vs IMAP

|POP3|IMAP|
|---|---|
|ينزل الرسائل إلى الجهاز|يحتفظ بالرسائل على Server|
|مناسب للاستخدام من جهاز واحد تقليديًا|ممتاز لأكثر من جهاز|
|إدارة الرسائل تكون محليًا بدرجة أكبر|المزامنة تتم مع Server|
|Port 110|Port 143|

---

# File Transfer Protocols

# 38. FTP

FTP اختصار:

**File Transfer Protocol**

ويستخدم في:

- Upload
- Download
- File Transfer

FTP يعمل باستخدام:

**TCP**

والـ Ports التقليدية:

```
TCP 21 → Control Connection
TCP 20 → Data Connection
```

---

# 39. FTP Control و Data

FTP يستخدم اتصالين في الوضع التقليدي:

### Port 21

يستخدم في:

**Control Connection**

أي إنشاء الـ Session وإرسال الـ Control Commands.

### Port 20

يستخدم تقليديًا في:

**Data Connection**

لنقل الـ Files/Data في Active FTP.

---

# 40. FTP Authentication

FTP يمكن أن يستخدم Authentication.

أي يجب أن يمتلك المستخدم:

```
Username
Password
```

حتى يستطيع الدخول إلى الـ FTP Server وتنفيذ العمليات المسموحة له.

---

# 41. TFTP

TFTP اختصار:

**Trivial File Transfer Protocol**

وهو أبسط من FTP.

يعمل باستخدام:

**UDP**

ويستخدم:

**UDP Port 69**

ومن أهم خصائصه أنه لا يوفر Authentication مثل FTP.

لذلك يكون أخف وأبسط، لكنه لا يقدم نفس مستوى الـ Reliability والأمان الموجود في FTP/SFTP.

---

# 42. FTP vs TFTP

|FTP|TFTP|
|---|---|
|TCP|UDP|
|Reliable|أقل Reliability|
|Authentication متاح|لا يدعم Authentication بالطريقة الموجودة في FTP|
|أكثر Features|أبسط|
|أبطأ نسبيًا|أخف وأسرع|
|مناسب لنقل الملفات بشكل موثوق|مناسب للعمليات البسيطة مثل بعض عمليات نقل ملفات الشبكات|

---

# 43. SFTP

SFTP اختصار:

**SSH File Transfer Protocol**

وهو File Transfer Protocol آمن يعمل فوق:

**SSH**

ويتميز عن FTP بأنه يوفر:

### Authentication

التأكد من هوية المستخدم.

### Confidentiality

تشفير الـ Data أثناء النقل.

وبالتالي إذا قام شخص بعمل Packet Capture للـ Traffic، فلن يستطيع ببساطة قراءة الـ Data المنقولة لأنها مشفرة.

SFTP يستخدم عادة:

**TCP Port 22**

لأنه يعمل من خلال SSH.

---

# 44. لماذا SFTP أفضل من FTP؟

لأن FTP التقليدي لا يوفر نفس مستوى الحماية والتشفير الموجود في SFTP.

SFTP يوفر:

```
Authentication
+
Encryption
+
Confidentiality
```

كما أنه يستخدم Connection واحدة عبر SSH، مما يجعله أبسط من ناحية الـ Firewall مقارنة بالـ FTP التقليدي الذي يستخدم أكثر من Connection/Port حسب نمط التشغيل.

---

# 45. لماذا FTP يمكن أن يسبب مشاكل مع Firewall؟

FTP التقليدي يستخدم أكثر من Connection.

وهذا يجعل التعامل معه أكثر تعقيدًا بالنسبة للـ Firewall.

فقد يحتاج الـ Firewall إلى السماح بالـ Control Connection والـ Data Connection، حسب نمط FTP المستخدم.

أما SFTP فيعمل من خلال:

```
TCP 22
```

مما يجعله أبسط في هذه الناحية.

---

# SMB / Samba

# 46. ما هو SMB؟

SMB اختصار:

**Server Message Block**

وهو Protocol يستخدم في:

**File and Resource Sharing**

خصوصًا في Windows Networks.

مثلاً يمكن أن يكون لديك:

```
PC A
   |
   | Shared Folder
   |
PC B
```

ويستطيع PC B الوصول إلى الملفات الموجودة في الـ Shared Folder إذا كان لديه الصلاحيات المطلوبة.

---

# 47. Samba

**Samba** هو Software/Implementation يسمح للأنظمة مثل Linux بالتعامل مع SMB ومشاركة الملفات والطابعات مع Windows Networks.

فيمكن استخدام SMB/Samba في:

- File Sharing
- Folder Sharing
- Printer Sharing
- Accessing Network Resources

---

# 48. الفرق بين FTP و SMB

### FTP

غالبًا:

```
Client ↔ FTP Server
```

ويستخدم لنقل الملفات بين Client وServer.

### SMB

يستخدم بشكل شائع في:

```
Computer ↔ Computer
```

أو:

```
Client ↔ File Server
```

لمشاركة الملفات والـ Folders والـ Resources داخل الشبكة.

---

# Client-Server vs Peer-to-Peer

# 49. Client-Server Network

في الـ Client-Server Model يوجد:

### Server

يقدم Service.

### Client

يطلب Service من الـ Server.

مثلاً:

```
Client
   |
   | Request
   ↓
Server
   |
   | Response
   ↓
Client
```

الـ Client هو الذي يبدأ الاتصال غالبًا ويطلب الخدمة، والـ Server هو الذي يقدمها.

---

# 50. أمثلة على Servers

يمكن أن يكون الـ Server:

- Web Server
- DNS Server
- DHCP Server
- Mail Server
- File Server
- Voice Server

---

# 51. Peer-to-Peer

في الـ **Peer-to-Peer Network** لا يوجد بالضرورة Server مركزي مخصص.

كل Device يمكن أن يعمل كـ:

**Client + Server**

في نفس الوقت.

يعني الجهاز يمكن أن:

- يطلب Service من جهاز آخر.
- ويقدم Service لجهاز آخر.

---

# 52. أمثلة على Peer-to-Peer

من الأمثلة المذكورة:

- BitTorrent
- Direct Connect
- eDonkey
- FreeNet

مثلاً في BitTorrent، الـ File قد يتم تحميله من عدة أجهزة أخرى بدل الاعتماد على Server واحد فقط.

---

# 53. مشكلة الـ Security في Peer-to-Peer

لأن الـ Devices يمكن أن تعمل كـ Clients وServers، يجب الانتباه إلى الـ Security.

إذا كان جهاز داخل الشبكة يقدم Service بدون Security مناسبة، يمكن لمستخدم آخر استغلال الـ Open Ports أو الـ Services الموجودة عليه.

لذلك يجب:

- تأمين الـ Services.
- تحديد الـ Users المسموح لهم بالوصول.
- عدم تشغيل Services غير ضرورية.
- استخدام Authentication.
- تطبيق Firewall Rules مناسبة.

---

# أهم الـ Ports في المحاضرة

|Protocol|Port|Transport|
|---|---|---|
|DNS|53|UDP / TCP|
|DHCP Server|67|UDP|
|DHCP Client|68|UDP|
|HTTP|80|TCP|
|HTTPS|443|TCP|
|SMTP|25|TCP|
|POP3|110|TCP|
|IMAP|143|TCP|
|FTP Control|21|TCP|
|FTP Data|20|TCP|
|TFTP|69|UDP|
|SSH / SFTP|22|TCP|

---

# الخلاصة الكبيرة للمحاضرة

احفظ الصورة دي لأنها بتجمع معظم المحاضرة:

```
                    Application Layer
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
       DNS                DHCP               HTTP
        │                  │                  │
   Name → IP          Give IP Config       Web Browsing
        │                  │                  │
      Port 53          Ports 67/68        Port 80/443


                    Email
                      │
          ┌───────────┼───────────┐
          │           │           │
        SMTP         POP3        IMAP
          │           │           │
        Send        Receive      Receive
        25           110          143


                  File Transfer
                       │
           ┌───────────┼───────────┐
           │           │           │
          FTP         TFTP        SFTP
           │           │           │
          TCP         UDP         SSH
         20/21         69          22


                  File Sharing
                       │
                      SMB
                       │
                    Samba
```

## أهم أفكار المحاضرة التي لازم تكون فاهمها

**Application Layer**  
هي حلقة الوصل بين الـ User/Applications والـ Network.

**Presentation Layer**  
تهتم بـ:

```
Formatting
Compression
Encryption
```

**Session Layer**  
تهتم بـ:

```
Establishment
Maintenance
Termination
```

**DNS**  
يحول:

```
Domain Name → IP Address
```

**DHCP**  
يوزع:

```
IP
Subnet Mask
Gateway
DNS
```

والـ Process الأساسية:

```
Discover
Offer
Request
ACK
```

**HTTP**  
للـ Web Browsing.

**HTTPS**  
HTTP + Encryption.

**SMTP**  
إرسال Email.

**POP3 / IMAP**  
استقبال Email.

**FTP**  
File Transfer باستخدام TCP.

**TFTP**  
File Transfer بسيط باستخدام UDP.

**SFTP**  
Secure File Transfer باستخدام SSH.

**SMB/Samba**  
File/Resource Sharing داخل الشبكات.

**Client-Server**  
Client يطلب، Server يقدم.

**Peer-to-Peer**  
الجهاز يمكن أن يكون Client وServer في نفس الوقت