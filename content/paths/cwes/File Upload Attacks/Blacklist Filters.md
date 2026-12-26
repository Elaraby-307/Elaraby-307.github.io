---
order: 5
---

We have one question in this section

![[Pasted image 20261211202427.png]]

We'll grab upload.php request by burp and send it to intruder to identify allowed file extensions.
we'll use this wordlist [php extentions](https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/Upload%20Insecure%20Files/Extension%20PHP/extensions.lst) 

<span style="color: lightgreen; font-weight:bold;">assume this is our filename: payload.php</span> 
I'll try to upload web shell file contains system code like 

```php
<?php system($_GET['cmd']); ?>
```

then send this req to intruder and set our payload on extension of our web shell file and load word list, after that, start the attack.

you will observe that there are responses with <span style="color: red; font-weight:bold;">uploaded successfully</span> and others <span style="color: red; font-weight:bold;">extension not allowed</span> 

now we can visit files path to view and it is 

```
http://TARGET_IP:PORT/profile_files/payload.php?cmd=cat%20/flag.txt
```

and send this req to intruder and set payload mark on the .php and load our wordlist then, run the attack 

you will find the extension that our target allows and executes it and in our case the extension is <span style="color: red; font-weight:bold;">phar</span>

![[flag_photo.jpg]]


the answer is: <span style="color:yellow; font-size:20px;">HTB{1_c4n_n3v3r_b3_bl4ckl1573d}</span>
