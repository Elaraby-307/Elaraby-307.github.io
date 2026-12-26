---
order: 17
---


## 1. ما هو ICMP؟

الـ **ICMP** اختصار لـ:

**Internet Control Message Protocol**

وهو Protocol مرتبط بالـ **IP Protocol**، ويعمل مع كل من:

- IPv4 → **ICMPv4**
- IPv6 → **ICMPv6**

ومن المهم جدًا أن نفهم أن الـ ICMP لا يعمل بشكل مستقل عن الـ IP، بل يتم تغليفه داخل IP Packet.

بمعنى أن الـ ICMP Message تكون داخل الـ IP Packet، والـ IP Packet يتم وضعها داخل الـ Data Link Frame مثل Ethernet Frame.

يمكن تصور الـ Encapsulation بالشكل التالي:

**Ethernet Header → IP Header → ICMP Data**

ولا يوجد هنا:

- TCP Header
- UDP Header

لأن الـ ICMP ليس TCP ولا UDP.

---

# 2. الـ Ping والـ ICMP

من أهم استخدامات الـ ICMP هو تنفيذ أمر:

**ping**

وهنا توجد نقطة مهمة جدًا:

> **Ping ليس Protocol، وإنما Command يعتمد على ICMP Protocol.**

لذلك لو سُئلت في Interview:

**Ping يعمل على أي Port؟**

الإجابة:

لا يوجد Port للـ Ping؛ لأن الـ Ping يعتمد على ICMP، وليس TCP أو UDP.

بالتالي لا نقول:

- Ping يستخدم TCP Port
- Ping يستخدم UDP Port

ولكن نقول:

**Ping → ICMP**

---

# 3. ما وظيفة ICMP؟

الـ ICMP له استخدامات متعددة، وليس مجرد Protocol خاص بالـ Ping.

من أهم استخداماته:

1. **Host Reachability**
2. **Destination / Service Unreachable**
3. **Time Exceeded**
4. المساعدة في **Neighbor Discovery**
5. المساعدة في **Duplicate Address Detection – DAD**
6. استخدامه مع **Router Solicitation / Router Advertisement**
7. استخدامه في أدوات مثل **Ping و Traceroute/Tracert**

---

# 4. Host Reachability

أول استخدام مهم للـ ICMP هو:

**Host Reachability**

أي أنني أريد أن أعرف:

> هل أستطيع الوصول إلى هذا الـ Host أم لا؟

مثلًا عندنا جهاز:

`192.168.30.1`

وأنا أريد التأكد أنني أستطيع الوصول إليه.

أستخدم:

```
ping 192.168.30.1
```

الجهاز يقوم بإرسال **ICMP Echo Messages** إلى الـ Destination.

وفي أغلب الأنظمة يتم إرسال أكثر من Echo Message.

إذا قام الـ Destination بالرد، فهذا يعطيني مؤشرًا أن الاتصال بين الطرفين يعمل.

---

# 5. ICMP Echo Request و Echo Reply

عملية الـ Ping تعتمد على نوعين من الرسائل:

**Echo Request**

وهي الرسالة التي يرسلها الجهاز الذي يقوم بالـ Ping.

ثم إذا كان الـ Destination يستطيع الرد، يقوم بإرسال:

**Echo Reply**

فتصبح العملية:

**Source → Echo Request → Destination**

ثم:

**Destination → Echo Reply → Source**

إذا حصلت على Echo Reply، فهذا يعني أن الـ Destination استطاع استقبال الرسالة والرد عليها.

---

# 6. عدد رسائل الـ Ping

عدد الـ Echo Requests التي يتم إرسالها يختلف حسب الـ Operating System أو الجهاز.

مثلًا حسب ما ورد في المحاضرة:

- Windows قد يرسل 4 Messages.
- بعض الأجهزة الأخرى قد ترسل 5.
- Cisco قد ترسل 4.

إذن عدد الـ Ping Messages ليس قاعدة ثابتة لكل الأجهزة.

---

# 7. ماذا يعني نجاح الـ Ping؟

لو أرسلت Ping إلى جهاز معين وحصلت على Reply، فهذا يعني أن هناك Connectivity بين الطرفين على المسار الذي تم اختباره.

بالتالي لو كنت أريد اختبار إمكانية الوصول إلى جهاز:

`192.168.30.1`

وقام الجهاز بالرد، فهذا يعطيني مؤشرًا أن الطريق إلى هذا الـ Destination يعمل.

لكن يجب الانتباه:

> نجاح الـ Ping لا يعني بالضرورة أن كل Services الموجودة على الجهاز تعمل.

فالـ Ping يختبر إمكانية الوصول باستخدام ICMP، وليس كل Application أو Service موجودة على الجهاز.

---

# 8. Destination / Service Unreachable

من استخدامات ICMP أيضًا أن يخبر الـ Source بأن الـ Destination أو الـ Service المطلوبة غير قابلة للوصول.

وهنا تظهر أهمية:

**ICMP Type & Code**

كل ICMP Error Message تحتوي على:

- **Type**
- **Code**

والـ Code يحدد السبب بشكل أكثر تفصيلًا.

بمعنى أن:

**Type** يحدد نوع المشكلة بشكل عام.

بينما:

**Code** يعطي تفاصيل أكثر عن المشكلة.

---

# 9. ICMP Type و Code

في المحاضرة تم توضيح أن الـ Code يمكن أن يعبّر عن أسباب مختلفة للمشكلة.

على سبيل المثال، في بعض رسائل Unreachable:

- Code معين يشير إلى أن الـ Network غير قابلة للوصول.
- Code آخر يشير إلى أن الـ Host غير قابل للوصول.
- Code آخر يشير إلى مشكلة مرتبطة بالـ Protocol.
- Code آخر يشير إلى أن الـ Port غير قابل للوصول.

إذن لا نحفظ الرقم وحده بدون معرفة الـ Type، لأن معنى الـ Code يعتمد على الـ ICMP Message Type.

وفي IPv6 توجد ICMPv6 Messages وCodes إضافية مقارنة بالـ IPv4، لذلك استخدامات ICMPv6 أوسع.

---

# 10. ICMP Security

الـ ICMP مهم جدًا في الشبكات، لكن السماح به بدون أي Restrictions قد يمثل خطرًا أمنيًا.

لماذا؟

لأن المهاجم يمكنه استخدام ICMP Traffic في عمليات مختلفة لإزعاج أو استهلاك موارد جهاز آخر.

مثلًا يمكن للمهاجم إرسال عدد كبير جدًا من ICMP Messages إلى Server.

ولو كانت الرسائل كبيرة جدًا أو كان عددها ضخمًا، فقد يؤدي ذلك إلى استهلاك:

- Bandwidth
- CPU Resources
- Memory
- Network Resources

وقد يدخل ذلك في هجمات **Denial of Service / Distributed Denial of Service** حسب السيناريو.

لذلك يمكن استخدام Firewall Rules لتقييد أو منع أنواع معينة من ICMP Traffic.

---

# 11. هل يجب إغلاق ICMP بالكامل؟

ليس بالضرورة.

الفكرة ليست:

> ICMP سيئ ولذلك يجب إغلاقه.

ولكن الأفضل هو التحكم فيه حسب احتياج الشبكة.

قد يتم منع بعض ICMP Traffic من الـ Users أو من مصادر خارجية، مع السماح بالأنواع المطلوبة للتشخيص أو تشغيل بعض وظائف الشبكة.

إذن:

**ICMP مهم للـ Troubleshooting، وفي نفس الوقت يجب التعامل معه من منظور Security.**

---

# 12. ICMP و Layer 3 Loops

من استخدامات ICMP المهمة:

**الإبلاغ عن مشكلة Time Exceeded**

وهذا يرتبط بمشكلة تسمى:

**Layer 3 Loop**

---

# 13. ما هو Layer 3 Loop؟

تخيل أن لدينا مجموعة Routers:

**R1 → R2 → R3 → R1**

ولو حصل خطأ في الـ Routing Tables، يمكن أن يقوم الـ Packet بالدوران بين الـ Routers بدلًا من الوصول إلى الـ Destination.

مثلًا:

```
R1 → R2
↑     ↓
R3 ←
```

الـ Packet تستمر في الدوران.

وهذا يسمى:

**Routing Loop / Layer 3 Loop**

وقد يحدث بسبب:

- خطأ بشري في Static Routing.
- مشكلة في Routing Configuration.
- وفي بعض الحالات بسبب مشاكل في Routing Protocols.

---

# 14. كيف يمنع الـ TTL الـ Loop؟

كل IP Packet تحتوي على قيمة اسمها:

**TTL — Time To Live**

مثلاً يمكن أن يبدأ الـ TTL بقيمة:

`128`

كل Router يمر عليه الـ Packet يقوم بتقليل الـ TTL بمقدار:

`1`

مثلاً:

```
Source
TTL = 128
   ↓
Router 1
TTL = 127
   ↓
Router 2
TTL = 126
   ↓
Router 3
TTL = 125
```

وهكذا.

إذا استمر الـ Packet في الـ Loop، فإن الـ TTL سيستمر في الانخفاض.

---

# 15. ماذا يحدث عندما يصل TTL إلى 0؟

عندما يصل الـ TTL إلى قيمة تجعل الـ Packet تنتهي، لا يقوم الـ Router بإرسالها مرة أخرى بقيمة TTL تساوي `0`.

بل يقوم بإسقاط الـ Packet.

ثم يرسل **ICMP Error Message** إلى الـ Source ليخبره أن:

**Time Exceeded**

حدث للـ Packet.

وبالتالي يعرف الـ Source أن الـ Packet لم تصل إلى الـ Destination بسبب انتهاء الـ TTL.

---

# 16. Time Exceeded

إذن:

**Time Exceeded**

هي ICMP Message يتم إرسالها عندما تنتهي صلاحية الـ Packet بسبب انتهاء الـ TTL.

وهذه الآلية مهمة جدًا في:

- اكتشاف Routing Loops.
- عمل Traceroute / Tracert.

وهنا نبدأ نفهم العلاقة بين:

**TTL + ICMP + Traceroute**

---

# 17. ICMP و IPv6

استخدام ICMP مع IPv6 أكبر وأهم من استخدامه مع IPv4.

في IPv6 لدينا:

**ICMPv6**

وهو جزء أساسي من وظائف IPv6.

من أهم الأشياء التي يعتمد عليها IPv6 باستخدام ICMPv6:

- Neighbor Discovery
- Router Solicitation
- Router Advertisement
- Neighbor Solicitation
- Neighbor Advertisement
- Duplicate Address Detection
- Address Resolution

---

# 18. ICMPv6 و Neighbor Discovery

في IPv4 كنا نستخدم:

**ARP**

للحصول على الـ MAC Address المرتبط بـ IPv4 Address.

أما في IPv6 فلا يوجد ARP.

بدلًا منه يتم استخدام:

**Neighbor Discovery Protocol – NDP**

وهو يعتمد على:

**ICMPv6**

ومن أهم رسائله:

- Router Solicitation — RS
- Router Advertisement — RA
- Neighbor Solicitation — NS
- Neighbor Advertisement — NA

---

# 19. Router Solicitation

عندما يكون الجهاز يريد معرفة معلومات عن الشبكة والـ Router، يستطيع إرسال:

**Router Solicitation**

إلى الـ Router.

والـ Router يقوم بالرد باستخدام:

**Router Advertisement**

---

# 20. Router Advertisement

الـ Router Advertisement تحتوي على معلومات مهمة عن الشبكة.

ومن ضمن هذه المعلومات:

**Network Prefix**

وبالتالي يستطيع الـ Host معرفة الـ Network Part الخاص به وتكوين الـ IPv6 Address.

والـ Router يستطيع أيضًا إرسال Router Advertisements بشكل دوري حتى بدون أن يرسل الـ Host Router Solicitation أولًا.

---

# 21. ICMPv6 و DAD

من وظائف ICMPv6 أيضًا:

**Duplicate Address Detection — DAD**

بعد أن يقوم الجهاز بتكوين IPv6 Address، يحتاج إلى التأكد من أن هذا الـ Address غير مستخدم بواسطة جهاز آخر.

لذلك يرسل:

**Neighbor Solicitation**

إذا كان هناك جهاز آخر يستخدم نفس الـ Address، يستطيع أن يرد.

وبالتالي يعرف الجهاز أن هناك:

**Address Conflict**

أما إذا لم يحصل على رد، يستطيع استخدام الـ Address.

---

# 22. ICMPv6 و Address Resolution

في IPv6، عندما يريد جهاز إرسال Packet إلى جهاز آخر على نفس الشبكة، يحتاج إلى معرفة الـ MAC Address الخاص بالـ Destination.

بدل ARP الموجود في IPv4، يتم استخدام:

**Neighbor Solicitation / Neighbor Advertisement**

بالتالي:

**IPv4 → ARP**

بينما:

**IPv6 → ICMPv6 Neighbor Discovery**

---

# 23. ICMP و Dynamic IPv6 Address Assignment

ICMPv6 له دور مهم في عملية الحصول على IPv6 Address بشكل Dynamic.

الجهاز يمكن أن يرسل:

**Router Solicitation**

والـ Router يرد بـ:

**Router Advertisement**

ومن خلال الـ RA يحصل الجهاز على معلومات تساعده في تكوين الـ IPv6 Address.

إذن ICMPv6 هنا يساعد في عملية **IPv6 Address Autoconfiguration**.

---

# 24. Ping

من أشهر Applications التي تستخدم ICMP:

**Ping**

والهدف الأساسي منه:

**Check Connectivity**

مثلاً:

```
ping 192.168.1.1
```

إذا حصلت على Replies، فهذا يشير إلى أن الاتصال بالـ Destination يعمل.

وفي Cisco يمكن تنفيذ Ping من الـ Privileged EXEC Mode:

```
Router# ping 192.168.1.1
```

---

# 25. رموز الـ Ping في Cisco

عند تنفيذ Ping على أجهزة Cisco، يمكن أن تظهر رموز مختلفة.

من أهمها:

### `!`

تعني:

**Successful Reply**

أي أن الـ Ping نجح.

### `.`

تعني:

**Timeout**

أي أن الـ Reply لم يصل في الوقت المحدد.

### `U`

تعني:

**Destination Unreachable**

أي أن هناك مشكلة تمنع الوصول إلى الـ Destination.

---

# 26. لماذا قد يفشل أول Ping؟

أحيانًا تلاحظ أن أول Ping يفشل بينما الـ Pings التالية تنجح.

مثلاً:

```
.!!!!
```

هذا قد يحدث لأن الجهاز يحتاج أولًا إلى معرفة معلومات Layer 2 المطلوبة لإرسال الـ Packet.

في IPv4 قد يحتاج إلى:

**ARP Resolution**

وفي IPv6 قد يحتاج إلى:

**Neighbor Discovery**

وبعد أن يتم بناء المعلومات المطلوبة، تبدأ الـ Packets التالية في الوصول بشكل طبيعي.

لذلك:

> فشل أول Ping لا يعني بالضرورة وجود مشكلة في الشبكة.

---

# 27. Ping على Loopback Address

في IPv4 يوجد:

`127.0.0.1`

وهو:

**Loopback Address**

إذا نفذت:

```
ping 127.0.0.1
```

وحصلت على Reply، فهذا يعني أن الـ TCP/IP Stack الخاص بـ IPv4 يعمل على الجهاز.

الفكرة أن الـ Packet لا تحتاج إلى الخروج إلى الشبكة، وإنما يتم اختبار الـ IP Stack داخل الجهاز نفسه.

---

# 28. IPv6 Loopback

في IPv6 يوجد Loopback Address:

`::1`

فإذا نفذت:

```
ping ::1
```

وحصلت على Reply، فهذا يدل على أن IPv6 Protocol Stack يعمل على الجهاز.

إذن:

**IPv4 Loopback**

`127.0.0.1`

**IPv6 Loopback**

`::1`

---

# 29. Ping على Default Gateway

إذا قمت بعمل Ping على الـ Default Gateway ونجح:

فهذا يدل على أنك تستطيع الوصول إلى الـ Gateway الموجود على الشبكة المحلية.

وهذه خطوة مهمة جدًا في الـ Troubleshooting.

يمكنك اختبار الاتصال تدريجيًا:

**الجهاز → Default Gateway → خارج الشبكة → Destination**

إذا كان الـ Gateway نفسه لا يرد، فهناك مشكلة محتملة داخل الـ Local Network.

---

# 30. Ping إلى جهاز خارج الشبكة

إذا قمت بعمل Ping إلى جهاز خارج الشبكة وحصلت على Reply، فهذا يشير إلى أن الـ Routers الموجودة في الطريق استطاعت تمرير الـ Packet والـ Reply بنجاح.

وبالتالي الـ Ping يعتبر من أهم أدوات:

**Network Troubleshooting**

---

# 31. Traceroute / Tracert

هناك Tool أخرى تعتمد على ICMP وهي:

**Traceroute**

على Linux:

```
traceroute
```

وعلى Windows:

```
tracert
```

وعلى أجهزة Cisco يوجد:

```
traceroute
```

وظيفتها الأساسية هي معرفة:

> ما هو المسار الذي تسلكه الـ Packet للوصول إلى الـ Destination؟

وبالتالي نستطيع معرفة عدد الـ **Hops** والـ Routers الموجودة في الطريق.

---

# 32. ما معنى Hop؟

الـ **Hop** يمثل Router تمر من خلاله الـ Packet أثناء انتقالها من Source إلى Destination.

مثلاً لو عندنا:

```
PC
 ↓
R1
 ↓
R2
 ↓
R3
 ↓
Server
```

فالمسار يحتوي على:

- Hop 1 → R1
- Hop 2 → R2
- Hop 3 → R3

وبالتالي Traceroute يمكن أن يعرض لنا الـ IP Address الخاص بكل Router في المسار.

---

# 33. كيف يعمل Traceroute؟

هنا تظهر أهمية:

**TTL**

Traceroute يبدأ بإرسال Packet بقيمة:

**TTL = 1**

عندما تصل إلى أول Router:

```
TTL = 1
```

الـ Router يقللها، فتنتهي صلاحيتها.

فيقوم بإسقاط الـ Packet وإرسال:

**ICMP Time Exceeded**

إلى الـ Source.

وبالتالي الـ Source يعرف:

> أول Router في الطريق هو هذا الـ Router.

---

# 34. اكتشاف الـ Second Hop

بعد ذلك يقوم Traceroute بإرسال Packet جديدة:

**TTL = 2**

الـ Packet تمر من أول Router:

```
TTL 2 → TTL 1
```

ثم تصل إلى Router الثاني.

عند Router الثاني تنتهي صلاحية الـ Packet، فيرسل Router 2:

**ICMP Time Exceeded**

إلى الـ Source.

وبالتالي يعرف الجهاز:

> Router 2 هو الـ Second Hop.

---

# 35. اكتشاف باقي الـ Hops

تتكرر نفس العملية:

```
TTL = 1 → اكتشاف Hop 1
TTL = 2 → اكتشاف Hop 2
TTL = 3 → اكتشاف Hop 3
TTL = 4 → اكتشاف Hop 4
...
```

وهكذا يستطيع Traceroute تكوين صورة عن المسار الذي تسلكه الـ Packets.

---

# 36. لماذا يتم إرسال أكثر من Packet لكل Hop؟

Traceroute عادة لا يرسل Packet واحدة فقط لكل Hop.

بل يرسل عدة Packets.

والهدف هو الحصول على أكثر من قياس للـ:

**Round Trip Time — RTT**

---

# 37. Round Trip Time – RTT

الـ RTT هو:

> الوقت الذي تستغرقه الـ Packet في الذهاب إلى الطرف الآخر ثم عودة الـ Response.

مثلاً:

```
Source
   ↓
Router
   ↓
ICMP Response
   ↓
Source
```

الوقت المستغرق في الذهاب والعودة هو:

**Round Trip Time**

ويتم عرض أكثر من قيمة حتى نستطيع تكوين فكرة عن الـ Delay في الطريق.

---

# 38. استخدام Traceroute في الـ Troubleshooting

Traceroute أداة مهمة جدًا لمهندس الشبكات، خصوصًا في:

**Routing Troubleshooting**

مثلاً أنت محدد Route معين وتريد التأكد أن الـ Traffic يسلك المسار الصحيح.

تقوم بعمل:

```
traceroute <destination>
```

ثم تنظر إلى الـ Hops.

إذا كان المسار مطابقًا للمسار المتوقع، فهذا يعطيك مؤشرًا أن الـ Routing يعمل بالشكل المطلوب.

---

# 39. اكتشاف الـ Delay أو Congestion

Traceroute لا يعرض فقط الـ IP Addresses الخاصة بالـ Hops.

بل يعرض أيضًا الـ RTT.

مثلاً لو عندك:

```
Hop 1 → 1 ms
Hop 2 → 2 ms
Hop 3 → 150 ms
Hop 4 → 3 ms
```

ستلاحظ أن Hop 3 لديه Delay كبير مقارنة بالباقي.

وهذا قد يكون مؤشرًا على وجود:

- High Load
- Congestion
- Network Problem

لكن يجب الانتباه أن ارتفاع RTT في Hop معين **لا يعني وحده** أن هذا الـ Router نفسه هو سبب المشكلة؛ قد يكون الجهاز يعطي أولوية منخفضة لردود ICMP. لذلك نستخدم النتائج كجزء من عملية الـ Troubleshooting وليس كدليل وحيد.

---

# 40. لماذا يظهر `*` في Traceroute؟

أحيانًا أثناء عمل Traceroute نجد:

```
*    *    *
```

الـ `*` تعني أن الـ Probe لم يحصل على Response في الوقت المتوقع.

قد يكون السبب أن الـ Router أو الـ Firewall:

- لا يرسل ICMP Error Messages.
- يمنع هذا النوع من Traffic.
- يقوم بعمل Filtering للـ Traceroute.
- لا يعطي أولوية للـ ICMP Responses.

لذلك:

> ظهور `*` لا يعني بالضرورة أن الـ Router Down.

قد يكون الـ Router يعمل بشكل طبيعي، لكنه لا يسمح بالـ Traceroute أو لا يرد على الـ ICMP Probes.

---

# 41. Security وتأثير الـ Firewall على Traceroute

عندما تعمل:

```
tracert 8.8.8.8
```

قد تمر الـ Packets من خلال عدة Routers وFirewalls.

إذا كان أحد الـ Firewalls يمنع ICMP أو يمنع رسائل الـ Time Exceeded، فلن يستطيع Traceroute إظهار هذا الـ Hop بشكل طبيعي.

فتظهر:

```
Request timed out
```

أو:

```
* * *
```

وهذا لا يعني بالضرورة أن الاتصال نفسه لا يعمل.

قد يكون:

**Forwarding يعمل**

لكن:

**ICMP Response ممنوع.**

---

# 42. العلاقة بين Ping وTraceroute وICMP

من أهم الحاجات التي يجب أن تكون فاهمها في المحاضرة هي العلاقة بين الثلاثة:

### Ping

يستخدم ICMP لاختبار:

**Connectivity / Reachability**

### Traceroute / Tracert

يستخدم الـ TTL ورسائل ICMP لاكتشاف:

**Path / Hops**

### ICMP Time Exceeded

تستخدم لإبلاغ الـ Source أن:

**TTL انتهى**

وهذه الرسالة هي أساس مهم في عمل Traceroute.

---

# 43. الخلاصة النهائية للمحاضرة

الـ **ICMP** هو Protocol مهم جدًا يعمل مع IP، وله استخدامات كثيرة في الشبكات.

أهم استخداماته:

**1. Host Reachability**

عن طريق:

**Ping → Echo Request / Echo Reply**

**2. Error Reporting**

مثل:

**Destination Unreachable**

**3. Time Exceeded**

عندما ينتهي الـ TTL.

**4. Routing Troubleshooting**

من خلال:

**Traceroute / Tracert**

**5. IPv6 Neighbor Discovery**

من خلال ICMPv6 ورسائل مثل:

- Router Solicitation
- Router Advertisement
- Neighbor Solicitation
- Neighbor Advertisement

**6. Duplicate Address Detection**

من خلال ICMPv6 وNeighbor Discovery.

**7. IPv6 Address Autoconfiguration**

من خلال Router Solicitation وRouter Advertisement.

---

# أهم نقاط الحفظ

- **Ping ليس Protocol؛ Ping Command يعتمد على ICMP.**
- **ICMP لا يستخدم TCP/UDP Ports.**
- **IPv4 يستخدم ICMPv4.**
- **IPv6 يستخدم ICMPv6.**
- **IPv4 يستخدم ARP، بينما IPv6 يستخدم Neighbor Discovery بدلًا منه.**
- **ICMP Echo Request → يرسله الـ Source.**
- **ICMP Echo Reply → يرسله الـ Destination.**
- **TTL يتم تقليله عند كل Router.**
- **انتهاء الـ TTL يؤدي إلى ICMP Time Exceeded.**
- **Traceroute يعتمد على تغيير الـ TTL لاكتشاف الـ Hops.**
- **`!` في Cisco Ping تعني Success.**
- **`.` تعني Timeout.**
- **`U` تعني Destination Unreachable.**
- **`127.0.0.1` هو IPv4 Loopback.**
- **`::1` هو IPv6 Loopback.**
- **`*` في Traceroute تعني عدم وصول Response في الوقت المتوقع، وليس بالضرورة أن الـ Router متوقف.**
- **ICMP مهم جدًا للـ Troubleshooting، لكن يمكن تقييد بعض أنواعه لأسباب أمنية.**