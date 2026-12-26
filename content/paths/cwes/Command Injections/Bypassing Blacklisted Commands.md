---
order: 8
---

We have one question in this section 

![[Pasted image 20261208164700.png]]

We should get the content of flag.txt file exists in <span style="color: red; font-weight:bold;">/home/1nj3c70r</span>, I will use this payload as first try <span style="color: red; font-weight:bold;">127.0.0.1%0amore${IFS}/home/1nj3c70r/flag.txt</span> 

I got invalid input response due to <span style="color: red; font-weight:bold;">/</span>, ok we'll substitute it with <span style="color: red; font-weight:bold;">${SHELL:0:1}</span> but got 

![[Pasted image 20261208173725.png]]

ok, now the problem in command we use, I tried to use [cat - more - head - tail] none of them worked since the server is linux I used characters should be ignored by bash shell and there are <span style="color: red; font-weight:bold;">/,$@</span> and I'll use <span style="color: red; font-weight:bold;">$@</span>, the final payload is : <span style="color: red; font-weight:bold;">127.0.0.1%0ata$@i$@l${IFS}${SHELL:0:1}home${SHELL:0:1}1nj3c70r${SHELL:0:1}flag.txt</span> 

![[Pasted image 20261208174542.png]]

ok, the answer is <span style="color:yellow; font-size:20px;">HTB{b451c_f1l73r5_w0n7_570p_m3}</span>

