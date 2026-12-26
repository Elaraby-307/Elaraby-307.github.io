---
order: 15
---



## 1. لماذا نحتاج إلى IPv6؟

قبل ما نبدأ IPv6، لازم نفتكر إننا كنا بنتكلم عن **IPv4**.

الـ IPv4 Address حجمه:

**32 bits**

وكان النظام القديم بيعاني من مشكلة أساسية جدًا، وهي إن عدد الـ IP Addresses المتاحة محدود.

المسؤول عن توزيع الـ IP Addresses على مستوى العالم هو **IANA**، ومنها يتم توزيع الـ Address Space على الـ RIRs، وبعد ذلك يتم توزيع العناوين على المؤسسات والـ ISPs.

المشكلة إن الـ IPv4 Addresses بدأت تخلص بسبب الزيادة المستمرة في عدد الأجهزة المتصلة بالـ Internet.

ومن أسباب زيادة استهلاك الـ IP Addresses:

- زيادة عدد أجهزة الكمبيوتر.
- زيادة عدد الـ Mobile Phones.
- زيادة عدد الأجهزة المتصلة بالإنترنت.
- ظهور وانتشار الـ **IoT — Internet of Things**.

فأصبح عندنا أجهزة كثيرة جدًا مثل:

- Smart TVs
- Smart Watches
- Cameras
- Refrigerators
- Home Automation Devices

وكل هذه الأجهزة أصبحت تحتاج إلى Network Connectivity وIP Addressing.

لذلك أصبح من الضروري إيجاد حل لمشكلة نفاد IPv4 Addresses.

---

# 2. لماذا لا ننتقل مباشرة من IPv4 إلى IPv6؟

قد يبدو الحل بسيطًا:

> IPv4 Addresses ستنتهي، إذن ننتقل إلى IPv6.

لكن المشكلة أن عملية الـ Migration من IPv4 إلى IPv6 ليست سهلة.

تخيل شركة كبيرة لديها:

- Routers
- Servers
- Computers
- Network Devices
- Applications
- Operating Systems

كل هذه الأجهزة والـ Software تعمل بالفعل باستخدام IPv4.

فليس من السهل أن تأتي فجأة وتغير كل شيء من IPv4 إلى IPv6.

لذلك ظهرت مجموعة من التقنيات التي تسمح لنا باستخدام IPv4 وIPv6 معًا خلال فترة الانتقال.

---

# 3. كيف حاولنا توفير IPv4 Addresses؟

قبل الاعتماد على IPv6، ظهرت عدة حلول تساعدنا على استغلال IPv4 بشكل أفضل.

من أهمها:

1. **Classless Addressing**
2. **FLSM**
3. **VLSM**
4. **NAT**

---

# 4. مشكلة Classful Addressing

في البداية كان IPv4 يعتمد على نظام الـ **Classful Addressing**.

وكانت الـ Addresses مقسمة إلى:

- Class A
- Class B
- Class C
- Class D
- Class E

وكان الاستخدام الأساسي لعناوين الأجهزة في الـ Unicast هو:

- Class A
- Class B
- Class C

أما Class D فكانت مرتبطة بالـ Multicast، وClass E للاستخدامات التجريبية.

المشكلة في الـ Classful Addressing هي أنه كان يؤدي إلى **Wastage كبير جدًا في الـ IP Addresses**.

مثلاً، لو عندي Network صغيرة جدًا تحتاج عددًا قليلًا من الـ Hosts، فقد أضطر إلى استخدام Range أكبر بكثير من احتياجي.

وبالتالي جزء كبير من الـ IP Addresses يضيع بدون استخدام.

---

# 5. FLSM

بعد ذلك بدأنا نستخدم:

**FLSM — Fixed Length Subnet Mask**

فكرة FLSM هي أن كل الـ Subnets تكون **بنفس الحجم**.

لكن المشكلة أن الشبكات المختلفة غالبًا لا تحتاج نفس عدد الـ Hosts.

مثلاً لو عندي:

- Network تحتاج 100 Hosts.
- Network تحتاج 20 Hosts.
- Network تحتاج 5 Hosts.

لو استخدمت FLSM، سأضطر إلى إعطاء كل الشبكات نفس حجم الـ Subnet.

وهذا يؤدي إلى إهدار IP Addresses.

---

# 6. VLSM

لذلك ظهر:

**VLSM — Variable Length Subnet Mask**

فكرة VLSM هي:

> أعطي كل Network حجم الـ Subnet الذي يناسب عدد الـ Hosts الذي تحتاجه.

مثلاً:

- Network كبيرة → Subnet كبيرة.
- Network متوسطة → Subnet متوسطة.
- Network صغيرة → Subnet صغيرة.

وبالتالي نستطيع استغلال الـ IP Addresses بشكل أفضل وتقليل الـ Wastage.

الفكرة ببساطة:

**"على قد احتياج الشبكة، أديها IPs على قد احتياجها."**

---

# 7. NAT

من أهم الحلول التي ساعدت في توفير IPv4 هو:

**NAT — Network Address Translation**

فكرة NAT تعتمد على استخدام:

**Private IP Addresses**

داخل الشبكة.

وعندما تريد الأجهزة الخروج إلى الـ Internet، يتم استخدام:

**Public IP Address**

بحيث يستطيع عدد كبير من الأجهزة داخل الشبكة مشاركة Public IP Address واحد.

---

# 8. Private IP Addresses

هناك Ranges محددة للـ Private IP Addresses.

### Class A

```
10.0.0.0 → 10.255.255.255
```

أي Address يبدأ بـ:

```
10.x.x.x
```

يعتبر Private.

### Class B

```
172.16.0.0 → 172.31.255.255
```

### Class C

```
192.168.0.0 → 192.168.255.255
```

أي IPv4 Address خارج الـ Private Ranges السابقة يمكن أن يكون Public، حسب الـ Addressing Allocation.

---

# 9. كيف يوفر NAT الـ IP Addresses؟

تخيل أن عندي بيت فيه:

**100 جهاز**

بدون NAT، لو أردت أن يكون لكل جهاز Public IP، سأحتاج إلى 100 Public IP Addresses.

لكن باستخدام NAT:

```
PC1 ─┐
PC2 ─┤
PC3 ─┤
PC4 ─┤
...  ├── Router/NAT ── Public IP ── Internet
PC100┘
```

الأجهزة الداخلية تستخدم Private IPs، والـ Router يقوم بعملية Translation عندما تخرج الـ Traffic إلى الإنترنت.

وبالتالي يمكن لمجموعة كبيرة جدًا من الأجهزة أن تظهر للـ Internet من خلال Public IP واحد.

وهذا كان من أهم الحلول التي ساعدت في إطالة عمر IPv4.

---

# 10. الانتقال من IPv4 إلى IPv6

رغم كل الحلول السابقة:

- Classless
- FLSM
- VLSM
- NAT

فإن مشكلة IPv4 Address Exhaustion لم تختفِ تمامًا.

لذلك نحتاج إلى IPv6.

لكن بما أن الانتقال الكامل يحتاج وقتًا، ظهرت **3 Transition Techniques** أساسية:

1. **Dual Stack**
2. **Tunneling**
3. **Translation**

---

# 11. Dual Stack

الـ Dual Stack يعني أن الجهاز أو الـ Router يدعم:

```
IPv4
+
IPv6
```

في نفس الوقت.

أي أن نفس الـ Router يمكن أن يكون عليه IPv4 Addressing وIPv6 Addressing.

مثلاً:

```
Router
 ├── IPv4
 └── IPv6
```

وبالتالي يستطيع الجهاز التعامل مع شبكات IPv4 وشبكات IPv6 خلال فترة الـ Migration.

---

# 12. Tunneling

الـ Tunneling معناه ببساطة:

> وضع شيء داخل شيء آخر.

تخيل أن عندي شركتين:

```
Company A        ISP        Company B
IPv6             IPv4       IPv6
```

الشركتان تعملان بـ IPv6، ولكن الـ ISP الموجود بينهما يعمل بـ IPv4.

إذن لا يمكننا إرسال IPv6 Packet مباشرة عبر الـ IPv4 Network.

الحل هو:

**Tunneling**

نقوم بتغليف الـ IPv6 Packet داخل IPv4 Packet.

فتصبح العملية:

```
IPv6 Packet
     ↓
IPv4 Encapsulation
     ↓
IPv4 Network
     ↓
Remove IPv4 Header
     ↓
IPv6 Packet
```

أثناء عبور الـ ISP، الـ Packet تظهر كـ IPv4.

وعندما تصل إلى الـ Router الموجود في الطرف الآخر، يتم إزالة الـ IPv4 Header ويتم التعامل مع الـ IPv6 Packet مرة أخرى.

---

# 13. Translation — NAT64

الطريقة الثالثة هي:

**Translation**

وفي IPv6 يوجد أسلوب يسمى:

**NAT64**

الفكرة أن يكون لدينا:

```
IPv6 Network
      ↓
    NAT64
      ↓
IPv4 Network
```

الـ NAT64 يعمل كمترجم بين IPv6 وIPv4.

مثلاً الـ IPv6 Packet تحتوي على:

- Source IPv6 Address
- Destination IPv6 Address

يقوم الـ NAT64 بترجمة المعلومات بحيث تستطيع الـ Packet التعامل مع شبكة IPv4.

وعند عودة الـ Packet يتم إجراء Translation في الاتجاه العكسي.

يمكن تشبيه NAT64 بمترجم بين شخصين يتحدثان لغتين مختلفتين.

---

# 14. ملخص Transition Techniques

إذن أثناء الانتقال من IPv4 إلى IPv6 لدينا:

### 1. Dual Stack

الجهاز يشغل:

```
IPv4 + IPv6
```

### 2. Tunneling

نضع:

```
IPv6 داخل IPv4
```

حتى تمر الـ Packet عبر IPv4 Network.

### 3. Translation

نستخدم تقنية مثل:

```
NAT64
```

للترجمة بين IPv6 وIPv4.

---

# 15. شكل IPv6 Address

الـ IPv6 Address حجمه:

**128 bits**

بينما IPv4 حجمه:

**32 bits**

إذن:

```
IPv4 = 32 bits
IPv6 = 128 bits
```

وهذا يعني أن IPv6 يوفر مساحة Addressing ضخمة جدًا مقارنة بـ IPv4.

---

# 16. IPv6 يستخدم Hexadecimal

IPv4 كان يُكتب باستخدام:

**Decimal**

مثلاً:

```
192.168.1.1
```

أما IPv6 فيُكتب باستخدام:

**Hexadecimal**

والـ Hexadecimal يستخدم:

```
0 1 2 3 4 5 6 7 8 9 A B C D E F
```

أي أن الحروف من:

```
A → F
```

تمثل القيم من 10 إلى 15.

---

# 17. تقسيم IPv6 Address

الـ IPv6 Address حجمه 128 bits.

يتم تقسيمه إلى:

**8 Groups**

كل Group يحتوي على:

**4 Hexadecimal Digits**

وكل Hexadecimal Digit يساوي:

**4 bits**

إذن:

```
8 × 4 × 4 = 128 bits
```

أي أن الـ Group الواحد:

```
4 × 4 = 16 bits
```

وبالتالي:

```
16 + 16 + 16 + 16 + 16 + 16 + 16 + 16
= 128 bits
```

---

# 18. شكل IPv6 Address

يمكن أن يكون IPv6 Address بهذا الشكل:

```
2001:0DB8:0000:0000:0000:0000:0000:0001
```

نلاحظ أن هناك:

- 8 Groups
- كل Group فيه 4 Hexadecimal Digits.

والفاصل بين الـ Groups هو:

```
:
```

---

# 19. اختصار IPv6 — القاعدة الأولى

في IPv6 يمكن حذف **Leading Zeros**.

أي الـ Zeros الموجودة في بداية الـ Group.

مثلاً:

```
0A00
```

يمكن اختصارها إلى:

```
A00
```

ومثال آخر:

```
09F0
```

يمكن اختصارها إلى:

```
9F0
```

لكن لا نستطيع حذف الـ Zero الموجودة في نهاية الرقم.

إذن:

**نحذف الـ Leading Zeros فقط.**

---

# 20. اختصار مجموعة كاملة من الـ Zeros

لو عندي مجموعة كاملة تحتوي على:

```
0000
```

ومجموعة أخرى:

```
0000
```

ومجموعة أخرى:

```
0000
```

يمكن اختصار مجموعة الـ Zero Groups باستخدام:

```
::
```

مثلاً:

```
2001:0DB8:0000:0000:0000:0000:0000:0001
```

يمكن اختصارها باستخدام الـ Double Colon.

---

# 21. قاعدة مهمة جدًا في `::`

الـ:

```
::
```

يمكن استخدامها **مرة واحدة فقط** في IPv6 Address.

لأنها تمثل مجموعة أو أكثر من الـ Zero Groups.

لو استخدمنا `::` مرتين، فلن نعرف عدد الـ Zero Groups التي تم حذفها من كل مكان.

إذن:

**Double Colon = مرة واحدة فقط.**

---

# 22. أنواع الـ Communication في IPv4

في IPv4 كنا نعرف:

### Unicast

جهاز يتحدث مع جهاز:

```
One → One
```

### Multicast

جهاز يتحدث مع مجموعة:

```
One → Group
```

### Broadcast

جهاز يتحدث مع كل الأجهزة الموجودة في نفس الـ Broadcast Domain:

```
One → All
```

---

# 23. ماذا حدث للـ Broadcast في IPv6؟

في IPv6:

**لا يوجد Broadcast.**

أي أنه لا يوجد شيء اسمه IPv6 Broadcast.

بدلًا من ذلك يتم استخدام آليات أخرى، ومن أهمها الـ Multicast.

وهذا يؤثر على بعض البروتوكولات التي كانت تعتمد على Broadcast في IPv4.

---

# 24. Anycast

ظهر معنا في IPv6 مفهوم جديد وهو:

**Anycast**

فكرة Anycast مهمة جدًا عندما تكون الشركة لديها Servers في أماكن مختلفة حول العالم.

مثلاً تخيل شركة لديها Servers في:

- Africa
- America
- Europe

مثل خدمات الفيديو الكبيرة.

المستخدم لا يعرف أي Server هو الأقرب إليه.

باستخدام Anycast، يمكن أن تستخدم مجموعة من الـ Servers نفس الـ Anycast Address.

المستخدم يتصل بالـ Address، والـ Network تقوم بتوجيهه إلى أقرب أو أنسب Server.

مثلاً:

```
                Server Africa
               /
User → Anycast Address
               \
                Server America
```

إذا كان المستخدم في Africa، فمن الممكن أن يتم توجيهه إلى الـ Server الأقرب إليه.

وهذا هو مفهوم:

**Anycasting**

أي:

> One Address → أقرب/أنسب Server يقدم الخدمة.

---

# 25. Network Portion و Interface ID في IPv6

في IPv4 كنا نتحدث عن:

```
Network Portion
+
Host Portion
```

في IPv6 الفكرة موجودة، ولكن الأسماء مختلفة.

لدينا:

```
Network Prefix
+
Interface ID
```

---

# 26. الـ Prefix في IPv6

في IPv6 غالبًا نستخدم:

```
/64
```

وهذا يعني:

```
64 bits → Network Prefix
64 bits → Interface ID
```

أي:

```
|--------- 64 bits ---------|--------- 64 bits ---------|
|      Network Prefix       |       Interface ID       |
```

والسبب في انتشار `/64` أن IPv6 لديه مساحة Addressing ضخمة جدًا، فلا نحتاج إلى الاقتصاد الشديد في الـ Addresses مثل IPv4.

---

# 27. هل نحتاج Classes في IPv6؟

لا.

في IPv6 لا نتعامل مع:

```
Class A
Class B
Class C
```

بنفس مفهوم IPv4.

كما أننا لا نحتاج إلى نفس أسلوب IPv4 في الـ Subnetting بهدف توفير الـ Addresses، لأن مساحة IPv6 ضخمة جدًا.

لذلك أصبح استخدام:

```
/64
```

شائعًا جدًا.

---

# 28. هل يوجد Subnetting في IPv6؟

يمكن استخدام Subnetting في IPv6، لكن الفكرة مختلفة عن IPv4.

في المحاضرة التركيز هنا على أن:

- لا يوجد Classful Addressing.
- لا يوجد الاحتياج الشديد لتوفير الـ Addresses مثل IPv4.
- `/64` هو الـ Prefix الشائع في معظم الـ Networks.

لذلك عندما ترى:

```
2001:DB8:....../64
```

فالـ `/64` يخبرك أن أول 64 bits تمثل الـ Network Prefix، والـ 64 bits الأخيرة تمثل الـ Interface ID.

---

# 29. Global Unicast Address

الـ **Global Unicast Address** هو الـ IPv6 Address الذي يستخدم للتواصل خارج الـ Local Network.

يعني إذا أردت أن أتواصل مع جهاز موجود خارج الشبكة التي أنا فيها، أستخدم الـ Global Unicast Address.

وبالتالي:

```
Inside Network
     ↓
Global Unicast
     ↓
Other Network / Internet
```

---

# 30. Link-Local Address

النوع الثاني المهم جدًا هو:

**Link-Local Address**

هذا الـ Address يستخدم للتواصل داخل الـ Local Link.

يعني لو عندي أجهزة موجودة في نفس الشبكة المحلية، يمكن أن تتواصل باستخدام الـ Link-Local Address.

لكن الـ Link-Local لا يستخدم للتواصل العادي مع جهاز موجود في Network أخرى.

---

# 31. الجهاز في IPv6 يحصل على أكثر من Address

من النقاط المهمة جدًا:

في IPv4 غالبًا كنا نتعامل مع IP Address واحد على الـ Interface.

أما في IPv6، فالـ Interface يمكن أن يكون عليه أكثر من Address.

أهم اثنين:

```
Global Unicast Address
Link-Local Address
```

### Global Unicast

للتواصل مع الأجهزة خارج الـ Network.

### Link-Local

للتواصل داخل الـ Local Link.

---

# 32. Loopback Address

الـ Loopback Address يستخدم لعمل:

**Self Test**

أي أن الجهاز يقوم بعمل Test لنفسه.

في IPv4 لدينا:

```
127.0.0.1
```

مثلاً:

```
ping 127.0.0.1
```

هذا يعني أنني أختبر الـ Network Stack على نفس الجهاز.

لكن في IPv4 تم حجز Range كبير لهذا الغرض.

---

# 33. IPv6 Loopback

في IPv6 الموضوع أبسط.

لدينا Address واحد للـ Loopback:

```
::1
```

مثلاً:

```
ping ::1
```

هذا يعني:

> أريد أن أعمل Test للـ IPv6 Stack على نفس الجهاز.

إذن:

```
IPv4 Loopback → 127.0.0.1

IPv6 Loopback → ::1
```

---

# 34. Unique Local Address

هناك نوع آخر من IPv6 Addresses اسمه:

**Unique Local Address — ULA**

وهو يستخدم داخل الـ Organizations أو الـ Private Networks.

الفكرة تشبه الـ Private IP Addresses في IPv4.

يعني يمكن للشركة أن تستخدم Unique Local Addresses داخل شبكتها، وعندما تريد التواصل خارج المؤسسة تستخدم Global Unicast Address.

---

# 35. Range الخاص بـ Unique Local

الـ Range هو:

```
FC00::/7
```

أي أن الـ Unique Local Address Space يبدأ من:

```
FC
```

ويشمل الـ Range الخاص بـ:

```
FC00 → FDFF
```

---

# 36. لماذا نستخدم Unique Local؟

من الاستخدامات المهمة:

**Security / Internal Addressing**

فأنا لا أريد أن تكون الـ Internal Addresses الحقيقية داخل الشركة ظاهرة للـ Networks الخارجية.

تخيل شركة لديها:

```
Router 1 → Switch → PCs
Router 2 → Switch → PCs
Router 3 → Switch → PCs
```

كل هذه الشبكات يمكن أن تستخدم Unique Local Addresses داخل المؤسسة.

وعندما تتواصل المؤسسة مع مؤسسة أخرى أو مع ISP، يتم استخدام Global Unicast Address.

إذن:

```
داخل المؤسسة
     ↓
Unique Local

خارج المؤسسة
     ↓
Global Unicast
```

---

# 37. كيف أميز Global Unicast Address؟

من الـ Ranges المهمة التي نتعامل معها في المحاضرة:

```
2000::/3
```

أي أن الـ Global Unicast Addresses تقع في الـ Range الذي يبدأ من:

```
2000
```

ويدخل ضمن الـ Global Unicast Address Space.

فعندما ترى IPv6 Address يبدأ في هذا النطاق، تفكر في:

**Global Unicast Address**

---

# 38. Global Routing Prefix و Subnet ID و Interface ID

يمكن تقسيم الـ Global Unicast Address بصورة مفاهيمية إلى:

```
Global Routing Prefix
+
Subnet ID
+
Interface ID
```

مثلاً الشركة يمكن أن يكون لديها أكثر من Network:

```
Subnet 1
Subnet 2
Subnet 3
Subnet 4
```

والـ ISP يعطي الشركة Global Prefix.

ثم تقوم الشركة باستخدام جزء الـ Address Space الخاص بها لإنشاء عدة Subnets.

---

# 39. Link-Local Address Range

الـ Link-Local Address يبدأ من:

```
FE80::/10
```

وهذه نقطة مهمة جدًا.

إذا رأيت IPv6 Address يبدأ بـ:

```
FE80
```

فكر مباشرة في:

**Link-Local Address**

والـ Link-Local يستخدم للتواصل داخل الـ Local Link.

---

# 40. لماذا Link-Local لا يخرج خارج الشبكة؟

لأن وظيفة الـ Link-Local هي التواصل داخل نفس الـ Link.

مثلاً:

```
PC
 |
Switch
 |
Router
```

يمكن استخدام الـ Link-Local في التواصل المحلي بين الأجهزة والـ Router.

لكن لو أردت التواصل مع Network أخرى:

```
Network A
   |
 Router
   |
Network B
```

فلا تعتمد على الـ Link-Local Address للتواصل عبر الشبكات.

في هذه الحالة نستخدم الـ **Global Unicast Address**.

---

# 41. وضع IPv6 Address على Cisco Router

لو أردنا وضع IPv6 Address بشكل Static على Cisco Router:

ندخل إلى الـ Interface:

```
Router(config)# interface gigabitEthernet 0/0
```

ثم نستخدم:

```
Router(config-if)# ipv6 address 2001:db8:1:1::1/64
```

ثم نشغل الـ Interface:

```
Router(config-if)# no shutdown
```

عندما نكتب:

```
ipv6 address <IPv6 Address>/<Prefix>
```

بدون تحديد `link-local`، فهذا يكون **Global Unicast Address** وفق أسلوب الإعداد الذي تم شرحه في المحاضرة.

---

# 42. وضع Link-Local Address على Cisco Router

إذا أردنا تحديد أن الـ Address الذي نضعه هو **Link-Local**، نستخدم كلمة:

```
link-local
```

مثلاً:

```
Router(config)# interface gigabitEthernet 0/0

Router(config-if)# ipv6 address fe80::1 link-local
```

وجود:

```
link-local
```

في نهاية الـ Command يحدد أن الـ Address الذي نقوم بإضافته هو Link-Local Address.

---

# 43. الـ Interface قد يحتوي على Global + Link-Local

إذن على نفس الـ Interface يمكن أن يكون لدينا:

```
Global Unicast Address
+
Link-Local Address
```

مثلاً:

```
Global:
2001:db8:1:1::1/64

Link-Local:
fe80::1
```

وبالتالي الـ Router Interface لديه Address للتواصل خارج الـ Network، وAddress آخر للتواصل المحلي.

---

# 44. IPv6 على الـ PC

عند وضع IPv6 Address على جهاز Computer، نقوم بتحديد:

- IPv6 Address
- Prefix Length
- Default Gateway

والـ IPv6 Address الذي نضعه للجهاز للتواصل مع الشبكات الخارجية يكون Global Unicast Address.

أما الـ Link-Local Address فيستخدم للـ Local Communication.

---

# أهم النقاط التي تحفظها في المحاضرة

## IPv4 vs IPv6

```
IPv4 → 32 bits
IPv6 → 128 bits
```

```
IPv4 → Decimal
IPv6 → Hexadecimal
```

---

## IPv6 Address

```
8 Groups
×
4 Hex Digits
×
4 Bits
=
128 Bits
```

---

## اختصار IPv6

### القاعدة الأولى

نحذف الـ **Leading Zeros**.

مثلاً:

```
0A00 → A00
09F0 → 9F0
```

### القاعدة الثانية

مجموعة متتالية من الـ Zero Groups يمكن اختصارها إلى:

```
::
```

لكن:

**`::` تستخدم مرة واحدة فقط في الـ IPv6 Address.**

---

## أهم IPv6 Address Types

```
Global Unicast
Link-Local
Unique Local
Loopback
Multicast
Anycast
```

---

## أهم الـ Ranges

```
Global Unicast:
2000::/3
```

```
Link-Local:
FE80::/10
```

```
Unique Local:
FC00::/7
```

```
Loopback:
::1
```

---

## أهم الفرق في الـ Communication

في IPv4:

```
Unicast
Multicast
Broadcast
```

في IPv6:

```
Unicast
Multicast
Anycast
```

ولا يوجد **Broadcast** في IPv6.

---

## أهم فرق في الـ Address Structure

IPv4:

```
Network Portion
+
Host Portion
```

IPv6:

```
Network Prefix
+
Interface ID
```

والـ Prefix الشائع هو:

```
/64
```

أي:

```
64 bits → Network Prefix
64 bits → Interface ID
```

---

## Transition Techniques

عند الانتقال من IPv4 إلى IPv6 لدينا:

### Dual Stack

```
IPv4 + IPv6
```

### Tunneling

```
IPv6 Packet
↓
IPv4 Encapsulation
↓
IPv4 Network
↓
IPv6 Packet
```

### Translation

مثل:

```
NAT64
```

لترجمة الـ Traffic بين IPv6 وIPv4.

---

## أهم Commands

### Global Unicast

```
Router(config)# interface gigabitEthernet 0/0
Router(config-if)# ipv6 address 2001:db8:1:1::1/64
Router(config-if)# no shutdown
```

### Link-Local

```
Router(config)# interface gigabitEthernet 0/0
Router(config-if)# ipv6 address fe80::1 link-local
```

