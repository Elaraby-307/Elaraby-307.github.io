---
order: 4
---
هنا بنركز اكتر على 3 layers و هدفهم هو ال Addressing اللي هم 
layer 2        Data Link          ==Physical (MAC)  Address==
layer 3        Network           ==Logical (IP) Address==
layer 4        Transport          ==Port Addresses== 

طبعا كل layer من دول بيكون مسئول انه يبقى معاه نوعين من الحاجه اللي هو مسئول عنها 
نوع خاص بال source اللي بيطلب ال request 
ونوع تاني ال destination اللي بيبعت response

### Port Addressing 

عندي نوعين من البورتات هما physical port و دي المداخل اللي في الجهاز زي مكان الفلاشه و السماعه و غيره

النوع التاني logical ports دا بيبقى متاح عليه خدمه معينه 
مثال على ال logical 
عندي سيرفر بيقدم خدمه Web , DNS , Mail  فكل خدمه فيهم السيرفر بيعرف انك طالبها من ال port number

عدد ال logical ports اللي عندي هم ==65534== مترقمين من 0 - 65533 
متقسمين كالتالي 
#### 0 - 1023
دول ال Most-Common و بيبقو reserved يعني محجوزين مش كلهم اكيد (بس مينفعش تاخد حاجه منهم) يعني عندك 
HTTP - 80 
HTTPS - 443
FTP - 21
DNS - 53
MAIL - 25

دلوقتي هنقول مثال عندي جهازين و جهاز منهم بيطلب الاتصال بالتاني ايه اللي هيحصل في ال 3 layers بتوع 
ال addressing 

| Source                                     | Destination                                         |           |                         |
| ------------------------------------------ | --------------------------------------------------- | --------- | ----------------------- |
| هيتجاب من ال protocol اللي هيكتب في ال URL | هياخد port number عشوائي من بعد ال 1023             | Transport | دا بيحدد ال port number |
| دا الجهاز بتاعك يعني بس بردو هتتشرح قدام   | هتعرفه من DNS (هتتشرح بعدين)                        | Network   | دا بيحدد ال IP          |
| هتعرفه عادي دا الجهاز بتاعك                | دا هتعرفه من خلال ARP (Address Resolution protocol) | Data Link | دا بيحدد ال MAC         |


##### ARP (Address Resolution Protocol)

طريقه عمله بتعتمد على ال prodcast يعني هو بيبقى معاه IP و عايز MAC ف بيبعت prodcast لكل الاجهزه المرتبطه في نفس ال switch او ال network و يبعتلهم MAC بالشكل دا FF :FF :FF :FF :FF :FF ف بيوصل لكل الاجهزه و الاجهزه تعرف ان دا prodcast ف يروحو يشوفو ال IP دا مطابق ل IP الجهاز بتاعهم ولا لا و اللي يلاقي تطابق هيعمل response كدا الاجهزه هتتبدل اللي source بقى destination و العكس 
==كل دا بيحصل لو اول مره بس==
لكن لو دا حصل قبل كدا ف ARP بيخزن ال IP و ال MAC المرتبط بيه في فايل اسمه ARP Cach

##### و دا تذكير تاني لكل وظايف ال OSI Model 

هنا كل مرحله بتعمل Encapsulate للداتا يعني تغليف ولما تروح لل destination بيتعمل Decapsulate 
![[net-004.png]]
