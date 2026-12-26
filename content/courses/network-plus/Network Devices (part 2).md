---
order: 10
---
#### <span   style="color : royalblue;"> Internetwork Devices (various network)</span> 

##### ==Router==

الراوتر بيبقى ليه اكتر من interface و ممكن كل واحده منهم تكون متصله ب network infrastructure مختلفه 
يعني ممكن يتوصل ب Ethernet , WAN, Wireless Access Point في نفس الوقت 
و الراوتر بيعتمد في طريقة ال forwarding decision على ال  ==Network Address== 
الرواتر بيبقى مميز كل network و interface ب addresses و بيبني عنده جدول اسمه routing table 
فيه بيانات اهمها ال Interface و ال Network عشان يعرف كل network يقدر يوصلها من انهي Interface 
و الراوتر موجود في ال layer 3

هنقول مثال زي دا 

![[net-029.png]]

و ان الجهاز اللي ال MAC بتاعه C1 هيبعت رساله للجهاز الل الMAC بتاعه C2
و حاليا انا في الطبقه التانيه ==Data Link== و معايا ال IPs من Network layer و محتاج ال destination & source
بتاعت ال MAC adresses 
واحنا عارفين من قبل كدا ان ال ==ARP== مش هينفع تشتغل على IP مش في نفس ال Network و عشان كدا بناخد ال MAC بتاع ال Default Gateway اللي هو ال Interface MAC address
يعني كدا معايا ال Source Mac & Gateway Mac في ال Frame و ال frame هيروح للراوتر و الراوتر هيعمل frame جديد ب MAC addresses جديده بس الاول هو ازاي الراوتر هيعرف ال IP's 🤔

متنساش ان الراوتر موجود في layer 3 يعني عنده القدره على معرفه ال IPs اللي موجوده 
وبستخدام ال routing table هيقدر يعرف هيوصل لل destination network عن طريق انهي Interface 
و هيبعت frame جديده للراوتر التاني ب MAC addresses e2 to e3 و هيقدر من ال Interface e4 يوصل للجهاز C2

<span lang="ar" style="color: lightgreen;">  <dpi>  MAC addresses ثابته واللي بيتغير هو ال  IP'sلو  تاخد بالك ان في كل الفريمات اللي اتبعتت  دي  بس ال  </dpi> </span>
عشان كدا ليها اسم تاني ==next-hop-address==

##### ==Firewall== 

دا عامل زي بوابه امان بتسمح بدخول authorized accounts 
وبيعتمد على عوامل مختلفه في ال forward decision زي ال source address, network address , url's 
في نوعين منه hardware و software و ال hard هو الاقوى و اللي الخصائص بتاعته اكتر 

##### ==Multilayer  Switch==

الزياده اللي اتقالت عن ال switch العادي انه ليه access على layer 3


#### <span   style="color : royalblue;">Other Specialized devices</span>

##### ==Load Balancer== 

دا زي الراوتر بس فيه ميزه ال load balancing و هي ان بيبقى فيه مجموعه من السيرفرات و ال load balancer دا وظيفته يوزع ال load بحيث يقلل من مشكله وقوع السيرفر 
و mechanism ال balancing بيختلف ممكن يبقى على حسب اللي عليه طلبات اقل او اللي بيستجيب بسرعه و هكذا

##### ==Proxy server==

دا كانه جهاز افتراضي انت بتبعت ال requests ب بياناته و لما ال response يرجع ال proxy يرجعهولك
استخدامه بشكل اساسي في ال privacy و ال content filtering 
وبيبقى فيه كاش بحيث لو دخلت على النفس الموقع في فتره قريبه يرجعها هو بسرعه
بس اللي هو بيعمله دا كله مش مشفر و دا الفرق بينه وبين ال VPN وهو اسرع من ال VPN
في نوعين منه 
- forward proxy 
 دا بيبقى الغرض حمايه الكلاينت 
 - reverse proxy 
  دا بيبقى الغرض منه حمايه السيرفر المزود للخدمه 

##### ==Encryption devices== 
اجهزه مخصصه لعمليات التشفير 
مقالش امثله 
##### ==content filter==
هو باين من اسمه مقالش عليها حاجه 

##### ==Packet shiper== 
دا بينظم الاولويه لل services

##### ==VPN Concentrator== 
بيستقبل responses من خدمه ال VPN ومقالش هيعمل بيها ايه

