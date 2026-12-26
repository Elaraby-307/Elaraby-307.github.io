---
order: 6
---

### شرح مفصل للفرق و اليه عمل ال TCP و ال UDP

#### TCP Techniques


##### Connection Oriented 
 يعني قبل اي حاجه بيتاكد ان ال Session اتعملها Create 
و دي بيعملها من خلال Three-Way Handshake

###### ==Three-Way Handshake==

من كلمه three بيبقى في 3 رسايل بتتم بين ال جهازين اللي هيعملوا Connection عشان يبداو Session 

Sender         ->             SYN             ->  Receiver

Receiver       ->       SYN / ACK       ->  Sender

Sender         ->              ACK             ->  Receiver

نبدا نشرح كل رساله منهم


![[net-010.png]]


##### Sequencing and Checksums

ال Sequencing هي لما بيكون عندي داتا كبيره نسبيا ف ال Transport Layer
	ف بتتقسم ل segments و هنا كل Segment بتاخد Sequence Number
	عشان لما توصل لل receiver يعرف يرتبهم 
و ال Checksums هي ان بيبقى فيه code او رقم ال sender & receiver بيتفقوا عليه عشان يتاكدو ان الداتا    بتوصل من غير مشاكل ==(حاجه اشبه بكلمه السر شويه)== 

##### Flow Control 
	دي عمليه تدفق البيانات او سرعه انتقال الداتا 
	لو الداتا راحت بسرعه اكبر من المتفق عليه بتتخزن ف حاجه اسمها buffer memory 
	ولو ال memory خلصت هيحصل damage في الداتا

بتتم ب 2 Techniques هم ال 

- Windowing

دي عمليه تحديد الكميه اللي يقدر يتحملها ال receiver من ال Segments في الارسال الواحد 
يعني بدل ما يتبعت واحده واحده لا كدا مده الارسال هتطول بزياده ف انا عايز اعرف المستلم يقدر 
ي هاندل كام segment في المره 

- Acknowledgment
دي رساله تاكيد على ان ال الداتا وصلت تمام و في انتظار اللي بعد كدا

#### TCP Header

في Transport Layer كنا عارفين ان الداتا بتتقسم Segments و بيكون معاها ال 
Source port number & destination port number 
هي مش بس كدا ف احنا عايزين نتكلم عنها بالتفصيل شويه 

![[net-011.png]]

- اول حاجه مجهوله في الصوره هي ال Acknowledgment 
	و دي بتبقى رساله من ال receiver بتاكد وصول الداتا 
- بعد كدا ال row اللي مليان دا اول حاجه هو طول ال header بعدها خانه محجوزه هيحصل فيها حاجه بعدين
  و بعدها سته flags 1 bit بتاخد قيمه ي 0,1 معناها ي اما ال Flag حصله activation و بوضح لل receiver انه يركز على الداتا اللي فيه او مش متفعل طيب كل flag من دول معناه ايه 
	- URG 
	 لو activated ف معناها انك بتقول لل receiver ركز على Urgent Pointer 
    - ACK 
      لو activated ف معناها انك بتقول لل receiver ركز على Acknowledgment 
    - PSH 
     لو activated ف معناها انك بتقول لل receiver يستلم الداتا من غير ما يخزن حاجه 
     في ال buffer memory 
     - RST 
	 هنا ال Sender بيقول لل receive اعمل reset لل connection 
	- SYN
     هنا بيتفقوا على ال Sequence Number
	- FIN 
	 هنا بنقول ان ال Segment اللي جايه هي اخر Segment (Finally)

- بعد كدا Sliding Window Size 
	  و دي خاصه بال Flow Control 
- بعدها Options 
	 بيبقى فيها مجموعه اختيارات زي انك تحدد size ال segment و غيره 
- و padding 
	 مش دايما مستعمله بس من وظايفها انك تتاكد ان ال Segment Header من مضاعفات ال 32 bit


#### UDP 
ال UDP مفهوش اي تفاصيل هو مش بيعمل اي حاجه من دي Connectionless & Unreliable 
بس متنساش انه بيتميز بالسرعه و هو المفضل في اي live event 

و دا ال Header بتاعه 
![[net-012.png]]