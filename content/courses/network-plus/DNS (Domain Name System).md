---
order: 21
---

في الاول لما كنت ببقى عايز اتواصل مع website كان اصلا عدد ال websites قليل و بوصلهم عن طريق ال IP
بعد كدا عدد ال websites زاد و ال IP's كترت و بقى صعب اني احفظ كل IP 
وبقى كل Website ليه اسم (domain) مرتبط ب IP بقيت لما اتواصل مع website بتواصل عن طريق domain
و ال DNS وظيفته ي resolve ال domain يعني يجيب ال IP من خلال ال domain عن طريق خطوات تانيه هنعرفها بالتفصيل دلوقتي 

دي صوره ال hierarchy الخاص بال DNS و FQDN اختصار ل Fully Qualified Domain Name 

![](file:///C:/Users/pc/AppData/Local/Microsoft/Windows/Clipboard/HistoryData/%7BDB8F678A-BC8E-4A6C-85D9-F03BFEBDA6DF%7D/%7B414859D3-DFA3-4EFA-BD39-6477A222F789%7D/ResourceMap/%7B16028986-F2F2-4574-942E-2CAE16BCC214%7D)

ركز في الصوره عشان فيها تفاصيل كتيره 

طيب دلوقتي لو في host عايز يكلم ال DNS عشان ي resolve domain to IP دي عمليه اسمها ==DNS lookup==
تعالى نعرفها بالتفصيل 

- اول ما ال host ي request بال domain name ال host بيدور على فايل اسمه hosts و دا system file فيه بعض ال websites و ال IP's بتاعها بس الفايل مش بيتحدث و الاعتماد قليل عليه و في الغالب ال IP مش هييجي من الطريقه دي 
- بعدها يبدا الاتصال بال DNS Server اللي محطوط عند ال host في ال configuration و ال DNS Server بيقوم بعده خطوات بردو وهي

==1-== انه يشوف ال hosts فايل اللي عنده بردو ولو ملاقاش 
==2-== يشوف ال DNS Cash و دي ال Websites اللي تم زيارتها مؤخرا 
==3-== بعدها يشوف ال Zone و ال Zone هي عباره data base مخزنه domains معينه 
بشكل ابسط ال zone هي فايدتها تقسم وترتب ال domains لل server يعني ال server ممكن يبقى عنده اكتر من zone يعني ممكن نقول ان .com دا zone و google.com دا zone جواه بقى subdomains تانيه زي 
mail.google.com او maps.google.com وهكذا
==4-== فاضل Recursive كل اللي فات دا كان بيدور internally لكن دا عن طريق الانترنت
خلينا نقول ان ال DNS بيحاول ي resolve ال FQDN دا www.google.com
ال DNS بيبدا ي resolve من اليمين للشمال بيروح للسيرفرات المسئوله عن ال .Root يقوله انا عايز ال IP 
بتاع com ومنه يقول انا عايز ال IP بتاع google و بعدها ياخد ال IP بتاع www و كدا معاه ال IP بتاع ال domain
كامل يخزنه في DNS Cash و يبعته في ال destination IP مع ال Packet 


قولنا ان عمليه الكلام مع ال DNS Server هي اسمها lookup بس في منها نوعين Forward lookup و Reverse lookup 
وقولنا بردو ان بيبقى في database في ال DNS Server اسمها Zone و الداتا اللي بتتخزن فيها اسمها Records
و ال Records دي في منها انواع زي A Record بيستخدم مع ال forward lookup و PTR record بيستخدم مع ال reverse 
