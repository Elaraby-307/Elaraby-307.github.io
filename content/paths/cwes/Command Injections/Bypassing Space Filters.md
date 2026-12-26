---
order: 6
---


we have just one question


![[Pasted image 20261208142237.png]]

ok, we will try to know what is the character blacklisted in our payload and what are the methods to bypass

first payload I'll try is <span style="color: red; font-weight:bold;">127.0.0.1%0als</span> and got the output successfully, then I added -al options
to get flag value but got

![[Pasted image 20261208142940.png]]

from this error we can obtain the space char is blacklisted and first bypass technique we will try 
is <span style="color: red; font-weight:bold;">${IFS}</span> so the final payload is <span style="color: red; font-weight:bold;">127.0.0.1%0als${IFS}-al</span>.

we got the output

![[Pasted image 20261208143525.png]]

ok, the answer is <span style="color:yellow; font-size:20px;">1613</span>