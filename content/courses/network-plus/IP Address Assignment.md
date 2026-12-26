---
order: 17
---

هنا هناخد طرق ازاي ه assign او اعمل configuration للاجهزه في النيتورك يعني احط للجهاز 
IP, Subnet mask ==(Minimum qualification)==
Gateway, DNS.........
### <span   style="color : royalblue;">Static</span>

و دي اني احط ال configuration بطريقه Manual و دي تنفع لو عدد الاجهزه في النيتورك قليله 
في حالات بيبقى الاحسن تشتغل يدوي و هي 
- لو في سيرفرات 
- او routers
- او network printers 

### <span   style="color : royalblue;">Dynamic</span>

ودي في الغالب بتتم ب سيرفيس على السيرفر او built in في الراوتر اسمها ==(Dynamic Host Configuration Protocol) DHCP==

### <span   style="color : royalblue;">APIPA (Automatic Private IP Addressing)</span>

دلوقتي ايا كان السبب ال host مش عارف يتصل بالDHCP و معندهوش static configuration هيعمل ايه ؟؟
هنا ييجي دور ال APIPA 
دي بتبقى حاجه في ال OS بت assign default IP starts with 169.254.x.y لحد 169.254.255.254 المهم انها 
تبدا 169.254

بس من مشاكلها انها بت assign IP & Subnet mask بس مش default gateway يعني مينفعش يتصل ب جهاز برا ال النيتورك و كمان بيبقى نيتورك مختلفه يعني كمان مش بيتصل بنفس النيتورك اللي كان متصل عليها 
ممكن استخدم ال APIPA 
او ال 

### <span   style="color : royalblue;">Alternate Configuration</span>

دي ببقى محدد IP, Subnet mask, default gateway, DNS 
لل hosts تستخدمها لما ال hosts متلاقيش خدمه ال DHCP 

## <span   style="color : lightgreen;">DHCP (Dynamic Host Configuration protocol)</span> 

دلوقتي عندي سيرفر بيقدم DHCP Service 
السيرفر دا بحددله scope يعني range معين بقول للسيرفر يدي الاجهزه اللي تعمله ريكويست IP من اللي موجود في ال scope 

#### dora process (العمليات اللي بتتعمل اول ما الجهاز يتصل بشبكه )

الجهاز بيبعت رساله اسمها DHCP Discover و دي رساله broadcast 
و اللي هيرد عليه هو ال DHCP Server برساله اسمها DHCP Offer 
ولو ال host شاف ان ال IP مناسب بيبعت رساله DHCP Request وبتبقى broadcast بردو ==(عشان لو في سيرفرات تانيه تاخد بالها ان خلاص ال host اخد configuration من server تاني)==
و بعدها السيرفر يبعت رساله تانيه وهي ACK و بيبقى معاها معلومه اسمها IP lease و دي بتحدد ال Expiration date لل configuration

