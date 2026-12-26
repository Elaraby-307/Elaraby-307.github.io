---
order: 32
---




# Chapter 6 — Network Address Translation (NAT)

## 1. Introduction to NAT

قبل ما نفهم NAT، لازم نفهم المشكلة اللي خلتنا نحتاجه.

الـ **IPv4 Address** حجمه 32 bits، وبالتالي عدد الـ IPv4 addresses محدود.

مع زيادة عدد الأجهزة المتصلة بالـ Internet، بدأ يحصل **IPv4 Address Exhaustion**، يعني عدد الـ Public IPv4 addresses المتاحة أصبح غير كافي لكل الأجهزة.

عشان كده ظهر مفهوم **Private IP Addresses** و **NAT**.

---

# 2. Private IPv4 Addresses

الـ Private IP addresses هي عناوين مخصصة للاستخدام داخل الشبكات الداخلية، ومش بتكون قابلة للـ routing بشكل مباشر على Internet.

الـ Private IPv4 ranges هي:

### Class A

```
10.0.0.0/8
```

من:

```
10.0.0.0
إلى
10.255.255.255
```

### Class B

```
172.16.0.0/12
```

من:

```
172.16.0.0
إلى
172.31.255.255
```

### Class C

```
192.168.0.0/16
```

من:

```
192.168.0.0
إلى
192.168.255.255
```

مثلاً ممكن يكون عندي جهاز:

```
192.168.1.10
```

وجهاز تاني في شبكة مختلفة عنده برضه:

```
192.168.1.10
```

وده عادي لأنهم في شبكات Private مختلفة.

لكن الـ **Public IP** لازم يكون globally unique عشان الأجهزة على Internet تقدر تحدد الجهاز المقصود.

---

# 3. What is NAT?

**NAT = Network Address Translation**

وهو mechanism بيقوم بتغيير الـ IP address الموجود في الـ packets أثناء انتقالها بين الشبكة الداخلية والـ Internet.

بمعنى أبسط:

عندي أجهزة داخلية عندها:

```
192.168.1.10
192.168.1.11
192.168.1.12
```

ودي Private IPs.

لما الأجهزة دي تتصل بالـ Internet، الـ NAT ممكن يحول الـ Private IP إلى Public IP.

مثلاً:

```
192.168.1.10
      ↓ NAT
209.165.200.229
```

وبالتالي الـ Internet يشوف الـ Public IP بدل الـ Private IP.

---

# 4. Where is NAT configured?

غالبًا بنعمل NAT على الـ **Gateway Router** أو الـ **Firewall** اللي بيوصل الـ Internal Network بالـ ISP/Internet.

مثلاً:

```
PC
 |
 | Private IP
 |
Router
 |
 | Public IP
 |
Internet
```

الـ Router هنا هو المكان اللي بيعمل NAT.

---

# 5. NAT Terminology

في NAT فيه أربع مصطلحات مهمين جدًا:

## Inside Local

هو الـ Private IP address بتاع الجهاز الداخلي.

مثلاً:

```
192.168.10.10
```

---

## Inside Global

هو الـ Public IP اللي بيمثل الجهاز الداخلي بالنسبة للـ Internet.

مثلاً:

```
209.165.200.229
```

يعني:

```
Inside Local       Inside Global
192.168.10.10  →   209.165.200.229
```

---

## Outside Global

هو الـ Public IP الحقيقي للجهاز الموجود خارج الشبكة.

مثلاً Web Server على Internet:

```
209.165.201.5
```

ده الـ Outside Global address.

---

## Outside Local

هو عنوان الـ Outside device كما يظهر من منظور الشبكة الداخلية.

في حالات كتير بيكون نفس الـ Outside Global address، لكن المصطلحين بيوصفوا العنوان من منظور NAT مختلف.

---

# 6. NAT Translation Table

الـ Router بيحتفظ بجدول اسمه:

**NAT Translation Table**

مثلاً:

```
Inside Local       Inside Global       Outside Global
192.168.10.10  →   209.165.200.229  →  209.165.201.5
```

الـ Router بيستخدم الجدول ده عشان يعرف:

> لما packet تيجي من الـ Internet إلى `209.165.200.229`، هي في الأصل رايحة لمين؟

---

# 7. Types of NAT

عندنا 3 أنواع أساسية:

1. **Static NAT**
2. **Dynamic NAT**
3. **PAT (NAT Overload)**

---

# 8. Static NAT

في **Static NAT** بنعمل mapping ثابت بين Private IP و Public IP.

يعني:

```
Private IP          Public IP
192.168.10.10   ↔   209.165.200.226
```

دايمًا:

```
192.168.10.10 → 209.165.200.226
```

والعكس:

```
209.165.200.226 → 192.168.10.10
```

---

## Why do we use Static NAT?

غالبًا بنستخدمه مع الأجهزة اللي محتاجين الناس من خارج الشبكة توصل لها.

مثلاً:

- Web Server
- Mail Server
- FTP Server
- Camera
- Internal Server

مثلاً عندي Web Server:

```
Private IP:
172.16.16.1
```

وعايزه يكون accessible من Internet باستخدام:

```
64.105.1.10
```

نعمل:

```
172.16.16.1 ↔ 64.105.1.10
```

---

# 9. Cisco Static NAT Configuration

أولًا نعمل الـ mapping:

```
ip nat inside source static 172.16.16.1 64.105.1.10
```

معنى الأمر:

```
Inside source
```

يعني إحنا بنعمل translation للـ source الموجود داخل الشبكة.

```
172.16.16.1
```

هيتحول إلى:

```
64.105.1.10
```

---

## تحديد Inside و Outside

لازم نحدد للـ Router أي Interface تعتبر Inside وأي Interface تعتبر Outside.

على الـ Inside Interface:

```
interface g0/0
 ip nat inside
```

وعلى الـ Outside Interface:

```
interface s0/0/0
 ip nat outside
```

بالتالي:

```
LAN
 |
 | ip nat inside
 |
Router
 |
 | ip nat outside
 |
Internet
```

---

# 10. Dynamic NAT

في **Dynamic NAT** مش بنعمل mapping ثابت لكل جهاز.

بدل كده بنعمل:

- ACL تحدد الأجهزة المسموح لها باستخدام NAT.
- NAT Pool تحتوي على Public IP addresses.

مثلاً عندي:

```
Public IP Pool:

209.165.200.229
209.165.200.230
```

وعندي أجهزة داخلية:

```
192.168.10.10
192.168.10.11
192.168.10.12
```

الـ Router ممكن يعمل:

```
192.168.10.10 → 209.165.200.229

192.168.10.11 → 209.165.200.230
```

لكن الجهاز الثالث مش هيلاقي Public IP متاح في الـ pool.

---

# 11. Creating a NAT Pool

مثلاً:

```
ip nat pool FPOOL 209.165.200.229 209.165.200.230 netmask 255.255.255.252
```

ده معناه إن عندي NAT Pool اسمها:

```
FPOOL
```

والـ Public IP range هو:

```
209.165.200.229 → 209.165.200.230
```

والـ subnet mask:

```
255.255.255.252
```

يعني `/30`.

الـ `/30` فيها:

```
209.165.200.228 = Network
209.165.200.229 = Usable
209.165.200.230 = Usable
209.165.200.231 = Broadcast
```

إذن عندي **2 usable Public IPs**.

---

# 12. Creating the ACL

لازم نحدد الأجهزة الداخلية اللي مسموح لها تستخدم الـ NAT.

مثلاً:

```
access-list 1 permit 192.168.10.0 0.0.0.255
```

لاحظ إننا هنا بنستخدم **Wildcard Mask** مش Subnet Mask.

الـ ACL دي معناها:

> اسمح لكل الأجهزة الموجودة في `192.168.10.0/24`.

---

# 13. Connecting ACL with NAT Pool

بعد كده:

```
ip nat inside source list 1 pool FPOOL
```

الأمر ده معناه:

```
list 1
```

استخدم ACL رقم 1 لتحديد الـ inside source addresses.

و:

```
pool FPOOL
```

استخدم الـ Public IP addresses الموجودة في NAT Pool اسمها FPOOL.

يعني:

```
Private Hosts
     ↓
 ACL 1
     ↓
NAT Pool FPOOL
     ↓
Public IP
```

---

# 14. Important Difference: Dynamic NAT vs PAT

في Dynamic NAT العادي:

```
Private IP → Public IP
```

كل جهاز بياخد Public IP مستقل طالما فيه IP متاح.

مثلاً:

```
192.168.1.10 → 209.165.200.229
192.168.1.11 → 209.165.200.230
```

لو الـ Pool فيه Public IPs عددها 2 فقط، أقصى عدد من الـ inside hosts اللي يقدروا يحصلوا على translations في نفس الوقت هو 2.

لكن **PAT** مختلف.

---

# 15. PAT — Port Address Translation

PAT اسمه كمان:

**NAT Overload**

وده أشهر نوع من NAT في الشبكات.

فكرته إن **عدد كبير جدًا من الأجهزة الداخلية ممكن يشتركوا في Public IP واحد**.

مثلاً:

```
192.168.1.10
192.168.1.11
192.168.1.12
        |
        ↓
      Router
        |
        ↓
209.165.200.229
```

كل الأجهزة دي ممكن تظهر على Internet باستخدام:

```
209.165.200.229
```

إزاي الـ Router يفرق بينهم؟

باستخدام **Port Numbers**.

---

# 16. How does PAT distinguish connections?

مثلاً جهاز:

```
192.168.1.10
```

عمل connection باستخدام:

```
Source Port = 5000
```

والجهاز:

```
192.168.1.11
```

عمل connection باستخدام:

```
Source Port = 5001
```

الـ Router ممكن يعمل:

```
192.168.1.10:5000
        ↓
209.165.200.229:30001
```

والجهاز الثاني:

```
192.168.1.11:5001
        ↓
209.165.200.229:30002
```

الاتنين عندهم نفس Public IP:

```
209.165.200.229
```

لكن الـ Ports مختلفة.

وبالتالي الـ Router يعرف الـ response يرجع لأي جهاز داخلي.

---

# 17. PAT using Interface IP

من أشهر أوامر PAT:

```
ip nat inside source list 1 interface serial 0/0/1 overload
```

معناه:

- `list 1` → ACL التي تحدد الـ inside hosts.
- `interface serial 0/0/1` → استخدم IP الخاص بالـ interface كـ Public IP.
- `overload` → فعّل PAT.

يعني كل الأجهزة الداخلية ممكن تشارك الـ IP الموجود على:

```
Serial 0/0/1
```

---

# 18. PAT using a Pool

ممكن كمان نستخدم PAT مع Pool:

```
ip nat pool POOL1 209.165.200.229 209.165.200.230 netmask 255.255.255.252
```

ثم:

```
access-list 1 permit 192.168.10.0 0.0.0.255
```

ثم:

```
ip nat inside source list 1 pool POOL1 overload
```

الفرق هنا إن وجود:

```
overload
```

هو اللي بيخلي أكثر من Inside host يقدروا يشتركوا في Public IP باستخدام الـ Ports.

---

# 19. Why does PAT use Ports?

لأن الـ IP address لوحده مش كفاية عشان نميز connections المختلفة.

الـ PAT بيستخدم:

```
IP Address + Port Number
```

مثلاً:

```
209.165.200.229:30001
209.165.200.229:30002
209.165.200.229:30003
```

كل واحدة ممكن تمثل connection مختلفة.

الـ Port field حجمه **16 bits**، وبالتالي نطاقه من:

```
0 → 65535
```

لكن ده لا يعني إن جهاز واحد يقدر يضمن عددًا ثابتًا من الـ connections مساويًا لهذا الرقم؛ الاستخدام الفعلي يعتمد على الـ protocol والـ destinations والـ timers وطريقة تخصيص الـ ports.

---

# 20. What about ICMP?

هنا ممكن نسأل:

> لو PAT بيعتمد على Port Number، إزاي NAT يتعامل مع ICMP وهو مفيهوش TCP/UDP ports؟

السبب إن:

**ICMP ليس Transport Layer protocol.**

هو جزء من Network Layer مع IP.

TCP و UDP عندهم:

```
Source Port
Destination Port
```

لكن ICMP مفيهوش ports.

مثلاً:

```
TCP → Protocol 6
UDP → Protocol 17
ICMP → Protocol 1
```

---

## ICMP Echo

في `ping` بنستخدم:

```
ICMP Echo Request
ICMP Echo Reply
```

والـ ICMP Echo messages تحتوي على:

```
Identifier
Sequence Number
```

والـ NAT implementations ممكن تستخدم الـ ICMP Identifier لتتبع الـ Echo flows.

لكن مهم تعرف إن مش كل أنواع ICMP عندها نفس الـ Identifier fields، وطريقة الترجمة بتعتمد على نوع رسالة ICMP والـ NAT implementation.

---

# 21. Advantages of NAT

## 1. Conserves Public IPv4 Addresses

دي أهم ميزة.

بدل ما كل جهاز يحتاج Public IP:

```
100 devices
=
100 Public IPs
```

ممكن باستخدام PAT:

```
100 devices
        ↓
   1 Public IP
```

---

## 2. Allows Private IP Addressing

نقدر نستخدم:

```
192.168.x.x
10.x.x.x
172.16.x.x – 172.31.x.x
```

داخل الشبكة.

---

## 3. Hides Internal Addressing

الـ external devices غالبًا مش بتشوف الـ Private IP الحقيقي للأجهزة الداخلية.

لكن لازم ناخد بالنا:

> NAT مش Firewall ومش Security mechanism كامل.

هو ممكن يخفي الـ internal addressing، لكن ماينفعش نعتمد عليه وحده كوسيلة حماية.

---

# 22. Disadvantages of NAT

## 1. Breaks End-to-End Connectivity

NAT بيغير الـ addresses أثناء مرور الـ packets.

وده ممكن يعقد فكرة الـ end-to-end communication.

---

## 2. Complicates Troubleshooting

لما تكون عندك:

```
192.168.1.10
        ↓
NAT
        ↓
209.165.200.229
```

بيبقى لازم تعرف الـ translation اللي حصل عشان تتتبع الـ connection.

---

## 3. Can Complicate VPNs

بعض أنواع الـ VPNs بتعتمد على الـ IP addresses الموجودة داخل الـ packets.

وجود NAT ممكن يعمل مشاكل في بعض السيناريوهات.

عشان كده فيه تقنيات زي:

**NAT Traversal (NAT-T)**

---

## 4. Can Break Some Protocols

بعض الـ protocols بتحط IP addresses أو Port Numbers داخل الـ payload نفسه.

NAT ممكن يحتاج يكون aware من البروتوكول عشان يقدر يتعامل مع الحالة دي بشكل صحيح.

---

# 23. Static NAT vs Dynamic NAT vs PAT

|Type|Mapping|الاستخدام|
|---|---|---|
|Static NAT|One-to-One|Servers / inbound access|
|Dynamic NAT|One-to-One temporarily|مجموعة Public IPs|
|PAT|Many-to-One|أغلب أجهزة الشبكة للـ Internet|

### Static NAT

```
192.168.1.10
      ↓
209.165.200.226
```

Mapping ثابت.

### Dynamic NAT

```
192.168.1.10 → Public IP 1
192.168.1.11 → Public IP 2
```

Mapping مؤقت من Pool.

### PAT

```
192.168.1.10 ─┐
192.168.1.11 ─┼──→ 209.165.200.229
192.168.1.12 ─┘
```

كلهم يشتركوا في نفس Public IP باستخدام Port Numbers.

---

# 24. Important Cisco NAT Commands

## Show NAT Translations

```
show ip nat translations
```

يعرض الـ active NAT translations.

مثلاً:

```
Pro  Inside global       Inside local
tcp  209.165.200.229     192.168.10.10
```

---

## Detailed NAT Translations

```
show ip nat translations verbose
```

يعرض معلومات أكثر عن الـ translations، إذا كان الـ IOS/Platform بيدعم الأمر.

---

## NAT Statistics

```
show ip nat statistics
```

يعرض معلومات عن:

- عدد الـ translations
- الـ NAT interfaces
- Hits
- Misses
- Pool information
- استخدام الـ NAT

---

## Show NAT Configuration

```
show running-config | include ip nat
```

مفيد جدًا عشان تعرف أوامر NAT الموجودة في الـ running configuration.

مثلاً:

```
ip nat pool FPOOL ...
ip nat inside source list 1 pool FPOOL
```

---

# 25. Clearing NAT Translations

لو عايز تمسح الـ dynamic NAT translations:

```
clear ip nat translation *
```

وده بيمسح الـ dynamic entries.

مهم تفرق بين:

```
NAT Configuration
```

و:

```
NAT Translation Table
```

الأول هو configuration أنت كتبته.

والثاني هو الـ active mappings اللي الـ Router أنشأها أثناء الـ traffic.

---

# 26. NAT Pool and ACL

مثال كامل على Dynamic NAT:

```
ip nat pool FPOOL 209.165.200.229 209.165.200.230 netmask 255.255.255.252

access-list 1 permit 192.168.10.0 0.0.0.255

ip nat inside source list 1 pool FPOOL
```

ثم على الـ interfaces:

```
interface g0/0
 ip nat inside
```

```
interface s0/0/0
 ip nat outside
```

الـ flow هيكون:

```
192.168.10.10
       ↓
    ACL 1
       ↓
   NAT Pool
       ↓
209.165.200.229
       ↓
   Internet
```

---

# 27. Dynamic NAT Limitation

لو عندنا:

```
NAT Pool:

209.165.200.229
209.165.200.230
```

وعندنا 3 أجهزة:

```
192.168.10.10
192.168.10.11
192.168.10.12
```

ممكن يحصل:

```
192.168.10.10 → 209.165.200.229

192.168.10.11 → 209.165.200.230

192.168.10.12 → No available Public IP
```

الجهاز الثالث مش هيقدر يحصل على Dynamic NAT translation طالما كل الـ Public IPs في الـ pool مستخدمة.

وده أحد أهم الفروق بين Dynamic NAT و PAT.

---

# 28. Dynamic NAT vs PAT — Important

### Dynamic NAT

```
Private Host
     ↓
One Public IP
```

كل Inside host يحتاج Public IP مستقل أثناء وجود الـ translation.

---

### PAT

```
Private Host 1 ─┐
Private Host 2 ─┼──→ One Public IP
Private Host 3 ─┘
```

الـ Router يفرق بينهم باستخدام الـ Port Numbers.

عشان كده PAT هو الحل الأشهر لخروج عدد كبير من الأجهزة للـ Internet.

---

# 29. Why NAT Was Needed with IPv4

المشكلة الأساسية:

```
IPv4 = 32 bits
```

عدد الـ addresses محدود.

فبدل ما كل جهاز داخل الشبكة يحتاج Public IPv4:

```
PC1 → Public IP
PC2 → Public IP
PC3 → Public IP
...
```

نستخدم:

```
Private IPs
     +
NAT/PAT
     ↓
Public IPv4
```

وده ساعد بشكل كبير في إطالة عمر IPv4.

---

# 30. NAT and IPv6

مع IPv6 عندنا Address Space ضخم جدًا.

IPv6 address حجمه:

```
128 bits
```

وده أكبر بكثير من IPv4.

لذلك IPv6 لم يتم تصميمه بحيث يحتاج NAT من أجل توفير الـ addresses.

الفكرة الأساسية في IPv6 هي الحفاظ على **End-to-End Connectivity** قدر الإمكان.

---

# 31. IPv6 Unique Local Addresses

في IPv6 يوجد نوع من العناوين للاستخدام المحلي اسمه:

**ULA = Unique Local Address**

والـ range هو:

```
fc00::/7
```

وفي الاستخدام العملي العناوين غالبًا تكون من:

```
fd00::/8
```

وهي تشبه من ناحية الغرض فكرة الـ Private IPv4 addresses، لكن مش identical لها.

---

# 32. NAT64

مع انتقال الشبكات من IPv4 إلى IPv6 ممكن يحصل عندنا:

```
IPv6-only Client
        |
        |
     NAT64
        |
        |
IPv4 Server
```

**NAT64** هي تقنية تسمح لأجهزة IPv6-only بالتواصل مع أجهزة أو خدمات IPv4-only.

وده مفيد جدًا أثناء مراحل **IPv4 → IPv6 Migration**.

---

# 33. Important Exam Points

احفظ النقاط دي كويس:

### Private IPv4 Ranges

```
10.0.0.0/8
172.16.0.0/12
192.168.0.0/16
```

### NAT Types

```
Static NAT
Dynamic NAT
PAT / NAT Overload
```

### Static NAT

```
One-to-One
```

Mapping ثابت.

### Dynamic NAT

```
One-to-One
```

لكن الـ Public IP بيتاخد dynamically من Pool.

### PAT

```
Many-to-One
```

ويستخدم Port Numbers لتمييز الـ connections.

### Inside Local

```
Private IP of inside host
```

### Inside Global

```
Public IP representing inside host
```

### Outside Global

```
Globally routable address of outside host
```

### NAT Interfaces

```
ip nat inside
```

و:

```
ip nat outside
```

### Dynamic NAT

```
ip nat pool ...
access-list ...
ip nat inside source list ... pool ...
```

### PAT

```
ip nat inside source list 1 interface serial 0/0/1 overload
```

### NAT Verification

```
show ip nat translations
show ip nat translations verbose
show ip nat statistics
show running-config | include ip nat
```

### Clear Dynamic Translations

```
clear ip nat translation *
```

---

# الخلاصة

الفكرة الأساسية للـ NAT كلها إن عندنا **Private IP addresses داخل الشبكة** وعايزين الأجهزة تتعامل مع الـ Internet باستخدام **Public IP addresses**.

عندنا:

```
Static NAT
```

لما نحتاج **One Private IP ↔ One Public IP** بشكل ثابت، وغالبًا للـ Servers.

```
Dynamic NAT
```

لما يكون عندنا **Pool of Public IPs** والـ Router يوزعها على الـ Inside hosts بشكل مؤقت.

```
PAT
```

لما عايزين **عدد كبير من الأجهزة يشتركوا في Public IP واحد**، والـ Router يستخدم الـ Port Numbers عشان يميز الـ connections.

وأهم حاجة تفتكرها:

**NAT مش Firewall.**

هو أساسًا آلية **Address Translation**، وقد يخفي الـ internal addressing عن الخارج، لكنه لا يعتبر بديلًا عن الـ Firewall أو الـ Security Controls.