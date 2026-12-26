---
order: 4
---
(Writing on files and dealing with editors)

In this lesson we will focus on **VI editor,** for better understanding look at these insightful screens

![](linux-024.png)

Make sure that you have really noticed the difference between vi and **vim** **which we will use**

![](linux-025.png)

there is another editor called <u>**gedit**</u> but it’s graphical editor like any editors you have used before, but we won’t focus on it.

![](linux-026.png)

let’s start learn about VI fundamentals, 

In usual when you want to copy or paste you do **CTRL +C** or **+V**, but in VI you don’t need CTRL button.

-but what should I do If I want to copy something ?

—yeah, you can click c

-okay, but If I want to write c, How I can do that without coping ?

—Now, we must discuss about VI three basics modes

                                                                        **VI Three Basic Modes**

1- **Command mode**

it’s a default mode, from his name you can understand that in it you can write commands **paste, copy, delete……**

                                                       for better understanding look at this

![](linux-027.png)

2- **Edit mode - Insert mode**

you can text you want in the file

                                                       

![](linux-028.png)

3- **Last line mode**

when you get into this mode, the cursor automatically down to last line and you can write commands to **save, save and exit, search about specific word** and more.

![](linux-029.png)

Now, we want to use VI, by VI you can open exist file or if the files doesn’t exist it will be created, so I want to see when what’s happening when I visit exist file not empty, I will use file passwd which exist in etc directory and run this command **vi etc\passwd** **relative path.**

![](linux-030.png)

for exit you can print :q  

let’s try to vi [file doesn’t exist]

![](linux-031.png)

The presence of the word [New] next to the file name indicates that the file doesn't exist yet and has just been created.

ok, but I want to write something in the file but I can’t see what I’m typing, don’t forget that by default we in the **command mode** so that there’s nothing appears, to enable typing you need to navigate to **insert mode**, but why?

you can type **i** and type anything you want.

![](linux-032.png)

what should you do if you made mistakes like bst instead of best in the previous screen, simply you should back to command mode from **ESC button** then, assumed we use **VI** not **VIM** and I hope you can remember that in **VIM there are no arrows or mouse supported, b**ut there are four alternative keys that can be used instead of the arrow keys**.**

h  ⬅️ to go left 

l   ➡️ to go right

j   ⬇️ to go down

k  ⬆️ to go up

![](linux-033.png)

now, we want to save what we wrote so we navigate to last line mode by pressing : **and w for write to save and q for quit to exit** **:wq**  

and then check if the file kept the content or not 

![](linux-034.png)

the content kept successfully.

               To know more about VI Commands visit this [**link](https://www.geeksforgeeks.org/linux-unix/basic-vi-commands/),**

         ****or watch this **[video](https://youtu.be/-_DvfdgR-LA),**

  ** [](https://youtu.be/-_DvfdgR-LA)**and also you can visit this to learn more about **[vim](https://vimschool.netlify.app/introduction/vimtutor/).**

###