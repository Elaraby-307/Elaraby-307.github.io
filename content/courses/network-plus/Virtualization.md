---
order: 29
---

## **يعني إيه Virtualization؟**

الـ **Virtualization** ببساطة إنّي آخد حاجة _فيزيكال_ (Physical) زي كمبيوتر حقيقي، وأعمل منها نسخة **لوجيكال** (Logical) أو **افتراضية** (Virtual) أقدر أتعامل معاها كإنها كمبيوتر حقيقي، رغم إنها مجرد سوفت وير.

زي فكرة **Driving Simulator**:  
أنت مش راكب عربية بجد، بس كل حاجة فيها شبه الحقيقي.

---

# **فكرة الكمبيوتر في الأساس**

أي كمبيوتر في الدنيا بيتكوّن من حاجتين:

1. **Hardware**  
    زي: CPU – RAM – Hard Disk – Keyboard – Motherboard…
    
2. **Software**  
    زي: Operating System (Windows, Linux) + البرامج (Applications)
    

الجهاز الحقيقي اللي في إيدك بنسميه:

- **Host Machine**
    
- والويندوز اللي عليه اسمه: **Host Operating System**
    

---

# **فين بقى الـ Virtualization؟**

إحنا بنستخدم برنامج اسمه **Hypervisor**.  
ده المسؤول إنه يعمل **Virtual Machines (VMs)**.

الـ VM دي عبارة عن جهاز كمبيوتر كامل، بس _افتراضي_:

- ليها CPU خاص بيها
    
- ليها RAM
    
- ليها Hard Disk
    
- ليها Network Adapter
    

لكن أهم نقطة:  
كل ده واخد من الـ **Physical Hardware** بتاع الـ Host نفسه.

---

# **أنواع الـ Hypervisor**

## **Type 1 Hypervisor (Bare-metal)**

ده بيتسطّب على الجهاز _مباشرةً_ بدون Windows ولا حاجة.

**أسرع – أقوى – أمن للشركات.**

أمثلة:

- VMware ESXi
    
- Microsoft Hyper-V Server
    
- KVM
    
- XenServer by Citrix
يستخدم في الشركات والـ Data Center.

---

## **Type 2 Hypervisor (Hosted)**

ده اللي إحنا بنستخدمه على اللابتوب.

بيتسطّب فوق الويندوز عادي  
(يعني Windows الأول → بعده الـ Hypervisor)

أمثلة:

- VirtualBox
    
- VMware Workstation
    
- VMware Player
    

ده مناسب للتعلم والتجارب.

---

# **Networking Modes في الـ Virtualization**

كل VM بيكون ليها كارت شبكة افتراضي (Virtual NIC)، والـ Hypervisor بيحدد هي تتصل بإزاي.

## **1) Bridged Mode**

الـ VM بتبقى زي جهاز حقيقي في نفس الشبكة.

- بتاخد IP من نفس الـ DHCP
    
- أي جهاز في الشبكة يقدر يشوفها
    
- تستخدمه لو عايز تعمل Lab زي سيرفر حقيقي
    

## **2) NAT Mode (Network Address Translation)**

الـ VM ليها IP داخلي، لكن لما تخرج للإنترنت بتخرج عن طريق الـ Host.

- الـ VM تقدر توصل للإنترنت
    
- الأجهزة برا صعب توصل لها
    
- آمن وعملي للتجارب العادية
    

## **3) Host-Only**

الـ VM تتواصل مع الـ Host بس.

- مفيش إنترنت
    
- مفيش اتصال بالشبكة الخارجية
    
- مناسب لو عايز تعمل شبكة مغلقة للتجارب
    

---

# **ليه Virtualization مهم؟**

### **1. للطلاب والتعلم**

- اعمل أي Lab على نفس الجهاز
    
- جرّب Windows Server / Linux
    
- لو بوظت حاجة → Snapshot وترجع تاني
    

### **2. للشركات**

- بدل ما الشركة تشتري 10 سيرفرز…  
    تشتري واحد قوي وتعمل عليه 10 VMs.
    

يوفّر:

- فلوس
    
- كهرباء
    
- تبريد
    
- إدارة أسهل
    

### **3. للأمان والتجارب**

- تقدر تجرب برامج مش واثق فيها
    
- تقدر تجرب اختبارات أمن سيبراني
    
- من غير ما تبوز جهازك الحقيقي
    

---

# **مصطلحات مهمة**

- **Host Machine** → الجهاز الحقيقي
    
- **Host OS** → نظام تشغيل الجهاز الحقيقي
    
- **Guest OS** → النظام اللي جوا الـ VM
    
- **VM (Virtual Machine)** → الجهاز الافتراضي
    
- **Hypervisor** → البرنامج اللي بيعمل VMs
    
- **Snapshot** → لقطة ترجع لها لو حاجة بوظت
    
- **Bridged / NAT / Host-Only** → طرق توصيل الشبكة