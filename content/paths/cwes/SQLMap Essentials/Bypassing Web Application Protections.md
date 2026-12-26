---
order: 6
---

We have 4 questions in this section, let's go with the first one:

![[Pasted image 20261206201831.png]]

This is what we got when case #8 opened

![[Pasted image 20261206202256.png]]
Ok, from this we knew that there is csrf token and the parameter name not standard <span style="color: red; font-weight:bold;">(sqlmap can't catch it by default)</span> so we want to know what anti csrf parameter application use, we can look at request body in DevTools

![[Pasted image 20261206202757.png]]

Ok, we identified param name is <span style="color: red; font-weight:bold;">t0ken,</span> now we can run sqlmap command, we want content of flag8 table

```
sqlmap -u "http://TARGET_IP/?id=1" --csrf-token=t0ken -D testdb -T --dump
```

![[Pasted image 20261206214037.png]]


![[Pasted image 20261206214042.png]]

the answer is: <span style="color:yellow; font-size:20px;">HTB{y0u_h4v3_b33n_c5rf_70k3n1z3d}</span> 


---
---
---













![[Pasted image 20261206214139.png]]

This is what we got when case #9 opened

![[Pasted image 20261206214330.png]]

First, we should look at uid to know it's flow.

ok, I clicked submit button, and received response with uid=285323042, I sent the same value again but got response with <span style="color: red; font-weight:bold;">bad uid</span> so, I changed it to uid=2823042 and received response successfully, we can conclude that we must use different uid value every this request sent, it can be implemented using --randomize with sqlmap 

```bash
sqlmap -u "http://example.com/?id=1&uid=RANDOM_VALUE" --randomize="uid" -D testdb -T flag9 --dump
```

![[Pasted image 20261206215722.png]]

the answer is: <span style="color:yellow; font-size:20px;">HTB{700_much_r4nd0mn355_f0r_my_74573}</span> 




---
---
---






![[Pasted image 20261206220000.png]]

This is what we got when case #10 opened

![[Pasted image 20261206221747.png]]

Ok, we can run sqlmap normally and detect if there is a problem

```bash
sqlmap -u "http://example.com/?id=1" -D testdb -T flag10 --dump
```

![[Pasted image 20261206222006.png]]

We got the flag 

the answer is: <span style="color:yellow; font-size:20px;">HTB{y37_4n07h3r_r4nd0m1z3}</span> 




---
---
---






![[Pasted image 20261206222304.png]]

This is what we got when case #11 opened

![[Pasted image 20261206222432.png]]

Ok, we should exploit id parameter but we have a problem that the application filter characters
<span style="color: red; font-weight:bold;">'<','>'</span> 
we should look for about suitable tamper scripts and I think <span style="color: red; font-weight:bold;">base64encode</span>  tamper script will encode these chars and enough for this task

```bash
sqlmap -u "http://example.com/?id=1" -tamper=base64encode -D testdb -T flag11 --dump
```
I got this result

![[Pasted image 20261206224818.png]]

so I'll try to increase risk and level options, if it failed, I'll try another tamper script


I tried risk and level options but as expected the parameter seems to be non-injectable, so I'll try another tamper script, this time I'll use <span style="color: red; font-weight:bold;">between</span>

![[Pasted image 20261206232032.png]]

ok, the answer is <span style="color:yellow; font-size:20px;">HTB{5p3c14l_ch4r5_n0_m0r3}</span>