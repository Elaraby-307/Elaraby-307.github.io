---
order: 20
---

المفروض عشان حد يتواصل مع الانترنت يتواصل ب ==Register IP== اللي هو ==Public IP== اللي بتقدمه ال ISP
يعني انا دلوقتي عايز اعمل شبكه عندي في البيت عشان اتواصل مع الانترنت هروح لل ISP هقوله انا عندي
عدد معين من ال hosts و بالتالي انا عايز على عددهم ==Register IP's== 
بس بمرور الوقت وازدياد عدد ال hosts بقى فيه مشكله لل ISP's وهي ان ال Public IP's بتخلص 
وعشان كدا جت ال ==NAT== تعالج المشكله.

عندي نوعين Networks و هم private زي اللي عندنا في البيت و public اللي هي الانترنت 
و بالتالي عندي private IP , public IP 
بيبقى في range معين لل private IP's في كل class وتكلفتها بتبقى free 


##### <span style="color: royalblue;"> Private IP Ranges for each Class</span> 

| **Class**   | **Private IP Range**          | **عدد الشبكات الممكنة** | **عدد الأجهزة (Hosts)**      | **مثال**      |
| ----------- | ----------------------------- | ----------------------- | ---------------------------- | ------------- |
| **Class A** | 10.0.0.0 → 10.255.255.255     | شبكة واحدة كبيرة        | حوالي 16 مليون جهاز          | 10.1.1.1      |
| **Class B** | 172.16.0.0 → 172.31.255.255   | 16 شبكة متوسطة          | حوالي 65 ألف جهاز في كل شبكة | 172.16.5.10   |
| **Class C** | 192.168.0.0 → 192.168.255.255 | 256 شبكة صغيرة          | 254 جهاز في كل شبكة          | 192.168.1.100 |

#### <span style="color: royalblue;">NAT ايه بقى اللي بيعمله ال </span>

الراوتر بيبقى فيه feature ال NAT و عندي عدد hosts داخل ال private network اقصاه 65 الف 
كلهم فيهم Private IP لما بحاول اعمل connect ل للانترنت بروح للراوتر وهو بال NAT 
بيستخدم public IP في ال connection يعني كل ال hosts بتتعامل globally ب IP واحد ال public IP 

#### <span style="color: royalblue;">Terms related to NAT</span>

<span style="color:lightblue;">Inside Local :</span>  Private IP دي هي هي ال

<span style="color: lightblue;">Inside Global :</span> NAT بعد عمليه ال Source IPاللي هيتحط مكان ال Public IPدا ال

<span style="color: lightblue;">Outside global :</span>  NAT بعد عمليه ال  destination IPدا ال 



#### <span style="color: royalblue;">NATانواع ال</span>

##### <span style="color: lightblue;">Static NAT (SNAT)</span>

و دي بتبقى one -> one يعني كل host (private IP) عندي ب assign ليه public IP يعني اهم ميزه في ال NAT مش موجوده عشان كدا مينفعش اشتغل بيه في Large Network 
<span style="color: lightgreen;">SNATطيب اي اهم ميزه بستخدم عشانها ال</span>
هي اني عايز external hosts يقدرو يوصلوا لhost عندي في ال private network و بتعرف الناس ال public IP اللي مربوط بال private IP اللي في النيتورك عندك

##### <span style="color: lightblue;">Dynamic NAT (DNAT)</span> 

ال Router NAT بيبقى فيه مجموعه Register IP's و على حسب بقى لما ال hosts تطلب connection على الانترنت و تروح للراوتر ف الراوتر يشوف ال register IP الفاضي وي assign لل host 

##### <span style="color: lightblue;">Overloading / PAT (Port Address Translation)</span>

دي بيبقى الراوتر NAT فيه register IP واحد بس و كل ال hosts اللي في النيتورك بيتصلوا بالانترنت من خلاله
طيب لو في two hosts بيستقبلوا responses الراوتر هيعرف منين ال response دي تخص مين ؟؟؟؟؟؟؟؟؟
عشان كدا هن assign رقم port اكبر من 1023==(عشان الباقي reserved)== لكل host طالب request عشان لما ترجع response اعرف بتاعت مين و دي صوره بتوضح مثال 

![[net-001.png]]


