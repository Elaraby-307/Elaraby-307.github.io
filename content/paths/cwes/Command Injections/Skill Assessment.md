---
order: 10
---


<span style="color: red; font-weight:bold;">Methodology Steps</span>

1- take your time with the application, it's the most important part, try to understand which service this application serve and which functions it has and check if this app uses out-dated library and if so look up for CVE 

2- We should use each function and try to expect how this function implemented and observe each response 

3- look for all user inputs try to manipulate and see if something unusual happened 


4- if you tried all possible methods to identify bug on all parameters and user inputs and just one parameter left, don't get frustrated perhaps this parameter is your prize so, take a deep breath and try with this param as first one or even better 







We have one question in this section 

![[Pasted image 20261210200722.png]]

We got this when challenge opened

![[Pasted image 20261210200859.png]]

We can authenticate with the provided credentials in section's question <span style="color: red; font-weight:bold;">guest:guest</span>

ok, after we authenticated we got this page


![[Pasted image 20261210225625.png]]



I spent much time testing inputs untill I explored this page

![[Pasted image 20261210231458.png]]

If audit with the output we can think that this function uses <span style="color: red; font-weight:bold;">mv bash command</span> and we have parameters <span style="color: red; font-weight:bold;">to</span> and <span style="color: red; font-weight:bold;">from</span> which made sence.

First I tried to inject injector operator like <span style="color: red; font-weight:bold;">;</span> and got this error

![[Pasted image 20261210231945.png]]

this error message even more wonderful than if it didn't send anything

then I tried this injector operator <span style="color: red; font-weight:bold;">&</span> in it's url-encoded form <span style="color: red; font-weight:bold;">%27</span> and got this response

![[Pasted image 20261210232337.png]]

this message is obvious evidence that <span style="color: red; font-weight:bold;">mv command</span> exists

now we want to use <span style="color: red; font-weight:bold;">cat</span> to get content of <span style="color: red; font-weight:bold;">/flag.txt</span> but there are some blacklisted characters and commands I encountered like [cat    ~     <span style="color: red; font-weight:bold;">c$@at</span>,/   ~<span style="color: red; font-weight:bold;">   ${SHELL:0:1}</span>,   space   ~ <span style="color: red; font-weight:bold;">%09</span>]  so, I used this payload  <span style="color: red; font-weight:bold;">%26ca$@t%09${SHELL:0:1}flag.txt</span> 

this payload can be appended to <span style="color: red; font-weight:bold;">from</span> or <span style="color: red; font-weight:bold;">to</span> parameters

![[Pasted image 20261211001434.png]]

ok, the answer is <span style="color:yellow; font-size:20px;">HTB{c0mm4nd3r_1nj3c70r}</span>

