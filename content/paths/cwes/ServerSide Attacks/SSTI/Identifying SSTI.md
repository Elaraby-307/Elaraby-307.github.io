
We have one question here 

![[Pasted image 20261223155909.png]]

this what we have when challenge opened

![[Pasted image 20261223160322.png]]

we have one input here that takes our value and render it in this from

![[Pasted image 20261223160430.png]]

I will try to use suspicious characters to detect <span style="color: red; font-weight:bold;">SSTI Vulnerability</span> like that one exist in the section

```
${{<%[%'"}}%\.
```

but got this result

![[Pasted image 20261223161137.png]]

server internal error, so there is something suspicious here.


let's try our payloads according to this image

![[Pasted image 20261223161545.png]]


![[Pasted image 20261223161611.png]]

first try failed, so go with red arrow

![[Pasted image 20261223161655.png]]

this payload worked successfully <span style="color: red; font-weight:bold;">{{4*4}}</span>

let's go with the final test

![[Pasted image 20261223161804.png]]

with this result according to what we taught in the section, the template engine seems to be 
the answer is: <span style="color:yellow; font-size:20px;">Twig</span> 