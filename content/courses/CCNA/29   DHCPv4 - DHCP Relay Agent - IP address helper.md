---
order: 28
---



1. What is DHCP?

DHCP = Dynamic Host Configuration Protocol

الـ DHCP هو Protocol وظيفته الأساسية إنه يوزّع IP Addresses على الأجهزة الموجودة في الـ Network بشكل Dynamic.

لكن DHCP مش بيعمل Assign للـ IP بس، هو كمان يقدر يوزّع مجموعة من الإعدادات اسمها DHCP Options.

من أهم الـ Options:

IP Address
Subnet Mask
Default Gateway
DNS Server
NTP Server
Domain Name
Lease Time

يعني أي Information نقدر نديها للجهاز مع الـ IP Address ممكن تكون DHCP Option.

2. IP Configuration

لو دخلنا على إعدادات IPv4 في الجهاز، هنلاقي إن الجهاز ممكن ياخد الـ IP بطريقتين:

Static

إحنا اللي بنحدد يدويًا:

IP Address
Subnet Mask
Default Gateway
DNS Server
Dynamic

الجهاز بيكون مضبوط على:

Obtain an IP Address Automatically

وساعتها الجهاز بيحاول يلاقي DHCP Server في الشبكة عشان ياخد منه الـ configuration.

3. أهم الـ DHCP Options

لما الجهاز ياخد IP من DHCP Server، ممكن ياخد معاه معلومات إضافية.

IP Address

مثلاً:

192.168.1.21
Subnet Mask

مثلاً:

255.255.255.0

والـ Subnet Mask بتحدد مين موجود معايا في نفس الـ Network.

Default Gateway

مثلاً:

192.168.1.1

وده غالبًا بيكون الـ Router اللي الجهاز بيستخدمه عشان يخرج لشبكات أخرى.

DNS Server

مثلاً:

172.16.0.100

والـ DNS مسؤول عن تحويل الـ Domain Name إلى IP Address.

مثلاً:

www.cisco.com
        ↓
172.16.0.150
4. ماذا يحدث عندما يطلب الجهاز IP؟

لما الجهاز يكون مضبوط على Dynamic IP، يبدأ عملية الحصول على IP من الـ DHCP Server.

العملية الأساسية بتتكون من أربع رسائل، وبتتسمى:

DORA
D → DHCP Discover
O → DHCP Offer
R → DHCP Request
A → DHCP ACK
5. DHCP Discover

أول Message الجهاز بيبعتها هي:

DHCP Discover

الجهاز بيقول بشكل مبسط:

"هل يوجد DHCP Server في الشبكة يستطيع أن يعطيني IP Address؟"

المشكلة هنا إن الجهاز في البداية لا يمتلك IP Address.

لذلك بيستخدم Broadcast.

Destination IP
255.255.255.255
Destination MAC
FF:FF:FF:FF:FF:FF

وبالتالي الرسالة بتوصل للأجهزة الموجودة في نفس الـ Broadcast Domain / VLAN.

الـ DHCP Server هو الجهاز اللي هيقدر يفهم الرسالة دي ويرد عليها.

6. ماذا يحدث لو لم يوجد DHCP Server؟

لو الجهاز بعت:

DHCP Discover

ومفيش DHCP Server بيرد عليه، Windows ممكن يستخدم حاجة اسمها:

APIPA

والـ APIPA بتدي الجهاز IP من الـ range:

169.254.0.0

والـ APIPA مفيدة للتواصل داخل الـ Local Network، لكن الـ Address ده:

Non-Routable

يعني الجهاز يقدر يتواصل مع أجهزة في نفس الشبكة، لكن مش هيقدر يستخدم الـ IP ده للتواصل عبر الـ Router مع شبكات أخرى.

لذلك في الوضع الطبيعي الجهاز يحتاج:

Static IP
أو DHCP

7. DHCP Offer

لو فيه DHCP Server، هيستقبل الـ DHCP Discover ويرد برسالة:

DHCP Offer

الـ DHCP Server بيقول للـ Client:

"أنا DHCP Server، وعندي IP أقدر أديهولك."

مثلاً:

IP Address:      192.168.1.21
Subnet Mask:     255.255.255.0
Default Gateway: 192.168.1.1
DNS Server:      172.16.0.100

يعني الـ Offer ممكن يحتوي على الـ IP بالإضافة إلى الـ Options.

8. DHCP Request

بعد ما الـ Client يستقبل الـ Offer، بيبعت:

DHCP Request

الـ Request معناها:

"أنا موافق على الـ IP اللي عرضتهولي، وعايز أستخدمه."

والـ DHCP Request بتكون Broadcast في مرحلة الـ initial DHCP process.

وده مهم لأن ممكن يكون فيه أكثر من DHCP Server في الشبكة.

مثلاً:

DHCP Server 1 → Offer 192.168.1.21
DHCP Server 2 → Offer 192.168.1.30

الـ Client يختار Offer معين، ويبعث DHCP Request كـ Broadcast عشان يعلن للـ DHCP Servers أي Offer اختار.

9. DHCP Binding

الـ DHCP Server بيحتفظ بمعلومات عن الأجهزة اللي أخدت IP Addresses.

المعلومات دي بتظهر في:

DHCP Binding Table

والـ Binding بيربط بين معلومات الجهاز والـ IP اللي أخده.

بشكل مبسط:

MAC Address             IP Address
----------------------------------
AA:BB:CC:DD:EE:0A       192.168.1.21

يعني السيرفر عارف:

الجهاز صاحب الـ MAC ده أخذ الـ IP ده.

وده بيساعد الـ DHCP Server في إدارة الـ IP Addresses والـ Leases.

10. DHCP ACK

بعد الـ DHCP Request، الـ DHCP Server بيرد برسالة:

DHCP ACK = DHCP Acknowledgement

ومعناها:

"تمام، الـ IP ده اتسجل عندي ومسموح لك تستخدمه."

والـ DHCP Server يرسل معاه الـ Options المطلوبة، مثل:

IP Address
Subnet Mask
Default Gateway
DNS Server
Lease Time

وبكده الجهاز يقدر يبدأ استخدام الـ Network بشكل طبيعي.

11. Lease Time

الـ IP اللي الجهاز أخده من DHCP مش بالضرورة يكون دائم.

بيكون مرتبط بحاجة اسمها:

Lease Time

مثلاً لو الـ Lease Time:

8 Days

يبقى الجهاز مسموح له باستخدام الـ IP لمدة 8 أيام.

بعد مرور نصف الـ Lease Time، الجهاز يبدأ عملية Renewal.

يعني لو:

Lease Time = 8 Days

بعد:

4 Days

الجهاز يبدأ يحاول يجدد الـ Lease.

12. DHCP Renewal

الجهاز بعد مرور نصف الـ Lease Time بيبعث:

DHCP Request

لكن في مرحلة الـ Renewal بيكون الـ Request عادةً Unicast إلى الـ DHCP Server.

الهدف:

"أنا لسه موجود على الشبكة وعايز أجدد الـ Lease بتاع الـ IP."

لو السيرفر وافق، بيتم تجديد الـ Lease.

ولو الجهاز لم يعد موجودًا أو لم يتم تجديد الـ Lease، بعد انتهاء المدة يستطيع الـ DHCP Server اعتبار الـ IP متاحًا مرة أخرى.

13. Gratuitous ARP

بعد حصول الجهاز على الـ IP، فيه خطوة مهمة مرتبطة بالتأكد من عدم وجود IP Conflict.

الجهاز ممكن يستخدم:

Gratuitous ARP

الفكرة إن الجهاز يعلن على الشبكة عن الـ IP اللي أصبح يستخدمه.

بشكل مبسط:

"أنا جهازي، والـ IP بتاعي هو 192.168.1.X، هل فيه جهاز تاني بيستخدم نفس الـ IP؟"

لو مفيش جهاز رد → غالبًا مفيش Duplicate IP.

لو فيه جهاز تاني مستخدم نفس الـ IP، ممكن يحصل ARP Reply، وبالتالي الجهاز يكتشف وجود:

IP Conflict

14. DHCP و Duplicate IP

إذن عندنا فكرة مهمة جدًا:

بعد الحصول على الـ IP، الجهاز ممكن يعمل Gratuitous ARP للتأكد من عدم وجود جهاز آخر يستخدم نفس الـ IP.

لو اكتشف Duplicate:

IP Conflict

وفي IPv6، الآلية المستخدمة للتحقق من Duplicate Address مختلفة، وتسمى:

DAD = Duplicate Address Detection

15. DHCP Server ممكن يكون فين؟

الـ DHCP Server مش لازم يكون Windows Server فقط.

ممكن يكون موجود على:

Server
Router
Switch
Firewall

وفي Cisco، نقدر نعمل Router نفسه DHCP Server.

16. DHCP Pools

لو عندي أكثر من Network، ممكن أعمل أكثر من DHCP Pool.

مثلاً:

Network 1:
192.168.10.0/24

Network 2:
192.168.11.0/24

نعمل Pool لكل Network.

مثلاً:

Pool 1 → 192.168.10.0/24
Pool 2 → 192.168.11.0/24

لكن السؤال المهم:

إزاي الـ DHCP Server يعرف يوزع من أي Pool؟

الإجابة تعتمد على الـ Interface / Network اللي وصلت منها رسالة DHCP Discover.

لو الـ Request جاي من Interface موجودة في:

192.168.10.0/24

يستخدم الـ Pool الخاص بالشبكة دي.

ولو جاي من:

192.168.11.0/24

يستخدم الـ Pool الخاص بها.

17. DHCP Starvation

فيه Attack ممكن يحصل على DHCP اسمه:

DHCP Starvation

فكرة الـ Attack إن المهاجم يحاول يستهلك كل الـ IP Addresses الموجودة في الـ DHCP Pool.

مثلاً لو الـ Pool عنده:

192.168.1.1 → 192.168.1.254

المهاجم يحاول يعمل Requests كثيرة بحيث الـ DHCP Server يستهلك الـ available IPs.

النتيجة:

Pool exhausted

وبالتالي الأجهزة الحقيقية ممكن لا تجد IP متاحًا من DHCP.

18. DHCP Configuration على Cisco Router

لما نعمل DHCP Server على Router، أول حاجة بنحدد الـ IPs اللي مش عايزين DHCP يوزعها.

وده باستخدام:

ip dhcp excluded-address

مثلاً:

ip dhcp excluded-address 192.168.1.1

أو نحدد Range:

ip dhcp excluded-address 192.168.1.1 192.168.1.20

بكده الـ DHCP مش هيستخدم الـ IPs دي في التوزيع.

19. لماذا نعمل Exclude؟

لأن بعض الـ IPs بتكون مستخدمة في أجهزة معمولة لها Static IP.

مثلاً:

192.168.1.1 → Router
192.168.1.2 → Server
192.168.1.3 → Printer

مش منطقي نخلي DHCP يوزع نفس الـ IPs دي على Clients.

لذلك بنعمل:

Excluded Addresses
20. إنشاء DHCP Pool

بعد الـ Exclude، نعمل DHCP Pool.

مثلاً:

ip dhcp pool P1

وبعدين نحدد الـ Network:

network 192.168.1.0 255.255.255.0

وفي بعض إصدارات IOS يمكن استخدام Prefix:

network 192.168.1.0 /24

21. تحديد Default Gateway داخل الـ Pool

بعد تحديد الـ Network، نحدد الـ Default Gateway:

default-router 192.168.1.1

وده الـ Gateway اللي الأجهزة هتاخده من DHCP.

22. تحديد DNS Server

نقدر كمان نحدد DNS Server:

dns-server 172.16.0.100

وبالتالي أي Client ياخد IP من الـ Pool، هيأخذ أيضًا:

Default Gateway → 192.168.1.1
DNS Server      → 172.16.0.100
23. Domain Name

ممكن كمان DHCP يوزع Domain Name.

مثلاً:

domain-name FCI.com

وبالتالي الجهاز يعرف الـ Domain المستخدم في الشبكة.

24. Lease Time

ممكن نحدد مدة الـ Lease أيضًا.

الفكرة:

Lease Time
     ↓
المدة التي يستطيع خلالها الـ Client
استخدام الـ IP Address
25. مثال كامل على DHCP Pool

مثلاً عندنا:

Network:
192.168.1.0/24

Router:
192.168.1.1

DNS:
172.16.0.100

ونريد أن يبدأ DHCP من:

192.168.1.21

إذن نستبعد:

192.168.1.1 → 192.168.1.20

وبالتالي الـ DHCP يوزع:

192.168.1.21 → 192.168.1.254

والـ Clients تأخذ:

IP Address
Subnet Mask
Default Gateway = 192.168.1.1
DNS = 172.16.0.100
26. DNS + DHCP + Web Server Example

في المثال الموجود في المحاضرة، عندنا:

DNS Server
172.16.0.100
Web Server
172.16.0.150

والـ DNS عنده Record مثل:

www.cisco.com
        ↓
172.16.0.150

لما الـ Client يكتب:

www.cisco.com

بيحصل الآتي:

Client
  ↓
DNS Query
  ↓
DNS Server 172.16.0.100
  ↓
172.16.0.150
  ↓
HTTP Request
  ↓
Web Server

وبالتالي الـ Client يقدر يفتح الـ Website.

27. DHCP Relay Agent

دي من أهم نقاط المحاضرة.

افترض إن عندنا:

Client Network
      |
    Router
      |
DHCP Server

والـ Client بعت:

DHCP Discover

الـ Discover عبارة عن Broadcast.

المشكلة إن الـ Router لا يقوم بتمرير الـ Broadcast من Network إلى Network أخرى.

يعني:

Network A
   ↓
Broadcast
   ↓
Router
   X
Network B

فالـ DHCP Server الموجود في Network أخرى مش هيستقبل الـ DHCP Discover.

28. الحل: DHCP Relay Agent

الحل هو استخدام:

DHCP Relay Agent

الـ Relay Agent موجود على الـ Router.

وظيفته:

يستقبل DHCP Discover من الـ Client كـ Broadcast.
لا يمرر الـ Broadcast كما هو.
يحول/يرسل الرسالة إلى DHCP Server كـ Unicast.
DHCP Server يرد.
الـ Relay Agent يساعد في توصيل الرد للـ Client.

29. IP Helper Address

على Cisco Router بنعمل DHCP Relay باستخدام:

ip helper-address

مثلاً لو الـ DHCP Server عنوانه:

172.16.0.200

ندخل على الـ Interface اللي بتستقبل DHCP Discover من الـ Clients:

interface f0/0

ثم:

ip helper-address 172.16.0.200
30. لماذا نضع IP Helper على هذا الـ Interface؟

السؤال المهم:

IP Helper يتحط على أنهي Interface؟

الإجابة:

يتحط على الـ Interface اللي يستقبل DHCP Discover من الـ Client.

مثلاً:

Client
  |
F0/0
Router
  |
F0/1
  |
DHCP Server

نضع:

interface F0/0
 ip helper-address 172.16.0.200

لأن الـ Discover داخل من ناحية الـ F0/0.

31. DHCP Relay Agent — Flow

خلينا نشوف العملية كاملة:

Client
  |
  | DHCP Discover
  | Broadcast
  ↓
Router / Relay Agent
  |
  | DHCP message
  | Unicast
  ↓
DHCP Server
  |
  | DHCP Offer
  ↓
Relay Agent
  |
  ↓
Client

إذن الـ Router هنا بيعمل كـ Relay بين الـ Client والـ DHCP Server.

32. مثال عملي

عندنا:

Client Network:
192.168.1.0/24

Gateway:
192.168.1.1

DHCP Server:
172.16.0.200

الـ Client يبعت:

DHCP Discover

والرسالة تكون Broadcast داخل الـ Local Network.

الـ Router يستقبلها.

بدل ما الـ Router يسقط الـ Broadcast، نكون عاملين:

ip helper-address 172.16.0.200

فيقوم بإرسال الـ DHCP Request إلى:

172.16.0.200

كـ Unicast.

الـ DHCP Server يرد، والـ Client في النهاية يحصل على:

IP Address
Subnet Mask
Default Gateway
DNS Server

33. IP Helper مش للـ DHCP فقط

نقطة مهمة جدًا:

الـ IP Helper / Relay Agent مش مقتصر على DHCP فقط.

المحاضرة ذكرت إنه ممكن يُستخدم مع خدمات أخرى مثل:

DHCP
TFTP
TACACS

يعني الفكرة الأساسية هي التعامل مع بعض الـ Broadcast-based requests وتمريرها بين الشبكات حسب الخدمة المستخدمة.

أهم النقاط التي تحفظها في المحاضرة
DHCP

Dynamic Host Configuration Protocol

DORA
Discover
Offer
Request
ACK
DHCP Discover
Broadcast
255.255.255.255
FF:FF:FF:FF:FF:FF
APIPA
169.254.0.0/16

وهو Non-Routable.

DHCP Options
IP
Subnet Mask
Gateway
DNS
Domain
Lease Time
DHCP Binding

بيربط معلومات الـ Client بالـ IP اللي أخده.

Gratuitous ARP

يُستخدم للتحقق من وجود Duplicate IP / IP Conflict.

IPv6

بدل الفكرة الخاصة بـ Gratuitous ARP، يوجد:

DAD — Duplicate Address Detection

DHCP Starvation

Attack هدفه استهلاك الـ DHCP Pool بالكامل.

DHCP Relay

يستخدم عندما يكون:

DHCP Server

في Network مختلفة عن الـ Clients.

IP Helper

على Cisco:

interface <client-facing-interface>
 ip helper-address <DHCP-server-IP>

وأهم نقطة:

IP Helper يتحط على الـ Interface اللي بتستقبل DHCP Discover من الـ Clients.