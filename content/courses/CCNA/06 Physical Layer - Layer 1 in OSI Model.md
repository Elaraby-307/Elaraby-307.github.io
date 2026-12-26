---
order: 5
---


# Physical Layer

## أولاً: وظيفة الـ Physical Layer

الـ **Physical Layer (Layer 1)** مسؤولة عن نقل البيانات على الوسط الفيزيائي (Physical Media).

وظائفها الأساسية:

- تحويل الـ **Frame** إلى **Bits**.
- عمل **Encoding** للـ Bits.
- تحويل الـ Bits إلى Signal مناسبة لنوع الوسيط (Signaling).
- إرسال الإشارة عبر الـ Media.

شكل البيانات في هذه الطبقة يكون:

> **Bits (0 & 1)**

---

# مكونات عمل الـ Physical Layer

تمر البيانات بثلاث مراحل:

1. **Encoding**
    - تحويل البيانات إلى Bits.
    - ثم رسمها في شكل Signal.
2. **Signaling**
    - تحويل الـ Signal إلى شكل يناسب نوع الوسيط.
3. **Transmission**
    - إرسال الـ Signal خلال الـ NIC إلى الـ Media.

---

# أنواع الـ Signals حسب نوع الـ NIC

### 1- Copper NIC

يحّول الـ Bits إلى:

- Electrical Signals
- 5V / 0V

---

### 2- Fiber NIC

يحّول الـ Bits إلى:

- Light Signals

باستخدام Laser.

---

### 3- Wireless NIC

يحّول الـ Bits إلى:

- Microwave Signals

---

# Encoding

الـ Encoding هو:

> تحويل الـ Bits إلى شكل Signal.

وعند الاستقبال يحدث العكس:

> Decoding

أي تحويل الـ Signal مرة أخرى إلى Bits.

---

# مفاهيم مهمة

## 1- Bandwidth

هي:

> أقصى كمية Data يستطيع الكابل أو الـ NIC نقلها.

مثال:

Fast Ethernet

Bandwidth = **100 Mbps**

أي لا يمكن إرسال أكثر من 100 ميجابت في الثانية.

---

## 2- Throughput

هو:

> كمية البيانات الفعلية التي تنتقل.

مثال

Bandwidth = 100 Mbps

Throughput = 50 Mbps

إذن:

Bandwidth ≥ Throughput دائماً.

---

## 3- Latency

هي:

> الزمن الذي تستغرقه البيانات للوصول من جهاز لآخر.

تقاس عادة بـ:

- ms

---

## 4- Goodput

هو:

كمية البيانات المفيدة التي تم نقلها فعلاً بدون الـ Overhead.

---

# وحدات القياس

|الوحدة|القيمة|
|---|---|
|Kilo|10³|
|Mega|10⁶|
|Giga|10⁹|
|Tera|10¹²|

---

# أنواع الـ Physical Media

يوجد ثلاثة أنواع رئيسية:

1. Copper
2. Fiber
3. Wireless

---

# أولاً: Copper Cable

مصنوع من النحاس.

## مشاكله

### 1- Attenuation

ضعف الإشارة مع زيادة المسافة.

أقصى مسافة:

**100 متر**

ولو أردنا مسافة أكبر نستخدم:

Repeater / Hub

وأقصى عدد Repeater هو 4

إذن أقصى مسافة تقريباً:

500 متر.

---

### 2- EMI

Electromagnetic Interference

تداخل ناتج من الكهرباء.

---

### 3- RFI

Radio Frequency Interference

تداخل ناتج من موجات الراديو.

---

### 4- Crosstalk

انتقال الإشارة من زوج أسلاك إلى زوج آخر.

---

# حلول مشاكل النحاس

### Attenuation

استخدام Repeater أو Hub.

---

### EMI & RFI

استخدام Shielding

طبقة Foil حول الكابل.

---

### Crosstalk

Twisted Pair

لف الأزواج حول بعضها.

---

# أنواع كابلات النحاس

## UTP

Unshielded Twisted Pair

- بدون Shield
- الأرخص
- الأكثر استخداماً

---

## STP

Shielded Twisted Pair

- يحتوي على Foil
- مقاوم للـ EMI وRFI
- أغلى من UTP

---

## Coaxial Cable

يستخدم في:

- CCTV
- التلفزيون
- Broadband

---

# UTP Cable

يتكون من:

- 4 أزواج
- 8 أسلاك

ويستخدم Connector:

RJ45

---

# Categories

مثل:

- CAT3
- CAT5
- CAT5e
- CAT6
- CAT7

كلما زادت الـ Category:

- زادت جودة النحاس.
- زادت السرعة.
- زادت قدرة الكابل.

---

# Ethernet Speeds

|النوع|السرعة|
|---|---|
|Ethernet|10 Mbps|
|Fast Ethernet|100 Mbps|
|Gigabit Ethernet|1000 Mbps|
|10 Gigabit|10000 Mbps|

---

# MDI / MDIX

### MDI

مثل:

- PC
- Router

Transmit:

Pins 1 & 2

Receive:

Pins 3 & 6

---

### MDIX

مثل:

- Switch
- Hub

Transmit:

3 & 6

Receive:

1 & 2

---

# أنواع الكابلات

## Straight Cable

يستخدم بين:

MDI ↔ MDIX

مثل:

PC ↔ Switch

---

## Crossover Cable

يستخدم بين:

- PC ↔ PC
- Switch ↔ Switch
- Router ↔ Router

---

## Rollover Cable

يستخدم مع:

Console Port

لتوصيل الـ PC بالـ Router أو Switch لإجراء Configuration.

---

# ثانياً: Fiber Optic

مصنوع من:

الزجاج.

ينقل البيانات باستخدام:

Light Signal.

---

# مميزاته

- سرعة عالية جداً.
- مسافات طويلة.
- لا يتأثر بـ EMI.
- لا يتأثر بـ RFI.
- لا يوجد Crosstalk.

---

# عيوبه

- غالي.
- صعب التركيب.
- يحتاج معدات خاصة.
- لا يتحمل الانحناء الكبير.

---

# أنواع Fiber

## Single Mode

- Core = 9 μm
- أسرع
- لمسافات طويلة جداً.

---

## Multi Mode

- Core = 50 أو 62.5 μm
- أقل سرعة.
- لمسافات أقصر.

---

# موصلات الفايبر

من أشهرها:

- ST
- SC
- LC

---

# مقارنة Copper و Fiber

|Copper|Fiber|
|---|---|
|حتى 100 متر|حتى عشرات الكيلومترات|
|حتى 10 Gbps|حتى 100 Gbps وأكثر|
|يتأثر بالـ EMI|لا يتأثر|
|رخيص|غالي|
|سهل التركيب|يحتاج أدوات خاصة|

---

# ثالثاً: Wireless

يرسل البيانات باستخدام:

Microwave Signals.

---

# مشاكل Wireless

## Coverage

كل Access Point له مدى محدد.

---

## Interference

قد يحدث تداخل إذا استخدمت أجهزة نفس التردد.

---

## Security

أسهل في الاختراق من الشبكات السلكية.

لذلك يستخدم التشفير مثل:

- WPA
- WPA2

---

# تقنيات Wireless

|التقنية|الاستخدام|
|---|---|
|Wi-Fi|الشبكات اللاسلكية|
|Bluetooth|الأجهزة القريبة|
|WiMAX|المسافات الطويلة|
|ZigBee|IoT|

---

# معايير IEEE

|المعيار|التقنية|
|---|---|
|802.11|Wi-Fi|
|802.15|Bluetooth|
|802.16|WiMAX|
|802.15.4|ZigBee|

---

# أجهزة الشبكات اللاسلكية

- Access Point
- Wireless NIC