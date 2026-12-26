---
order: 3
---
We can start with **ls (list)** command but what it can does 🤔

Do you remember double-clicking that you do to know what is your directory contains?

Yeah, exactly it’s the same role 

but how I can know where I’m exist in the system 🤔

it’s pwd (print working directory) command 

![](linux-007.png)

But for better understanding to know how directories work

![](linux-008.jpg)

please search to know what’s the benefit from each directory

let’s talk about how I can navigate from path to another 

first we should know that we have two types of paths 

                                     **Relative path**                                                                           **absolute path**

it depends on where’s your current location                                  it’s the whole path (doesn’t care about                                            

                                                                                                                                     -your current location)  

         

let’s make directories with **mkdir ( make directory )** command and clarify what’s the difference between two types

![](linux-009.png)

I made two directories and then I want to create another one inside both of them I used absolute directory for first which start with / directory and relative path for the second which depends on where I’m

so. 

     let me clarify more if you still don’t understand (imagine you are in your home and I told you to come in specific location (absolute path) and at another time I told you to go right to reach specific place but perhaps you will come from another street and the place would be on the left so, it depends on your location)

                                                         

                                                                   Creating files

to create files we will use touch command and (relative or absolute path) 

what should I do to navigate from directory to another which it doesn’t exist in relative path 🤔

we can use absolute path or cd .. command to go back one step in tree **(take a look on it again)**

but if I want to back multiple steps I will use cd ../../../ to go back three steps and so on.

![](linux-010.png)

      

Option -R that I use in ls -R  clarifies the tree that explains your directories and files, you can know more just run man ls or for brief run ls —help.

![](linux-011.png)

but it’s too complicated to get absolute path every time there are abbreviations can help you

cd ~ use it to go home directory from any path

cd - use it to go back to previous location it’s not like cd .. (click here to know the difference [cd](https://www.geeksforgeeks.org/cd-command-in-linux-with-examples/) ) 

![](linux-012.png)

                                    hidden files and some options with ls command

I tried to make file and gave it name .file1 but when I ran ls I didn’t see it you know why 🤔

so, because it’s a hidden file ( hidden files must start with dot . ) but how I can see it 

it’s -a option role 

![](linux-013.png)

in mentioned screen I used ls -alF so what each one’s role 

we knew that for displaying hidden files we used -a.

I used **F** to know this name considers file or directory from the slash on the right of name if it’s doesn’t exist thus, it’s file otherwise directory.

and l option to know additional information like permissions (we’ll explain it later) owner and group that file belongs and file or directory size 

first letter in each line it clarifies too files and directories so, the highlighted two files are first one is **soft link** which means it’s shortcut for another file and the second was the hidden file which recently made.

there is another method to merge options we can write ls -a -F -l

                                                                data usage and free space

We want to take a look about free and used space in partitions 

so, I will use command df -h  and this option to give me readable storage for humans like MB, KB …..

df for data free 

![](linux-014.png)

I think you remember that everything in linux it’s a file even directories but directory is special case of file so, what should I do to know the size of directory 

you can use this command ls -hld [name of the directory] and remember what each option can do the first h make the size be readable and l for showing long format permission file ownership and more and d for shows the directory itself (without d option ls will print the content that inside the dir)

![](linux-015.png)

and you can use command du -h to get better understanding about the size of directory or partition and it’s content.

![](linux-016.png)

I want to discuss another thing about files, files’ names shouldn’t exceeded 255 character and there special character you can’t use them to name your file like <, >, ?, ‘, - and file names are case sensitive.

now I want to discuss another thing with you if we have file and it’s content is very large and I wrote 

this command cat [file name] like this  

![](linux-017.png)

this is what happened  and I can’t first lines of content of this file and please don’t say scroll up, remember if it’s completely command line interface you won’t can scroll because it’s not support to scroll. 

this made us to look for another commands to handle these cases you can use more command, this command show a part from file and you can manage quantity you want to show by Enter and show all file from space 

![](linux-018.png)

there’re more commands like head and tail,

head by default shows first ten lines from the content of file and tail the last ten you can manage the number of lines like tail -(specific nom), head -(specific nom).

                                                                   **(File globing)**

Now, there is another topic we should discuss about it **(File globing)** What's the meaning 🤔

Assume I want to get specific file starts with (f) and I don't remember it there any other characters of the name
So, I need to get all files that start with f
It's asterisk **(*)** role

But I think that the file's name consists of 2 characters (I'm not sure) but I still can't remember the second character
It's question mark **(?)** role

In case I remember a specific range that my characters fall within it
It's a square bracket **([])** role
anything in these brackets mean my character is one of them

![](linux-019.png)

                    let’s navigate to another topic **(coping files and directories)**

look at this for better understanding

![](linux-020.png)

                                        

                                         examples on using **cp** command

You can’t copy files on the same directory but you can copy them to another

![](linux-021.png)

You can’t copy directories direct but you can using -r command

![](linux-022.png)

                                                 Now let’s discuss about **mv command**  

mv command used to move files from path to another and also used for move directories without needing to **-r option** 

it can be used too for renaming like **mv old_name new_name**

                                                               

                                                     what about deleting files 🤔

you can use **rm command**

look at this for better understanding

![](linux-023.png)

the difference between **rmdir dir(s)_name** and **rm [-r] dir(s)_name**

first one deletes directories just if they are **empty**

and the second remove directories **directly**  

for more information you can visit any of them to know more about it [**cp](https://www.geeksforgeeks.org/cp-command-linux-examples/), [mv](https://www.geeksforgeeks.org/mv-command-linux-examples/), [rm](https://www.geeksforgeeks.org/rm-command-linux-examples/).**