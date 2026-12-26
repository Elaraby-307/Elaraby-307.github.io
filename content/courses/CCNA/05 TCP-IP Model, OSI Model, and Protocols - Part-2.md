---
order: 4
---



## أولاً: محتوى الكورس

المحاضرة تبدأ بالتعرف على:

- مفهوم البروتوكول (Protocol).
- نماذج الشبكات (OSI Model و TCP/IP Model).
- كيفية انتقال البيانات داخل الشبكة.
- أنواع الاتصال بين الأجهزة.
- عملية تغليف البيانات (Encapsulation).
- المؤسسات المسؤولة عن وضع معايير البروتوكولات (Standards Organizations).

---

# ثانياً: مكونات أي شبكة

أي شبكة تتكون من ثلاثة عناصر أساسية:

1. Sender (الجهاز المرسل)
2. Receiver (الجهاز المستقبل)
3. Media (وسيط نقل البيانات مثل الكابل أو الواي فاي)

---

# ثالثاً: ما هو البروتوكول؟

البروتوكول هو:

> مجموعة من القواعد (Rules) التي تجعل الأجهزة تستطيع التفاهم فيما بينها.

مثلما يتحدث البشر بلغة معينة، فإن أجهزة الكمبيوتر تتواصل باستخدام البروتوكولات.

كل بروتوكول يحدد:

- شكل الرسالة.
- طريقة إرسالها.
- طريقة استقبالها.
- كيفية اكتشاف الأخطاء.
- كيفية تنظيم الاتصال.

---

# رابعاً: المعلومات المطلوبة لإرسال البيانات

لكي يستطيع أي جهاز إرسال بيانات يجب أن يعرف:

- Source Port
- Destination Port
- Source IP Address
- Destination IP Address
- Source MAC Address
- Destination MAC Address

---

# خامساً: أنواع الاتصال (Communication Types)

## 1- Unicast

هو اتصال:

**One to One**

أي جهاز يرسل إلى جهاز واحد فقط.

أمثلة:

- فتح موقع ويب.
- إرسال ملف لشخص.
- SSH.
- Remote Desktop.

---

## 2- Multicast

هو اتصال:

**One to Many**

أي جهاز يرسل لمجموعة محددة من الأجهزة فقط.

أمثلة:

- بث فيديو مباشر.
- ألعاب الأونلاين.
- مؤتمرات الفيديو.

---

## 3- Broadcast

هو اتصال:

**One to All داخل نفس الشبكة فقط**

أي تصل الرسالة إلى جميع الأجهزة الموجودة داخل نفس الـ Broadcast Domain.

مهم:

الراوتر لا يقوم بتمرير Broadcast إلى شبكة أخرى.

لذلك Broadcast لا يخرج خارج الشبكة المحلية.

---

# سادساً: Broadcast Domain

Broadcast Domain هي:

النطاق الذي تنتشر داخله رسائل الـ Broadcast.

عدد الـ Broadcast Domains = عدد الشبكات الموجودة.

كل Interface في الراوتر يمثل شبكة مستقلة وبالتالي يمثل Broadcast Domain مختلف.

---

# سابعاً: البروتوكولات ووظائفها

البروتوكولات قد تكون مسؤولة عن:

- Communication
- Security
- Routing
- Services

كما يمكن أن تقوم بوظائف مثل:

- Addressing
- Reliability
- Flow Control
- Sequencing
- Error Detection

---

# ثامناً: نموذج TCP/IP

يتكون من أربع طبقات:

## 1. Application Layer

وظيفتها:

- التعامل مع المستخدم.
- تشغيل التطبيقات.
- تنسيق البيانات.
- تشفير البيانات.
- إنشاء الجلسات.

أمثلة للبروتوكولات:

- HTTP
- HTTPS
- FTP
- SFTP
- TFTP
- DNS
- DHCP
- SMTP
- POP3
- IMAP

---

## 2. Transport Layer

وظيفتها:

- تقسيم البيانات (Segmentation).
- إعادة تجميع البيانات.
- وضع Sequence Number.
- إضافة Source Port و Destination Port.

أهم البروتوكولات:

- TCP
- UDP

شكل البيانات هنا يسمى:

Segment

---

## 3. Internet Layer

وظيفتها:

- إضافة IP Address.
- تحديد الجهاز النهائي.
- التوجيه بين الشبكات.

أهم البروتوكولات:

- IPv4
- IPv6
- ICMP
- NAT
- Routing Protocols

شكل البيانات هنا يسمى:

Packet

---

## 4. Network Access Layer

وظيفتها:

- إضافة MAC Address.
- تحويل Packet إلى Frame.
- إرسال البيانات على الوسيط.

تعمل باستخدام:

- Ethernet
- Wi-Fi

شكل البيانات هنا يسمى:

Frame

---

# تاسعاً: مراحل انتقال البيانات

عند إرسال البيانات:

Application Data

↓

Segment

↓

Packet

↓

Frame

↓

Bits

وعند الاستقبال يحدث العكس تمامًا.

---

# عاشراً: Encapsulation

هي عملية تغليف البيانات أثناء الإرسال.

الترتيب:

1. Application Data
2. إضافة TCP Header
3. تصبح Segment
4. إضافة IP Header
5. تصبح Packet
6. إضافة MAC Header + Trailer
7. تصبح Frame
8. تتحول إلى Bits وترسل عبر الشبكة.

---

# الحادي عشر: De-encapsulation

هي عملية إزالة التغليف عند الاستقبال.

الترتيب:

Bits

↓

Frame

↓

Packet

↓

Segment

↓

Application Data

---

# الثاني عشر: لماذا يتم تقسيم البيانات؟ (Segmentation)

الفوائد:

- سرعة أعلى في الإرسال.
- إعادة إرسال الجزء التالف فقط.
- تقليل استهلاك الشبكة.
- إمكانية تنفيذ أكثر من عملية في نفس الوقت (Multiplexing).

---

# الثالث عشر: Multiplexing

يسمح للجهاز بتنفيذ أكثر من اتصال في نفس الوقت.

مثال:

- مشاهدة YouTube.
- تحميل ملف.
- فتح موقع ويب.

كل ذلك في الوقت نفسه.

---

# الرابع عشر: Sequence Number

يوضع داخل كل Segment.

وظيفته:

- ترتيب البيانات عند الاستقبال.
- إعادة تجميع الملف بالشكل الصحيح.
- معالجة وصول الحزم بترتيب مختلف.

---

# الخامس عشر: وظيفة كل Address

## Port Number

يحدد الخدمة المطلوبة.

مثال:

Port 80 → HTTP

---

## IP Address

يحدد:

Final Destination

أي الجهاز النهائي المطلوب الوصول إليه.

---

## MAC Address

يحدد:

Next Hop

أي الجهاز التالي الذي سترسل إليه البيانات.

---

# السادس عشر: ماذا يتغير أثناء انتقال البيانات؟

## لا يتغير

- Source Port
- Destination Port
- Source IP
- Destination IP

تبقى ثابتة طوال الرحلة.

---

## يتغير

- Source MAC
- Destination MAC

يتغيران عند كل Router.

---

# السابع عشر: ما هو الـ Hop؟

Hop هو:

أي Router تمر به البيانات.

السويتش لا يعتبر Hop.

---

# الثامن عشر: الفرق بين Switch و Router

## Switch

- لا يغير MAC Address.
- يعمل داخل نفس الشبكة.

---

## Router

- يغير Source MAC.
- يغير Destination MAC.
- ينقل البيانات بين الشبكات المختلفة.

---

# التاسع عشر: المؤسسات المسؤولة عن المعايير

## ISO

صاحب نموذج OSI.

---

## IETF

مسؤولة عن تطوير بروتوكولات TCP/IP.

وتصدر وثائق:

RFC (Request For Comments)

التي تحتوي على المواصفات الرسمية للبروتوكولات.

---

## IEEE

مسؤولة عن:

- Ethernet
- Wi-Fi
- Physical Layer
- Data Link Layer

---

## IANA

مسؤولة عن:

- توزيع IP Addresses.
- توزيع Port Numbers.

---

## ICANN

تشرف على:

- أسماء النطاقات (Domain Names).
- إدارة نظام DNS.

---

## TIA و ITU

مسؤولتان عن:

- الكابلات.
- الاتصالات.
- المعايير الفيزيائية.

---

# العشرون: لماذا نستخدم Standard Protocols؟

لأنها تسمح لأجهزة الشركات المختلفة (Cisco، Huawei، Juniper، Dell، HP وغيرها) بالعمل معًا داخل نفس الشبكة باستخدام بروتوكولات موحدة.

---

# الحادي والعشرون: تجربة Wireshark

لاختبار انتقال البيانات:

1. تثبيت برنامج Wireshark.
2. اختيار كرت الشبكة (Wi-Fi أو Ethernet).
3. بدء Capture.
4. تنفيذ:
    
    ```
    ping 8.8.8.8
    ```
    
5. فلترة الحزم باستخدام:
    
    ```
    icmp
    ```
    
6. ملاحظة تفاصيل كل Packet.

---

# الثاني والعشرون: ماذا نرى في Wireshark؟

داخل الحزمة نجد:

### Data Link Layer

- Source MAC
- Destination MAC

### Network Layer

- Source IP
- Destination IP

### ICMP

رسائل Echo Request و Echo Reply الخاصة بالـ Ping.

---

# الثالث والعشرون: أهم استنتاج من المحاضرة

عند تنفيذ Ping إلى عنوان مثل **8.8.8.8**:

- **Source IP** = عنوان IP لجهازك.
- **Destination IP** = 8.8.8.8 (يبقى ثابتًا حتى نهاية الرحلة).
- **Destination MAC** في أول Frame = MAC الخاص بالـ Default Gateway (الراوتر)، وليس MAC الخاص بـ 8.8.8.8 لأنه خارج الشبكة المحلية.
- عند كل Router يتغير:
    - Source MAC
    - Destination MAC
- بينما يظل:
    - Source IP
    - Destination IP  
        ثابتين طوال الرحلة.