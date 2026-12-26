---
order: 14
---



## تقسيم الـ IP Addresses

في البداية، كانت الـ **IANA (Internet Assigned Numbers Authority)** هي المسؤولة عن إدارة وتوزيع الـ IP Addresses.

وكانت الـ IP Addresses مقسمة إلى **Classes**:

- **Class A**
- **Class B**
- **Class C**
- **Class D** → للـ Multicast
- **Class E** → Experimental

وبالتالي، الـ Classes التي كانت تستخدم بشكل أساسي في عناوين الأجهزة هي:

**A, B, C**

أما Class D و Class E فلهما استخدامات خاصة، وليسا مخصصين لعناوين الأجهزة العادية.

---

# 2. ما هو الـ Classful Addressing؟

عندما نعتمد على تقسيمة:

> Class A / Class B / Class C

فهذا يسمى:

**Classful Addressing**

أي أن الـ IP Address والـ Subnet Mask يتم تحديدهما بناءً على الـ Class.

مثلاً:

### Class A

أي IP يبدأ من:

`1.x.x.x` إلى `126.x.x.x`

الـ Default Subnet Mask:

`255.0.0.0`

أي:

`/8`

---

### Class B

من:

`128.x.x.x` إلى `191.x.x.x`

الـ Default Subnet Mask:

`255.255.0.0`

أي:

`/16`

---

### Class C

من:

`192.x.x.x` إلى `223.x.x.x`

الـ Default Subnet Mask:

`255.255.255.0`

أي:

`/24`

---

## مثال

لو كتبت:

`10.0.0.1`

فهو Class A.

إذن الـ Default Subnet Mask:

`255.0.0.0`

أي:

`/8`

ولو كتبت:

`172.16.1.5`

فهو Class B.

إذن الـ Default Subnet Mask:

`255.255.0.0`

أي:

`/16`

ولو كتبت:

`192.168.1.5`

فهو Class C.

إذن الـ Default Subnet Mask:

`255.255.255.0`

أي:

`/24`

> **مهم:** الكلام السابق عن الـ Default Mask ينطبق على الـ Classful Addressing. في الـ Classless Addressing، الـ Prefix قد يكون مختلفًا تمامًا عن الـ Default Class Mask.

---

# 3. مشكلة الـ Classful Addressing

المشكلة الأساسية في الـ Classful Addressing هي أنه يؤدي إلى **إهدار عدد ضخم من الـ IP Addresses**.

تخيل أن عندك شركة لديها عدة Networks، وكل Network تحتاج عددًا مختلفًا من الـ Hosts.

مثلاً:

- Network تحتاج 50 Host
- Network تحتاج 200 Host
- Network تحتاج 1000 Host

في نظام Classful لا تستطيع أن تختار حجم Network مناسبًا بالضبط.

لو عندك Network تحتاج 50 Host، يمكن أن تستخدم Class C:

`192.168.1.0/24`

وهذه الشبكة تحتوي على:

`2^8 = 256 IP Addresses`

والـ Usable Hosts:

`256 - 2 = 254 Hosts`

إذن أنت تحتاج 50 فقط، ولكنك حصلت على 254 Host usable.

وهذا يعني أن هناك عددًا كبيرًا من الـ IP Addresses غير مستخدم.

---

## المشكلة تصبح أكبر مع Class B

لو احتجت مثلاً:

`256 Host`

فـ Class C لا يكفي إذا كنت تحتاج 256 عنوانًا usable، لأن Class C يعطي:

`256 Total Addresses`

لكن:

`254 Usable Hosts`

لأن هناك:

- Network Address
- Broadcast Address

وبالتالي قد تضطر إلى استخدام Class B:

`172.16.0.0/16`

وهذا يحتوي على:

`2^16 = 65,536 Addresses`

و:

`65,534 Usable Hosts`

فأنت احتجت حوالي 256 Host فقط، لكنك حصلت على أكثر من 65 ألف Host.

وهذا **إهدار ضخم جدًا للـ IP Addresses**.

---

# 4. لماذا ظهرت فكرة الـ Classless؟

بسبب مشكلة الـ Classful Addressing، تم الاتجاه إلى نظام:

# Classless Addressing

أي أننا لم نعد مقيدين بالـ:

- Class A
- Class B
- Class C

ولكن أصبح بإمكاننا تقسيم الـ IP Address بالشكل الذي يناسب احتياجاتنا.

وهنا تظهر فكرة مهمة جدًا:

# Subnetting

---

# 5. ما هو الـ Subnetting؟

الـ Subnetting يعني أننا نأخذ Network كبيرة ونقسمها إلى Networks أصغر تسمى:

**Subnets**

مثلاً عندنا:

`192.168.1.0/24`

هذه الشبكة تحتوي على:

`2^8 = 256 Addresses`

يمكننا تقسيمها إلى عدة Subnets أصغر.

والهدف هو:

> استخدام الـ IP Addresses بطريقة أكثر كفاءة وتقليل الـ IP Address Wastage.

---

# 6. أنواع الـ Subnetting

في المحاضرة سنتعامل مع نوعين أساسيين:

### 1. FLSM

**Fixed Length Subnet Mask**

### 2. VLSM

**Variable Length Subnet Mask**

---

# 7. قبل البدء في الـ Subnetting

من المهم جدًا أن تحفظ قوى الـ 2:

|Power|Value|
|---|---|
|2⁰|1|
|2¹|2|
|2²|4|
|2³|8|
|2⁴|16|
|2⁵|32|
|2⁶|64|
|2⁷|128|
|2⁸|256|
|2⁹|512|
|2¹⁰|1024|
|2¹¹|2048|

هذه القيم ستجعل عملية الـ Subnetting أسرع بكثير.

---

# 8. FLSM — Fixed Length Subnet Mask

## ما معنى Fixed Length؟

معناه أننا نقسم الـ Network إلى Subnets **متساوية في الحجم**.

أي أن كل Subnet سيكون لها نفس:

- Subnet Mask
- Number of IP Addresses
- Number of Usable Hosts

حتى لو كانت الـ Networks المختلفة تحتاج أعدادًا مختلفة من الـ Hosts.

وهذه هي المشكلة الأساسية في FLSM.

---

# 9. مثال على FLSM

لدينا Network:

`192.168.1.0/24`

ولدينا Topology تحتاج إلى:

- Network 1 → 30 Hosts
- Network 2 → 20 Hosts
- Network 3 → 2 Hosts

إذن لدينا:

**3 Networks**

نحتاج إلى تقسيم الـ `/24` إلى Subnets.

---

## كم Subnet نحتاج؟

نحتاج 3 Subnets.

نبحث عن أقرب قوة للـ 2 تكفي 3:

`2¹ = 2` ❌ لا تكفي

`2² = 4` ✅ تكفي

إذن نحتاج:

**4 Subnets**

ولكي نحصل على 4 Subnets، نحتاج إلى استعارة:

**2 Bits**

من الـ Host Bits.

---

# 10. الـ Prefix الجديد

كان الـ Prefix:

`/24`

استعرنا 2 Bits:

`24 + 2 = 26`

إذن الـ New Prefix:

`/26`

والـ Subnet Mask:

`255.255.255.192`

لأن:

`/26`

يعني:

`11111111.11111111.11111111.11000000`

---

# 11. الـ Magic Number

في الـ Octet الأخير لدينا:

- 2 Bits أصبحت Network Bits
- 6 Bits ما زالت Host Bits

إذن:

`2^6 = 64`

إذن الـ **Magic Number = 64**

وبالتالي نبدأ بالقفز بمقدار 64:

- 0
- 64
- 128
- 192

إذن الـ Subnets هي:

### Subnet 1

`192.168.1.0/26`

Range:

`192.168.1.0 → 192.168.1.63`

- Network Address = `192.168.1.0`
- First Usable = `192.168.1.1`
- Last Usable = `192.168.1.62`
- Broadcast = `192.168.1.63`

---

### Subnet 2

`192.168.1.64/26`

Range:

`192.168.1.64 → 192.168.1.127`

- Network = `192.168.1.64`
- First Usable = `192.168.1.65`
- Last Usable = `192.168.1.126`
- Broadcast = `192.168.1.127`

---

### Subnet 3

`192.168.1.128/26`

Range:

`192.168.1.128 → 192.168.1.191`

- Network = `192.168.1.128`
- First Usable = `192.168.1.129`
- Last Usable = `192.168.1.190`
- Broadcast = `192.168.1.191`

---

### Subnet 4

`192.168.1.192/26`

Range:

`192.168.1.192 → 192.168.1.255`

- Network = `192.168.1.192`
- First Usable = `192.168.1.193`
- Last Usable = `192.168.1.254`
- Broadcast = `192.168.1.255`

نحن نحتاج فقط إلى 3 Subnets، لذلك يمكن استخدام أول 3 Subnets وترك الرابعة.

---

# 12. مشكلة FLSM في المثال السابق

لاحظ أن كل Subnet أصبحت تحتوي على:

`2^6 = 64 Total Addresses`

و:

`64 - 2 = 62 Usable Hosts`

لكن:

- Network 1 تحتاج 30 Hosts فقط.
- Network 2 تحتاج 20 Hosts فقط.
- Network 3 تحتاج 2 Hosts فقط.

ومع ذلك أعطينا كل واحدة:

**62 Usable Hosts**

إذن هناك IP Addresses كثيرة مهدرة.

وهذا هو عيب:

# FLSM

> كل الـ Subnets لها نفس الحجم، حتى لو كانت احتياجاتها مختلفة.

---

# 13. مثال آخر على FLSM

لدينا:

`172.16.0.0/16`

ولدينا Network تحتاج:

- 1000 Hosts
- 200 Hosts

نحتاج Networkين.

إذن نحتاج:

`2² = 2`

نحتاج استعارة **1 Bit** من الـ Host Portion.

كان:

`/16`

أصبح:

`/17`

---

## Subnet Mask

`/17`

يعني:

`255.255.128.0`

لأننا استعرنا Bit واحد في الـ Third Octet.

يتبقى:

`7 + 8 = 15 Host Bits`

إذن كل Subnet تحتوي على:

`2^15 = 32,768 Total Addresses`

و:

`32,766 Usable Hosts`

وهذا أكبر بكثير من احتياجاتنا:

- 1000 Hosts
- 200 Hosts

إذن كمية ضخمة من الـ IP Addresses يتم إهدارها.

وهذا يؤكد أن:

**FLSM غير مناسب عندما تكون احتياجات الـ Networks مختلفة.**

---

# 14. VLSM

الحل هو:

# Variable Length Subnet Mask

في VLSM لا يشترط أن تكون كل الـ Subnets بنفس الحجم.

بل يمكن أن يكون عندي:

- Subnet كبيرة
- Subnet متوسطة
- Subnet صغيرة
- Subnet صغيرة جدًا

وكل واحدة تحصل على عدد IP Addresses مناسب لاحتياجاتها.

وهذا يقلل الـ IP Address Wastage بشكل كبير.

---

# 15. مثال على VLSM

لدينا Network:

`192.168.10.0/24`

والـ Topology تحتوي على:

- S1 → 44 Hosts
- S2 → 24 Hosts
- S3 → 12 Hosts
- Router-to-Router Link → 2 Hosts

إذن لدينا 4 Subnets.

---

# 16. أول خطوة في VLSM

نرتب الـ Subnets من **الأكبر إلى الأصغر**:

1. 44 Hosts
2. 24 Hosts
3. 12 Hosts
4. 2 Hosts

وهذه خطوة مهمة جدًا في VLSM.

---

# 17. حساب S1

S1 تحتاج:

`44 Hosts`

نضيف:

- 1 Network Address
- 1 Broadcast Address

إذن:

`44 + 2 = 46`

نحتاج أقرب Power of 2:

`2^5 = 32` ❌

`2^6 = 64` ✅

إذن نحتاج:

**64 Total Addresses**

وبالتالي لدينا:

`64 - 2 = 62 Usable Hosts`

---

## Prefix

نحتاج 6 Host Bits.

إذن:

`32 - 6 = 26`

فالـ Prefix:

`/26`

والـ Subnet Mask:

`255.255.255.192`

والـ Magic Number:

`64`

---

## S1

`192.168.10.0/26`

Range:

`192.168.10.0 → 192.168.10.63`

- Network = `192.168.10.0`
- First Usable = `192.168.10.1`
- Last Usable = `192.168.10.62`
- Broadcast = `192.168.10.63`

هذه مناسبة لـ S1 لأنها تحتاج 44 Host، ولدينا 62 Usable.

---

# 18. حساب S2

S2 تحتاج:

`24 Hosts`

نضيف:

`24 + 2 = 26`

نحتاج:

`2^5 = 32`

إذن نحتاج 5 Host Bits.

فالـ Prefix:

`32 - 5 = /27`

Subnet Mask:

`255.255.255.224`

Magic Number:

`2^5 = 32`

---

## S2

نبدأ بعد نهاية S1:

S1 انتهت عند:

`192.168.10.63`

إذن S2 تبدأ عند:

`192.168.10.64`

فتكون:

`192.168.10.64/27`

Range:

`64 → 95`

- Network = `192.168.10.64`
- First Usable = `192.168.10.65`
- Last Usable = `192.168.10.94`
- Broadcast = `192.168.10.95`

---

# 19. حساب S3

S3 تحتاج:

`12 Hosts`

نضيف:

`12 + 2 = 14`

نحتاج:

`2^4 = 16`

إذن نحتاج:

**4 Host Bits**

فالـ Prefix:

`32 - 4 = /28`

Subnet Mask:

`255.255.255.240`

Magic Number:

`2^4 = 16`

---

## S3

بعد S2:

S2 انتهت عند:

`192.168.10.95`

إذن S3 تبدأ:

`192.168.10.96/28`

Range:

`96 → 111`

- Network = `192.168.10.96`
- First Usable = `192.168.10.97`
- Last Usable = `192.168.10.110`
- Broadcast = `192.168.10.111`

---

# 20. حساب الـ Router-to-Router Link

الـ Point-to-Point Link يحتاج:

`2 Hosts`

نضيف:

`2 + 2 = 4`

نحتاج:

`2^2 = 4`

إذن:

**2 Host Bits**

فالـ Prefix:

`32 - 2 = /30`

Subnet Mask:

`255.255.255.252`

Magic Number:

`2^2 = 4`

---

## S4

بعد S3:

S3 انتهت عند:

`192.168.10.111`

إذن S4 تبدأ:

`192.168.10.112/30`

Range:

`112 → 115`

- Network = `192.168.10.112`
- First Usable = `192.168.10.113`
- Last Usable = `192.168.10.114`
- Broadcast = `192.168.10.115`

وهذه مناسبة جدًا للـ Point-to-Point Link.

---

# 21. ماذا استفدنا من VLSM؟

بدلاً من أن نعطي كل Network:

`/26`

ونجعل كل واحدة تحتوي على:

`62 Usable Hosts`

قمنا بتوزيع الـ IP Addresses حسب الاحتياج:

|Network|Hosts Required|Prefix|Usable Hosts|
|---|---|---|---|
|S1|44|`/26`|62|
|S2|24|`/27`|30|
|S3|12|`/28`|14|
|S4|2|`/30`|2|

لاحظ أن كل Network أخذت حجمًا مختلفًا.

وهذا هو معنى:

**Variable Length Subnet Mask**

---

# 22. قاعدة مهمة جدًا في VLSM

عند حل أي مسألة VLSM:

### الخطوة 1

اكتب عدد الـ Hosts المطلوبة لكل Network.

### الخطوة 2

رتب الـ Networks:

**من الأكبر إلى الأصغر.**

### الخطوة 3

لكل Network:

أضف:

`+2`

واحد للـ Network Address وواحد للـ Broadcast Address.

### الخطوة 4

ابحث عن أقرب Power of 2.

مثلاً:

`44 + 2 = 46`

أقرب Power:

`64 = 2^6`

إذن نحتاج 6 Host Bits.

---

# 23. العلاقة بين عدد الـ Hosts والـ Prefix

القانون:

**Total Addresses = 2^Host Bits**

والـ Usable Hosts غالبًا:

**Usable Hosts = 2^Host Bits - 2**

مثلاً:

### /26

عدد Host Bits:

`32 - 26 = 6`

إذن:

`2^6 = 64 Total`

`64 - 2 = 62 Usable`

---

### /27

Host Bits:

`5`

إذن:

`2^5 = 32 Total`

`32 - 2 = 30 Usable`

---

### /28

Host Bits:

`4`

إذن:

`2^4 = 16 Total`

`16 - 2 = 14 Usable`

---

### /30

Host Bits:

`2`

إذن:

`2^2 = 4 Total`

`4 - 2 = 2 Usable`

---

# 24. الفرق بين FLSM و VLSM

## FLSM

كل الـ Subnets لها نفس الحجم.

مثلاً:

```
/26
/26
/26
/26
```

حتى لو احتياجاتهم:

```
44 Hosts
24 Hosts
12 Hosts
2 Hosts
```

فكلهم يأخذون نفس الحجم.

وهذا يؤدي إلى Waste كبير.

---

## VLSM

كل Subnet تحصل على الحجم المناسب لها:

```
/26 → 44 Hosts
/27 → 24 Hosts
/28 → 12 Hosts
/30 → 2 Hosts
```

وبالتالي يتم استخدام الـ IP Addresses بكفاءة أكبر.

---

# 25. فكرة الـ Borrowing

في الـ Subnetting نحن نقوم بعملية اسمها:

**Borrowing Bits**

أي نستعير Bits من الـ Host Portion ونحولها إلى Network/Subnet Bits.

مثلاً:

`192.168.1.0/24`

لدينا:

```
Network Bits = 24
Host Bits    = 8
```

لو استعرنا 2 Bits:

```
Network Bits = 26
Host Bits    = 6
```

إذن:

`/24 → /26`

وبالتالي نستطيع الحصول على:

`2^2 = 4 Subnets`

وكل Subnet تحتوي على:

`2^6 = 64 Addresses`

---

# 26. العلاقة المهمة جدًا

لو استعرت:

**n Bits**

من الـ Host Portion:

فإن عدد الـ Subnets الناتجة يكون:

`2^n`

مثلاً:

### استعارة 1 Bit

`2^1 = 2 Subnets`

### استعارة 2 Bits

`2^2 = 4 Subnets`

### استعارة 3 Bits

`2^3 = 8 Subnets`

وهكذا.

---

وفي المقابل:

لو تبقى لديك:

**h Host Bits**

فإن عدد الـ IP Addresses في كل Subnet:

`2^h`

والـ Usable Hosts غالبًا:

`2^h - 2`

---

# 27. الـ Magic Number

من أهم الأشياء في الـ Subnetting هو الـ **Magic Number**.

القانون:

**Magic Number = 2^(Number of Host Bits in the Relevant Octet)**

أو بطريقة أخرى:

**256 - قيمة الـ Subnet Mask في الـ Octet**

مثلاً:

`/26`

Subnet Mask:

`255.255.255.192`

إذن:

`256 - 192 = 64`

فالـ Magic Number:

`64`

وبالتالي:

```
0
64
128
192
```

---

مثال `/27`:

Subnet Mask:

`255.255.255.224`

إذن:

`256 - 224 = 32`

فتكون:

```
0
32
64
96
128
160
192
224
```

---

مثال `/28`:

`256 - 240 = 16`

إذن:

```
0
16
32
48
64
80
96
112
128
...
```

---

مثال `/30`:

`256 - 252 = 4`

إذن:

```
0
4
8
12
16
20
24
...
```

---

# 28. مثال أكبر على VLSM

لدينا:

`172.16.0.0/16`

والـ Networks تحتاج:

- S1 → 1000 Hosts
- S2 → 200 Hosts
- S3 → 2 Hosts

نرتبهم:

```
1000
200
2
```

---

## S1 — 1000 Hosts

نضيف 2:

`1000 + 2 = 1002`

نبحث عن Power of 2:

`2^9 = 512` ❌

`2^10 = 1024` ✅

إذن نحتاج:

**10 Host Bits**

فالـ Prefix:

`32 - 10 = /22`

إذن S1:

`172.16.0.0/22`

---

## S2 — 200 Hosts

نضيف:

`200 + 2 = 202`

نحتاج:

`2^8 = 256`

إذن نحتاج:

**8 Host Bits**

فالـ Prefix:

`32 - 8 = /24`

وبالتالي S2 تبدأ بعد نهاية S1.

S1:

`172.16.0.0/22`

والـ `/22` يحتوي على:

`1024 Addresses`

إذن نطاق S1:

`172.16.0.0 → 172.16.3.255`

وبالتالي S2 تبدأ:

`172.16.4.0/24`

---

## S3 — 2 Hosts

نحتاج:

`2 + 2 = 4`

إذن:

`2^2 = 4`

نحتاج:

**2 Host Bits**

فالـ Prefix:

`/30`

إذن بعد S2:

`172.16.5.0/30`

وهكذا أعطينا كل Network الحجم المناسب لها.

---

# 29. أهم فكرة في المحاضرة

الموضوع كله يمكن تلخيصه في هذه الفكرة:

### Classful

يعطيك Networks بأحجام ثابتة بناءً على الـ Classes:

```
Class A
Class B
Class C
```

وهذا يؤدي إلى:

**Huge IP Address Wastage**

---

### FLSM

يحاول حل المشكلة عن طريق تقسيم Network إلى Subnets متساوية:

```
/26
/26
/26
/26
```

لكن إذا كانت احتياجات الـ Networks مختلفة، سيظل هناك Waste.

---

### VLSM

يعطي كل Network حجمًا مختلفًا حسب احتياجها:

```
/26
/27
/28
/30
```

وبالتالي:

**Less IP Address Wastage + Better IP Address Utilization**

---

# 30. ملخص سريع جدًا للحفظ

احفظ التسلسل ده:

```
Classful
   ↓
A / B / C
   ↓
IP Wastage
   ↓
Classless
   ↓
Subnetting
   ↓
FLSM
   ↓
All Subnets Same Size
   ↓
Still Can Waste IPs
   ↓
VLSM
   ↓
Different Subnet Sizes
   ↓
Better IP Utilization
```

وأهم قوانين الـ Subnetting:

```
Number of Subnets = 2^(Borrowed Bits)

Total IPs per Subnet = 2^(Host Bits)

Usable Hosts = 2^(Host Bits) - 2

Magic Number = 256 - Subnet Mask Value
```

وأهم قاعدة في **VLSM**:

> **Always allocate the largest subnet first, then move to the smaller ones.**