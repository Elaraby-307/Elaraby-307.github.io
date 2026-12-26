---
order: 31
---




# ACL – Access Control Lists

## 1. مقدمة عن الـ ACL

الـ **Access Control List (ACL)** هي مجموعة من الـ Rules نستخدمها للتحكم في الـ Traffic، بحيث نحدد:

- من يُسمح له بالمرور `permit`
- من يتم منعه `deny`
- وما هي خصائص الـ Traffic التي نريد مطابقتها.

قبل أن تبدأ في كتابة الـ ACL، الأفضل أن تحدد الـ Rules أولًا وتكتبها في **Text Editor**، ثم تنفذها على الـ Router.

الخطوات العامة:

1. تحديد نوع الـ ACL:
    - Standard
    - Extended
    - Established
2. تحديد الـ Rules.
3. تحديد ترتيب الـ Rules.
4. كتابة الـ ACL.
5. تطبيقها على الـ Interface أو الـ VTY.
6. اختبارها باستخدام `ping`, `telnet`, `FTP` وغيرها.
7. مراجعة الـ counters والـ matches.

---

# 2. أنواع الـ ACL

لدينا في المحاضرة ثلاثة أنواع أساسية:

### Standard ACL

تتحكم بشكل أساسي باستخدام:

**Source IP Address**

أي أنها تسأل:

> مين هو الـ Source اللي بيحاول يعدي؟

---

### Extended ACL

تستطيع فحص تفاصيل أكثر مثل:

- Protocol
- Source IP
- Source Port
- Destination IP
- Destination Port

وبالتالي تستطيع تحديد الـ Traffic بشكل أكثر دقة.

---

### Established ACL

تستخدم مع TCP للمساعدة في السماح بالـ **return traffic** الخاص بالـ Sessions التي تم فتحها من الاتجاه الآخر، باستخدام TCP flags.

---

# 3. Standard ACL – Numbered

في الـ Numbered Standard ACL نستخدم أرقامًا محددة.

الأرقام:

- `1 – 99` → Standard ACL
- `1300 – 1999` → Extended ACL

مثال:

```
access-list 10 permit 192.168.1.0 0.0.0.255
```

هنا:

- `10` → رقم الـ ACL
- `permit` → Action
- `192.168.1.0` → Source Network
- `0.0.0.255` → Wildcard Mask

---

# 4. الـ Wildcard Mask

الـ Wildcard Mask تستخدم لتحديد الـ IP addresses التي ستتم مطابقتها.

مثال:

### Network `/8`

```
10.0.0.0/8
```

Wildcard:

```
0.255.255.255
```

أي أن الـ ACL ستطابق الشبكة:

```
10.0.0.0 → 10.255.255.255
```

---

## السماح لـ Host واحد

إذا أردت تحديد جهاز واحد فقط، يمكنك استخدام:

```
host 192.168.0.1
```

أو كتابة الـ wildcard:

```
192.168.0.1 0.0.0.0
```

كلمة `host` تعني أن الـ Rule تنطبق على **IP Address واحد فقط**.

---

# 5. Remark

يمكنك إضافة Description للـ ACL باستخدام:

```
remark <description>
```

مثال:

```
access-list 10 remark Block specific hosts
```

الـ `remark` لا تؤثر على الـ Traffic، وإنما تستخدم لتوضيح وظيفة الـ ACL، بحيث عندما تعمل:

```
show access-lists
```

تفهم الغرض من الـ ACL بسهولة.

---

# 6. Log

يمكنك إضافة:

```
log
```

إلى الـ Rule.

مثال:

```
access-list 10 deny host 192.168.0.1 log
```

عند حدوث Match، سيظهر Log على الـ Router.

لكن لا يُفضل استخدام `log` على عدد كبير من الـ Rules في بيئة Production؛ لأنه قد ينتج كمية كبيرة جدًا من الـ Logs.

يفضل استخدامه أثناء الـ Testing أو Troubleshooting.

---

# 7. مشكلة Numbered ACL

من مشاكل الـ Numbered ACL أنك عندما تريد تعديل Rule معينة قد يكون التعامل معها محدودًا.

إذا كتبت:

```
no access-list 10
```

فأنت تحذف **الـ ACL بالكامل** وليس Rule واحدة فقط.

لذلك الـ Named ACL أفضل عندما تتوقع أنك ستحتاج إلى تعديل الـ Rules كثيرًا.

---

# 8. Named Standard ACL

بدلًا من إعطاء الـ ACL رقمًا، يمكن إعطاؤها اسمًا.

الصيغة:

```
ip access-list standard <name>
```

مثال:

```
ip access-list standard ACL
```

بعد ذلك تنتقل إلى:

```
(config-std-nacl)#
```

وتبدأ في كتابة الـ Rules.

مثال:

```
Router(config)# ip access-list standard ACL
Router(config-std-nacl)# permit 192.168.0.0 0.0.0.255
```

---

# 9. Sequence Numbers

عند إنشاء Named ACL، يتم إعطاء كل Rule **Sequence Number**.

مثلًا:

```
10 permit 192.168.0.0 0.0.0.255
20 deny host 192.168.0.2
30 permit any
```

لماذا نستخدم Sequence Numbers؟

حتى نستطيع إضافة Rule بين Rules موجودة بالفعل.

مثلًا لو أردت إضافة Rule بين:

```
10
20
```

يمكنك إضافة:

```
15
```

فتصبح:

```
10
15
20
```

وهذا يسهل تعديل الـ ACL.

---

# 10. ترتيب الـ ACL مهم جدًا

الـ ACL تعمل **Top to Bottom**.

بمجرد أن يحصل Traffic على Match مع Rule معينة، يتم تنفيذ الـ Action الخاصة بها.

مثال:

```
10 permit 192.168.0.0 0.0.0.255
20 deny host 192.168.0.2
```

الجهاز:

```
192.168.0.2
```

سيتم السماح له!

لماذا؟

لأنه Match مع Rule رقم `10` أولًا.

وبالتالي **لن يصل إلى Rule رقم 20**.

### لذلك:

> ضع الـ Specific Rules قبل الـ General Rules.

---

# 11. Implicit Deny

كل ACL تحتوي في النهاية على Rule غير مكتوبة تسمى:

```
deny any
```

أي أن:

```
إذا لم يحدث Match مع أي Rule موجودة
        ↓
Implicit Deny
        ↓
Traffic يتم رفضه
```

مثال:

```
ip access-list standard ACL
 permit 192.168.0.0 0.0.0.255
```

هذا يعني:

> اسمح للشبكة `192.168.0.0/24`، وأي شيء آخر سيتم رفضه.

لذلك إذا كنت تريد السماح لباقي الـ Traffic، تحتاج إلى:

```
permit any
```

---

# 12. تطبيق Standard ACL على Interface

بعد إنشاء الـ ACL يجب تطبيقها على Interface.

الصيغة:

```
interface f0/0
 ip access-group 10 in
```

أو:

```
interface f0/0
 ip access-group 10 out
```

مثال:

```
interface s0/1/0
 ip access-group 10 out
```

وهنا نحدد:

- رقم الـ ACL
- الاتجاه `in` أو `out`

---

# 13. كيف أحدد In أم Out؟

لا تعتمد على مكان الـ Interface فقط.

اسأل نفسك:

> الـ Traffic داخل على الـ Interface ولا خارج منها؟

مثال:

```
PC ─── Router ─── Server
```

إذا الـ Packet تدخل الـ Router من Interface معينة:

```
IN
```

إذا الـ Packet تخرج من الـ Router من Interface معينة:

```
OUT
```

### قاعدة مهمة:

**IN / OUT بالنسبة للـ Interface نفسها، وليس بالنسبة للـ Router بالكامل.**

---

# 14. Standard ACL Placement

في الـ Standard ACL نحن نتحكم في:

```
Source IP
```

لذلك لا نستطيع تحديد Destination بدقة.

ومن الأفضل عادةً وضع الـ Standard ACL **قريبًا من الـ Destination** حتى لا تمنع الـ Source من الوصول إلى أماكن أخرى بدون داعٍ.

---

# 15. تعديل Named ACL

لو عندنا:

```
10 permit 192.168.0.0 0.0.0.255
20 permit 192.168.1.0 0.0.0.255
```

ونريد حذف Rule رقم 10:

```
no 10
```

ثم يمكننا إضافة Rule جديدة بنفس الـ Sequence Number أو Sequence Number مختلف.

مثال:

```
5 deny host 192.168.0.2
```

فتصبح:

```
5 deny host 192.168.0.2
10 permit 192.168.0.0 0.0.0.255
20 permit 192.168.1.0 0.0.0.255
```

---

# 16. عرض الـ ACL

لمشاهدة الـ ACL:

```
show access-lists
```

أو:

```
show ip access-lists
```

ويمكنك معرفة:

- الـ Rules
- Sequence Numbers
- Permit / Deny
- Match Counters

---

# 17. ACL Counters

عند مرور Traffic على Rule معينة، يتم زيادة الـ Counter الخاص بها.

مثال:

```
10 permit 192.168.0.0 0.0.0.255 (4 matches)
```

هذا يعني أن الـ Rule حصل لها Match أربع مرات.

يمكنك تصفير الـ Counters باستخدام:

```
clear access-list counters
```

أو تحديد ACL معينة حسب الصيغة المستخدمة في الجهاز.

---

# 18. Securing VTY Ports with Standard ACL

الـ VTY هي خطوط افتراضية نستخدمها للـ Remote Management مثل:

```
Telnet
SSH
```

الـ VTY ليست Interface فعلية مثل:

```
GigabitEthernet0/0
Serial0/1/0
```

بل هي Virtual Lines.

لذلك يمكننا تقييد من يستطيع الدخول إلى الـ Router عبر VTY باستخدام ACL.

---

# 19. Access-Class وليس Access-Group

عند تطبيق ACL على Interface نستخدم:

```
ip access-group
```

لكن عند تطبيق Standard ACL على VTY نستخدم:

```
access-class
```

مثال:

```
ip access-list standard VTY-ACL
 permit host 192.168.0.2
```

ثم:

```
line vty 0 4
 access-class VTY-ACL in
```

النتيجة:

```
192.168.0.2 ──→ Router
     ✅ Allowed
```

بينما أي IP آخر:

```
Other IP ──→ Router
     ❌ Denied
```

---

# 20. مثال VTY

لنفترض أن عندك Router متاح على الإنترنت ومفعل عليه Telnet.

لو لم تستخدم ACL، فأي جهاز يستطيع الوصول إلى Telnet ويحاول تسجيل الدخول باستخدام Username/Password.

لذلك يمكننا عمل:

```
ip access-list standard VTY-ACL
 permit host 192.168.0.3
```

ثم:

```
line vty 0 4
 access-class VTY-ACL in
```

الآن:

```
192.168.0.3 → Telnet → Allowed
Other IP     → Telnet → Denied
```

وهذه طريقة لتقييد **من يستطيع الوصول إلى الـ VTY**.

---

# 21. Extended ACL

الـ Extended ACL أكثر قوة من Standard ACL لأنها تستطيع فحص عدة Matching Fields.

يمكنها تحديد:

```
Protocol
Source IP
Source Port
Destination IP
Destination Port
```

مثال عام:

```
access-list 100 permit tcp any any eq 80
```

هذا يعني:

> اسمح بـ TCP Traffic المتجه إلى Destination Port 80.

---

# 22. Protocol في Extended ACL

بعد الـ Action نحدد الـ Protocol.

مثل:

```
TCP
UDP
ICMP
IP
```

أو Protocol Number في بعض الحالات.

مثال:

```
access-list 100 permit tcp ...
```

---

# 23. Ports

يمكنك تحديد الـ Port باستخدام:

```
eq
gt
lt
range
```

### Equal

```
eq 80
```

يعني Port رقم:

```
80
```

فقط.

---

### Greater Than

```
gt 80
```

يعني Ports أكبر من 80.

---

### Less Than

```
lt 80
```

يعني Ports أقل من 80.

---

### Range

```
range 80 90
```

يعني Ports من:

```
80 → 90
```

---

# 24. أسماء الـ Ports

بدل كتابة رقم الـ Port، يمكن استخدام اسم الـ Service.

أمثلة:

```
FTP       → 21
FTP-data  → 20
SSH       → 22
HTTP/WWW  → 80
HTTPS     → 443
SMTP      → 25
```

مثال:

```
access-list 100 permit tcp any any eq www
```

بدل:

```
access-list 100 permit tcp any any eq 80
```

---

# 25. مثال HTTP و HTTPS

لو أردنا السماح بالـ HTTP والـ HTTPS:

```
access-list 100 permit tcp any any eq 80
access-list 100 permit tcp any any eq 443
```

لأن:

```
HTTP  → TCP/80
HTTPS → TCP/443
```

---

# 26. Established ACL

الـ Extended ACL العادية لا تفهم بشكل كامل مفهوم:

> هل الـ Traffic هذا Request أم Reply؟

لكن TCP يحتوي على Flags يمكن استخدامها لتمييز الـ Traffic.

أهم الـ Flags في هذا السياق:

```
SYN
ACK
```

عندما يبدأ جهاز Session جديدة، يكون هناك Initialization باستخدام SYN.

أما الـ Return Traffic فيحتوي على ACK.

الـ Established ACL تستفيد من هذا المفهوم للسماح بالـ Return Traffic.

---

# 27. Stateless vs Stateful

الفكرة المهمة هنا:

### Stateless

لا تتتبع الـ Session نفسها.

الـ ACL تفحص كل Packet بشكل مستقل بناءً على الـ Rules.

### Stateful

تستطيع معرفة حالة الـ Connection والتمييز بين:

```
Request
Reply
```

الـ Established ACL تعطيك **سلوكًا محدودًا يشبه فكرة تتبع الـ TCP session** باستخدام الـ TCP ACK flag، لكنها ليست Firewall Stateful كاملة.

---

# 28. مثال على Established ACL

لنفترض:

```
Inside Network
     ↓
   Router
     ↓
Internet
```

الجهاز الداخلي يفتح HTTP Session مع Server خارجي:

```
Inside → Outside
TCP → Port 80
```

نريد:

```
Inside → Outside : Allowed
Outside → Inside : New connections blocked
Outside → Inside : Replies allowed
```

يمكن استخدام Established ACL للسماح بالـ TCP return traffic الذي يحمل ACK.

---

# 29. مثال Extended ACL عملي

لنفترض:

```
192.168.0.2
```

مسموح له يعمل Telnet على:

```
10.0.0.3
```

فنكتب Rule تسمح:

```
TCP
Source = 192.168.0.2
Destination = 10.0.0.3
Destination Port = 23
```

أما الجهاز:

```
192.168.0.3
```

فنمنعه من Telnet إلى نفس الـ Server.

---

# 30. FTP

FTP يستخدم:

```
TCP/20
TCP/21
```

لذلك إذا أردت السماح بالـ FTP يمكن استخدام:

```
access-list 100 permit tcp host 192.168.0.2 host 10.0.0.100 range 20 21
```

بينما يمكنك منع جهاز آخر من الوصول إلى نفس الـ Service باستخدام `deny`.

---

# 31. ICMP

الـ Ping يعتمد على:

```
ICMP
```

لذلك إذا أردت السماح لجهاز معين باستخدام Ping:

```
access-list 100 permit icmp host 192.168.0.2 any
```

---

# 32. أهم Commands في المحاضرة

### إنشاء Numbered Standard ACL

```
access-list 10 permit 192.168.0.0 0.0.0.255
```

### إنشاء Named Standard ACL

```
ip access-list standard ACL
```

### إضافة Rule

```
permit 192.168.0.0 0.0.0.255
```

### إضافة Host

```
deny host 192.168.0.2
```

### إضافة Remark

```
remark Block unwanted hosts
```

### تطبيق ACL على Interface

```
interface f0/0
ip access-group 10 in
```

### تطبيق ACL على VTY

```
line vty 0 4
access-class VTY-ACL in
```

### عرض ACL

```
show access-lists
```

### تصفير Counters

```
clear access-list counters
```

---

# 33. أهم نقاط لازم تحفظها

### Standard ACL

```
Source IP
```

### Extended ACL

```
Protocol
Source IP
Source Port
Destination IP
Destination Port
```

### Interface ACL

```
ip access-group
```

### VTY ACL

```
access-class
```

### Numbered ACL

تستخدم رقمًا.

### Named ACL

تستخدم اسمًا + Sequence Numbers، ولذلك أسهل في التعديل.

### ACL Processing

```
Top → Bottom
```

أول Match هو الذي يتم تنفيذه.

### Implicit Rule

في النهاية يوجد:

```
deny any
```

### `host`

تعني:

```
Single IP Address
```

### `remark`

Description فقط.

### `log`

يظهر Log عند حدوث Match.

### `in / out`

بالنسبة للـ Interface نفسها.

### Standard ACL Placement

يفضل وضعها قريبًا من الـ **Destination**.

### Extended ACL Placement

عادةً يمكن وضعها قريبًا من الـ **Source** حتى يتم منع الـ Traffic مبكرًا وبشكل أكثر دقة.