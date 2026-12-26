---
order: 20
---

## 1. مقدمة عن Network Security

بعد ما بدأنا نتعرف على أساسيات الـ Networking، مثل:

- OSI Model والـ Layers.
- الـ Switch والـ Router.
- الـ IP Address.
- الـ MAC Address.
- البروتوكولات المختلفة.
- كيفية انتقال الـ Data داخل الشبكة.

نبدأ في مرحلة مهمة جدًا وهي **Network Security**.

الفكرة الأساسية هي:  
ليس كافيًا أن أبني Network تعمل بشكل صحيح، ولكن يجب أيضًا أن أتأكد أنها **آمنة**.

يعني عند تصميم أي شبكة، يجب أن أسأل:

- ما التهديدات التي يمكن أن تحدث؟
- ما الـ Vulnerabilities الموجودة عندي؟
- كيف يمكن أن يستغل Attacker هذه الـ Vulnerabilities؟
- كيف أحمي الـ Devices والـ Data؟
- ماذا أفعل إذا حدث Attack بالفعل؟

وهذا الموضوع يتكرر في مراحل مختلفة من دراسة الـ Networking، لأن كلما تعلمت جزءًا جديدًا من الشبكات، ستتعلم كيف تحمي هذا الجزء أيضًا.

---

# 2. Threat — التهديد

الـ **Threat** هو أي شيء يمكن أن يسبب ضررًا للشبكة أو للشركة.

الضرر ممكن يكون:

- خسارة وقت.
- خسارة أموال.
- سرقة Information.
- تعطيل Services.
- الوصول إلى أجهزة أو حسابات بدون صلاحية.
- تغيير أو حذف Data.

الشخص الذي يقوم بالهجوم يسمى:

**Threat Actor**

أو بشكل عام:

**Attacker / Intruder**

---

# 3. Vulnerability — الثغرة

الـ **Vulnerability** هي نقطة ضعف يمكن استغلالها لتنفيذ Attack.

والـ Vulnerability ليست بالضرورة موجودة في Software فقط.

ممكن تكون بسبب:

### 1. Software Vulnerability

مثل أن يكون عندك:

- Operating System قديم.
- Application قديم.
- Web Server يستخدم Version قديمة.
- Protocol به Vulnerability.

مثلاً لو عندك Server يعمل باستخدام Software قديم ولم تقم بعمل Updates، فمن الممكن أن يكون هناك Vulnerability معروفة في هذا الـ Version.

---

### 2. Hardware Vulnerability

ممكن يكون عندك Hardware غير آمن أو قديم أو غير مناسب.

مثل:

- Network Device قديم.
- Device من مصدر غير موثوق.
- Hardware به مشكلة.
- Cables تالفة أو غير مناسبة.

---

### 3. Configuration Vulnerability

ودي من أهم الأشياء.

ممكن تكون الأجهزة نفسها ممتازة جدًا، لكن الـ Configuration سيئة.

مثلاً:

- Password ضعيف.
- Service غير مستخدمة ولكنها مفتوحة.
- Ports غير مستخدمة ومفتوحة.
- Access غير مقيد.
- عدم استخدام Authentication بشكل صحيح.

إذن:

**Security ليست مجرد شراء أجهزة قوية.**

حتى لو اشتريت أفضل Firewall وأفضل Router، Configuration سيئة ممكن تجعل الشبكة Vulnerable.

---

# 4. Weak Passwords

من أشهر الـ Vulnerabilities هي الـ Weak Passwords.

أمثلة على Passwords سيئة:

- `123456`
- `password`
- اسم الشخص.
- رقم الهاتف.
- تاريخ الميلاد.
- اسم الشركة.
- `admin`
- `cisco`

المشكلة أن Attacker يستطيع توقع هذه الأشياء أو تجربتها باستخدام Tools.

لذلك يجب استخدام Passwords:

- طويلة.
- Complex.
- تحتوي على حروف كبيرة وصغيرة.
- أرقام.
- Symbols.
- لا تعتمد على معلومات شخصية.
- لا يتم إعادة استخدامها في أكثر من مكان.

---

# 5. Security Policies

الـ **Security Policy** هي مجموعة القواعد والإجراءات التي تحدد كيف نحمي الشبكة والأنظمة.

مثلاً:

- تغيير Passwords.
- استخدام Strong Passwords.
- عمل Backups.
- تحديث الأنظمة.
- تحديد صلاحيات المستخدمين.
- مراقبة الـ Network.
- إغلاق الـ Unused Ports.
- إغلاق الـ Unused Services.
- تحديد من يستطيع الوصول إلى ماذا.

---

# 6. أنواع التهديدات في الشبكات

التهديدات ممكن تأتي من أماكن كثيرة جدًا.

ممكن تأتي من:

- Protocols.
- Software.
- Hardware.
- Configuration.
- Environment.
- Users.
- Physical Infrastructure.

لذلك يجب التفكير في Security من جميع الاتجاهات.

---

# 7. Hardware Threats

الـ **Hardware Threats** مرتبطة بالـ Physical Devices.

مثلاً:

- Router به مشكلة.
- Switch به مشكلة.
- Server Hardware قديم.
- Cable تالف.
- Device من مصدر غير موثوق.
- Hardware لم يتم صيانته.

حتى الـ Cables يمكن أن تسبب مشاكل في الشبكة.

لذلك يجب متابعة حالة الـ Physical Infrastructure باستمرار.

---

# 8. Environmental Threats

الـ **Environmental Threats** هي التهديدات الناتجة عن البيئة المحيطة بالـ Network Devices.

مثلاً:

### الحرارة

ارتفاع درجة الحرارة قد يؤدي إلى:

- Overheating.
- انخفاض أداء الأجهزة.
- توقف الأجهزة.
- تلف Hardware.

لذلك Server Rooms غالبًا تكون مجهزة بأنظمة تبريد مناسبة.

### الرطوبة

الرطوبة العالية قد تؤثر على الـ Electronic Components.

### المياه

وجود المياه بالقرب من الأجهزة خطر جدًا.

### الكهرباء

انقطاع الكهرباء بشكل مفاجئ أو عدم استقرارها يمكن أن يسبب مشاكل للأجهزة.

لذلك يجب الاهتمام بالـ Power Infrastructure.

---

# 9. UPS

من أهم الأجهزة المستخدمة لحماية الـ Network Infrastructure:

**UPS — Uninterruptible Power Supply**

وهو جهاز يحتوي على Batteries.

يتم توصيل الكهرباء إليه، ثم يقوم بتوفير Power للأجهزة.

لو انقطعت الكهرباء، يستمر الـ UPS في تشغيل الأجهزة لفترة معينة حسب قدرته.

الهدف الأساسي ليس أن يجعل الشركة تعمل للأبد بدون كهرباء.

لكن يعطيك وقتًا لكي:

- تتعامل مع المشكلة.
- تحفظ البيانات.
- تعمل Shutdown بطريقة صحيحة.
- تمنع انقطاع الكهرباء المفاجئ عن Servers وNetwork Devices.

لأن إغلاق Server أو Router أو Switch بشكل مفاجئ قد يؤدي إلى مشاكل.

---

# 10. Malware

من أخطر أنواع الـ Network Threats:

**Malware — Malicious Software**

وهو Software تم تصميمه للقيام بشيء ضار.

مثلاً:

- سرقة Data.
- تخريب Files.
- فتح Backdoor.
- التحكم في الجهاز.
- استغلال الجهاز في هجمات أخرى.

ومن أشهر أنواع Malware:

1. Virus
2. Worm
3. Trojan Horse

---

# 11. Virus

الـ **Virus** عادة يحتاج إلى أن يقوم المستخدم بتشغيل أو فتح شيء مصاب لكي يبدأ الانتشار أو التنفيذ.

مثلاً:

شخص يجد USB في مكان ما، فيقوم بتوصيله بالكمبيوتر ويفتح File ضارًا موجودًا عليه.

هنا المستخدم ساعد في تشغيل الـ Malware.

---

# 12. Worm

الـ **Worm** يختلف عن الـ Virus في أنه يستطيع الانتشار بشكل أكبر دون الحاجة لنفس درجة تدخل المستخدم.

يمكن أن يستغل Vulnerability في System أو Network لكي ينتشر إلى أجهزة أخرى.

بالتالي:

**Virus → غالبًا يحتاج User Interaction**

**Worm → يستطيع الانتشار بشكل ذاتي عبر الشبكة**

---

# 13. Trojan Horse

الـ **Trojan Horse** يعتمد على فكرة الخداع.

يظهر لك على أنه شيء مفيد أو طبيعي، لكنه في الحقيقة يحتوي على Malicious Functionality.

مثلاً:

- Crack.
- برنامج مجاني مزيف.
- ملف يدعي أنه Movie.
- Application مزيف.
- Link مزيف.

أنت تعتقد أنك تقوم بتنزيل شيء مفيد، لكن في الخلفية يتم تنفيذ شيء ضار.

---

# 14. لماذا الـ Cracks خطيرة؟

الـ Cracked Software قد يكون خطرًا جدًا.

لأنك لا تعرف بالضبط ماذا قام الشخص الذي صنع الـ Crack بإضافته إلى البرنامج.

قد يحتوي على:

- Trojan.
- Backdoor.
- Malware.
- Credential Stealer.

وقد يقوم بفتح طريق للمهاجم للتحكم في جهازك.

لذلك في الشركات يجب استخدام Software مرخص ومصدره موثوق.

---

# 15. Zombie و Botnet

إذا أصيب جهاز بـ Malware وأصبح تحت سيطرة Attacker، يمكن أن يستخدمه المهاجم لتنفيذ أوامر دون علم صاحب الجهاز.

الجهاز المصاب قد يسمى:

**Zombie**

وعندما يجمع Attacker عددًا كبيرًا من الأجهزة المصابة، يمكن أن تتكون:

**Botnet**

مثلاً:

Attacker  
↓  
Malware  
↓  
1000 جهاز مصاب  
↓  
Botnet  
↓  
تنفيذ Attack على Target

وهذا يقودنا إلى نوع خطير من الهجمات يسمى:

**DDoS**

---

# 16. Reconnaissance Attack

قبل أن يبدأ Attacker في الهجوم، يحتاج إلى معرفة معلومات عن Target.

هذه المرحلة تسمى:

**Reconnaissance**

أي جمع المعلومات.

مثل محاولة معرفة:

- Domain.
- IP Address.
- Open Ports.
- Services.
- Operating System.
- Technologies.
- Versions.

الفكرة أن المهاجم لا يريد أن يبدأ الهجوم بشكل عشوائي.

كلما جمع Information أكثر، أصبح قادرًا على تحديد Attack Surface بشكل أفضل.

---

# 17. DNS / Lookup

مثلاً إذا كان لديك Domain معين، يمكن معرفة الـ IP المرتبط به باستخدام أدوات مختلفة.

مثل:

`nslookup`

أو:

`dig`

مثلاً:

nslookup example.com

هذا يمكن أن يساعد في معرفة الـ IP المرتبط بالـ Domain.

لكن معرفة الـ IP وحدها لا تعني أنك تستطيع اختراق النظام؛ هي مجرد معلومة في مرحلة Reconnaissance.

---

# 18. Nmap

بعد معرفة IP، يمكن استخدام أدوات مثل:

**Nmap**

لمعرفة معلومات عن الخدمات والـ Ports في الأنظمة التي لديك تصريح لاختبارها.

مثلاً:

nmap 10.0.0.2

قد يظهر:

- Port 80 → HTTP
- Port 443 → HTTPS
- Port 22 → SSH

وبالتالي يستطيع Security Tester معرفة الـ Attack Surface.

---

# 19. Access Attacks

بعد مرحلة Reconnaissance، قد يحاول المهاجم الوصول إلى:

- Accounts.
- Systems.
- Services.
- Devices.

ومن أمثلة ذلك:

### Password Attacks

إذا عرف Attacker Username معين، يمكن أن يحاول تخمين Password.

من أشهر الأساليب:

**Brute Force**

حيث يتم تجربة عدد كبير من الاحتمالات.

وهنا تظهر أهمية:

- Strong Password.
- Account Lockout.
- Rate Limiting.
- MFA.

---

# 20. DoS Attack

**DoS = Denial of Service**

الهدف منه جعل Service غير متاحة للمستخدمين الطبيعيين.

مثلاً عندك Server يقدم Service.

إذا بدأ شخص بإرسال عدد ضخم من Requests أو Traffic، يمكن أن يستهلك:

- CPU.
- Memory.
- Bandwidth.
- Network Resources.

وفي النهاية تصبح الخدمة بطيئة أو تتوقف.

---

# 21. Ping و ICMP

الـ Ping يعتمد على ICMP Echo Request / Echo Reply.

مثلاً:

ping 10.0.0.2

يرسل الجهاز Echo Request وينتظر Echo Reply.

لكن يمكن إساءة استخدام ICMP بإرسال كمية كبيرة جدًا من Traffic أو Packets.

وهنا تظهر فكرة:

**Flooding**

أي إرسال عدد ضخم من Packets بهدف استهلاك Resources.

---

# 22. DDoS

الـ DoS قد يأتي من مصدر واحد.

لكن:

**DDoS = Distributed Denial of Service**

يعني أن الهجوم يأتي من عدد كبير من الأجهزة في نفس الوقت.

مثلاً:

Attacker  
↓  
Botnet  
↓ ↓ ↓ ↓ ↓  
آلاف الأجهزة  
↓  
Target Server

وهذا أصعب في التعامل معه لأن Traffic يأتي من مصادر كثيرة.

---

# 23. Phishing

من طرق سرقة Credentials:

**Phishing**

الفكرة هي خداع المستخدم لكي يدخل بياناته في مكان مزيف.

مثلاً:

Attacker ينشئ صفحة تشبه صفحة Login حقيقية.

ثم يرسل Link للمستخدم.

المستخدم يعتقد أنها الصفحة الأصلية، فيدخل:

- Username.
- Password.

فتصل البيانات إلى Attacker.

---

# 24. Sniffing

الـ **Sniffing** يعني التقاط وتحليل Network Traffic.

إذا كانت البيانات غير محمية أو التشفير ضعيف، يمكن أن تكون هناك فرصة لرؤية معلومات حساسة.

لذلك نستخدم:

- Encryption.
- HTTPS.
- Secure Wi-Fi.
- VPN.

لجعل البيانات أصعب في القراءة أثناء انتقالها.

---

# 25. Trust Exploitation

أحيانًا توجد علاقة Trust بين Systems.

مثلاً:

PC → Router A → Router B

لو Attacker تمكن من الوصول إلى Router A، فقد يحاول استغلال الـ Trust الموجودة للوصول إلى أجزاء أخرى من الشبكة.

وهذا يسمى:

**Trust Exploitation**

لذلك لا يجب إعطاء Trust أو Access أكثر من اللازم.

---

# 26. Port Redirection

قد يكون هناك Port مفتوح يسمح بالوصول إلى Service معينة.

Attacker قد يحاول استغلال هذه الخدمة للوصول إلى Service أخرى غير مسموحة بشكل مباشر.

الفكرة الأساسية:

**استخدام Access مسموح للوصول إلى Resource غير مسموح.**

وهذا مرتبط بفكرة:

**Access Control**

---

# 27. Man-in-the-Middle — MITM

من أشهر الـ Access Attacks:

**Man-in-the-Middle**

وفيه يقوم Attacker بوضع نفسه بين طرفين يتواصلان مع بعضهما.

بدل:

Client ↔ Router

تصبح:

Client ↔ Attacker ↔ Router

وبالتالي يمكن أن يحاول Attacker مراقبة أو تعديل Traffic حسب نوع الهجوم والحماية الموجودة.

---

# 28. ARP Spoofing

في الشبكات المحلية، يمكن استغلال ARP لتنفيذ بعض أنواع MITM.

مثلاً:

Gateway:

`MAC = 0B`

Attacker:

`MAC = 0C`

المهاجم يحاول إرسال ARP messages مزيفة تجعل الجهاز يعتقد أن:

> Gateway IP → Attacker MAC

وبالتالي يرسل الجهاز Traffic إلى Attacker بدل Gateway.

إذا كان Attacker يقوم بعمل Forwarding للـ Traffic، فقد لا يلاحظ المستخدم بسهولة وجوده في المنتصف.

---

# 29. Double Encapsulation

من الأفكار التي يمكن استخدامها لتجاوز بعض أنواع الـ Filtering:

**Double Encapsulation**

أي وضع Protocol أو Packet داخل Packet أخرى.

الفكرة العامة:

Packet داخل Packet

وبالتالي يمكن أن تختلف المعلومات التي يراها Filter على الطبقة الخارجية عن المحتوى الداخلي.

لكن الأنظمة الحديثة يمكن أن تحتوي على آليات فحص متقدمة للتعامل مع مثل هذه المحاولات.

---

# 30. كيف نحمي الشبكة؟

هناك مجموعة من الـ Security Controls التي تساعد على حماية الشبكة.

من أهمها:

- VPN.
- Firewall.
- IPS.
- ASA / Security Appliances.
- Web Security.
- Email Security.
- AAA.
- Endpoint Security.
- Backup.
- Updates.
- Strong Authentication.
- Access Control.

---

# 31. VPN

**VPN = Virtual Private Network**

يستخدم لإنشاء اتصال آمن بين طرفين أو شبكتين عبر Network غير موثوقة.

من المفاهيم المهمة فيه:

**Tunneling**

أي وضع البيانات داخل Tunnel منطقي بين الطرفين.

يمكن أن يستخدم الـ VPN:

- Encryption.
- Authentication.
- Integrity.

---

# 32. Integrity

الـ **Integrity** تعني التأكد أن البيانات لم يتم تعديلها أثناء انتقالها أو تخزينها.

يعني:

أرسل Data معينة.

وأريد أن أتأكد أن الطرف الآخر استلم نفس الـ Data ولم يقم شخص بتعديلها.

---

# 33. Authentication

الـ **Authentication** تعني:

**Who are you?**

أي التأكد من هوية الشخص أو الجهاز.

مثلاً:

Username + Password

أو:

- Certificate.
- MFA.
- Token.

---

# 34. Firewall

الـ **Firewall** هو جهاز أو Software يقوم بالتحكم في Traffic بين الشبكات بناءً على Rules.

غالبًا يكون بين:

**Internal Network ↔ External Network**

ويقرر:

- Allow.
- Deny.

---

# 35. أنواع Firewall Filtering

## Packet Filtering

يقوم بفحص معلومات مثل:

- Source IP.
- Destination IP.
- Protocol.
- Port.

مثلاً:

> امنع الـ Traffic القادم من IP معين.

---

## Application Filtering

يمكن أن يعمل على مستوى Application ويحدد التطبيقات أو الخدمات المسموحة.

---

## URL Filtering

يمكن التحكم في الوصول إلى مواقع أو URLs معينة.

مثلاً:

قد تسمح بالـ Internet بشكل عام ولكن تمنع Domains أو Categories معينة.

---

# 36. Stateful Packet Inspection

من أهم خصائص الـ Firewall:

**Stateful Inspection**

الـ Firewall لا ينظر فقط إلى Packet منفردة، ولكنه يتابع حالة الـ Connection.

مثلاً:

Client داخل الشبكة يبدأ Connection إلى Server خارجي.

الـ Firewall يسجل الـ State الخاصة بالاتصال.

وبالتالي عندما تأتي Response مناسبة للـ Connection، يعرف أنها جزء من Connection مسموح بها.

وهذا أفضل من مجرد النظر إلى Port بشكل منفصل.

---

# 37. Endpoint Security

الحماية لا تكون فقط على Network Devices.

يجب حماية الـ Endpoints أيضًا:

- PCs.
- Laptops.
- Servers.
- Mobile Devices.

ومن إجراءات Endpoint Security:

- Antivirus / EDR.
- Strong Passwords.
- Updates.
- عدم تثبيت Software غير موثوق.
- عدم استخدام Cracked Software.
- تشغيل Firewall.
- اتباع Security Policies.

---

# 38. AAA

**AAA = Authentication, Authorization, Accounting**

وهي من أهم مفاهيم Security.

### Authentication

من أنت؟

### Authorization

ماذا يسمح لك أن تفعل؟

### Accounting

ماذا فعلت؟

مثلاً في شركة كبيرة، بدل أن تضع Username وPassword بشكل منفصل على كل Router، يمكن استخدام Centralized AAA Server.

وهذا يسهل الإدارة.

---

# 39. Centralized Administration

بدل أن يكون عندي:

Router 1 → Users  
Router 2 → Users  
Router 3 → Users

يمكن استخدام AAA Server مركزي:

Routers  
↓  
AAA Server

وبالتالي يتم التحكم في المستخدمين من مكان واحد.

ومن أمثلة حلول Cisco الخاصة بالـ AAA:

**Cisco ISE**

---

# 40. Backup

من أهم إجراءات Security:

**Backup**

يجب أخذ Backups بشكل منتظم.

مثلاً:

- Daily.
- Weekly.
- Monthly.

حسب أهمية البيانات.

لكن الـ Backup نفسه يجب حمايته.

لا يكفي أن تأخذ Backup وتتركه في نفس المكان وبنفس الصلاحيات.

يجب أن يكون:

- Protected.
- Access controlled.
- Integrity checked.
- Recoverable.

---

# 41. Backup Integrity

يمكن استخدام Hash للتحقق من أن الـ Backup لم يتغير.

الفكرة:

Data  
↓  
Hash Function  
↓  
Hash Value

إذا تغيرت الـ Data:

Data الجديدة  
↓  
Hash Function  
↓  
Hash مختلف

وبالتالي نستطيع اكتشاف أن المحتوى تغير.

---

# 42. Update vs Upgrade vs Patch

من المهم التفرقة بينهم.

### Update

تحديث للبرنامج أو النظام.

قد يحتوي على:

- Bug fixes.
- Security fixes.
- Improvements.

### Upgrade

الانتقال إلى Version أو Release أكبر.

مثلاً:

Windows 10 → Windows 11

### Patch

تصحيح محدد لمشكلة أو Vulnerability.

مثلاً اكتشاف Security Vulnerability في Windows ثم إصدار Security Patch لمعالجتها.

---

# 43. Principle of Least Privilege

من أهم مبادئ Security:

**Least Privilege**

يعني كل User يحصل فقط على الصلاحيات التي يحتاجها.

مثلاً:

موظف عادي لا يحتاج صلاحيات Administrator.

Engineer قد يحتاج صلاحيات أكثر.

Administrator لديه صلاحيات واسعة.

كلما زادت الصلاحيات، زاد تأثير اختراق الحساب.

---

# 44. Firewall Security Policies

يمكن استخدام Firewall لتحديد:

- من يدخل؟
- من يخرج؟
- إلى أين؟
- باستخدام أي Protocol؟
- باستخدام أي Port؟

مثلاً:

Allow:

`TCP/80`

Deny:

`TCP/23`

حسب احتياجات الشبكة.

---

# 45. AutoSecure في Cisco

Cisco توفر Feature تسمى:

**AutoSecure**

وهي تساعدك في تأمين Router عن طريق مجموعة من الإجراءات الأمنية الجاهزة.

عند تشغيلها، تبدأ بسؤالك عن مجموعة من الإعدادات.

مثل:

- هل الـ Router متصل بالـ Internet؟
- ما الـ Interface المتصل بالـ Internet؟
- هل تريد SSH؟
- هل تريد تعطيل بعض الخدمات غير الآمنة؟
- هل تريد Banner؟
- هل تريد Security settings معينة؟

والهدف هو مساعدتك على عدم نسيان إجراءات Security مهمة.

---

# 46. Default Username و Password

من أخطر الأخطاء ترك:

admin / admin

أو أي Default Credentials.

لأن الـ Default Credentials معروفة ويمكن تجربتها بسهولة.

لذلك أول خطوة عند تشغيل Device جديد:

- تغيير Default Username.
- تغيير Default Password.
- تعطيل الحسابات غير الضرورية.
- إعداد Authentication مناسب.

---

# 47. تعطيل الخدمات غير المستخدمة

قاعدة مهمة جدًا:

**If you don't need it, disable it.**

أي Service غير مستخدمة تمثل Attack Surface إضافية.

مثلاً لو Router لديه Web Management على HTTP وأنت لا تحتاجه:

قم بتعطيله.

ونفس الشيء مع:

- Unused Services.
- Unused Protocols.
- Unused Ports.

---

# 48. إغلاق الـ Unused Switch Ports

افترض أن لديك Switch يحتوي على:

- 24 Access Ports.
- 2 Gigabit Ports.

وأنت تستخدم فقط 10 Ports.

لا تترك الـ 14 Port الباقية تعمل بدون سبب.

يفضل تعطيلها:

shutdown

لأن شخصًا قد يحاول توصيل جهاز غير مصرح به إليها.

---

# 49. Password Security على Cisco Router

من الإجراءات المهمة:

### تشفير كلمات المرور

على Cisco IOS يمكن استخدام:

service password-encryption

لكن يجب فهم أن هذا ليس بديلًا عن استخدام Authentication قوي، وبعض أساليب التخزين القديمة ليست تشفيرًا قويًا بالمعنى الحديث.

---

# 50. Privilege Levels

Cisco IOS يحتوي على مستويات مختلفة من الـ Privilege.

أشهرها:

**Privilege 0**

صلاحيات محدودة جدًا.

**Privilege 15**

صلاحيات Administrator كاملة تقريبًا.

مثلاً:

username Mahmoud privilege 15 secret ...

هذا يعطي المستخدم Mahmoud مستوى Privilege مرتفع.

بينما User عادي يمكن إعطاؤه صلاحيات أقل حسب الحاجة.

---

# 51. Password Minimum Length

يمكن وضع Minimum Password Length.

مثلاً:

security passwords min-length 8

وهذا يعني أن Passwords الجديدة يجب ألا تقل عن 8 Characters.

لكن عمليًا، كلما كانت Password أطول وأقوى كان أفضل، ويفضل استخدام Password Manager بدل كتابة كلمات المرور على أوراق.

---

# 52. Login Blocking

لحماية الـ Router من محاولات Brute Force، يمكن تفعيل Login Blocking.

الفكرة:

إذا حدث عدد معين من محاولات Login الفاشلة خلال فترة زمنية محددة، يتم عمل Block مؤقت.

مثلاً:

- 3 محاولات فاشلة.
- خلال 30 ثانية.
- Block لمدة 30 ثانية.

وهذا يجعل Brute Force أصعب.

---

# 53. Idle Timeout

لو تركت Console أو Session مفتوحة، شخص آخر قد يأتي ويستخدمها.

لذلك يمكن تحديد:

**Idle Timeout**

مثلاً:

5 دقائق و30 ثانية.

إذا لم يحدث أي Input خلال هذه الفترة، يتم إنهاء الـ Session.

الفكرة:

**لا تترك Session مفتوحة بدون استخدام.**

---

# 54. SSH بدل Telnet

من أهم إجراءات Security في إدارة Cisco Devices:

استخدام:

**SSH**

بدل:

**Telnet**

لأن Telnet لا يوفر تشفيرًا مناسبًا للـ Management Traffic.

أما SSH فيوفر قناة مشفرة للإدارة عن بعد.

---

# 55. خطوات إعداد SSH على Cisco

بشكل عام تحتاج إلى:

### 1. تحديد Hostname

hostname R1

### 2. تحديد Domain Name

ip domain-name example.com

### 3. إنشاء Local User

username admin privilege 15 secret StrongPassword

### 4. إنشاء RSA Keys

crypto key generate rsa

### 5. الدخول إلى VTY Lines

line vty 0 4

### 6. استخدام Local Database

login local

### 7. السماح بـ SSH فقط

transport input ssh

وبالتالي يصبح الـ Remote Management عبر SSH بدل Telnet.

---

# 56. Banner

يمكن وضع Banner على Router لتنبيه الأشخاص الذين يحاولون الدخول إلى الجهاز.

مثلاً:

banner motd #Authorized Access Only#

والهدف هو إظهار رسالة توضح أن الجهاز مخصص للمستخدمين المصرح لهم فقط.

---

# 57. لماذا لا نستخدم Telnet؟

Telnet يرسل الـ Management Traffic بطريقة غير آمنة مقارنة بـ SSH.

لو استخدمت:

transport input telnet

فأنت تسمح بـ Telnet.

أما الأفضل:

transport input ssh

وبذلك تقلل خطر كشف Credentials أثناء الإدارة عن بعد.

---

# 58. إغلاق HTTP Management إذا لم يكن مطلوبًا

بعض Cisco Devices يمكن أن تعمل كـ HTTP Server للإدارة.

إذا لم تكن تحتاج Web Management، فمن الأفضل تعطيله.

القاعدة مرة أخرى:

**كل Service إضافية = Attack Surface إضافية.**

---

# 59. تأمين الـ Network Device

عند تأمين Router أو Switch، فكر في مجموعة نقاط:

1. Strong Passwords.
2. Local Authentication.
3. SSH.
4. Disable Telnet.
5. Disable Unused Services.
6. Disable Unused Ports.
7. Login Blocking.
8. Idle Timeout.
9. Banner.
10. Least Privilege.
11. Regular Updates.
12. Backup Configuration.
13. Monitor Logs.
14. Change Default Credentials.

---

# 60. Security من منظور شامل

في النهاية، Security ليست Tool واحدة.

لا يمكن أن تقول:

> "أنا عندي Firewall إذن أنا آمن."

الأمان يعتمد على عدة طبقات.

يمكن أن يكون عندك:

**Physical Security**

ثم:

**Network Security**

ثم:

**Host / Endpoint Security**

ثم:

**Application Security**

ثم:

**Authentication & Authorization**

ثم:

**Monitoring & Logging**

ثم:

**Backup & Recovery**

وهذا يسمى بشكل عام فكرة:

**Defense in Depth**

أي أن تعتمد على عدة طبقات من الحماية بدل الاعتماد على وسيلة واحدة.

---

# 61. أهم النقاط التي يجب أن تخرج بها من المحاضرة

### Threat

أي شيء يمكن أن يسبب ضررًا للنظام أو الشبكة.

### Vulnerability

نقطة ضعف يمكن استغلالها.

### Threat Actor

الشخص أو الجهة التي تحاول استغلال الـ Vulnerability.

### Malware

Malicious Software.

ومن أنواعه:

- Virus.
- Worm.
- Trojan Horse.

### Reconnaissance

جمع المعلومات عن Target.

### DoS

إسقاط أو تعطيل Service باستخدام Traffic أو Requests بشكل ضخم.

### DDoS

نفس فكرة DoS ولكن من عدد كبير من الأجهزة.

### MITM

وضع Attacker نفسه بين طرفين يتواصلان.

### Firewall

التحكم في Traffic بناءً على Security Policies.

### VPN

إنشاء اتصال آمن باستخدام Tunneling وSecurity Mechanisms.

### AAA

- Authentication.
- Authorization.
- Accounting.

### IPS

اكتشاف ومنع بعض أنواع الهجمات.

### Endpoint Security

حماية الأجهزة نفسها مثل PCs وServers.

### Backup

نسخ البيانات بشكل منتظم مع حماية النسخ من التعديل أو الوصول غير المصرح به.

### Least Privilege

إعطاء كل User أقل صلاحيات يحتاجها فقط.

### SSH

استخدام Secure Remote Management بدل Telnet.

### AutoSecure

Cisco Feature تساعد في تطبيق مجموعة من إجراءات تأمين الـ Router.