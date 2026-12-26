---
order: 36
---




## أولًا: يعني إيه Network Management؟

إحنا في المحاضرات السابقة كنا بنتكلم عن إزاي نبني Network ونستخدم Protocols معينة علشان الشبكة تشتغل.

لكن في الواقع العملي، مش دايمًا إنت اللي بتبني الشبكة من الصفر.

ممكن تدخل شركة كبيرة وتلاقي عندها مئات الـ Routers والـ Switches والـ Servers، وساعتها أهم سؤال مش:

**"إزاي أبني الشبكة؟"**

لكن:

**"إزاي أعرف الشبكة شغالة إزاي؟ وهل فيها مشكلة؟"**

وده بالضبط دور الـ **Network Management**.

الـ Management Team مسؤول عن مراقبة الشبكة، متابعة الـ Devices، اكتشاف المشاكل، متابعة الـ Performance، والتنبؤ بالمشاكل قبل ما تحصل.

---

# أهم Protocols في Network Management

في المحاضرة عندنا مجموعة من الـ Protocols المهمة:

- CDP
- LLDP
- NTP
- SNMP
- Syslog

وكل Protocol له وظيفة مختلفة.

---

# 1. CDP

CDP اختصار:

**Cisco Discovery Protocol**

وده Protocol من Cisco، وظيفته الأساسية إنه يساعدني أكتشف الـ Devices المتصلة مباشرة بالـ Cisco Device اللي أنا واقف عليه.

يعني مثلًا عندي:

**Router → Switch**

وأنا واقف على الـ Router.

أقدر باستخدام CDP أعرف إن فيه Switch متوصل بيا، وأعرف معلومات عنه.

---

## CDP Advertisement

الـ CDP بيشتغل عن طريق رسائل اسمها:

**CDP Advertisement**

الجهاز بيبعت Advertisement بشكل دوري للـ Neighbor.

حسب المحاضرة:

- بيتم إرسال Advertisement كل **60 seconds**.
- لو الـ Neighbor لم يرسل معلومات خلال **180 seconds**، يتم إزالة معلوماته من الـ CDP table.

---

# CDP بيجيبلي إيه؟

لما أعمل Discovery باستخدام CDP، أقدر أعرف معلومات عن الـ Neighbor، مثل:

- Device Name
- Device Type
- Platform
- Interface
- Port ID
- IP Address
- Operating System
- Capabilities
- Duplex information

يعني ببساطة CDP بيجاوبني على سؤال:

**أنا متوصل بمين؟ ومتصل بيه من أي Interface؟**

---

# أهم Commands الخاصة بـ CDP

لو عايز أشوف الـ Neighbors:

```
show cdp neighbors
```

الأمر ده يعرض معلومات مختصرة عن الأجهزة المتصلة مباشرة.

أما لو عايز تفاصيل أكثر:

```
show cdp neighbors detail
```

وده ممكن يعرض تفاصيل مثل الـ IP Address والـ Platform والـ Operating System وغيرها.

---

# تشغيل وإيقاف CDP

لو عايز أشغل CDP على الـ Device:

```
cdp run
```

ولو عايز أقفله على الـ Device كله:

```
no cdp run
```

لكن لو أنا عايز أقفل CDP على Interface واحدة فقط:

```
interface g0/0
no cdp enable
```

إذن لازم تفرق بين الاتنين:

**no cdp run**

يقفل CDP على مستوى الـ Device كله.

أما:

**no cdp enable**

فيقفل CDP على Interface معينة فقط.

---

# CDP والـ Security

دي نقطة مهمة جدًا.

CDP بيطلع معلومات عن الـ Device.

تخيل إن عندي Router عليه Interface داخلية وInterface متصلة بـ External Network.

لو CDP شغال على الـ External Interface، الجهاز ممكن يعلن معلومات عن نفسه للـ Neighbor الخارجي.

المعلومات دي ممكن تشمل:

- اسم الجهاز
- الـ Interfaces
- الـ IP
- الـ Operating System
- الـ Platform
- Capabilities

وده ممكن يساعد الـ Attackers في جمع معلومات عن الـ Network.

لذلك الـ Best Practice إنك تشغل CDP فقط على الـ Interfaces اللي محتاجه عليها.

مثلاً:

```
interface serial 0/0/0
no cdp enable
```

---

# 2. LLDP

بعد ما فهمنا CDP، عندنا Protocol تاني اسمه:

**LLDP = Link Layer Discovery Protocol**

المشكلة في CDP إنه Cisco Proprietary.

يعني مناسب بشكل أساسي لبيئة Cisco.

لكن في الحقيقة ممكن تكون الشبكة فيها:

- Cisco
- Huawei
- Juniper
- Devices من Vendors مختلفة

هنا LLDP يكون مناسب لأنه Standard Discovery Protocol ويُستخدم مع أجهزة مختلفة.

---

# CDP vs LLDP

**CDP**

Cisco Proprietary Protocol.

**LLDP**

Standard / Multi-Vendor Discovery Protocol.

حسب المحاضرة:

CDP يرسل Advertisement كل **60 seconds**، بينما LLDP يرسل Advertisement كل **30 seconds**، والـ LLDP Hold Time حوالي **120 seconds**.

---

# LLDP Transmit و Receive

عندنا وظيفتين أساسيتين:

**Transmit**

يعني الجهاز يسمح له بإرسال LLDP information.

**Receive**

يعني الجهاز يسمح له باستقبال LLDP information.

فممكن يكون عندي Interface:

- Transmit ON
- Receive ON

أو:

- Transmit OFF
- Receive ON

أو أي combination حسب احتياجي.

---

## ليه ممكن أقفل Transmit وأسيب Receive؟

ممكن أكون مش عايز الـ Device بتاعي يعلن معلومات عن نفسه.

لكن في نفس الوقت عايز أعرف معلومات عن الـ Neighbor.

يعني:

**أنا لا أريد أن أعطي معلومات عني، لكن أريد أن أحصل على معلومات عن الجهاز المتصل بي.**

وده ممكن يكون مفيد من ناحية الـ Security.

---

# أهم LLDP Commands

تشغيل LLDP:

```
lldp run
```

عرض الـ Neighbors:

```
show lldp neighbors
```

عرض التفاصيل:

```
show lldp neighbors detail
```

وللتحكم في الـ Interface نقدر نتحكم في:

```
LLDP Transmit
LLDP Receive
```

مثلاً لإيقاف الـ Transmit:

```
no lldp transmit
```

ولإيقاف الـ Receive:

```
no lldp receive
```

---

# Network Discovery باستخدام CDP و LLDP

دلوقتي عندنا فكرتين:

**CDP → Discovery في Cisco Environment**

**LLDP → Discovery في Multi-Vendor Environment**

والهدف الأساسي من الاتنين إننا نعرف شكل الشبكة:

مين متوصل بمين؟

وكل Device متوصل على أي Interface؟

وده مهم جدًا للـ Network Management.

---

# 3. NTP

بعد كده عندنا Protocol مهم جدًا:

**NTP = Network Time Protocol**

وظيفته إنه يعمل **Time Synchronization** بين أجهزة الشبكة.

يعني بدل ما يكون عندي:

Router 1 → 10:00:00

Router 2 → 10:07:00

Router 3 → 09:58:00

أخلي الأجهزة كلها متزامنة مع Time Source واحد.

---

# ليه الـ Time مهم؟

الـ Time والـ Date مهمين جدًا في الـ Network.

مثلًا ممكن يكون عندي:

- Logs
- Security Policies
- Firewall Rules
- Routing Authentication
- Events

ولو كل Device عنده وقت مختلف، هيحصل مشاكل في تفسير الأحداث وتطبيق الـ Policies.

المحاضرة بتوضح إن اختلاف الوقت بين الأجهزة ممكن يؤثر حتى على آليات الـ Authentication التي تعتمد على التوقيت.

---

# NTP Server

بدل ما كل Router يحدد الوقت يدويًا، ممكن يكون عندي:

**NTP Server**

والـ Devices تأخذ منه الـ Time.

مثلًا:

```
             NTP Server
                 |
        -------------------
        |        |        |
       R1       R2       R3
```

الـ NTP Server يعتبر مصدر الوقت.

---

# Clock Set

ممكن تحدد الوقت يدويًا باستخدام:

```
clock set
```

لكن الطريقة الأفضل في Network كبيرة هي استخدام NTP علشان تعمل Synchronization بشكل Automatic.

---

# NTP Port

الـ NTP بيستخدم:

**UDP Port 123**

---

# Stratum

من أهم المفاهيم في NTP:

**Stratum**

الـ Stratum بيعبر عن مدى بُعد الـ Device عن مصدر الوقت الأساسي.

كل ما زاد الـ Stratum، كل ما المصدر يكون أبعد عن الـ Original Time Source.

المحاضرة بتوضح إن الـ Maximum Stratum هو **15**، وإن الـ Stratum ممكن استخدامه كجزء من اختيار أو قبول مصادر الوقت.

مثال بسيط:

```
Time Source
    |
 Stratum 1
    |
 Stratum 2
    |
 Stratum 3
```

لو أنا محدد Maximum Stratum = 3، مش هقبل Time Source أبعد من المستوى المسموح.

---

# NTP Client و NTP Server

الجهاز ممكن يكون:

**NTP Client**

يعني بياخد الوقت من NTP Server.

وفي نفس الوقت ممكن يستخدم الوقت اللي أخده علشان يكون مصدر وقت لأجهزة أخرى، وبالتالي يؤدي دور:

**NTP Server**

يعني الجهاز ممكن يكون Client وServer في نفس الوقت حسب الـ Topology.

---

# NTP Verification Commands

علشان أعرف الـ Time Source:

```
show clock detail
```

وممكن أستخدم:

```
show ntp associations
```

علشان أعرف الـ NTP Association والـ Time Source.

---

# 4. SNMP

دلوقتي نأتي لأهم جزء في المحاضرة:

**SNMP**

وهو:

**Simple Network Management Protocol**

الهدف منه إننا نعمل:

- Network Monitoring
- Performance Monitoring
- Statistics Collection
- Configuration Management
- Alerts

المحاضرة بتوضح إن SNMP يسمح للـ Network Manager بمراقبة أداء الشبكة واكتشاف المشاكل والمساعدة في التخطيط للـ Resources.

---

# SNMP في شركة كبيرة

تخيل شركة عندها:

- Routers
- Switches
- Servers
- IP Phones
- Cameras
- Firewalls

مينفعش أقعد على كل Device لوحده وأشوف حالته.

علشان كده عندي Server اسمه:

**NMS = Network Management System**

وعليه Application خاص بالـ Network Management.

الـ NMS هو الـ **Manager**.

---

# Manager و Agent

SNMP بيعتمد على مفهومين أساسيين:

### Manager

هو الـ NMS Server.

هو اللي بيطلب المعلومات ويدير الأجهزة.

### Agent

هو Software/Component موجود على الـ Network Device اللي أنا براقبه.

مثلاً:

```
        NMS
      Manager
          |
   ----------------
   |       |      |
  R1      S1     Server
 Agent   Agent    Agent
```

---

# ماذا يستطيع SNMP مراقبته؟

ممكن أجمع معلومات مثل:

- IP Address
- CPU Utilization
- RAM
- Hard Disk
- Traffic
- Throughput
- Interface Statistics
- Network Performance

وكمان ممكن أعمل Sensors.

مثلاً أقول:

لو CPU وصل إلى **90%**

اعمل **Alert**.

فلو Server الـ CPU بتاعه وصل 90%، الـ NMS يطلع Alert للمسؤول.

---

# SNMP Configuration

SNMP مش بس Monitoring.

ممكن يستخدم في الـ Configuration أيضًا.

يعني ممكن أعمل:

- Configuration
- تغيير IP
- تغيير Parameters
- إدارة بعض إعدادات الأجهزة

وبالتالي SNMP ممكن يساعدني في إدارة عدد كبير من الأجهزة من مكان واحد.

---

# SNMP Components

SNMP بيتكون من 3 أجزاء أساسية:

### 1. SNMP Manager

وهو الـ NMS.

### 2. SNMP Agent

موجود على الـ Device اللي براقبه.

### 3. MIB

**MIB = Management Information Base**

وهي قاعدة المعلومات التي يقدر الـ Agent والـ Manager يتعاملوا من خلالها مع الـ Network Information.

---

# MIB

الـ MIB ممكن تعتبرها شجرة فيها Objects مختلفة.

كل Object له Identifier معين.

وده الـ Identifier بنسميه:

**OID = Object Identifier**

مثلاً ممكن يكون عندي OID يمثل:

- IP Address
- CPU
- RAM
- Interface information

---

# OID

الـ OID بيكون على شكل أرقام متسلسلة، مثل:

```
1.3.6.1.4.1....
```

الـ Manager يرسل الـ OID للـ Agent.

الـ Agent يبحث عن الـ Object المقابل للـ OID داخل الـ MIB.

وبعدين يرجع Response.

مثال الفكرة:

```
NMS
 |
 | GET + OID
 v
Router
 |
 | يبحث في MIB
 |
 | RESPONSE + VALUE
 v
NMS
```

لو الـ OID بيمثل CPU Utilization، ممكن الـ Response يرجع قيمة مثل:

**CPU = 60%**

---

# SNMP Ports

SNMP مهم جدًا في الـ Interview.

عندنا Port:

**161**

وPort:

**162**

### Port 161

يستخدم في عمليات مثل:

- GET
- SET
- GETNEXT
- GETBULK

يعني الـ Manager بيتعامل مع الـ Agent.

### Port 162

يستخدم مع:

**TRAP**

يعني الـ Agent هو اللي يبعت Alert/Notification للـ Manager.

---

# SNMP Messages

## GET

الـ Manager يقول للـ Agent:

> اديني قيمة معينة.

مثلاً:

عايز CPU Utilization.

---

## RESPONSE

الـ Agent يرد على الـ Manager بالـ Value المطلوبة.

مثلاً:

CPU = 60%

---

## SET

الـ Manager يستخدمها علشان يغير Value أو يعمل Configuration.

يعني بدل:

**Give me information**

تبقى:

**Change this information.**

---

## GETNEXT

تستخدم للحصول على الـ Object التالي في الـ MIB.

يعني لو أنا واقف عند Object معين، أطلب الـ Object اللي بعده.

---

## GETBULK

ظهرت مع **SNMPv2**.

فبدل ما أطلب معلومة واحدة في كل Request، أقدر أطلب مجموعة من المعلومات في Request واحد.

وده يقلل عدد الـ Requests ويجعل جمع البيانات أكثر كفاءة.

المحاضرة توضح أن GETBULK تستخدم لجمع عدة معلومات في رسالة واحدة، وهي مرتبطة بـ SNMPv2 وما بعده.

---

# TRAP

الـ Trap مختلفة عن GET.

في GET:

**Manager → Agent**

لكن في Trap:

**Agent → Manager**

يعني الـ Agent يرسل Notification عندما تحدث مشكلة أو Event معين.

مثلاً:

CPU وصل إلى 90%.

فالـ Agent يرسل:

**TRAP**

إلى الـ NMS على:

**UDP 162**

---

# SNMP Versions

عندنا:

- SNMPv1
- SNMPv2c
- SNMPv3

---

# SNMPv1

Version قديمة وإمكانياتها أقل.

---

# SNMPv2c

أفضل من v1 في بعض الإمكانيات، ومن ضمنها:

**GETBULK**

وكذلك MIBs/objects أوسع حسب ما توضحه المحاضرة.

---

# SNMPv3

دي أهم Version من ناحية الـ Security.

بدل الاعتماد فقط على Community String، SNMPv3 يقدم آليات Security أقوى مثل:

- Authentication
- Integrity
- Encryption

المحاضرة تشير إلى استخدام آليات مثل MD5 وEncryption Algorithms في سياق SNMPv3.

---

# Community String

في SNMPv1 وSNMPv2c عندنا حاجة اسمها:

**Community String**

وهي تستخدم كنوع من الـ Password/Access String بين الـ Manager والـ Agent.

مثلاً عندي:

**Read Community**

للـ GET.

و:

**Read-Write Community**

للـ SET / Configuration.

---

# Read Only vs Read Write

عندي نوعين أساسيين:

### Read Only

يسمح للـ Manager بقراءة المعلومات.

يعني:

**GET**

### Read Write

يسمح بالقراءة والكتابة.

يعني:

**GET + SET**

وده مهم جدًا علشان أقدر أحدد صلاحيات الـ NMS.

---

# SNMP Network Management Software

من أمثلة الـ NMS Software المذكورة في المحاضرة:

**PRTG**

وتم ذكره كأحد أشهر الـ NMS Solutions المستخدمة في Network Monitoring.

كذلك تم ذكر:

**Cisco SNMP Navigator**

و:

**Huawei eSight**

كأمثلة على أدوات Network Management.

---

# الخلاصة الكبيرة للمحاضرة

لو عايز تربط المحاضرة كلها ببعض:

**CDP**

بيساعدني أكتشف الـ Cisco Neighbors.

**LLDP**

بيساعدني أكتشف الـ Neighbors في Multi-Vendor Network.

**NTP**

بيخلي الـ Devices متزامنة في الوقت والتاريخ.

**SNMP**

بيخليني أراقب وأدير الـ Network Devices وأجمع Statistics وأستقبل Alerts.

**NMS**

هو الـ System/Server اللي بيدير عملية الـ Monitoring.

**Agent**

موجود على الـ Device اللي أنا براقبه.

**MIB**

بتحتوي على المعلومات والـ Objects اللي الـ Agent بيتعامل معاها.

**OID**

هو الـ Identifier اللي بيحدد الـ Object المطلوب.

**Port 161**

لعمليات SNMP مثل GET وSET وGETNEXT وGETBULK.

**Port 162**

للـ TRAP.

**SNMPv3**

أعلى في الـ Security من v1 وv2c.

**Community String**

مستخدمة مع v1/v2c للتحكم في الوصول، مع Read وRead-Write حسب الإعداد.

---

## أهم حاجات تركز عليها قبل الـ Interview

1. الفرق بين **CDP وLLDP**.
2. الفرق بين **`no cdp run` و`no cdp enable`**.
3. أوامر:
    - `show cdp neighbors`
    - `show cdp neighbors detail`
    - `show lldp neighbors`
    - `show lldp neighbors detail`
4. وظيفة **NTP**.
5. معنى **Stratum**.
6. الفرق بين **NTP Client وNTP Server**.
7. وظيفة **SNMP**.
8. الفرق بين **Manager وAgent**.
9. وظيفة **MIB وOID**.
10. الفرق بين **GET / SET / GETNEXT / GETBULK / TRAP**.
11. الفرق بين **Port 161 وPort 162**.
12. الفرق بين **SNMPv1 / v2c / v3**.
13. الفرق بين **Read Community وRead-Write Community**.
14. أهمية **NMS** في Monitoring والـ Network Management.