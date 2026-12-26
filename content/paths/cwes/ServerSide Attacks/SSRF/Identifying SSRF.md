
We have one question here

![[Pasted image 20261219152007.png]]

Let's open our target and test each button to collect requests, then we have this post request that accepts url to check if the appointment is available or not 

![[Pasted image 20261220181837.png]]

I'll try to make simple server on my host and substitute my server link with data server parameter value.

![[Pasted image 20261220182142.png]]

received connection successfully.

Now, I'll try to make the server send req to it self to get it's local files 

![[Pasted image 20261220182656.png]]


ok, what about path traversal to get system files

![[Pasted image 20261220182827.png]]

path traversal not exist, so I need to change schema to <span style="color: red; font-weight:bold;">file</span> and test 

![[Pasted image 20261220182400.png]]

It worked successfully.

I don't know flag file name but I will try most common one <span style="color: red; font-weight:bold;">flag.txt</span> in root directory

![[Pasted image 20261220182418.png]]

the answer is: <span style="color:yellow; font-size:20px;">HTB{911fc5badf7d65aed95380d536c270f8}</span> 

<span style="color:pink; font-size:20px;">Note: there was another technique to get the flag using port enumeration</span> 

