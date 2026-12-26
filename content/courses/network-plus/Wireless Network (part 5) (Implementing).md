---
order: 26
---

هنتكلم عن 

## <span style="color: royalblue;">Implementing wireless network</span> 

من اهم الفروقات بين ال wired & wireless networks هي ال Network Medium 
يعني في ال wired ال media اللي بتمشي فيها الداتا هي الاسلاك ب انواعها اللي ممكن اتحكم فيها عادي 
لكن في ال wireless ال medium الاساسي هو ==الهواء== اللي صعب جدا اتحكم في عوامل الجو 
ف عمليات ارسال و استقبال و التعامل مع الاشارات في ال wireless مختلفه شويه و بتتم عن طريق hardware
و اول hardware معانا هو ال 

### <span style="color: yellow;">Antenna</span>

دي فايدتها الاساسيه هي انها تحول الاشارات الكهربيه ل radio waves تمشي في الجو و العكس صحيح
و كل antenna بتختلف عن التانيه في عده عوامل وهي 

#### <span  style="color: lightblue;">Antennas power output</span> 


#### <span  style="color: lightblue;">Frequency </span> 


#### <span  style="color: lightblue;">Radiation Pattern</span> 

دا اهم واحد و بيستخدم عشان نقيس قوه ال antenna ف بنقيس الاشاره بتاعتها في محيط ثلاثي الابعاد
و كمان بتقسم ال antenna لتصنيفات من اهمها 

##### <span style="color: lightgreen;">unidirectional antenna</span> 
دا بيوجه او بيستقبل الاشاره من او الى اتجاه واحد ==point-to-point link==
زي اللي في طبق الدش

##### <span style="color: lightgreen;">omnidirectional antenna</span> 
و دا بيوجه و يستقبل من كل اتجاه 360 بنفس القوه 
كل antenna بيبقي ليه geographical area تنقل فيها الاشارت ==range== يعني و بالتالي لازم تكون داخل range عشان تنقل و تستقبل و دا يخلينا نتكلم في النقطه اللي جايه وهي 


### <span style="color: yellow;">Signal Propagation</span>

احنا عندنا ال wireless signals بتنتشر بشكل مباشر ما بين ال sender و ال receiver و دا اسمه 
==LOS== (Line Of Sight)
بس دا مش فعلي عشان اغلب الوقت بيكون معوقات بتعوق الاشاره و تغير فيها او تضعفها 
و دلوقتي هنتكلم عن شئ من المعوقات دي 

#### <span  style="color: lightblue;">Fading</span> == التلاشي

و دي معناها ان كل ما زادات obstacles سواء كانت حيطان و مباني كل ما الاشاره تضعف

#### <span  style="color: lightblue;">Attenuation</span> 

دي معناها ان الاشاره بتضعف كل ما زادت المسافه بين ال transmitter و ال receiver 
و ممكن نزودها ب جهاز اسمه wireless range extender

#### <span  style="color: lightblue;">Interference</span> 

مسبباتها هي ان يبقى في wireless devices زي الميكرويف و IOT بتنتج waves في الجو 
وفي تقنيه بتقيس تاثير التشويش او التداخل وهي ال ==SNR (Signal-to-Noise Ratio)==  

#### <span  style="color: lightblue;">Refraction</span> 

يعني انكسار لما الاشاره بتقابل وسط زي الزجاج او المياه بتنكسر

#### <span  style="color: lightblue;">Reflection</span> 

يعني انعكاس 
#### <span  style="color: lightblue;">Scattering</span> 

التشتت و دي لما الاشاره بتصتدم ب اجسام صغيره يكون طولها اقل من الطول الموجي للموجه 
بتحصل لما الدنيا تشتي بتلاقي الاشاره قطعت لحد ما الجو يهدى 

#### <span  style="color: lightblue;">diffraction</span> 
الحيود بيحصل لما الاشاره تصتدم بسطح حاد


### <span style="color: yellow;">Frequencies & channels</span> 

انا عندي ال frequency الواحد بيستخدم اكتر من channel مثلا دلوقتي انا عندي wireless network وال freq بتاعتها هو 2.4 و الجيران نفس الكلام و انا بستخدم channel 1 وهم channel 2 فاكر لما قولنا ان اي wireless device بيستخدم طريقه من الاتنين ==ي FHSS ي DSSS== ف لو استخدم FHSS هيحصل Overlapping بين ال two channel ف كدا هيحصل interference بينا 
فعشان نتجنب المشكله دي في 2.4 عنده 13 channel منهم 3 non-overlapping ال 1و 6 و 11
ولو 5 freq ف دا عنده 23 channel منهم 12 non-overlapping
 
