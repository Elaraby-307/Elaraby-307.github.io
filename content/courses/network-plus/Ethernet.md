---
order: 11
---
دا communication standard يعني اليه لانشاء شبكه او تحديدا لانشاء ==wire LAN==
و دا المنتشر و الاشهر حاليا, قبل كدا كان في ring token من شركه IBM بس كانت زمان يعني 
لكن ال Ethernet من منظمه IEEE و المنظمه اطلقت standard name لل Ethernet وهو 802.3 
يعني الاسمين نفس الحاجه 
ال Ethernet مركزه اكتر على طبقتين هم اول اتنين Physical, Data Link

### <span   style="color : royalblue;">Ethernet Architecture</span>

#### ==Topologies==

بيستخدم في نوعين 

###### <span style="color: orange">Bus topology</span>

اخدناه قبل كدا و عرفنا انه عباره عن Center cable وبيخرج منه سلك لكل جهاز عايز يتصل و لما جهاز يبعت رساله بيبعتها بطريقه ال broadcast 
و يبقى كدا عندنا ال 
- Physical topology  :: Bus
- Logical topology    :: Bus

###### <span style="color: orange">Star topology</span>

دا كمان اخدناه قبل كدا كان center device و كل جهاز بيتصل فيه ب سلك ال device ممكن يبقى hub, switch 
لو hub يبقى
- physical topology  :: Star topology
- Logical topology    :: Bus topology  ==(broadcast بيبعت الرساله من كل البورتات يعني hubافتكر ان ال )==

لو switch بقى 

- physical topology  :: Star topology
- Logical topology    :: Star topology                           بيقدر يميز الرساله تروح لمين switchعشان ال 



#### ==Network Media==

 <span style="color: orange">Twisted pair</span> 
 
<span style="color: orange">Fiber optics</span>
#### ==Media Access Method==
وظيفتها انها بتحدد لكل جهاز امتى يستخدم ال Media و يبعت من خلالها ازاي و دي ال method المستخدمه 
في ال Ethernet
##### Carrier Sense Multiple Access / Collision Detection  (CSMA / CD)

اول جزء دا من اسمه لما جهاز بيبقى عايز يبعت رساله ف بيتعمل Carrier Sense ومعناه انه بيشوف ال Media 
هل في حد بيبعت حاجه عليه او بيستخدمها ولا لا 
لو في يبقى هيستنى random time و يجرب تاني لحد ميلاقيه فاضي و يبعت 

طيب ف حاله ان في جهازين عايزين يستخدمو ال media في نفس الوقت ايه اللي ==هيحصل== في ==bus topology== 
دلوقتي عندي جهازين عملو carrier sense في نفس الوقت ولقو ان ال media available t 
ف هيبعتوا في نفس الوقت و بالتالي هيحصل Collision 
طيب بيحصل collision detection ازاي 
الاجهزه اللي عملت ال collision بتبعت Jam signal (عباره عن مجموعه bits) لكل الاجهزه التانيه عشان تبلغهم ان حصل collision ومحدش يبعت حاجه دلوقتي ف بالتالي اللي كان هيبعت حاجه مش هيبعتها و هيستنى فتره و بعدها يرجع يعمل carrier sense ولو لقى ال media available يعمل عمليه ال transmission عادي 
يبقى كدا من موضوع ال collision يتلخص ف اربع عمليات 
Jam signal
Back off
Carrier sense 
transmission

طيب عشان اقلل او امنع ال collision هيبقى ايه الحل ؟
الحل هو استخدام ال switch يبقى كدا star topology وال switch بيعمل virtual circuit بين two ports كلمو بعض قبل كدا عشان يسرع عمليه الاتصال بينهم و طلاما كل جهاز ليه السلك بتاعه و كل جهازين ليهم المسار المخصص بتاعهم يبقى مبقاش فيه collision و مبقاش ال carrier sense ليه لازمه 

#### ==Frame type==

قولنا ان ال Ethernet مركز اكتر في layer 2 او data link layer 
و طلع فيه تفاصيل اكتر من ال source & destination MAC 
ال Frame بيبدا ب جزء اسمه preamble و دي بتبقى bits بتبدا ب 0101 و تنتهي ب 11 
وظيفتها انها تدل على بدايه ال frame
و بعدها ال source & destination MAC 
و بعدها ال data اللي جايه من ال Upper layers و الداتا دي بيبقى ليها fixed size من 64 ل 1500 bytes
لو الداتا جايه من ال upper layers حجمها اقل من 64 بايت يبقى ال NIC هيزودها عن طريق ال padding 
لحد ال min size اللي هو 64 
طب دا مفيد ف ايه ؟
مفيد ف معرفه حالات ال collision عشان بعد ما الفريم يطلع في ال physical layer لو حصل collision ال NIC هو اول حاجه هتعرف و توقف نقل الباقي ف اللي بيتبقى بيبقى اقل من 64 بايت يبقى تاكيد ان حصل collision و الفريم اللي ضاع دا مفيش مشكله كدا كدا ال NIC بيحتفظ بالفريم في ال buffer عنده او حته لو 
بيستخدمو TCP هو كدا كدا reliable 
و اخر حاجه هي ال CRC ==Cyclic Redundancy Check== 
و دي بتبقى Mathematical operation بتتعمل من طرفي الراسل و المستلم عشان تتاكد ان الداتا محصلش فيها اتلاف

<table> 
<th>preamble 0101....11</th>
<th>source MAC Address</th>
<th>destination MAC Address</th>
<th>data</th>
<th>Cyclic Redundancy Check</th>
</table>



### <span   style="color : royalblue;">Ethernet Specifications</span>

كل specification ليه 4 خصائص المفروض تعرفهم  ==speed, transmission media, Distance, no. of hosts ==
بيتم كتابتها بالطريقه دي ==( (transmission media) base رقم )== 
- الرقم بيمثل ال Max speed
- كلمه base تشير الى base band يعني السلك بيعدي فيه اشاره من نوع واحد بس و دا المتعارف عليه في كابلات ال network و في نوع تاني اسمه broad band يعني السلك بيعدي فيه اكتر من اشاره و موجود في كابلات التليفزيون
- و ال transmission media دي نوع الكابل عادي 

مثال
10 base T

Max speed :: 10
base band
Transmission media :: Twisted pair

#### <span style ="color: lightgreen;">Specifications</span> 

10 base T                         10MB دي الاقدم و سرعتهاا 
                                    و نسخه ال Twisted pair CAT 3

100 base Tx                         دي للتمييز بس x و ال fast ethernet دي اسمها
						و نسخه ال Twisted pair CAT 5

1000 base T                        نسخه ال Twisted pair CAT 5

10G base T     CAT 5, CAT 6, CAT 7  تبقى Twisted pair  دي ممكن يبقى نسخه ال 

و اقصى مسافه لكل واحده فيهم داخل ال Network هي 100 متر

<span style="color:orange;">؟ fiber optic بقى Transmission media طيب لو ال</span>
بص ع الصوووره 

![[net-030.png]]



#### ==No. of hosts==

عدد ال hosts لا يتعدى ال 1024 لل network الواحده 