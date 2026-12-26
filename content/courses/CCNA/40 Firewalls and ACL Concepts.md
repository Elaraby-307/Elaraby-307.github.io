---
order: 30
---


## . يعني إيه Firewall؟

الـ **Firewall** هو جهاز أو Software بيكون موجود على حدود الشبكة، وبيتحكم في الـ traffic اللي داخل أو خارج الشبكة.

مثلاً عندك:

**Internet → Firewall → Internal Network**

الـ Firewall بيقرر:

- مين مسموح له يدخل؟
- مين مسموح له يخرج؟
- الـ traffic ماشي في أي اتجاه؟
- أي Ports مسموحة؟
- أي Services مسموحة؟
- هل الـ Internal Network تقدر تتواصل مع الـ DMZ؟
- هل الـ Internet يقدر يوصل لسيرفر معين؟

---

# 2. الـ DMZ

الـ **DMZ (Demilitarized Zone)** هي Network منفصلة بنحط فيها الـ Servers اللي محتاجين يكونوا متاحين من الخارج.

مثلاً لو شركة عندها:

- Web Server
- Mail Server
- DNS Server

ممكن تحط الـ Servers دي في الـ DMZ بدل ما تحطها مباشرة داخل الـ Internal Network.

الشكل يكون تقريباً:

```
                Internet
                   |
                   |
               Firewall
              /        \
             /          \
           DMZ        Internal
            |             |
       Web/Mail/DNS    Employees
```

الفكرة إن لو حصل compromise لسيرفر موجود في الـ DMZ، مايبقاش عند المهاجم وصول مباشر لكل الـ Internal Network.

---

# 3. الـ Firewall بيشتغل على أي Layers؟

الـ Firewall التقليدي ممكن يشتغل ويفهم معلومات من:

**Layer 3 → Layer 5**

يعني يقدر يعتمد على حاجات زي:

- Source IP
- Destination IP
- Protocol
- Source Port
- Destination Port

أما الـ Firewalls الحديثة ممكن تفهم **Layer 7** كمان.

وده بنسميها:

**NGFW — Next Generation Firewall**

والـ NGFW ممكن يكون عنده قدرة أكبر على فهم الـ Applications والـ Application-level traffic.

---

# 4. ليه بنستخدم Firewall؟

الـ Firewall بيطبق **Security Policy** الخاصة بالشركة.

مثلاً:

```
Internet → Web Server : Allow HTTP/HTTPS
Internet → Database : Deny
Employees → Internet : Allow
DMZ → Internal Network : Restricted
```

فأنت بتحدد:

```
Source
Destination
Protocol
Port
Action
Direction
```

---

# 5. Hardware Firewall vs Software Firewall

## Hardware Firewall

بيكون جهاز مستقل مخصص للـ Firewall.

مميزاته:

- مناسب للـ High Traffic
- Performance أفضل في البيئات الكبيرة
- بيكون مصمم خصيصاً للـ Networking/Security

أمثلة Vendors:

- Cisco
- Fortinet
- Palo Alto
- Juniper
- Check Point
- Sophos
- F5

---

## Software Firewall

بيكون Software بيتثبت على Server أو Operating System.

ممكن مثلاً يشتغل على:

```
Windows Server
Linux
```

والـ Server ممكن يكون عنده أكثر من Network Interface.

---

# 6. Cisco Firewalls

من أمثلة Cisco Firewalls:

- Cisco ASA
- Cisco Firepower

والـ **Firepower** يعتبر NGFW.

والفكرة المهمة إن تعلم Firewall واحد بشكل كويس بيسهّل عليك فهم Firewalls من Vendors تانية، لأن المفاهيم الأساسية واحدة تقريباً.

---

# 7. يعني إيه ACL؟

**ACL = Access Control List**

وهي مجموعة Rules بنستخدمها علشان نتحكم في الـ traffic.

الـ ACL بتفحص معلومات موجودة في الـ packet header، وبعد كده تحدد:

```
Permit
```

أو:

```
Deny
```

---

# 8. الـ ACL Rule بتتكون من إيه؟

كل Rule تقريباً فيها جزئين أساسيين:

### Matching Fields

يعني إيه اللي أنا بدور عليه؟

مثلاً:

```
Source IP
Destination IP
Protocol
Source Port
Destination Port
```

### Action

بعد ما يحصل Match:

```
Permit
```

أو:

```
Deny
```

مثال:

```
Source: 10.10.10.5
Destination: 192.168.1.10
Protocol: TCP
Destination Port: 80
Action: Permit
```

يعني اسمح بالـ HTTP traffic من الـ Source ده للـ Destination ده.

والـ ACL entry ممكن تتسمى:

- ACE
- ACL Statement
- Rule

---

# 9. استخدامات ACL

الـ ACL ممكن تستخدم في:

- Traffic Filtering
- Traffic Flow Control
- Security
- VPN
- QoS
- NAT

---

# 10. Standard ACL vs Extended ACL

دي من أهم الحاجات اللي لازم تحفظها.

## Standard ACL

الـ **Standard ACL** بتعتمد بشكل أساسي على:

```
Source IP
```

يعني القرار بيكون بناءً على الـ Source.

مثلاً:

```
Deny 10.10.10.5
```

---

## Extended ACL

الـ **Extended ACL** أكثر تفصيلاً.

ممكن تحدد:

```
Source IP
Destination IP
Protocol
Source Port
Destination Port
```

مثلاً:

```
10.10.10.5
      |
      | TCP
      |
      ↓
192.168.1.10:443
```

وتقول:

```
Permit
```

أو:

```
Deny
```

---

# 11. Stateless Firewall

الـ ACL التقليدية تعتبر **Stateless**.

يعني الـ device مش بيحتفظ بحالة الـ connection بنفس طريقة الـ Stateful Firewall.

كل packet بتتعمل لها مقارنة بالـ rules.

---

# 12. Stateful Firewall

الـ **Stateful Firewall** بيقدر يتابع الـ connections والـ sessions.

مثلاً:

```
Client → Server
```

لو الـ Client بدأ TCP connection، الـ firewall بيكون عارف إن فيه session موجودة، وبالتالي يقدر يتعامل مع الـ return traffic بناءً على حالة الـ connection.

---

# 13. NGFW

الـ **Next Generation Firewall** بيقدم capabilities أوسع من الـ traditional packet filtering.

ممكن يفهم الـ traffic على مستوى أعلى، بما في ذلك **Layer 7 / Application level** حسب المنتج والـ configuration.

---

# 14. Inbound ACL و Outbound ACL

دي نقطة مهمة جداً.

## Inbound ACL

لما الـ packet تدخل من الـ interface:

```
Packet
  ↓
Interface
  ↓
ACL
  ↓
Routing
```

يعني الـ ACL بتتطبق **قبل الـ routing decision**.

---

## Outbound ACL

في الحالة دي:

```
Packet
  ↓
Routing
  ↓
ACL
  ↓
Interface
  ↓
Packet leaves
```

يعني الـ routing بيحصل الأول، وبعد كده الـ ACL بتتطبق قبل ما الـ packet تخرج من الـ interface.

---

# 15. ليه لازم أحدد الـ Direction صح؟

لأن لازم تسأل نفسك:

**الـ traffic اللي أنا عايز أتحكم فيه داخل من أنهي Interface؟**

و:

**خارج من أنهي Interface؟**

مثلاً:

```
PC → Router → Server
```

لو الـ packet داخلة للـ Router من Interface معينة، ممكن تحط الـ ACL **Inbound** على الـ Interface دي.

لكن لو عايز تتحكم فيها وهي خارجة من Interface تانية، ممكن تستخدم **Outbound**.

---

# 16. ترتيب الـ ACL Rules

الـ ACL Rules بتتقرأ:

**Top → Bottom**

والأهم:

> **First Match Wins**

يعني أول Rule يحصل لها Match هي اللي بتتنفذ.

بعد كده الـ device مش بيكمل على باقي الـ Rules.

مثلاً:

```
1. permit 10.10.10.5
2. deny 10.10.10.5
```

الـ packet هتعمل Match مع Rule رقم 1.

إذن:

```
PERMIT
```

والـ Rule رقم 2 مش هتوصل لها أصلاً.

---

# 17. Specific Before General

دي قاعدة مهمة جداً:

> حط الـ Specific Rules قبل الـ General Rules.

مثلاً عايز:

```
Deny 10.10.10.5
Permit everything else
```

الصح:

```
1. deny 10.10.10.5
2. permit any
```

مش:

```
1. permit any
2. deny 10.10.10.5
```

لأن `permit any` هتعمل Match مع كل الـ traffic، وبالتالي الـ Rule اللي بعدها مش هتتنفذ.

---

# 18. Implicit Deny

في نهاية الـ ACL، لو الـ packet ماعملتش Match مع أي Rule، بيكون فيه **Implicit Deny**.

يعني بشكل مبسط:

```
Rule 1
Rule 2
Rule 3
...
Implicit Deny
```

فلو مفيش Rule سمحت بالـ traffic، هيتعمل لها deny.

علشان كده لازم تكون فاهم إن:

```
No Match ≠ Permit
```

بل في سياق Cisco ACL:

```
No Match → Deny
```

---

# 19. Wildcard Mask

الـ **Wildcard Mask** مهمة جداً مع ACL.

الفكرة الأساسية:

```
0 = لازم الـ bit يطابق
1 = Don't Care
```

يعني:

### 0

```
Must Match
```

### 1

```
Ignore
```

وده عكس فكرة الـ Subnet Mask تقريباً.

---

# 20. مثال على Wildcard Mask

لو عندك:

```
10.0.0.0 0.0.0.255
```

ده معناه:

```
10.0.0.0
10.0.0.1
10.0.0.2
...
10.0.0.255
```

يعني الـ wildcard:

```
0.0.0.255
```

بيخلي آخر Octet متغير.

---

# 21. اختيار Range معين

ممكن تستخدم الـ Wildcard Mask علشان تختار Range من الـ IPs.

الفكرة إنك بتحدد أي bits لازم تكون ثابتة وأي bits ممكن تتغير.

مثلاً لو محتاج مجموعة معينة من العناوين، بتحلل الـ binary representation للـ IP والـ range وبعدها تحدد الـ wildcard المناسب.

---

# 22. Discontiguous Wildcard Mask

مش شرط الـ Wildcard Mask تكون كلها بالشكل:

```
0 ثم 1
```

ممكن يكون عندك:

```
0 → 1 → 0
```

يعني جزء لازم يطابق، جزء متغير، وبعده جزء تاني لازم يطابق.

وده بنسميه:

**Discontiguous Wildcard Mask**

---

# 23. Wildcard Mask كطريقة لاختيار IPs

فكر فيها بالشكل ده:

```
IP Address
+
Wildcard Mask
=
مجموعة الـ IPs اللي هتعمل Match
```

مثلاً:

```
10.0.0.0 0.0.0.255
```

معناها:

```
10.0.0.X
```

حيث `X` ممكن يتغير.

---

# 24. عدد الـ ACLs على Interface

في سياق الـ IPv4/IPv6 ACLs في Cisco، يمكن تطبيق:

```
1 Inbound ACL
1 Outbound ACL
```

لكل IP version على الـ interface.

يعني لازم تختار الـ ACL والـ direction بشكل صحيح.

---

# 25. قبل ما تعمل ACL

من أفضل الحاجات إنك **تخطط الأول على الورق**.

حدد:

```
Source
Destination
Protocol
Source Port
Destination Port
Action
Router
Interface
Direction
Rule Order
```

مثلاً:

|Item|Value|
|---|---|
|Source|10.10.10.0/24|
|Destination|192.168.1.10|
|Protocol|TCP|
|Port|443|
|Action|Permit|
|Router|R1|
|Interface|G0/0|
|Direction|Inbound|

بعد ما تحدد كل ده، تبدأ تكتب الـ ACL.

---

# 26. Remark

ممكن تستخدم:

```
remark
```

علشان تضيف Comment أو Description للـ ACL.

وده مفيد جداً لما الـ ACL تكون كبيرة، لأنك بعد فترة هتعرف الـ Rule معمولة ليه.

---

# 27. Numbered ACL

Cisco عندها Ranges معينة للـ Numbered ACL.

### Standard ACL

```
1–99
1300–1999
```

### Extended ACL

```
100–199
2000–2699
```

---

# 28. Named ACL

بدل ما تعتمد على رقم، ممكن تستخدم اسم.

مثلاً:

```
ip access-list standard MY_ACL
```

أو:

```
ip access-list extended MY_ACL
```

والـ Named ACL عادةً أسهل في الإدارة والقراءة، خصوصاً لما يكون عندك ACLs كثيرة.

---

# 29. مكان وضع Standard ACL

بما إن الـ Standard ACL بتشوف:

```
Source IP
```

فأنت مش قادر تعمل filtering دقيق بناءً على الـ Destination.

لذلك القاعدة المشهورة:

> **Standard ACL → Close to Destination**

يعني تحطها قريب من الـ Destination.

---

# 30. مكان وضع Extended ACL

الـ Extended ACL تقدر تحدد فيها:

```
Source
Destination
Protocol
Ports
```

فهي أكثر دقة.

والقاعدة:

> **Extended ACL → Close to Source**

علشان تمنع الـ unwanted traffic بدري قبل ما تمشي داخل الشبكة.

---

# 31. مثال Standard ACL

عندك:

```
10.10.10.5
10.10.10.6
10.10.10.7
```

وعايز تمنع:

```
10.10.10.5
```

وتسمح بالباقي.

فالفكرة تكون:

```
deny 10.10.10.5
permit everything else
```

والـ deny لازم تكون قبل الـ permit العام.

---

# 32. مثال Extended ACL

لو عندك:

```
Source:
10.10.10.5

Destination:
192.168.1.10

Protocol:
TCP

Destination Port:
443
```

ممكن تعمل Rule تسمح بالـ traffic ده فقط.

الميزة هنا إنك مش بتقول:

> اسمح للـ IP كله.

لكن بتقول:

> اسمح للـ IP ده إنه يوصل للـ Server ده باستخدام TCP وعلى Port 443.

وده بيدي تحكم أدق بكتير.

---

# 33. أهم حاجة في ACL

قبل أي ACL اسأل نفسك 9 أسئلة:

1. **Source مين؟**
2. **Destination مين؟**
3. **Protocol إيه؟**
4. **Source Port كام؟**
5. **Destination Port كام؟**
6. **Action إيه؟ Permit ولا Deny؟**
7. **أنهي Router؟**
8. **أنهي Interface؟**
9. **Inbound ولا Outbound؟**

وبعد كده اسأل:

**ترتيب الـ Rules صح ولا لأ؟**

---

# 34. أهم النقاط اللي تحفظها

### Firewall

```
Controls traffic between networks
```

### DMZ

```
Network for externally accessible servers
```

### ACL

```
Filters traffic based on matching criteria
```

### Standard ACL

```
Source IP
```

### Extended ACL

```
Source
Destination
Protocol
Ports
```

### ACL Processing

```
Top → Bottom
First Match Wins
```

### Implicit Deny

```
No Match → Deny
```

### Standard ACL Placement

```
Close to Destination
```

### Extended ACL Placement

```
Close to Source
```

### Wildcard Mask

```
0 = Must Match
1 = Don't Care
```

### Inbound

```
ACL → Routing
```

### Outbound

```
Routing → ACL
```

ودي أهم الأفكار اللي محتاج تكون ثابتة عندك قبل ما تبدأ تكتب ACLs على Cisco.