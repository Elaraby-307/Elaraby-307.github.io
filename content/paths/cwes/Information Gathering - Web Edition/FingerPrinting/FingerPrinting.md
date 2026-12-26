---
order: 10
---

Let's dive into this section tasks with the first question:

![[info-028.png]]

but first I noticed this info:

![[info-029.png]]

So, we should append these vhosts to /etc/hosts with the spawned ip target and after that:

I'll use whatweb cli tool to make fingerprinting to our target:

![[info-030.png]]

The answer of the first is: <span style="color: yellow; font-size: 20px;">2.4.41</span>




![[info-031.png]]

the answer shown in the previous output: <span style="color: yellow; font-size: 20px;">Joomla</span>




![[info-032.png]]

run the same previous command but this time on dev.inlanefreight.local domain

![[info-033.png]]  

So, the answer is <span style="color: yellow; font-size: 20px;">Ubuntu</span>

