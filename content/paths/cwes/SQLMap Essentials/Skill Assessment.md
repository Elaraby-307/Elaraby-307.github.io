---
order: 9
---
We have a simple we app and required to get the flag from final_flag table

this what we got when the challenge opened 

![[Pasted image 20261207141821.png]]

Now, we'll look for user input or header to inject.


I spent much time looking for a parameter, header to inject and got nothing but, I tried more with shop page and finally found JSON body with id parameter when I clicked add to cart

![[1.png]]

ok, now we know that id parameter is injectable I tired to know databases but got unable to detect databases I raised <span style="color: red; font-weight:bold;">risk and level</span> options and knew that the sqli type is <span style="color: red; font-weight:bold;">Time based</span> and back-end filter our > chars so I used <span style="color: red; font-weight:bold;">between tamper</span> and used sqlmap again and got that there are 
2 databases 

![[4.png]]

ok, target one is production, first we want to know tables exist in it 

![[5.png]]

Finally, we found final_flag table in it we can see it's content by using --dump option 

![[6.png]]

the answer is: <span style="color:yellow; font-size:20px;">HTB{n07_50_h4rd_r16h7?!}</span>
