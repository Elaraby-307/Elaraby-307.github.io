---
order: 15
---
###  <span   style="color : royalblue;">Subnetting ايه هو ال</span> 

انا بيبقى عندي في النيتورك مجموعه من Hosts ف بقسمها بالتساوي على مجموعه subnets
يعني باختصار هي اني بعمل مجموعات نيتوركس صغيره من نيتورك كبيره

### <span   style="color : royalblue;">Subnetting طيب ليه بعمل</span> 

دلوقتي مثلا لو انا صاحب شركه وعايز اجيب registered IP's^[يعني اشتري IP's تبقى باسمي.]  من ال ISP بتاعتي 
وعندي مثلا 1000 موظف 
ف الف موظف مش هينفع class c ==256 host== يبقى class B بس class B فيه ==65,535== ف كدا في اهدار جامد 
لل IP's وتكلفه عاليه انا في غنى عنها 
عشان كدا نعمل subnetting تغطي الالف host

###  <span   style="color : royalblue;">Subnetting طيب ازاي بنعمل</span> 

مفتاح عمليه ال subnetting هو ال subnet mask 
يعني انا لو عندي IP Class B زي                                                    16/ 172.16.0.0
وال subnet mask بتاعه                                                                   255.255.0.0

لو عايز اخلي ال class دا يبقى C يبقى ال subnet mask كدا  24 / 255.255.255.0
و يبقى نظريا هو Class B عشان رقم اول octet 
ولكن فعليا هو Class C عشان عدد ال hosts 254

و دي اول طريقه 

في طريقه تانيه وهي الاشهر **==VLSM (Variable Length Subnet Mask)==** 

<span style="color:lightgreen;">مثال عليه</span>

لو عندي IP Class C زي                                                             24 / 205.15.31.75 
وال subnet mask هيبقى                                                              255.255.255.0                

وبعدها اعمل anding عشان اجيب ال network ID الل هيبقى               <span style="color:yellow;">205.15.31.0</span>     <span style="color:lightgreen;"></span>

وال hosts عندي هم 254 لو هعملهم subnetting بالتساوي هيبقى اربع اجزاء كل جزء يشيل عدد hosts 64
في مصطلحين في الحاله دي هم classful ودا بيطلق على النيتورك بال hosts كامله منغير subnetting 
و في classless و دا بعد ال subnetting 


طيب بردو ازاي عمليه ال subnetting بتتم 

لو عندي subnet mask بالشكل دا                          11111111.11111111.11111111.00000000
دا subnet mask ل IP Class C لو عايز اقسمه subnets هعدل في ال host portion و هعمل اول two bits 
11 و عندي عدد ال subnets هم  <span>2<sup>عدد ال 1's </sup></span> في ال host portion يعني 2^2 ب 4 subnets و عدد ال hosts لكل subnet من الاربعه  <span>2<sup>عدد ال 0's </sup></span> يعني 2^6 ب 64 host لكل subnet 
و بكدا يبقى ال subnet mask بتاع اي IP داخل subnet من الاربعه يبقى   <span style="color:yellow;">255.255.255.192</span> 

طيب احنا في ال classful class c قولنا ال valid hosts من 1 -> 254 
طيب ايه ال boundaries بتاعت كل subnet في الاربعه اللي عملتهم دول 

تعالى نجيب ال subnet address بتاعت الاربعه subnets اللي عندي 
انا كان عندي ال classful network_ID هو 205.15.31.0 ولما عملت subnetting و حولت اول two bits من اخر octet في ال subnet mask لواحد 
ف لما اعمل anding هتبقى قيمه anding ال host portion في الIP مع ال subnet mask معتمده على قيمه ال host portion في ال IP و يبقى كدا في اربع احتمالات كل subnet هتاخد واحد منهم وهم 
205.15.3.[10000000]^binary=128
205.15.3.[11000000]^binary=192
205.15.3.[01000000]^binary=64
205.15.3.[00000000]^binary=0

لو اتكلمنا عن ال subnet address دا 205.15.3.64 
يبقى اول valid IP داخل ال subnet دي هو 205.15.3.65 يعني هياخد hosts من 65 -> 126 يعني 64 -2 = 62




