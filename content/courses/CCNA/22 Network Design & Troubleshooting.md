---
order: 21
---



### 1. Budget

أول شيء يجب تحديده هو **الميزانية**.

لا معنى أن أشتري أجهزة Enterprise ضخمة ومكلفة جدًا لشركة صغيرة لديها 10 أجهزة فقط.

لازم أشتري الأجهزة المناسبة لحجم الشبكة واستخدامها الحالي والمستقبلي.

---

### 2. Port Speed

يجب أن أعرف السرعات التي أحتاجها.

مثلًا لو عندي شركة صغيرة بها 10 أجهزة، والـ Traffic قليل، فقد لا أحتاج إلى تجهيزات ذات سرعات ضخمة جدًا.

لكن يجب أن أفكر أيضًا:

> هل الشبكة ستكبر مستقبلًا؟

---

### 3. Scalability

**Scalability** تعني قدرة الشبكة على التوسع.

مثال:

لو أنا بعمل Network في Café وعندي 100 كرسي، فمن المتوقع أن يكون هناك عدد كبير من الـ Mobile Devices المتصلة بالشبكة.

فلا يصح أن أصمم الشبكة على أساس أن عندي 10 أجهزة فقط.

يجب أن أسأل:

- هل عدد المستخدمين سيزيد؟
- هل عدد الـ Access Points سيزيد؟
- هل الـ Traffic سيزيد؟
- هل سأحتاج إلى Switches إضافية؟
- هل الـ Internet Connection ستظل مناسبة؟

التخطيط المبكر يوفر عليّ تغيير الأجهزة بالكامل بعد فترة قصيرة.

---

# 3. Network Documentation

بعد تصميم الشبكة وتنفيذها، من أهم الأشياء عمل **Documentation**.

يعني لا يكفي أن تكون الشبكة شغالة، وإنما يجب أن يكون عندي وصف واضح للشبكة.

## Physical Layout

أعمل رسم يوضح:

- مكان الـ Routers.
- مكان الـ Switches.
- مكان الـ PCs.
- Access Points.
- Printers.
- Cameras.
- Servers.
- الكابلات.
- الـ Ports المستخدمة.

مثلاً:

إذا كان عندي Switch في غرفة معينة، يجب أن أعرف:

> Port 1 → PC 1  
> Port 2 → PC 2  
> Port 3 → Printer

ويفضل أن يكون ترقيم الـ Ports على الـ Switch متوافقًا مع ترقيم الـ Ports الموجودة في الـ Wall Outlet.

---

## Logical Topology

الـ Logical Topology توضح طريقة اتصال الأجهزة منطقيًا، مثل:

- Networks.
- IP Addresses.
- Subnets.
- VLANs.
- Routing.
- Default Gateway.

لذلك في الشبكات الكبيرة خصوصًا نحتاج إلى:

**Physical Topology + Logical Topology**

---

# 4. Redundancy

من أهم مبادئ تصميم الشبكات:

## Redundancy

أي وجود Backup أو بديل للمكونات المهمة.

الهدف الأساسي هو منع:

## Single Point of Failure

يعني وجود جهاز واحد لو تعطل، الشبكة كلها تتوقف.

مثال:

عندي Router واحد فقط مسؤول عن الاتصال بالـ Internet.

لو الـ Router تعطل:

Network

   |

 Router X

   |

 Internet

الاتصال بالـ Internet سيتوقف.

لكن لو عندي Router احتياطي:

             ┌── Router 1 ── Internet

Network ─────┤

             └── Router 2 ── Backup

إذا تعطل Router 1، يمكن استخدام Router 2.

ومن الأفكار المهمة:

> **Two is one, one is none.**

أي أن وجود جهازين مهمين بدل جهاز واحد يقلل احتمالية توقف الخدمة بالكامل.

---

# 5. Traffic Management

حتى في الشبكات الصغيرة والكبيرة، يجب التفكير في كيفية إدارة الـ Traffic.

ليس كل الـ Traffic له نفس الأهمية.

مثلًا عندي:

- Voice Traffic
- Video Traffic
- Email
- Chat
- Web Browsing
- Downloads

لو الشبكة مزدحمة، لا أريد أن تجعل Downloads الثقيلة مكالمة Voice أو Video سيئة.

لذلك نستخدم مفهوم:

## Quality of Service — QoS

الـ QoS يسمح لنا بإعطاء بعض أنواع الـ Traffic **Priority أعلى** من أنواع أخرى.

مثال:

Voice        → High Priority

Video        → High Priority

Email        → Medium Priority

Web          → Medium

Downloads    → Low Priority

وبالتالي يتم تطبيق **Traffic Management** حسب احتياجات الشبكة.

---

# 6. Routing في الـ Small Network

إذا كانت الشبكة صغيرة، غالبًا لا نحتاج إلى Routing Protocol معقد.

يمكن استخدام:

## Static Routing

لأن عدد الـ Networks قليل، وبالتالي يمكن للـ Administrator كتابة الـ Routes يدويًا.

لكن في الشبكات الكبيرة، عدد الـ Networks والـ Routers يزيد جدًا، ولذلك نحتاج غالبًا إلى Dynamic Routing Protocols.

---

# 7. Network Services & Applications

هناك Services يمكن أن تكون موجودة في Small وLarge Networks، مثل:

- SSH
- HTTP/HTTPS
- SMTP
- DNS
- DHCP

هذه الخدمات تساعد في تشغيل وإدارة الشبكة.

---

# 8. Voice & Video Applications

يجب أن نعرف هل الشبكة تحتاج إلى دعم:

- Voice
- Video
- Video Conferencing

مثلاً يمكن استخدام:

## Voice over IP — VoIP

وهو نقل الصوت باستخدام شبكة الـ IP.

مثل استخدام Applications للتواصل الصوتي داخل الشركة.

أما إذا كانت الشركة تحتاج إلى **IP Phones** فعلية، فهذا يحتاج إلى Infrastructure مناسبة وBandwidth وQoS وتصميم أفضل للـ Voice Traffic.

إذن القرار يعتمد على:

- Budget.
- Network requirements.
- Number of users.
- Quality المطلوبة.
- هل نحتاج IP Phones فعلية أم Software Applications؟

---

# 9. Large Networks

عندما تكبر الشبكة، تزداد المتطلبات.

نبدأ نهتم أكثر بـ:

- Scalability.
- Redundancy.
- Traffic Analysis.
- Physical Topology.
- Logical Topology.
- Routing Protocols.
- Performance.
- Security.
- Monitoring.
- Documentation.

---

# 10. Traffic Analysis

من الأشياء المهمة في الشبكات الكبيرة معرفة:

> كمية الـ Traffic الداخلة والخارجة من الشبكة.

نحتاج أن نعرف:

- أي جهاز يستهلك Bandwidth كبير؟
- أي جهاز يستهلك Bandwidth قليل؟
- ما هي التطبيقات التي تستهلك أكبر قدر من الـ Traffic؟
- هل يوجد Bottleneck؟

ومن خلال هذه المعلومات نستطيع تحديد الـ Devices المناسبة.

---

# 11. Device Performance

قبل شراء أي Device، يجب ألا ننظر فقط إلى الـ Network Speed.

نحتاج إلى دراسة:

- CPU Utilization
- RAM
- Storage/Drive
- Network Interfaces
- Non-Network Applications
- عدد الـ Users
- كمية الـ Traffic المتوقعة

لأن الجهاز قد يكون Network-wise جيدًا، لكن الـ CPU أو RAM لا يكفيان للـ Workload المطلوب.

---

# 12. Network Verification

بعد بناء الشبكة، يجب أن أتأكد أن الـ Network تعمل بشكل صحيح.

من أهم الأدوات:

## Ping

الـ Ping يستخدم لاختبار الـ Connectivity بين جهازين.

ويعتمد على:

**ICMP — Internet Control Message Protocol**

الفكرة الأساسية:

Source

   |

ICMP Echo Request

   |

Destination

   |

ICMP Echo Reply

   |

Source

إذا وصل الـ Echo Reply، فهذا مؤشر أن الاتصال يعمل.

---

# 13. Ping Results

عند عمل Ping، يمكن أن تظهر نتائج مختلفة.

## Reply

يعني أن الـ Destination رد على الـ Echo Request.

وهذا يدل غالبًا على وجود Connectivity بين المصدر والـ Destination.

---

## Timeout

يعني أنني لم أحصل على Reply خلال الوقت المحدد.

مثلاً:

Request timed out.

قد يكون السبب:

- الجهاز لا يرد.
- Firewall يمنع ICMP.
- يوجد مشكلة في الـ Network.
- يوجد مشكلة في Routing.
- الـ Destination غير متاح.

لذلك الـ Timeout لا يعني دائمًا أن الجهاز غير موجود.

---

## Destination Host Unreachable

مثل:

Destination host unreachable

هذا يعني أن الجهاز أو الـ Router الذي أرسل الرسالة لا يستطيع الوصول إلى الـ Destination.

قد يكون السبب:

- لا يوجد Route.
- مشكلة في الـ Routing.
- الـ Destination Network غير معروفة.
- لا يستطيع الوصول إلى الـ Host.

وهذا مختلف عن الـ Timeout.

---

# 14. Customizing Ping

يمكن تخصيص الـ Ping باستخدام Options مختلفة.

يمكنني التحكم في:

- عدد الـ Echo Messages.
- حجم الـ Echo Message.
- الـ Timeout.
- الـ Source Interface.
- IPv4 / IPv6.

مثلاً على أجهزة Cisco يمكن استخدام:

ping

ثم تحديد الخيارات المطلوبة بشكل تفاعلي.

---

# 15. Traceroute

أداة أخرى مهمة جدًا في الـ Troubleshooting هي:

## Traceroute

وظيفتها معرفة الـ **Hops** التي تمر بها الـ Packet للوصول إلى Destination.

مثلاً:

PC

 |

Router 1

 |

Router 2

 |

Router 3

 |

Server

Traceroute يساعدني في معرفة المسار.

---

# 16. كيف يعمل Traceroute؟

يعتمد على تغيير قيمة:

## TTL — Time To Live

يبدأ عادةً بـ:

TTL = 1

عندما تصل الـ Packet إلى أول Router، ينخفض الـ TTL، وعندما يصل إلى صفر، يقوم الـ Router بإرجاع رسالة.

ثم يتم إرسال Packet أخرى بـ:

TTL = 2

فتصل إلى Router 2.

ثم:

TTL = 3

وهكذا.

وبالتالي نستطيع معرفة الـ Hops الموجودة بيني وبين الـ Destination.

---

# 17. Traceroute على الأنظمة المختلفة

في Windows:

tracert

أما في Linux وCisco IOS:

traceroute

---

# 18. أهم Traceroute Options

يمكن التحكم في أشياء مثل:

### Maximum Hops

عدد الـ Hops الأقصى.

في Windows يمكن استخدام:

tracert -h 50 10.0.0.2

بدل الـ Default Maximum Hop Count.

### Disable Name Resolution

يمكن جعل الأداة تعرض الـ IP بدل محاولة إظهار أسماء الأجهزة، مثل:

tracert -d 10.0.0.2

### Timeout

يمكن تحديد الوقت الذي تنتظره الأداة قبل اعتبار الـ Hop Timeout.

---

# 19. Ctrl + C

لو أمر مثل Traceroute أو أي Command ما زال يعمل وتريد إيقافه:

Ctrl + C

يوقف العملية.

---

# 20. Windows Network Troubleshooting Commands

من أهم الأوامر في Windows:

ipconfig

ipconfig /all

ipconfig /release

ipconfig /renew

ipconfig /displaydns

nslookup

arp -a

---

# 21. ipconfig

الأمر:

ipconfig

يعرض معلومات أساسية عن الـ Network Interfaces.

مثل:

- IPv4 Address
- Subnet Mask
- Default Gateway

مثلاً:

IPv4 Address:    192.168.1.15

Subnet Mask:     255.255.255.0

Default Gateway: 192.168.1.1

---

# 22. ipconfig /all

لو أردت تفاصيل أكثر:

ipconfig /all

يعرض معلومات إضافية مثل:

- MAC Address
- DHCP Enabled
- IPv4 Address
- IPv6 Address
- Link-local IPv6
- Subnet Mask
- Default Gateway
- DHCP Server
- DNS Servers
- Lease information

لذلك:

> `ipconfig` = Basic Information  
> `ipconfig /all` = Detailed Information

---

# 23. ipconfig /release

الأمر:

ipconfig /release

يطلب من جهاز Windows تحرير الـ DHCP-assigned IP Address.

يعني الجهاز يتوقف عن استخدام الـ IP الذي حصل عليه من DHCP.

---

# 24. ipconfig /renew

بعد ذلك يمكن استخدام:

ipconfig /renew

ليطلب الجهاز IP Address جديدًا من DHCP Server.

بالتالي:

/release → Release current DHCP address

/renew   → Request DHCP address

---

# 25. DNS Cache

الجهاز يحتفظ ببعض نتائج الـ DNS في Cache.

يمكن عرضها باستخدام:

ipconfig /displaydns

الفكرة:

عندما أريد الوصول إلى:

www.example.com

الجهاز قد يبحث أولًا في الـ DNS Cache.

إذا لم يجد الـ Record، يبدأ عملية DNS Resolution للوصول إلى DNS Server.

---

# 26. nslookup

من الأدوات المهمة جدًا في Troubleshooting:

nslookup

تستخدم لاختبار الـ DNS Resolution.

مثلاً:

nslookup www.google.com

إذا رجع لك DNS Server بعنوان IP مناسب للـ Domain، فهذا مؤشر أن الـ DNS Resolution يعمل.

أما إذا حصلت على:

Timeout

فقد تكون هناك مشكلة في:

- DNS Configuration.
- DNS Server.
- Connectivity مع DNS Server.
- Firewall.

---

# 27. مثال مهم في Troubleshooting

لو الـ Internet لا يعمل، لا تبدأ بتغيير DNS مباشرة.

اتبع خطوات منطقية.

### الحالة الأولى

هل الجهاز لديه IP؟

ipconfig

إذا لم يحصل على IP، افحص DHCP أو الـ Network Connection.

---

### الحالة الثانية

هل يستطيع الوصول إلى الـ Default Gateway؟

مثلاً:

ping 192.168.1.1

إذا فشل، فالمشكلة غالبًا داخل الـ Local Network.

---

### الحالة الثالثة

هل يستطيع الوصول إلى Internet باستخدام IP؟

مثلاً يمكن اختبار IP معروف.

إذا نجح الوصول بالـ IP ولكن الـ Domain لا يعمل، فهنا نشك في DNS.

---

### الحالة الرابعة

اختبر DNS:

nslookup www.google.com

إذا فشل، افحص إعدادات DNS.

---

# 28. Linux Network Commands

في Linux توجد أدوات مختلفة.

من الأدوات التقليدية:

ifconfig

لكن في الأنظمة الحديثة غالبًا نستخدم:

ip

مثل:

ip addr

لعرض الـ Interfaces والـ IP Addresses.

---

# 29. ARP

## ARP — Address Resolution Protocol

يستخدم لربط:

IP Address ↔ MAC Address

داخل الـ Local Network.

يمكن عرض الـ ARP Table في Windows باستخدام:

arp -a

الـ ARP Table تحتوي على معلومات مثل:

IP Address       MAC Address

192.168.1.1      xx-xx-xx-xx-xx-xx

---

# 30. لماذا نحتاج ARP؟

لو جهاز يريد إرسال Data إلى جهاز داخل نفس الـ LAN، فهو يحتاج إلى معرفة الـ MAC Address الخاص بالـ Destination.

في حالة الوصول إلى جهاز خارج الـ Local Network، غالبًا يحتاج الجهاز إلى MAC Address الخاص بالـ **Default Gateway**.

لذلك ARP مهم جدًا في عملية الـ Local Communication.

---

# 31. Cisco Troubleshooting Commands

على Cisco Routers وSwitches يوجد عدد كبير من أوامر الـ Verification.

من أهمها:

show running-config

show interfaces

show ip interface brief

show arp

show ip route

show protocols

show version

show cdp neighbors

show cdp neighbors detail

---

# 32. show running-config

show running-config

يعرض الـ Current Configuration الموجودة في الـ RAM.

من خلاله أستطيع معرفة إعدادات الجهاز الحالية.

---

# 33. show interfaces

show interfaces

يعرض تفاصيل الـ Interfaces.

يمكن من خلاله معرفة أشياء كثيرة مثل:

- Interface status.
- Errors.
- Traffic.
- Encapsulation.
- Duplex.
- Speed.
- Packets.
- Interface statistics.

---

# 34. show ip interface brief

من أهم أوامر الـ Troubleshooting:

show ip interface brief

يعرض بشكل مختصر:

- Interface.
- IP Address.
- Method.
- Status.
- Protocol.

مثال:

Interface       IP-Address      Status      Protocol

Gi0/0           192.168.1.1     up          up

Gi0/1           unassigned      administratively down down

---

# 35. فهم Status وProtocol

لدينا جزآن مهمان:

## Status

حالة الـ Physical Layer للـ Interface.

## Protocol

حالة الـ Line Protocol.

---

### Administratively Down

يعني أن الـ Interface تم إغلاقه إداريًا، غالبًا باستخدام:

shutdown

والحل غالبًا:

no shutdown

---

### Up / Up

عادةً هذه أفضل حالة:

Status:   up

Protocol: up

أي أن الـ Interface والـ Line Protocol يعملان.

---

### Up / Down

يعني أن الـ Physical Layer تعمل، لكن هناك مشكلة في الـ Data Link / Line Protocol.

هنا نحتاج إلى فحص:

- Encapsulation.
- Duplex.
- Configuration.
- الطرف الآخر.
- الكابل والـ Interface.

---

# 36. show ip route

الأمر:

show ip route

يعرض الـ Routing Table.

أستخدمه لأعرف:

> هل الـ Router يعرف الطريق إلى الـ Remote Network أم لا؟

إذا حاولت الوصول إلى Network معينة ولم يجد الـ Router Route لها، قد تكون المشكلة في الـ Routing.

---

# 37. show protocols

show protocols

يعرض حالة الـ Interfaces والـ Protocols.

وهو مفيد جدًا في الـ Verification.

---

# 38. show version

show version

يعرض معلومات عن الجهاز مثل:

- Cisco IOS Version.
- Device information.
- Hardware information.
- Memory.
- Uptime.

---

# 39. CDP

## Cisco Discovery Protocol — CDP

بروتوكول خاص بأجهزة Cisco يساعدني على معرفة الأجهزة المتصلة مباشرة بالـ Cisco Device.

الأمر:

show cdp neighbors

يمكن أن يعرض معلومات مثل:

- اسم الجهاز المجاور.
- نوع الجهاز.
- الـ Local Interface.
- الـ Remote Interface.
- Platform.

مثلاً:

Router0

   |

F0/0

   |

F0/1

Router1

CDP يمكن أن يخبرني أن Router0 متصل بـ Router1، وأن الاتصال يتم من خلال Interfaces معينة.

---

# 40. show cdp neighbors detail

للحصول على معلومات أكثر:

show cdp neighbors detail

يمكن أن يعرض تفاصيل إضافية مثل:

- Device ID.
- IP Address.
- Platform.
- Interface.
- Port ID.
- معلومات عن الجهاز المجاور.

وهذا مفيد جدًا عندما تدخل إلى Router ولا تكون لديك صورة كاملة عن الـ Network.

---

# 41. Debug

أداة قوية جدًا في Cisco هي:

debug

الـ Debug يسمح لي بمراقبة الـ Events التي تحدث على الجهاز في الوقت الحقيقي.

يمكن استخدامه مع أشياء كثيرة مثل:

- IP.
- Routing Protocols.
- AAA.
- Crypto.
- وغيرها.

مثلاً:

debug ip packet

يمكن أن يعرض معلومات مرتبطة بالـ IP Packets التي تمر عبر الـ Router.

---

# 42. لماذا Debug خطير؟

الـ Debug يمكن أن يولد **كمية كبيرة جدًا من الرسائل**.

خصوصًا على Router يعمل داخل Network حقيقية.

مثلاً لو شغلت Debug على IP Packets، وكل Packet تمر عبر الـ Router يتم تسجيلها، فقد تظهر كمية ضخمة من الـ Output.

وهذا قد يؤثر على أداء الجهاز.

لذلك:

> استخدم Debug بحذر، وبعد انتهاء الـ Troubleshooting قم بإيقافه.

---

# 43. إيقاف Debug

يمكن إيقاف نوع معين من الـ Debug باستخدام:

no debug ...

ويمكن إيقاف كل الـ Debug باستخدام:

no debug all

ومن المهم جدًا إيقاف الـ Debug بعد الانتهاء.

---

# 44. Terminal Monitor

في Cisco، يمكن استخدام:

terminal monitor

لإظهار رسائل الـ System / Debug على الـ Terminal Session.

وهذا مفيد عند عمل Troubleshooting ومراقبة الأحداث التي تحدث على الجهاز.

---

# 45. مشاكل Speed وDuplex

من المشاكل الشائعة في الشبكات:

### Speed Mismatch

مثلاً:

Device A → 100 Mbps

Device B → 10 Mbps

قد يؤدي ذلك إلى مشاكل في الأداء.

---

### Duplex Mismatch

مثلاً:

Device A → Full Duplex

Device B → Half Duplex

قد يؤدي إلى:

- Performance problems.
- Collisions.
- Errors.
- Poor throughput.

لذلك يجب التأكد من توافق الـ Speed والـ Duplex بين الطرفين.

---

# 46. Auto Negotiation vs Static Configuration

يمكن أن تكون إعدادات الـ Speed والـ Duplex:

- Auto Negotiation.
- Static.

المهم أن تكون الإعدادات متوافقة بين الطرفين.

مثلاً لا تجعل طرفًا يعمل بطريقة Static والطرف الآخر بإعدادات غير متوافقة معه.

---

# 47. Troubleshooting Scenario 1 — No IP Address

إذا كان جهاز Windows يحصل على IP من الـ Range:

169.254.x.x

فهذا يسمى **APIPA**.

غالبًا يعني أن الجهاز لم يحصل على IP Address من DHCP Server.

هنا نبدأ بفحص:

- DHCP Server.
- Network Cable / Wi-Fi.
- Switch Port.
- VLAN.
- DHCP Configuration.
- Connectivity.

---

# 48. Troubleshooting Scenario 2 — Local Network Works, Internet Doesn't

إذا كان الجهاز يستطيع التواصل مع الأجهزة داخل الـ LAN، لكنه لا يستطيع الوصول إلى Internet، فاحتمال وجود مشكلة في:

## Default Gateway

مثلاً:

PC → Local Network ✓

PC → Internet ✗

افحص:

ipconfig

وتأكد من:

Default Gateway

ثم اختبره باستخدام:

ping <gateway-ip>

---

# 49. Troubleshooting Scenario 3 — Remote Network Unreachable

لو الجهاز يستطيع الوصول إلى الشبكة المحلية، لكن لا يستطيع الوصول إلى Remote Network، افحص الـ Routing.

على Cisco:

show ip route

وتأكد أن الـ Router لديه Route إلى الـ Remote Network.

---

# 50. Troubleshooting Scenario 4 — Internet Works but Websites Don't

قد تكون علامة الـ Internet متصلة، لكن عند فتح:

www.google.com

لا يعمل.

هنا من الاحتمالات المهمة:

## DNS Problem

اختبر:

nslookup www.google.com

إذا حصلت على IP Address، فهذا يدل أن DNS Resolution يعمل.

إذا حصل Timeout، افحص:

- DNS Server.
- DNS Configuration.
- Connectivity إلى DNS Server.
- Firewall.

---

# 51. Troubleshooting Methodology

عند حدوث مشكلة في الشبكة، لا نبدأ بتغيير كل شيء عشوائيًا.

نستخدم منهجية منظمة:

### Step 1 — Identify the Problem

حدد المشكلة بالضبط.

هل:

- الجهاز لا يأخذ IP؟
- الـ LAN لا تعمل؟
- الـ Internet لا يعمل؟
- DNS لا يعمل؟
- Remote Network لا يمكن الوصول إليها؟

### Step 2 — Verify

استخدم أدوات مثل:

ipconfig

ping

tracert

nslookup

وعلى Cisco:

show ip interface brief

show ip route

show interfaces

show arp

### Step 3 — Locate the Failure

حدد المكان الذي تتوقف عنده الـ Connectivity.

مثلاً:

PC

 ↓

Switch ✓

 ↓

Router ✓

 ↓

Internet ✗

هنا نعرف أن المشكلة ليست في الـ PC أو الـ Switch غالبًا.

### Step 4 — Fix

بعد تحديد السبب، نصلح المشكلة.

### Step 5 — Verify Again

بعد الإصلاح نعيد الاختبار للتأكد أن المشكلة انتهت.

---

# 52. أهم Commands للمراجعة

## Windows

ipconfig

ipconfig /all

ipconfig /release

ipconfig /renew

ipconfig /displaydns

ping

tracert

nslookup

arp -a

## Linux

ip addr

ip route

ping

traceroute

arp

## Cisco IOS

show running-config

show interfaces

show ip interface brief

show ip route

show arp

show protocols

show version

show cdp neighbors

show cdp neighbors detail

debug ...

no debug all

terminal monitor