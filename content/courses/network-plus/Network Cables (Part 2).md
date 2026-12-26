---
order: 8
---

## Cable pinouts
معناه ازاي الCables بتتوصل بال Connectors 

منظمه TIA / EIA حددت طريقتين لل Twisted Pair Cables عشان يتوصلو بال RJ 45 و الطريقتين اسمهم 

 ==TIA / EIA T568A==

==TIA / EIA T568B== 

و الفرق بينهم بيبقى ترتيب الWires في ال Cables و النوع الاشهر هو *B* 

![[net-005.png]]

#### تصنيف الكابلات حسب ترتيب ال twisted pairs و طريقه التوصيل 

##### ==Straight-through Cable== (اشهر نوع)

و طلاما اشهر نوع يبقى اكيد B

اتسمى بالاسم دا عشان طريقه توصيله بتبقى متماثله في الطرفين و الداتا بتمشي في خطوط مستقيمه 

##### ==Cross-over Cables== (نوع قديم و قل استخدامه)

مفيد لما تعوز توصل جهازين متماثلين يعني PC ب PC او Switch ب Switch و هكذا
مش هينفع ال straight-through عشان هم متماثلين ف Tx هيروح لل Tx يعني جهاز هيبعت داتا 
وهتروح للجهاز التاني في ال port بتاعت الارسال بردو ف مش هينفع و عشان كدا 
بنستخدم ال Cross-Over اللي بيحول الاشاره لل Port المناسب 

###### طيب ليه استخدامه قل 

بقى تقريبا في كل الاجهزه الحديثه فيها Auto-Sense Function و دي ب detect نوع الport اللي جي 
سواء Tx او Rx و توديه لل port المناسبه 

==لو عايز تعمل Cross-Over Cable بنفسك بتخلي ترتيب ال wires في طرف 568A و الطرف التاني 568B==


##### ==Roll-Over Cable==

دا شبيه ال cross-over بس اشمل 
هو بيعكس كل ال ports يعني كابل متوصل في اول bin ف جهه يروح ف اخر bin في الجهه التاني و التاني يروح في اللي قبل الاخيره و هكذا 
و دا كان مستخدم في الراوترز الكبيره في شركه Cisco مثلا كان جنب كل Ethernet Port بيبقى في console port و دا ال administration بيوصل كابل ال roll-over في الconsole port و في الجهاز بتاعه ويعمل 
Configurations للراوتر


#### How to terminate a cable 

دي skill لازم تتعلمها وهي انك تعرف تشكل ال Wires اللي جوه ال cable و بيتقال عليها بالعاميه 
ازاي ت ==ارج== سلك 

شوف الفيديو دا للتجربه العملي 
https://www.youtube.com/watch?v=eVsAzlo0Rq4

#### تقنيه ال POE (Power Of Ethernet)

اهميه كابلات ال Ethernet هو نقل الداتا و المقصود بال POE 
هو اني هخلي كابلات ال Ethernet تنقل كهربا بردو

##### POE standard specifies two types of devices 

###### ==PSE (Power Sourcing Equipment) ==

المقصود بيها هو المعدات المزوده للطاقه 
او اجهزه بتدعم انها توزع power 

###### ==PDs (Powered Devices)==
دي المعدات اللي بتدعم ال feature و بتستقبل الطاقه

طيب ايه الحل لو عندي Security Camera Supports POE و عندي LAN و ال Switch مش بيدعم ال POE ؟؟؟

ساعتها عندي جهازين بيحلوا الموضوع دا 

![[net-006.png]]

###### وظيفه ال POE Injector انه يستقبل two cables للكهربا و الطاقه و يخرج cable واحد فيه الحاجتين
و دي طريقه توصيل الPOE Injector في ال Network 

![[net-007.png]]


###### ووظيفه ال Splitter انه بيعمل العكس يعني بيفصل الكهربا و يخرج منه two cables 
 و دي Network بتوضح ازاي الاجهزه بتشتغل مع بعض 

![[net-008.png]]
