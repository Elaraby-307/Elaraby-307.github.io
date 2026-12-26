---
order: 34
---




VPN & IPsec
1. مراجعة سريعة على WAN

الـ WAN – Wide Area Network هدفها الأساسي هو ربط شبكات موجودة في أماكن جغرافية مختلفة، مثل:

ربط فروع شركة ببعض.
ربط مؤسسات مختلفة.
ربط المستخدمين والـremote sites بالموارد الموجودة في الشركة.

عندنا نوعين رئيسيين من الـWAN:

Private WAN

في الـPrivate WAN يكون الاتصال أو الـnetwork infrastructure مخصصًا للعميل أو معزولًا منطقيًا عن باقي العملاء.

من أمثلته:

Leased Line
Frame Relay
Packet-Switched WAN technologies

الميزة الأساسية هنا هي العزل والأمان الأعلى، لكن العيب الأساسي أن التكلفة عادةً تكون أعلى.

Public WAN

في الـPublic WAN بنستخدم infrastructure عامة، وأشهر مثال هو الإنترنت.

ومن طرق الاتصال بالإنترنت:

DSL
Cable
Fiber
Satellite
WiMAX وغيرها.

الميزة الأساسية هي انخفاض التكلفة وارتفاع الـscalability، لكن المشكلة أن الـtraffic بيمر عبر public infrastructure.

2. لماذا نحتاج VPN؟

لنفترض أن عندي فرعين:

Cairo Branch
     |
   Internet
     |
Alexandria Branch

لو استخدمت الإنترنت مباشرةً، فالـtraffic بين الفرعين بيمر عبر public network.

هنا تظهر مشكلة Security.

الحل هو:

VPN – Virtual Private Network

الـVPN يسمح لي بإنشاء logical private connection عبر public network.

يعني بدل ما أشتري Private WAN غالية، أقدر أستخدم Internet وأعمل عليها VPN Tunnel.

Branch A
   |
   | Encrypted VPN Tunnel
   |
 Internet
   |
   | Encrypted VPN Tunnel
   |
Branch B
3. أهم مميزات VPN
4. Cost Saving

بدل ما أستخدم Private WAN مكلفة، أستخدم Internet وأعمل VPN فوقها.

2. Security

الـVPN يوفر مجموعة من الـsecurity features مثل:

Encryption
Authentication
Integrity
Anti-Replay


3. Scalability

لو الشركة فتحت فرع جديد، بدل ما أعمل Private WAN infrastructure جديدة، أقدر أوصل الفرع بالإنترنت وأعمل VPN.

4. Compatibility / Flexibility

الـVPN يمكن تشغيله فوق أنواع مختلفة من الـInternet connections، مثل:

Fiber
DSL
Cable
وغيرها.
4. VPN Endpoints

الـVPN مش لازم يكون بين Router وRouter فقط.

ممكن يكون بين:

Router ↔ Router
Router ↔ Firewall
Firewall ↔ Firewall
Computer ↔ Firewall
Computer ↔ Router

الـdevice المسؤول عن إنهاء الـVPN Tunnel يسمى غالبًا:

VPN Gateway

والـVPN Gateway ممكن يكون:

Router
Firewall
VPN appliance
5. أنواع الـVPN

عندنا شكلين مهمين جدًا:

1. Site-to-Site VPN

يربط شبكة بشبكة.

مثلاً:

Cairo LAN
    |
VPN Gateway
    |
 Internet
    |
VPN Gateway
    |
Alexandria LAN

المستخدم داخل الـLAN غالبًا لا يحتاج يعرف أن هناك VPN.

الـGateway هو الذي يتولى:

Encapsulation
Encryption
Authentication
Integrity
Decapsulation
6. كيف يعمل Site-to-Site VPN؟

لنفترض:

Network A: 192.168.1.0/24

Network B: 192.168.2.0/24

جهاز في A يريد إرسال packet إلى جهاز في B.

الـVPN Gateway في A يستقبل الـpacket ويقوم بتغليفها داخل الـVPN tunnel.

بشكل مبسط:

Original Packet
      ↓
Encapsulation
      ↓
Encryption
      ↓
Internet
      ↓
VPN Gateway B
      ↓
Decryption
      ↓
Decapsulation
      ↓
Original Packet

وبالتالي الـInternet يرى الـVPN traffic، بينما الـend devices داخل الشبكات تتعامل مع الـoriginal traffic بشكل طبيعي.

7. Remote Access VPN

النوع الثاني هو:

Remote Access VPN

هنا بدل ما أوصل:

Network ↔ Network

أنا أوصل:

User ↔ Company Network

مثلاً موظف قاعد في البيت ويريد الوصول إلى شبكة الشركة:

Employee Laptop
       |
   Internet
       |
 VPN Gateway
       |
Company Network

في هذه الحالة جهاز الموظف نفسه يكون مسؤولًا عن إنشاء الـVPN tunnel.

8. Client-Based vs Clientless VPN

الـRemote Access VPN له شكلان مشهوران:

Clientless VPN

المستخدم يدخل باستخدام Web Browser.

Browser
   ↓
HTTPS
   ↓
VPN Gateway

لا يحتاج المستخدم إلى تثبيت VPN client كامل.

لكن الـaccess يكون عادةً محدودًا للموارد والتطبيقات التي يوفرها الـVPN portal.

Client-Based VPN

هنا المستخدم يقوم بتثبيت VPN client على جهازه.

مثلاً في Cisco كان من أشهر الـclients:

Cisco AnyConnect / Secure Client

في هذه الحالة الجهاز ينشئ VPN tunnel كامل مع الـVPN Gateway.

وبالتالي يمكن أن يحصل المستخدم على network-level access حسب الـpolicies المطبقة.

مثلاً:

Laptop
   |
VPN Tunnel
   |
Company Network
   |
 ├── Web Server
 ├── SSH Server
 ├── File Server
 └── Other Resources
9. SSL VPN و IPsec VPN

من أشهر تقنيات الـVPN التي ستقابلها:

IPsec
SSL/TLS VPN

لكن مهم جدًا نفرق بين technology/protocol وبين client/application.

مثلاً:

OpenVPN هو VPN technology/software مبني على TLS، وليس مجرد protocol من نفس طبقة TCP أو UDP.

10. Enterprise VPN

داخل الشركات، يمكن استخدام تقنيات مختلفة لإنشاء Site-to-Site VPN.

من أهم ما ستقابله:

IPsec
GRE over IPsec
DMVPN
VTI
11. GRE

الـGRE – Generic Routing Encapsulation هو tunneling protocol.

وظيفته الأساسية هي:

Encapsulation / Tunneling

ويمكنه حمل أنواع مختلفة من الـtraffic، بما في ذلك:

Unicast
Multicast
Broadcast

لكن GRE لا يوفر encryption أو authentication أو integrity بنفسه.

إذًا:

GRE = Tunneling

وليس:

GRE = Secure VPN by itself
12. مشكلة IPsec مع Multicast

الـIPsec في الصورة التقليدية للـsite-to-site tunnel لا يوفر لك الطريقة المطلوبة لحمل multicast traffic عبر tunnel في سيناريوهات routing التقليدية.

وهذه مشكلة لو عندك Routing Protocols تعتمد على Multicast.

مثلاً OSPF يستخدم:

224.0.0.5
224.0.0.6

فلو محتاج تمرر OSPF traffic عبر VPN، هنا نحتاج تقنية إضافية.

13. GRE over IPsec

الحل المشهور:

GRE over IPsec

الفكرة:

Original Packet
      ↓
     GRE
      ↓
   IPsec
      ↓
   Internet

يعني:

GRE مسؤول عن Tunneling
IPsec مسؤول عن Security

وبالتالي نحصل على:

GRE
 ├── Tunneling
 ├── Multicast support
 └── Broadcast support

IPsec
 ├── Encryption
 ├── Integrity
 ├── Authentication
 └── Anti-Replay

وبالتالي أصبح بإمكاني نقل routing protocols مثل OSPF عبر tunnel مع توفير security بواسطة IPsec.

14. DMVPN

DMVPN – Dynamic Multipoint VPN

يستخدم في الشبكات التي تحتوي على عدد كبير من الفروع.

بدل ما أعمل tunnel ثابت بين كل فرع وكل فرع، أستخدم تصميم:

             Hub
           /  |  \
          /   |   \
      Spoke Spoke Spoke

والـtunnels بين الـspokes يمكن أن تُنشأ dynamically حسب الحاجة.

DMVPN يعتمد على تقنيات مهمة، منها:

mGRE – Multipoint GRE
NHRP
IPsec

والتفاصيل المتقدمة للـDMVPN عادةً تحتاج دراسة منفصلة.

15. VTI

من الحلول الأخرى:

VTI – Virtual Tunnel Interface

وهي طريقة لإنشاء virtual tunnel interface واستخدام IPsec معها.

ومن مميزاتها أنها تساعد في تبسيط تصميمات الـIPsec مقارنةً باستخدام GRE over IPsec في بعض السيناريوهات، وتدعم تمرير أنواع traffic التي تحتاجها بعض تصميمات الـrouting.

16. Service Provider VPN

لما يكون الـVPN مقدمًا من الـISP نفسه، الوضع مختلف.

الـISP ممكن يقدم لك VPN service تربط فروع شركتك ببعض.

أشهر مثال:

MPLS VPN

والـMPLS يمكن استخدامه لتقديم:

Layer 2 VPN
Layer 3 VPN
17. MPLS

MPLS – Multiprotocol Label Switching

الـMPLS لا يعتمد على الـdestination IP فقط في forwarding.

بدل ذلك يستخدم:

Labels

بشكل مبسط:

Customer Packet
      ↓
MPLS Label
      ↓
MPLS Network
      ↓
Remove Label
      ↓
Customer Network

الـcustomer غالبًا لا يحتاج أن يعرف تفاصيل الـMPLS core.

والـMPLS يعتبر تقنية تقع بين Layer 2 وLayer 3، لذلك ستسمع أحيانًا وصف:

Layer 2.5

18. Enterprise VPN vs Service Provider VPN

مهم جدًا تفرق بينهم:

Enterprise VPN

الشركة نفسها تقوم بإنشاء الـVPN.

مثلاً:

Company Router
       |
    Internet
       |
Company Router

تقنيات ممكن تستخدمها:

IPsec
GRE over IPsec
DMVPN
VTI
Service Provider VPN

الـISP نفسه يقدم لك الـVPN service.

مثلاً:

Branch
  |
ISP Network
  |
Branch

ومن أشهر التقنيات:

MPLS VPN

19. IPsec

الـIPsec هو مجموعة من الـprotocols والـstandards التي توفر security للـIP traffic.

وهو IETF standard، ولذلك يمكن أن تجده في منتجات من شركات مختلفة، مثل:

Cisco
Fortinet
Palo Alto
وغيرها.

الـIPsec يمكن استخدامه في:

Site-to-Site VPN
Remote Access VPN
20. Security Services التي يوفرها IPsec

أهم security features:

1. Confidentiality

حماية سرية البيانات باستخدام Encryption.

Plaintext
   ↓
Encryption + Key
   ↓
Ciphertext

لو attacker التقط الـtraffic، لا يستطيع قراءة الـdata بدون المفتاح المناسب.

2. Integrity

التأكد أن البيانات لم يتم تعديلها أثناء النقل.

يتم استخدام cryptographic hash/MAC mechanisms للتحقق من سلامة الرسالة.

من الخوارزميات التاريخية التي ستجدها في المناهج:

MD5
SHA-1
SHA-2

لكن MD5 وSHA-1 يعتبران قديمين وغير مناسبين للتصميمات الحديثة الحساسة أمنيًا.

3. Authentication

التأكد من هوية الطرف الآخر.

يمكن أن يتم authentication باستخدام:

Pre-Shared Key (PSK)
Digital Certificates / RSA-based authentication
4. Anti-Replay

يمنع المهاجم من أخذ packet صحيحة وإعادة إرسالها مرة أخرى.

مثلاً:

Packet 1
Packet 2
Packet 3

لو attacker قام بإعادة إرسال:

Packet 2

مرة أخرى، الـVPN يمكنه اكتشاف أنها Replay ورفضها.

21. IPsec ليس Protocol واحدًا

نقطة مهمة جدًا:

IPsec عبارة عن Suite of Protocols.

ومن أهم مكوناته:

AH
ESP
IKE
22. AH – Authentication Header

الـAH يوفر:

Integrity
Authentication

لكن:

AH لا يوفر Encryption / Confidentiality.

يعني:

AH
 ├── Integrity ✓
 ├── Authentication ✓
 └── Encryption ✗

لذلك استخدامه أقل شيوعًا من ESP في الـVPNs الحديثة.

23. ESP – Encapsulating Security Payload

الـESP هو الأكثر استخدامًا في IPsec VPN.

يمكنه توفير:

Confidentiality
Integrity
Authentication
Anti-Replay protection

بشكل مبسط:

ESP
 ├── Encryption ✓
 ├── Integrity ✓
 ├── Authentication ✓
 └── Anti-Replay ✓

لذلك غالبًا ستجد الـVPN يستخدم ESP بدل AH.

24. IKE

IKE – Internet Key Exchange

وظيفته الأساسية هي مساعدة الطرفين في إنشاء الـsecurity parameters والـkeys المطلوبة للـIPsec.

بدل ما أقول:

"خلاص، أنا هبعتلك المفتاح السري بتاعي على الإنترنت."

لا، نحتاج عملية Negotiation آمنة.

IKE يساعد الطرفين على الاتفاق على أشياء مثل:

Authentication method
Encryption algorithm
Integrity algorithm
Diffie-Hellman group
وغيرها من الـsecurity parameters

والنتيجة تكون Security Associations (SAs).

25. Security Association – SA

الـSA عبارة عن مجموعة من الـsecurity parameters التي اتفق عليها الطرفان.

مثلاً:

Encryption: AES
Integrity: SHA-256
Authentication: RSA / Certificate
DH Group: Group X

الطرفان يجب أن يكون لديهما إعدادات متوافقة لكي يستطيع الـVPN tunnel أن يتم بنجاح.

26. PSK vs Digital Certificates
Pre-Shared Key

الطرفان يتفقان مسبقًا على secret مشترك.

Router A
   ↕
Shared Secret
   ↕
Router B
Digital Certificates

يتم استخدام certificates وpublic-key cryptography للتحقق من الهوية.

وهذا مناسب أكثر في البيئات الكبيرة التي يوجد فيها عدد كبير من الأجهزة.

27. Symmetric Encryption

في عملية الـencryption، الـIPsec يستخدم symmetric encryption algorithms لتشفير البيانات.

في الـsymmetric encryption:

نفس الـsecret key يستخدم للتشفير وفك التشفير.

مثال:

Plaintext
   +
 Secret Key
   ↓
Encryption
   ↓
Ciphertext

ثم:

Ciphertext
   +
 Same Key
   ↓
Decryption
   ↓
Plaintext
28. أمثلة على Encryption Algorithms
DES

يستخدم key size تاريخيًا قدره:

56-bit

وهو الآن قديم وغير آمن.

3DES

يقوم بعملية DES عدة مرات، وكان يستخدم:

168-bit effective keying in common descriptions

لكنه أيضًا أصبح قديمًا.

AES

أقوى وأكثر استخدامًا في الأنظمة الحديثة.

أحجام المفاتيح الشائعة:

AES-128
AES-192
AES-256
29. Integrity – HMAC

الـIntegrity تهدف للتأكد من أن الـdata لم يتم تعديلها.

من الطرق المستخدمة:

HMAC

والـHMAC يستخدم:

Data + Secret Key
       ↓
    Hash/MAC
       ↓
 Authentication Tag

الطرف الآخر يعيد الحساب ويتأكد أن القيمة متوافقة.

من الخوارزميات التي قد تستخدم مع HMAC:

HMAC-MD5
HMAC-SHA

والتصميمات الحديثة تفضل SHA-2 أو خوارزميات أحدث بدل MD5.

30. Diffie-Hellman

هنا توجد نقطة مهمة جدًا:

Diffie-Hellman ليس بروتوكولًا هدفه إرسال الـpassword أو نقل الـkeys مباشرة.

وظيفته الأساسية هي:

Key Agreement

أي أن الطرفين يستطيعان الاتفاق على shared secret عبر قناة غير موثوقة، بدون إرسال الـsecret نفسه بشكل مباشر.

بشكل مبسط:

Router A                    Router B
   │                           │
   │──── DH Exchange ─────────│
   │                           │
   └──── Shared Secret ───────┘

بعد ذلك يمكن استخدام الـderived keys في عمليات التشفير والحماية.

31. Diffie-Hellman Groups

يوجد عدد من الـDH groups، مثل:

Group 1
Group 2
Group 5
Group 14
Group 15
Group 16
Group 19
Group 20
Group 21
...

والـgroups الحديثة المبنية على Elliptic Curve Cryptography (ECC) يمكنها توفير مستوى أمني قوي بكفاءة أفضل من بعض الـgroups القديمة.

32. الصورة الكاملة للـIPsec VPN

لو أردنا تجميع كل الكلام:

                 IPsec VPN
                     │
        ┌────────────┼────────────┐
        │            │            │
   Confidentiality Integrity  Authentication
        │            │            │
   Encryption      HMAC       PSK/Certificate
        │
        └────────────┬────────────
                     │
                Anti-Replay
                     │
                  IKE
                     │
             Key Negotiation
                     │
              Diffie-Hellman
33. مقارنة سريعة مهمة للمذاكرة

Technology  	Tunneling	               Encryption	   Integrity	  Authentication	Multicast
GRE	                      ✓	                             ✗	               ✗	                 ✗	                   ✓
IPsec/ESP	              ✓*	                             ✓	                ✓	                ✓	     محدود في التصميم التقليدي
GRE over IPsec	  ✓                                ✓	                 ✓	               ✓	                     ✓
DMVPN	              ✓	                 باستخدام IPsec	 باستخدام IPsec 	باستخدام IPsec	      ✓
MPLS VPN	Provider-based	يعتمد على التصميم	يعتمد على التصميم	 على التصميم	حسب نوع الخدمه

* الـIPsec نفسه عبارة عن suite، وطريقة الـtunneling تعتمد على الـmode والتكوين المستخدم.

أهم نقاط تحفظها من المحاضرة
VPN = Private logical network over a public network.
أهم نوعين:
Site-to-Site VPN
Remote Access VPN

Site-to-Site:

Gateway ↔ Gateway

Remote Access:

User ↔ Gateway
Remote Access ممكن يكون:
Clientless
Client-Based



GRE = Tunneling وليس encryption.


GRE over IPsec = GRE للتونيل + IPsec للـsecurity.

DMVPN = Dynamic Multipoint VPN ويعتمد على mGRE وNHRP وIPsec.

MPLS VPN يكون مقدمًا من الـService Provider.

IPsec = Suite of protocols وليس protocol واحد فقط.

AH:
Integrity
Authentication
لا يوجد Encryption.
ESP:
Encryption
Integrity
Authentication
Anti-Replay.
IKE مسؤول عن negotiation وإدارة الـkeys والـSecurity Associations.
Diffie-Hellman = Key Agreement وليس إرسال password.
Symmetric encryption يستخدم نفس الـsecret key للتشفير وفك التشفير.
أمثلة قديمة:
DES
3DES
MD5
SHA-1
في الأنظمة الحديثة، ستجد استخدامًا أكبر لـ:
AES
SHA-2
ECC-based cryptography.

