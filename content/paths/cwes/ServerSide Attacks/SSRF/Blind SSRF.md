
We have one question here 


![[Pasted image 20261222145516.png]]


First, We'll try to test SSRF vulnerability, I'll make simple http server using python on port 8000
then try to make the target connect me

![[Pasted image 20261222145742.png]]

this is the request I sent and response that received, and there are logs on our local server

![[Pasted image 20261222145853.png]]

what if changed the port from target request from 8000 to 1000, will response be changed ?

![[Pasted image 20261222145958.png]]

ok, if our port is closed we'll receive this response body 

```
Something went wrong!
```

---
---
Now, we want to make port enumeration on target it self

![[Pasted image 20261222150152.png]]

this response when port is open 

![[Pasted image 20261222150238.png]]

and this when port is close.

we can automate this process using intruder and set payload on port place and set numbers from 1 -> 10000 with filter on <span style="color: red; font-weight:bold;">Something went wrong!</span> response body, then got 

![[Pasted image 20261222150448.png]]

the answer is: <span style="color:yellow; font-size:20px;">5000</span> 