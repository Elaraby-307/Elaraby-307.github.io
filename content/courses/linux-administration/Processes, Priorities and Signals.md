---
order: 9
---
Anything does a service is a process or every program you can run creates a process.

![](linux-061.png)

Every process has a priority that determines its order of execution in the **CPU**. There are several approaches used to control process priority, known as **scheduling priorities.**

you can manage or increase each process priority by control on niceness value.

niceness value range depends on your distribution but in general it ranges -20,20

small value means high priority.

  

![](linux-062.png)

![](linux-063.png)

Now, we should know how I can change nice number 🤔

first of all you should know that you can decrease the niceness value only and you must know too, that when the value of niceness increases this means the priority decreased. 

you can make this by **nice** command, but first you should know the niceness value of current processes, you can make it using **ps** command **(process status)**

for practically using look at this 

![](linux-064.png)

notice that’s possible for regular user to decrease niceness value, but it’s not allowed to increase it, and notice that when I decreased niceness value for the shell, automatically all processes running on this bash been assigned to the same priority.

if you used this option with ps command **ps -e** it will show the processes in the entire system not just processes related to you.

you can change niceness value by this **renice** command using **PID** (process id) in this syntax 

**renice** [**niceness value**] **-p PID,** you can use many other options no just **PID,** look at the coming photo

![](linux-065.png)

 

### **signals**

![](linux-066.png)

I think after you read this slide, you’ll ask what’s the difference between **kill** and **terminate,**

kill will stop the process regardless of it’s state, but terminate won’t stop the process if and only if the process state was running.

there’s another command **top,** this command shows some criteria for processes in decreasing order according to **CPU**.

what if I want to search about specific process and verify from it’s state 🤔

![](linux-067.png)

If the response from the commands was the **PID** so the process is running.

We’ve knew two signals before, you can know more by run this command **man s7 signal,**

it’ll give you overview about all signals.

Now, I’ll make some practical examples about how I can make process and run it in background or forground.

![](linux-068.png)

command **sleep** freezes your current workspace (20) means 20 seconds, but you can run it in background instead of waiting for the process till end you can make this using **&** like **sleep 20 &**

after running this process and the response for this command is **PID** and **[1] what you find it beside PID** it’s name is **jobID,** so If you want to know the processes work in the background you can run

**jobs** command, you can send signals by using **kill ,signal and joblD** like **kill -STOP %1 and (%1)** means number of jobID, you can navigate between the processes from background to forground and vice versa by these commands **bg %[nom of jobid]** and **fg** **%[nom of jobid].**

so, look at the previous image again and if you found anything not understandable you can search about it.