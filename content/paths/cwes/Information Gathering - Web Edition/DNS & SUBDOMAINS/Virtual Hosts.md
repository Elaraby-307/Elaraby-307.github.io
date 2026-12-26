---
order: 8
---

Let's get straight to the point—we have five questions.

![[info-021.png]]

I'll use gobuster tool you can install it from <a href="https://github.com/Oj/gobuster">Here</a>, and for the wordlist I'll use subdomains-top1million-110000.txt you can find it in SecLists which you can install from <a href="https://github.com/danielmiessler/seclists">Here</a>, so I used this command to get vhosts

![[info-022.png]]


but as shown above there are no DNS records for inlanefreight.htb, so we must add it in out /etc/hosts file.

after we put it in our file I used the same command again and got:

![[info-023.png]]


the answer is: <span style="color: yellow; font-size: 20px;">web17611.inlanefreight.htb</span>




![[info-024.png]]

The same output that shown above reveals the answer: <span style="color: yellow; font-size: 20px;">vm5.inlanefreight.htb</span>


![[info-025.png]]

The same output that shown above reveals the answer: <span style="color: yellow; font-size: 20px;">browse.inlanefreight.htb</span>

![[info-026.png]]

The same output that shown above reveals the answer: <span style="color: yellow; font-size: 20px;">admin.inlanefreight.htb</span>


![[info-027.png]]

The same output that shown above reveals the answer: <span style="color: yellow; font-size: 20px;">vm5.inlanefreight.htb</span>
