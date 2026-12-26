---
order: 2
---

# 📘 CCNA - Basic Device Configuration

---

# 1️⃣ تغيير اسم الجهاز (Hostname)

### شروط اسم الجهاز

- يبدأ بحرف.
- يمكن أن يحتوي على أرقام.
- لا يحتوي على مسافات.
- ينتهي بحرف أو رقم.
- يمكن استخدام الشرطة (-).
- لا يزيد عن 63 حرفًا تقريبًا.

### تغيير الاسم

```
enable
configure terminal
hostname Cairo-SW
```

لإرجاع الاسم الافتراضي:

```
no hostname
```

---

# 2️⃣ تأمين الجهاز (Passwords)

أماكن الحماية الأساسية:

- Console
- Enable Mode
- Telnet / SSH (VTY)

ينصح بأن تكون كلمة المرور:

- طويلة (8 أحرف أو أكثر)
- تحتوي على أحرف وأرقام ورموز
- غير سهلة التخمين
- مختلفة لكل جهاز أو خدمة

---

# 3️⃣ حماية الـ Console

### Password فقط

```
line console 0
password cisco
login
```

### Username + Password

إنشاء المستخدم:

```
username ahmed password 123
```

ثم:

```
line console 0
login local
```

الفرق:

- `login` → يطلب Password فقط.
- `login local` → يطلب Username + Password.

---

# 4️⃣ Enable Password

يوجد نوعان:

### Password

```
enable password cisco
```

### Secret (الأفضل)

```
enable secret cisco
```

**لماذا Secret أفضل؟**

لأنه يخزن بطريقة Hash وليس Plain Text، لذلك هو الأكثر أمانًا.

---

# 5️⃣ تشفير كلمات المرور

```
service password-encryption
```

يقوم بتشفير كلمات المرور المكتوبة بـ `password`.

أما `enable secret` فهو مشفر تلقائيًا.

---

# 6️⃣ حماية Telnet (VTY)

```
line vty 0 4
password cisco
login
transport input telnet
```

أو

```
username ahmed password 123

line vty 0 4
login local
transport input telnet
```

`line vty 0 4`

يعني السماح بخمس جلسات Telnet في نفس الوقت (0 إلى 4).

---

# 7️⃣ Banner

رسالة تظهر قبل تسجيل الدخول.

مثال:

```
banner motd # Unauthorized Access Prohibited #
```

تستخدم لتحذير أي شخص يحاول الدخول للجهاز.

---

# 8️⃣ حفظ الإعدادات

عرض الإعدادات الحالية:

```
show running-config
```

عرض الإعدادات المحفوظة:

```
show startup-config
```

حفظ الإعدادات:

```
copy running-config startup-config
```

أو

```
write
```

تشغيل الجهاز بدون حفظ يعني أن كل الإعدادات ستضيع بعد إعادة التشغيل.

---

# 9️⃣ أخذ Backup

يمكن حفظ الـ Running Configuration في ملف نصي لاستخدامه لاحقًا كنسخة احتياطية (Backup).

---

# 🔟 توزيع عناوين IP

مثال:

|الجهاز|IP|
|---|---|
|Router|192.168.1.1|
|PC1|192.168.1.2|
|PC2|192.168.1.3|
|PC3|192.168.1.4|
|Switch VLAN1|192.168.1.5|

كل الأجهزة تستخدم:

```
Subnet Mask
255.255.255.0
```

والـ Gateway:

```
192.168.1.1
```

وهو عنوان منفذ الراوتر.

---

# 1️⃣1️⃣ إعداد IP على الراوتر

```
interface FastEthernet0/0
ip address 192.168.1.1 255.255.255.0
no shutdown
```

مهم جدًا:

واجهات الراوتر تكون **Shutdown** افتراضيًا، لذلك يجب كتابة:

```
no shutdown
```

لتفعيلها.

---

# 1️⃣2️⃣ إعداد IP على السويتش

السويتش Layer 2 لا يمكن إعطاء منافذ FastEthernet عنوان IP.

يتم إعطاء الـ IP للواجهة الوهمية:

```
interface vlan 1
ip address 192.168.1.5 255.255.255.0
no shutdown
```

وتسمى:

**SVI (Switch Virtual Interface)**

وتستخدم لإدارة السويتش عن بعد.

---

# 1️⃣3️⃣ Default Gateway للسويتش

إذا أردت الوصول إلى السويتش من شبكة أخرى:

```
ip default-gateway 192.168.1.1
```

بدون الـ Default Gateway لن يستطيع السويتش الرد على الأجهزة الموجودة خارج شبكته.

---

# 1️⃣4️⃣ شروط نجاح Telnet

لكي تستطيع عمل Telnet على السويتش يجب توفر:

✅ السويتش لديه IP Address.

✅ تم ضبط `line vty`.

✅ تعرف كلمة المرور (أو اسم المستخدم وكلمة المرور).

✅ يوجد اتصال بين الجهاز والسويتش (Routing إن كانت الشبكة مختلفة).

---

# 📝 ورقة مراجعة قبل الامتحان

```
Hostname
---------
hostname NAME
no hostname

Console
--------
line console 0
password cisco
login

Username
--------
username ahmed password 123

Console Local Login
-------------------
line console 0
login local

Enable
-------
enable password cisco
enable secret cisco

Encrypt Passwords
-----------------
service password-encryption

VTY
---
line vty 0 4
password cisco
login
transport input telnet

Banner
------
banner motd # Welcome #

Router Interface
----------------
interface g0/0
ip address IP MASK
no shutdown

Switch SVI
----------
interface vlan 1
ip address IP MASK
no shutdown

Switch Gateway
--------------
ip default-gateway GATEWAY

Save Config
-----------
copy running-config startup-config

Show Commands
-------------
show running-config
show startup-config
show ip interface brief
```