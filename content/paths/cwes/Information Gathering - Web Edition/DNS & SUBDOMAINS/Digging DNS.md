---
order: 5
---

Let's dive into this section tasks with the first one:

![[info-007.png]]


I'll use dig CLI tool:

![[info-008.png]]

and this is the ip address corresponding to that domain: <span style="color: red; font-size: 20px; font-weight: bold;">134.209.24.248</span>


![[info-009.png]]

What's the benefit of PTR record ?

It can make reverse DNS lookup it gets the domain name that related to specific IP


How I can make this with dig tool ?

just using x option

![[info-010.png]]

the answer is: <span style="color: red; font-weight: bold; font-size: 20px;">inlanefreight.com.</span>

![[info-011.png]]

How to search for mail records, just specify the record you want with the domain like 


![[info-012.png]]

So the answer is: <span style="color: red; font-size: 20px; font-weight: bold;">smtpin.vvv.facebook.com.</span>

<span style="font-size: 20px">Note</span>: <span style="color: yellow; font-size: 20px;">10</span> before the domain refers to the priority

