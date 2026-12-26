---
order: 12
---



# 1. ما هو الـ Router؟

الـ **Router** هو جهاز يعمل أساسًا في:

> **OSI Layer 3 — Network Layer**

لذلك الـ Router يتعامل بشكل أساسي مع **IP Addresses**.

كل Interface في الـ Router تحتاج إلى:

- **IP Address** → يتم وضعه على الـ Interface بواسطة الـ Administrator.
- **MAC Address** → يكون مرتبطًا بكارت الشبكة ويتم تحديده من الشركة المصنعة.

### وظيفة الـ Router الأساسية

الـ Router عنده وظيفتان مهمتان:

### 1️⃣ التعامل مع الـ IP

الـ Router يستطيع التعامل مع:

- IPv4
- IPv6

### 2️⃣ اختيار أفضل Path

عندما يريد الـ Router إرسال Traffic من Network إلى Network أخرى، يحتاج إلى معرفة:

> ما هو أفضل طريق للوصول إلى الـ Destination؟

ولذلك يستخدم:

### Routing Table

والـ Routing Table يمكن بناؤه بطريقتين:

**Static Routing**

أو

**Dynamic Routing**

وفي الـ Dynamic Routing يمكن استخدام Routing Protocols مثل:

- OSPF
- EIGRP
- IS-IS
- BGP

والـ Router يستخدم المعلومات الموجودة في الـ Routing Table لعملية:

> **Forwarding**

أي إرسال الـ Packets من Network إلى Network أخرى.

---

# 2. Initial Router Configuration

عندما نشتري Router جديدًا ونريد إعداده، هناك مجموعة من الـ Basic Configurations التي يفضل عملها.

من أهمها:

- تغيير اسم الـ Router.
- وضع Password للـ Console.
- وضع Password للـ Privileged EXEC Mode.
- تأمين الـ VTY Lines.
- تحديد طريقة الـ Remote Access.
- تشفير الـ Passwords.
- وضع Banner.

---

# 3. الدخول إلى الـ Router لأول مرة

يمكن الدخول إلى الـ Router باستخدام:

### Console Connection

نستخدم:

**Console Cable**

ونربطه بالـ Router من خلال:

> Console Port

ومن جهاز الكمبيوتر يمكن استخدام Terminal Application مثل:

- PuTTY
- Tera Term

وعند تشغيل Router لأول مرة قد يسألك عن استخدام الـ Setup Wizard.

يمكنك اختيار أنك تريد:

> Configure everything manually

أي أنك ستقوم بكتابة الـ Configuration بنفسك.

---

# 4. تغيير اسم الـ Router

ندخل إلى Global Configuration Mode:

```
Router# configure terminal
```

ثم:

```
Router(config)# hostname R1
```

فيصبح الـ Prompt:

```
R1(config)#
```

---

# 5. تأمين الـ Console

إذا أردنا وضع Password على الـ Console:

```
R1(config)# line console 0
R1(config-line)# password 123
R1(config-line)# login
```

### معنى الأوامر

```
line console 0
```

يدخلك إلى إعدادات الـ Console Line.

```
password 123
```

يحدد الـ Password.

```
login
```

يجعل الـ Router يطلب الـ Password عند الدخول من الـ Console.

إذًا:

```
line console 0
 password 123
 login
```

معناها:

> أي شخص يحاول الدخول إلى الـ Router من خلال الـ Console سيتم طلب Password منه.

---

# 6. الـ Enable Password والـ Enable Secret

عندما تكون في:

```
R1>
```

وتكتب:

```
enable
```

تنتقل إلى:

```
R1#
```

وهذا يسمى:

> **Privileged EXEC Mode**

يمكن تأمين هذا الـ Mode باستخدام:

```
enable password 123
```

لكن الأفضل استخدام:

```
enable secret 456
```

---

## الفرق بينهما

### enable password

يتم تخزينه بشكل غير آمن نسبيًا في الـ Configuration.

### enable secret

يتم تخزينه بصورة أكثر أمانًا باستخدام hashing.

لذلك:

> **يفضل استخدام `enable secret` بدلًا من `enable password`.**

مثال:

```
R1(config)# enable secret 456
```

وعندما تكتب:

```
R1# logout
```

ثم تدخل مرة أخرى وتكتب:

```
R1> enable
```

سيطلب منك:

```
Password:
```

وهنا تدخل:

```
456
```

---

# 7. `service password-encryption`

لو أردنا تشفير الـ Passwords الموجودة في الـ Configuration:

```
R1(config)# service password-encryption
```

هذا يجعل الـ Passwords التي يتم تخزينها في الـ Configuration تظهر بشكل مشفر بدلًا من Plain Text.

لكن يجب الانتباه:

> `service password-encryption` ليس بديلًا عن `enable secret`.

---

# 8. Banner MOTD

يمكن وضع رسالة تظهر للمستخدم عند الدخول إلى الـ Router.

الأمر:

```
R1(config)# banner motd #Unauthorized access is prohibited#
```

حيث:

```
banner motd
```

تعني:

> Message Of The Day

والرسالة تظهر عند الدخول إلى الجهاز.

---

# 9. الـ VTY Lines

الـ VTY Lines تستخدم للـ:

> **Remote Access**

مثل:

- Telnet
- SSH

مثلاً:

```
R1(config)# line vty 0 4
```

هذا يعني أننا ندخل إلى مجموعة الـ VTY Lines من:

```
0
```

إلى:

```
4
```

أي 5 Lines:

```
0
1
2
3
4
```

---

# 10. Telnet

لو أردنا السماح باستخدام Telnet:

```
R1(config)# line vty 0 4
R1(config-line)# password 123
R1(config-line)# login
R1(config-line)# transport input telnet
```

الجزء المهم:

```
transport input telnet
```

معناه:

> السماح بالـ Telnet على الـ VTY Lines.

---

# 11. `login` vs `login local`

هنا نقطة مهمة جدًا.

## `login`

يعني استخدم Password الموجود تحت الـ Line.

مثال:

```
line vty 0 4
 password 123
 login
```

هنا لا نحتاج Username.

---

## `login local`

يعني:

> استخدم الـ Local User Database الموجود على الـ Router.

مثال:

```
line vty 0 4
 login local
```

ولكن لكي يعمل، يجب أن يكون لدينا Users.

مثلاً:

```
username mahmoud password 123
```

أو:

```
username ahmed secret 123
```

---

# 12. `password` vs `secret` للـ Username

يمكن إنشاء User باستخدام:

```
username mahmoud password 123
```

أو:

```
username ahmed secret 123
```

الفرق الأساسي:

### password

أقل أمانًا.

### secret

يتم تخزينه بصورة أكثر أمانًا باستخدام hashing.

لذلك يفضل:

```
username ahmed secret 123
```

---

# 13. Privilege Levels

الـ Cisco IOS يحتوي على:

> **Privilege Levels من 0 إلى 15**

لكن أهم المستويات التي نحتاجها عادةً:

```
0 → Basic
1 → User EXEC
15 → Privileged EXEC
```

### Level 15

أعلى مستوى صلاحيات.

المستخدم يستطيع تنفيذ معظم أوامر الجهاز.

مثال:

```
username admin privilege 15 secret 123
```

هذا يعني:

> User اسمه `admin` يمتلك Privilege Level 15.

---

### Level 0

صلاحيات محدودة جدًا.

مثال:

```
username guest privilege 0 secret 123
```

إذًا:

```
admin → privilege 15
guest → privilege 0
```

وعند الدخول بالـ `admin` ستجد أوامر أكثر بكثير من المستخدم `guest`.

---

# 14. ملاحظة مهمة عن الـ Privilege Levels

الـ Privilege Levels من:

```
0 → 15
```

لكنها ليست كلها Modes مستقلة جاهزة بنفس الشكل.

يمكن أيضًا تخصيص بعض الـ Privilege Levels.

الفكرة الأساسية:

> كلما زاد الـ Privilege Level زادت صلاحيات المستخدم.

---

# 15. إعداد Router لربط شبكتين

لنفترض أن لدينا Router متصل بشبكتين:

```
192.168.1.0/24
```

و:

```
192.168.2.0/24
```

مثلًا:

```
Network 1
192.168.1.0/24
        |
      Router
        |
192.168.2.0/24
Network 2
```

نفترض أن:

```
Interface 1 → 192.168.1.1
Interface 2 → 192.168.2.1
```

والـ PCs:

```
PC1 → 192.168.1.10
PC2 → 192.168.2.10
```

---

# 16. وضع IPv4 Address على Router Interface

أولًا ندخل إلى الـ Interface:

```
R1(config)# interface f0/0
```

ثم نضع الـ IP:

```
R1(config-if)# ip address 192.168.1.1 255.255.255.0
```

ثم:

```
R1(config-if)# no shutdown
```

---

# 17. ما هو الـ `description`؟

يمكن كتابة وصف للـ Interface:

```
R1(config-if)# description Connected to Internal Network
```

فائدته أنه عندما ترى الـ Running Configuration تعرف وظيفة الـ Interface.

مثلاً:

```
interface f0/0
 description Connected to Internal Network
 ip address 192.168.1.1 255.255.255.0
 no shutdown
```

---

# 18. لماذا نستخدم `no shutdown`؟

في Cisco Routers، الـ Interface قد تكون:

```
administratively down
```

أي أنها مغلقة يدويًا.

لذلك نستخدم:

```
no shutdown
```

لتشغيلها.

---

# 19. إعداد IPv4 على PC

مثلاً PC موجود في:

```
192.168.1.0/24
```

نضع:

```
IP Address:
192.168.1.10

Subnet Mask:
255.255.255.0

Default Gateway:
192.168.1.1
```

### لماذا الـ Default Gateway؟

لأن:

> الـ Default Gateway هو عنوان الـ Router Interface الموجود في نفس الـ Network مع الجهاز.

---

# 20. IPv6

IPv6 يستخدم:

> **128 bits**

والـ Prefix Length الشائع في المحاضرة هو:

```
/64
```

مثال:

```
2001:DB8:3000:4000::1/64
```

الـ `/64` يعني:

```
First 64 bits  → Network Prefix
Last 64 bits   → Interface ID
```

---

# 21. وضع IPv6 Address على Router Interface

ندخل إلى الـ Interface:

```
R1(config)# interface f0/0
```

ثم:

```
R1(config-if)# ipv6 address 2001:DB8:3000:4000::1/64
```

ثم:

```
R1(config-if)# no shutdown
```

---

# 22. تفعيل IPv6 Routing

إذا أردنا أن يعمل الـ Router كـ IPv6 Router، نستخدم:

```
R1(config)# ipv6 unicast-routing
```

بعدها يستطيع الـ Router القيام بعملية IPv6 Routing.

---

# 23. Router يعمل IPv4 و IPv6 معًا

من الطبيعي أن Router واحد يعمل في نفس الوقت:

```
IPv4
+
IPv6
```

مثلاً Interface واحدة يمكن أن يكون عليها:

```
interface f0/0
 ip address 192.168.1.1 255.255.255.0
 ipv6 address 2001:DB8:3000:4000::1/64
 no shutdown
```

وهكذا الـ Interface أصبحت تدعم:

- IPv4
- IPv6

---

# 24. الـ Routing Table

لكي نرى الـ IPv4 Routing Table:

```
show ip route
```

ولـ IPv6:

```
show ipv6 route
```

مثلاً إذا كان الـ Router متصل مباشرةً بشبكتين:

```
192.168.1.0/24
192.168.2.0/24
```

سيجدهم في الـ Routing Table كـ:

> Directly Connected Networks

لأن الـ Router لديه Interfaces مباشرةً داخل الشبكتين.

---

# 25. هل يحتاج Router إلى Routes للشبكات البعيدة؟

نعم.

لو عندي Router متصل مباشرةً بـ Network معينة، فهو يعرفها تلقائيًا.

لكن إذا كانت هناك Network موجودة على Router آخر:

```
R1 -------- R2
```

فـ R1 يحتاج إلى Route تخبره:

> للوصول إلى هذه الشبكة البعيدة، أرسل الـ Packet إلى هذا الـ Next Hop.

---

# 26. Static Route — IPv4

الأمر:

```
ip route <destination-network> <subnet-mask> <next-hop>
```

مثال:

```
ip route 10.10.1.0 255.255.255.0 209.165.200.226
```

معناه:

> للوصول إلى Network `10.10.1.0/24`، أرسل الـ Traffic إلى Next Hop `209.165.200.226`.

---

# 27. Static Route — IPv6

بدل:

```
ip route
```

نستخدم:

```
ipv6 route
```

مثال:

```
ipv6 route 2001:DB8:CAFE:1::/64 2001:DB8:FEED:224::2
```

أي:

> للوصول إلى شبكة IPv6 معينة، استخدم الـ IPv6 Address الموجود كـ Next Hop.

---

# 28. Default Route

الـ Default Route معناها:

> لو الـ Router لا يعرف Route محددة للـ Destination، استخدم هذا الطريق.

في IPv4:

```
ip route 0.0.0.0 0.0.0.0 <next-hop>
```

وفي IPv6:

```
ipv6 route ::/0 <next-hop>
```

### لماذا `::/0`؟

لأن:

```
::
```

تعني أن كل الـ Bits تساوي صفر.

والـ `/0` تعني:

> لا يوجد أي Network Prefix محدد.

أي أنها تطابق أي Destination IPv6 لا يوجد له Route أكثر تحديدًا.

---

# 29. معرفة الـ IPs الموجودة على الـ Interfaces

من أهم أوامر الـ Troubleshooting:

```
show ip interface brief
```

يعرض لك بشكل مختصر:

- Interface
- IP Address
- Status
- Protocol

مثلاً:

```
Interface              IP-Address      Status       Protocol
FastEthernet0/0        192.168.1.1     up           up
FastEthernet0/1        192.168.2.1     up           up
```

---

# 30. معنى `Status` و `Protocol`

دي من أهم النقاط في الـ Troubleshooting.

## الحالة الأولى

```
administratively down
```

معناها:

> الـ Interface مقفولة يدويًا.

غالبًا لأنك لم تكتب:

```
no shutdown
```

---

## الحالة الثانية

```
up / down
```

معناها:

> الـ Interface نفسها شغالة، لكن هناك مشكلة في الـ Line Protocol أو في الاتصال الفيزيائي/الـ Data Link.

مثلاً:

- Cable problem
- مشكلة في الطرف الآخر
- Interface configuration problem

---

## الحالة الثالثة

```
up / up
```

هذه هي الحالة الطبيعية:

> Interface شغالة والـ Protocol شغال.

---

# 31. جدول مهم جدًا للـ Troubleshooting

|Status|Protocol|المعنى|
|---|---|---|
|administratively down|down|Interface مقفولة يدويًا|
|down|down|غالبًا مشكلة Physical|
|up|down|مشكلة في Line Protocol / الطرف الآخر|
|up|up|Interface تعمل بشكل طبيعي|

---

# 32. IPv6 Interface Troubleshooting

لمراجعة معلومات IPv6 يمكن استخدام:

```
show ipv6 interface
```

ويعطيك معلومات عن:

- حالة الـ Interface
- IPv6 Addresses
- IPv6 configuration

---

# 33. `show interfaces`

الأمر:

```
show interfaces
```

يعرض تفاصيل كثيرة جدًا عن الـ Interfaces.

من المعلومات التي يمكن أن تجدها:

- Interface status
- MAC Address
- MTU
- Bandwidth
- Delay
- Errors
- Packets
- Physical information
- Statistics

ولو أردت Interface معينة:

```
show interfaces f0/0
```

فتظهر معلومات:

> `f0/0` فقط.

---

# 34. Filtering باستخدام `include`

أحيانًا يكون Output الخاص بـ:

```
show interfaces
```

طويل جدًا.

يمكن استخدام:

```
show interfaces | include address is
```

فيظهر لك فقط الـ Lines التي تحتوي على:

```
address is
```

وهذه طريقة مهمة جدًا لتقليل الـ Output أثناء الـ Troubleshooting.

---

# 35. الفرق بين أهم أوامر الـ Show

### `show ip interface brief`

يعطيك Summary سريع:

```
Interface
IP Address
Status
Protocol
```

---

### `show interfaces`

يعطيك تفاصيل وإحصائيات الـ Interface.

---

### `show ip interfaces`

يعطي معلومات مرتبطة بالـ IP Configuration للـ Interfaces.

---

### `show ip route`

يعرض:

> IPv4 Routing Table

---

### `show ipv6 route`

يعرض:

> IPv6 Routing Table

---

### `show running-config`

يعرض:

> الـ Configuration الحالية الموجودة في RAM.

---

# 36. Default Gateway على الـ Switch

الـ Switch Layer 2 يحتاج Default Gateway عندما نريد أن يستطيع الـ Switch نفسه التواصل مع شبكات أخرى، مثل الإدارة عن بعد.

نستخدم:

```
ip default-gateway 192.168.1.1
```

حيث:

```
192.168.1.1
```

هو IP الخاص بالـ Router Interface الموجودة في نفس شبكة الـ Switch.

---

# 37. الـ SVI

الـ Switch لا نضع IP Address على الـ Physical Ports الخاصة به في الحالة العادية.

بدل ذلك نستخدم:

> **SVI — Switch Virtual Interface**

مثلاً:

```
interface vlan 1
 ip address 192.168.1.2 255.255.255.0
 no shutdown
```

هنا أصبح للـ Switch IP Address يمكن استخدامه للإدارة.

---

# 38. مثال Troubleshooting كامل

في المحاضرة يوجد Lab فيه:

```
PC1
PC2
   |
 Switch 1
   |
 Router
   |
 Switch 2
   |
PC3
PC4
```

والمشكلة:

> PC1 و PC2 لا يستطيعان التواصل مع PC3 و PC4.

أول شيء لا نبدأ بتغيير Configuration عشوائيًا.

نبدأ بالتحقق من الـ IP Configuration.

---

# 39. Step 1 — فحص الـ PCs

نتأكد من:

### PC1

- IP Address
- Subnet Mask
- Default Gateway

### PC2

نفس الشيء.

ثم:

### PC3

### PC4

ونتأكد أن كل جهاز موجود في الـ Network الصحيحة وأن الـ Default Gateway هو Router Interface الصحيح.

---

# 40. Step 2 — فحص الـ Switch

نستخدم:

```
show ip interface brief
```

للتأكد من:

> IP Address الخاص بالـ SVI.

مثلاً:

```
Vlan1    192.168.1.2    up    up
```

ثم نتأكد من الـ Default Gateway:

```
show running-config
```

أو نستخدم Filtering:

```
show running-config | include ip default-gateway
```

فنرى مثلًا:

```
ip default-gateway 192.168.1.1
```

---

# 41. مشكلة الـ SVI

في أحد أمثلة الـ Lab كانت المشكلة أن:

> الـ Switch لم يكن لديه IP Address على الـ SVI.

فكان:

```
Vlan1    unassigned
```

الحل:

```
interface vlan 1
ip address 192.168.1.2 255.255.255.0
no shutdown
```

ثم نتحقق:

```
show ip interface brief
```

ونفترض أن النتيجة أصبحت:

```
Vlan1    192.168.1.2    up    up
```

---

# 42. أهم أوامر المحاضرة — Cheat Sheet

احفظ المجموعة دي كويس جدًا:

### Basic Configuration

```
hostname R1
```

```
enable secret 123
```

```
service password-encryption
```

```
banner motd #Unauthorized Access#
```

---

### Console

```
line console 0
password 123
login
```

---

### VTY

```
line vty 0 4
login local
transport input telnet
```

---

### Local User

```
username admin privilege 15 secret 123
```

```
username guest privilege 0 secret 123
```

---

### Interface

```
interface f0/0
description Connected to LAN
ip address 192.168.1.1 255.255.255.0
no shutdown
```

---

### IPv6

```
ipv6 unicast-routing
```

```
interface f0/0
ipv6 address 2001:DB8:3000:4000::1/64
no shutdown
```

---

### Static Routing

```
ip route <network> <mask> <next-hop>
```

```
ipv6 route <network/prefix> <next-hop>
```

---

### Default Route

```
ip route 0.0.0.0 0.0.0.0 <next-hop>
```

```
ipv6 route ::/0 <next-hop>
```

---

### Troubleshooting

```
show ip interface brief
```

```
show ipv6 interface
```

```
show interfaces
```

```
show interfaces f0/0
```

```
show ip route
```

```
show ipv6 route
```

```
show running-config
```

```
show running-config | include ip default-gateway
```

---

## الخلاصة

المحاضرة كلها تقريبًا بتدور حول **4 محاور رئيسية**:

```
1. Router Basic Configuration
        ↓
2. IPv4 / IPv6 Configuration
        ↓
3. Routing
        ↓
4. Troubleshooting
```

وأهم أوامر لازم تكون فاهم **معناها وليس حافظها فقط**:

```
line console 0
line vty 0 4
login
login local
enable secret
username
privilege
transport input
interface
description
ip address
ipv6 address
no shutdown
ip route
ipv6 route
show ip interface brief
show ip route
show ipv6 route
show interfaces
show running-config
```