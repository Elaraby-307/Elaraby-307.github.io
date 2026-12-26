---
order: 1
title: Methodology
---

First thing we should understand each function in application, from our understanding we can expect that this function execute os-command and from the output we can expect that the command application uses is one among group of commands and according to this we'll input our payload


### payload steps

We can use function's expected input or just use <span style="color: red; font-weight:bold;">|| (this will show the second command output if only first failed)</span>, this depends on injection operator used 

after each character we inject we should send the request to know if there are blacklisted characters, If we found any blacklisted chars we can look for bypass techniques on [payloadallthings](https://github.com/swisskyrepo/PayloadsAllTheThings/tree/master/Command%20Injection) 

---
---

so, we can conclude that Command-Injection consists of two or three parts 
<span style="color:lightgreen;">optional</span> function's expected input -     <span style="color:skyblue;">injection operator</span>  -  <span style="color:pink;">command injection</span> 