---
order: 14
---

IP considers as **hierarchical address** not **flat** 

يعني في مرحله بيبقى IP كامل زي                                                                                  192.168.1.2
و مرحله يتقسم لجزئين <table><th>Network Address</th> <th>host address</th></table>

و مرحله يتقسم ل3 اجزاء و الاجزاء دي بيبقى ليها دلاله معينه 
<table><th>Network Address</th> <th>Subnet address</th> <th>host address</th></table>

وموضوع ال hierarchy دا مفيد في عمليه ال routing

==مثال== 
لو افترضنا ان الIP مش متقسم و كل host في العالم عنده unique IP يبقى انت كدا بتخلي مهمه الراوتر في انه يلاقي ال host صاحب ال destination IP مستحيله لانه هيبحث في العالم كله 

#### <span style="color:royalblue;">IPV4 Classes</span>  


عشان تعرف ال IP تبع انهي كلاس لازم تبص على اول Octet

##### ==Class A==


<table>
<th>Octet ارقام اول</th>
<th>default subnet mask</th>
<tr>
<td>0  ->  127</td>
<td>/8</td>
</tr>

</table>


<table>
<th style="background-color:lightgreen"> <span style="color:black;">Network</span></th>
<th>Host</th>
<th>Host</th>
<th>Host</th>
</table>

نتكلم عن اول byte بتاعت ال Network 
و دي اول bit فيها من الشمال بتبقى مقفوله و ال available addresses فيها بتبقى 128-2 = 126 
طب و الاتنين راحو فين ؟؟؟؟؟؟؟؟؟؟؟؟؟
اول reserved address وهو 00000000 اللي هو 0 و دا محجوز لحاجه اسمها default route 
و تاني reserved address هو 01111111 اللي هو 127 و دا بردو محجوز ل حاجه اسمها loopback address 
زي عمليه debugging بتبقى محتاج تتاكد من حاجه من غير متاخد مكان حد و تعطل ال traffic 

نيجي لجزء ال hosts 
احنا عندنا 3 bytes مخصصين لل host يعني 24 bit يعني بردو عدد ال available addresses 
هو  ==16,777,214== = 2 - <span>2<sup>24</sup></span> طيب و الاتنين دوب بتوع ايه 
اول واحده و ان كل ال bits تبقى ب 0 و دي محجوزه لل Network ID 
وتاني واحده ان كل ال bits تبقى ب 1 يعني تبقى بالشكل دا 10.255.255.255 و دي محجوزه لل broadcast



##### ==Class B==


<table>
<th>Octet ارقام اول</th>
<th>default subnet mask</th>
<tr>
<td>128  ->  191</td>
<td>/16</td>
</tr>

</table>


<table>
<th style="background-color:lightgreen"> <span style="color:black;">Network</span></th>
<th style="background-color:lightgreen"> <span style="color:black;">Network</span></th>
<th>Host</th>
<th>Host</th>
</table>

هنا عندي 2 bytes لل network يعني 16 bit اول 2 bits منهم ثابتين 10 يعني مقدرش اتحكم فيها 
يبقى كدا عندي ال available addresses هتساوي  <span>2<sup>14</sup></span> 
لو اتكلمنا على اول octet اللي فيها اول two bits ثابتين 10 و نجرب ادنى احتمال و اعلى احتمال 
ف ادنى احتمال هو 10000000 اللي هو 128
و اعلى احتمال هو 10111111 اللي هو  191 (زي ما قولنا في الجدول فوق) 


و بالنسبه لجزء ال host ف عدد ال <span>2<sup>16</sup></span> - 2 
و الاتنين محجوزين لنفس الاسباب network id , broadcast 

##### ==Class C==


<table>
<th>Octet ارقام اول</th>
<th>default subnet mask</th>
<tr>
<td>192  ->  223</td>
<td>/24</td>
</tr>

</table>


<table>
<th style="background-color:lightgreen"> <span style="color:black;">Network</span></th>
<th style="background-color:lightgreen"> <span style="color:black;">Network</span></th>
<th style="background-color:lightgreen"> <span style="color:black;">Network</span></th>
<th>Host</th>
</table>


هنا عندي 3 bytes لل network يعني 24 bit اول 3 bits منهم ثابتين 110 يعني مقدرش اتحكم فيها 
يبقى كدا عندي ال available addresses هتساوي  <span>2<sup>21</sup></span> 
لو اتكلمنا على اول octet اللي فيها اول three bits ثابتين 110 و نجرب ادنى احتمال و اعلى احتمال 
ف ادنى احتمال هو 11000000 اللي هو 192
و اعلى احتمال هو 11011111 اللي هو  223 (زي ما قولنا في الجدول فوق) 


و بالنسبه لجزء ال host ف عدد ال <span>2<sup>8</sup></span> - 2 
و الاتنين محجوزين لنفس الاسباب network id , broadcast 

##### ==Class D==

اول Octet هيبقى فيها رقم من  224  -> 239 <span style="color:lightgreen;"> دا مخصص لل Multicasting</span> 

##### ==Class E== 

اول Octet هيبقى فيها رقم من  240  -> 255 <span style="color:lightgreen;"> دا مخصص لل Research</span> 

طب هو ايه لازمه ان ال IP يتقسم classes 
فايدته الاساسيه هي اني اتحكم في حجم ال addresses اللي انا محتاجها سواء host , network



