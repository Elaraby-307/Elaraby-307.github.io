
We have a shop website that has <span style="color:red; font-weight:bold; font-size:15px;">SSTI Vulnerability</span> so, let's look for user input we can inject.

We have our credentials <span style="color:lightgreen; font-weight:bold; font-size:15px;">content-manager:C0nt3ntM4n4g3r</span> to login, I tried with update email function but it didn't succeed, I checked home page again to see if there a function opened after my authentication then, I found one with <span style="color:lightgreen; font-weight:bold; font-size:15px;">Edit Description</span> with any of products.


I tried to test with appending our test text to see if this function vulnerable

```txt
${{<%[%'"}}%\.
```

![[ssti-001.png]]

We've reached our target and this error revealed that this template engine is <span style="color:red; font-weight:bold; font-size:15px;">django</span> 

I searched for exploits [here](https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/Server%20Side%20Template%20Injection/Python.md#django---debug-information-leak) and tried to access django debug  

![[ssti-002.png]]

I got many results that cause exhaustion, so I look up for <span style="color:red; font-weight:bold; font-size:15px;">django secret key place</span> and found that this variable SECRET_KEY exist in settings object so, I tried to access it

![[ssti-003.png]]