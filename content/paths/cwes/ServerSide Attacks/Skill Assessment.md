
We have one question here 

![[Pasted image 20261230125738.png]]

This what we got when our target opened

![[Pasted image 20261230125806.png]]

If we looked at burpsuite to see the details of the requests, we will find

![[Pasted image 20261230130101.png]]

this post request which sends another request to this api, so it's time for testing <span style="color: red; font-weight:bold;">SSRF</span>

![[Pasted image 20261230130433.png]]

what will happen If we tried to change port nom

![[Pasted image 20261230130624.png]]

ok, it's a good evidence but not enough let's try to make port & directory enumeration

![[Pasted image 20261230130807.png]]


This is the only found route but even this won't make us take step to our flag, it just means that our request comes from internal network and from port enumeration 


![[Pasted image 20261230131406.png]]


I didn't get something interesting so, let's test another vulnerability <span style="color: red; font-weight:bold;">SSTI</span> 


![[Pasted image 20261230130750.png]]

This what I got when tried to inject into original request, my input rendered successfully, let's continue our testing 

![[Pasted image 20261230132745.png]]

ok, now we identified that <span style="color: red; font-weight:bold;">SSTI</span> already exist, I made another test with payload <span style="color:red; font-weight:bold;">{{7*'7'}}</span> and identified template engine is being used is <span style="color:red; font-weight:bold;">Twig</span>.

Now, let's try to use code execution according to twig syntax from here [SSTIpayloads](https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/Server%20Side%20Template%20Injection/PHP.md#twig---code-execution) 

![[Pasted image 20261230141751.png]]


Our payload executed successfully, let's keep digging to find flag file

![[Pasted image 20261230141908.png]]

it seems that we have a problem with spaces and it's different encoding forms, let's bypass this with <span style="color:red; font-weight:bold;">${IFS}</span> 

![[Pasted image 20261230142117.png]]

We found that our file exist in root directory, let's get it's content 

![[Pasted image 20261230142219.png]]

the answer is: <span style="color:yellow; font-size:20px;">HTB{3b8e2b940775e0267ce39d7c80488fc8}</span>  