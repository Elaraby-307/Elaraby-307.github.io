---
order: 4
---

We have one question in this section

![[Pasted image 20261211155204.png]]

ok, since the type of protection is client-side so, I'll edit code from dev tools in chrome browser

![[Pasted image 20261211160210.png]]

this was source code of index page and we discovered that onsubmit attribute's value uses <span style="color: red; font-weight:bold;">validate()</span> function which validates file type so we can delete this function and append <span style="color: red; font-weight:bold;">.php</span> to accept attribute into input type submit.

now, we have ability to upload php files

I'll try to upload <span style="color: red; font-weight:bold;">phpbash.php</span> file

![[Pasted image 20261211170756.png]]

Now, our file seems to be uploaded successfully, we can visit it to ensure it's existence

![[Pasted image 20261211170838.png]]

![[Pasted image 20261211172428.png]]

the answer is: <span style="color:yellow; font-size:20px;">HTB{cl13n7_51d3_v4l1d4710n_w0n7_570p_m3}</span>