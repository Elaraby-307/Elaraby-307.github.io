---
order: 3
---

We have 3 questions in this section, let's go with first one:


![[Pasted image 20261205210900.png]]


![[Pasted image 20261205211409.png]]

ok, we can run sqlmap on it this parameter string without specific options 

![[Pasted image 20261205211939.png]]

We got this result, parameter not injectable, so we can increase level of testing via level option

I used level=3 but it still not injectable so, I will use risk option too

I used level=3 and risk=2 and still not injectable, I'll try use their max values with level=5 risk=3

![[Pasted image 20261205215911.png]]

Now, it seems injectable

![[Pasted image 20261205221835.png]]

now I can dig more to know content of flag5 table

![[Pasted image 20261205222358.png]]

the answer is: <span style="color:yellow; font-size:20px;">HTB{700_much_r15k_bu7_w0r7h_17}</span>





---
---
---
---







![[Pasted image 20261205222516.png]]



this what we got when case6 opened

![[Pasted image 20261205225859.png]]
ok, we want to extend boundaries used so we can just use level option 

I used <span style="color:red; font-weight:bold;">--level=5</span> but I got parameter not vulnerable so, I thought it requires more payloads and I 
tried again using <span style="color:red; font-weight:bold;">--level=5 --risk=2</span> and it succeeded and the parameter is injectable but the process was too heavy on the server and lied down due to many requests

I tried again with <span style="color:red; font-weight:bold;">--level=4 --risk=2</span> and the server could handle requested and conduct with the param is injectable and we have two tables are 

![[Pasted image 20261206001454.png]]

it took much time to get them because the type of SQLI is Time-Based.
ok, next step to get content of table flag6


![[Pasted image 20261206014558.png]]



the answer is: <span style="color:yellow; font-size:20px;">HTB{v1nc3_mcm4h0n_15_4570n15h3d}</span>






---
---
---
---





![[Pasted image 20261206002147.png]]


this what we got when case6 opened

![[Pasted image 20261206002230.png]]

ok, it's union based sqli so we can use technique option to direct sqlmap to enumerate the vulnerability fast

![[Pasted image 20261206003647.png]]

then get the content of flag7

![[Pasted image 20261206004122.png]]

the answer is: <span style="color:yellow; font-size:20px;">HTB{un173_7h3_un173d}</span>