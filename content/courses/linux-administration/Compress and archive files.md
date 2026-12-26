---
order: 13
---
Introduction to archiving 

what’s the meaning of archiving 🤔

**Archiving** is the process of **collecting and storing files or directories** in a single place.

you can make archive using **tar** command  

read this screen carefully 

and search for tape to get 

full information about it

![](linux-078.png)

I hope you could noticed word function, isn’t called options 🤔

word option mean that you can put it or not it’s optional but function it’s obligate to put it.

for practically using look at this and 

try to implement each command with

your own and pay attention to 

-C option and note that I can use 

-or not in functions.

![](linux-079.png)

**Compressing files**

there’re many commands for compressing one of them is **compress** command and it’s syntax is **compress [-v] file_name**

and it’s possible to read compressed file without uncompressing using **zcat [file_name].**

you can make uncompressing using this command **uncompress  [file_name]**

there’s another command **gzip** this command compresses files without archiving this means

![](linux-080.png)

to make uncompressing you can use **gunzip [file_name].**

the last command to compress files is **zip** this command make compressing and archiving for the files and you can’t read any **file.zip** because of archiving.

to make uncompress use **unzip** and to know the type of files in archiving file the command is

**unzip -l [file.zip]**

**Note !**

when you use any command of these, the exist file will be removed and the output file will replace it.