---
order: 18
---

ال routing هي عمليه توجيه ال packets ل network تانيه و دا بيتم عن طريق ال ==Router== يعني موجود في layer 3
### <span style="color: lightblue;">Router</span> 

ال routers انواع حسب الاستخدام والfeatures اللي فيه و سعره 
بس المهام الاساسيه اللي موجوده في اي راوتر هي 

![[net-034.png]]

و فيه features زياده ممكن يقوم بيها الراوتر زي دول 

![[net-035.png]]

الراوترز بيتم تصنيفهم حسب عاملين location مكان الراوتر داخل السيستم ولا خارجه و الrouting protocol اللي بيستخدموه 
بالنسبه للlocation ف بيتم تصنيفهم كالاتي 

![[net-036.png]]

و خد بالك ان الراوتر هو نوعه مش كدا بس مكانه هو اللي صنفه كدا يعني مش هروح اشتري راوتر نوعه core لا بس لما يتحط داخل ال  Autonomous System ==(مجموعه networks تابعه لنفس الorginazion )== يبقى اسمه core


### <span style="color: royalblue;">Routing table</span>  

خلينا نقول ان الراوتر بيعمل database تساعده في عمليه ال routing بيخزن فيها معلومات كتير منها معلومات اساسيه زي ال networks اللي متصل بيها و ال subnet mask و ال interface 

<table>
<th>Network</th>
<th>Subnet Mask</th>
<th>Interface</th>
</table>

![[net-037.png]]

يعني في مثال بسيط زي دا عندي 2 different networks ف لازم اربطهم ب راوتر عشان يبقى في اتصال بين النيتوركس و عندي جهاز A عايز يبعت لجهاز B ف في layer 3 فيه ال IP بتاع ال source & destination و ييجي 
ل layer 2 فيها ال source MAC ولما ال ARP يشوف ان ال IP في different network هيجيب الIP بتاع Interface المواجهه لل network بتاعت ال source اللي هو ال Gateway IP و بعدها بالاعتماد على ال routing table الراوتر هيعرف ان ال destination IP هعرف اوصله من ال e2 interface وانا حاليا وقف عند e1 هروح منها ل e2 و منها لل destination IP 