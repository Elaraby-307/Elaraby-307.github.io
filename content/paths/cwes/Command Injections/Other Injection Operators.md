---
order: 4
---

we have just one question

![[Pasted image 20261207233254.png]]  

before our walkthrough solution the answer is: <span style="color: red; font-weight:bold;">|</span> because the other injection operators execute both

let's test each of them 

first injection operator is <span style="color: red; font-weight:bold;">new-line \n</span> we will use curl to bypass client-side validation

we'll use it's url encoded form <span style="color: red; font-weight:bold;">%0a</span> due to existence of this header <span style="color: red; font-weight:bold;">Content-Type: application/x-www-form-urlencoded</span> 

this is the result we got when we use 
```
127.0.0.1%0als
```

![[Pasted image 20261207235837.png]]

second injection operator is <span style="color: red; font-weight:bold;">& = %26</span> 

we got the same result with the same payload 

![[Pasted image 20261208000126.png]]

third injection operator is <span style="color: red; font-weight:bold;">| = %7c</span> pipe line operator which show the result of the second command

and this is the output with the same payload

![[Pasted image 20261208000626.png]]


ok, the answer is <span style="color:yellow; font-size:20px;">|</span>