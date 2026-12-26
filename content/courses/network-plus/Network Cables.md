---
order: 7
---

#### Throughput & Bandwidth


Bandwidth : كميه الداتا اللي بتعدي في نقطه معينه في زمن محدد في حين توافر كل الظروف المثاليه زي ان مفيش حاجه بتعوق الحركه و ان الداتا بتعدي ب اقصى سرعه حسب ال ليميت


Throughput :  دي كميه الداتا اللي بتعدي فعليا في فتره زمنيه معينه 

و بيتقاسوا بوحده ال bits per second

#### Transmission Flaws 


##### Noise :

دي بتقلل او بتشوه ال signal و بتقاس بوحده ال dB (decibels) و في عاملين اساسيين لحدوث المشكله دي : 

==EMI (electromagnetic interference) :==

دا بيتداخل مع الاشارات اللي بين الاجهزه في الاسلاك و بيغير حركتها ف بالتالي هيعمل تشويش او distrousion
و اشهر نوع بيسبب كدا هو ال EMI / RFI او ال (Radio Frequency Interference) و دي بتبقى الموجات القويه اللي من التليفزيون او الراديو


==Crosstalk : ==
دا بيحصل نتيجه تداخل اشارات الاسلاك المتجاوره و مثال عليه :
زمان في مكالمات التليفون الارضي كان ساعات بتصادف ان فيه طرف تالت او مكالمه تانيه بتداخل مع المكالمه بتاعتك



##### Attenuation :

دي بتبقى فقد في قوه الاشاره او ال signal نتيجه بعد المسافه و عشان كدا كان بيتم استخدام ال repeater 
و حديثا ال Switch علشان بيعملوا regenerating للموجات 


##### Latency :
دا معناه التاخير في وصول الداتا و ممكن يبقى بسبب طول السلك و حاجات تانيه 
و بيتم حساب ال latency من خلال ==RTT (Round Trip Time)== وهو بيبقى طول مده 
انتقال ال packet من ال sender لل Receiver و عودته مره تانيه و بتتقاس بال ==MilleSeconds==

ال latency تقريبا مشكله على طول موجوده بس بنسب ف لو نسبتها بقت عاليه ممكن ال packets تروح لل receiver بترتيب مش صح و دي مشكله اسمها ==Jiffer او PDV (Packet Delay Variation)== 


#### duplex, half duplex, simplex

duplex - full duplex : 
دا لو عندي اتصال بين جهازين ف ممكن الجهاز الواحد يبعت و يستقبل في نفس الوقت

half duplex : 
الجهاز يبعت و لما يخلص يستقبل 

simplex : 
بيبقى مسار واحد ي اما يبعت بس او يستقبل بس


#### Multiplexing

دا بيبقى cable جواه اكتر من wire او امتر من channel سواء بنقل و استلام او نقل اكتر من نوع داتا 


### انواع الكابلات 

#### Copper Cables 

###### ==Coaxial cable== 

![[net-014.png]]

وظيفه ال conducting core هي توصيل الاشارات 
وظيفه ال Insulation عازل بين الطبقتين النحاس 
وظيفه ال Braided Shielding بيقلل ال Noise 
وظيفه ال Sheath هي ال Physical Protection 

ال Coaxial Cables بيبقى في منها انواع كتيره مختلفه في ال Materials المستخدمه في ال shielding و ال conducting core و طبعا دا بياثر في ال latency و ال attenuation كل نوع منه بيبقى اسمه
RG-رقم (Radio Guide) 

و في معيار تاني ال AWG (American Wire Guage) دا بيقيس حجم ال conducting core و كل ما الرقم كان اعلى كل ما السمك كان ارفع


###### ==UTP (Unshielded Twisted-Pair)==  

![[net-015.png]]

فكره ال Twisting اصلا اتعملت عشان تقلل ال Noise و بالذات ال Cross talk 
كميه الtwisting على بعد متر اسمها Twist ratio 
عشان اعمل twisting هحتاج كابلات و بالتالي الاسلاك هتطول و هتظهر مشكله ال attenuation و هنا الفكره بقى اني محتاج اعمل balance بين ال اني ا minimize ال CrossTalk و مزودش ال attenuation 

اتفقت منظمتين ==TIA / EIA== على تصنيف كابلات ال Twisting تبعا لعده Specifications بالاسم دا
CAT رقم 

![[net-016.png]]


اشهر الانواع هم ال 5e , 6

###### ==STP (Shielded Twisted-Pair)==
كل pair بيبقى ملفوف بطبقه من الالومنيوم عشان يقلل ال noise و دا بيعملي تكلفه زياده 
و كمان بيتطلب شروط زي 
ان ال noise متبقاش كتير 
خامه ال shield المفروض تبقى جامده 



###### ==Twisted-Pair Connectors==

![[net-017.png]]

ال RJ refers to ==Register Jack


#### Fiber optic cable 
بنقل الداتا فيهم عن طريق اشارات ضوئيه من خلاص مصدر من الاتنين 

Laser : ودا الاقوى و اللي بينقل بسرعه و لمسافات بعيده 
Led : للمسافات القريبه زي الطوابق او بين اجهزه قريبه

![[net-018.png]]

*ليه الFiber احسن من ال Copper* 

![[net-019.png]]

##### انواع ال Fiber Cables 

###### (SMF) ==Single Mode Fiber ==

دا النوع الاغلى و الاسرع جواه مسار واحد بس و استخدامه في النقل لمسافات طويله (LASER)

###### (MMF) ==Multi Mode Fiber== 

دا بينقل اكتر من اشاره في كذا مسار و دا ممكن يعمل مشكله ان اشاره تخرج عن مسارها وعشان كدا موجود طبقه ال cladding تحل المشكله دي 
و بينقل لمسافات قليله نسبيا يعني المصدر ممكن يبقى Laser, led 

###### ==ال Connectors== 

![[net-020.png]]


اشهر عيوب كابلات الفايبر 

- غاليه بزياده اغلى من Copper بحوالي اربع خمس اضعاف
- و لازم حد متخصص او شركه بس اللي تتعامل معاها 
