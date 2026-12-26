---
order: 10
---
**Standard input:**

💎 Refers to the data source from which data is input to a command.

💎 Typically the keyboard.

**Standard output:**

 💎 Refer to data destination to which data from the command is written.

 💎 Typically the screen.

Now, I want to make the system give me the output in a file instead of print it on screen, I can make this by typing **[command] > [file_name]** this will make system print output in a file, but every time you will use this exact syntax, system will erase what was in file and print new output, to solve this problem, you should append, you can make this by small modification   **[command] >> [file_name],**

**this what output redirection means.**

for practically using look at these images

![](linux-069.png)

![](linux-070.png)

                       

**let’s navigate to input redirection**

at the first, we should know specific command and it’s **tr** command, if you ran **man tr** you will find brief description that **tr** translate or delete characters, in other words I can exchange specific characters in file by other characters, syntax of this command is **tr  [options]  set1   set2**

for practically using

 look at this

![](linux-071.png)

I think you're wondering why I couldn’t perform output redirection to the same file after using it for input redirection. 🤔

That’s because the output file would end up empty. To understand why, I encourage you to look it up yourself.

**Error redirection**

there’re some commands output mix between valid output and error like permission denied or anything else, so if you want to store errors in a file **(error redirection) you can add this part to your command 2>[file_name]** in other words, if your command was **ls -R /** so you can add **2> pfile**

and final code will be **ls -R / 2>pfile.**

If you want to delete errors directly, there’s a file called null and it’s directory is dev, so you can use this command **ls -R / 2>/dev/null,** all errors will be disappeared.

                                                                 **Pipe**

Now, we’ll discuss the pipe (`|`) command. This command allows the output of one command to be used as the input for another command.

For example:

The command `ls -lR /` lists all files and directories recursively starting from the root (`/`), and it can produce a very long output.

To make it easier to read, you can combine it with the `more` command to display the output one screen at a time using a pipe. The syntax will be:  **ls -lR / | more**

let’s navigate to **tee** command, this command print output on screen and save it in a file

syntax of use this command is **ls -lR / | tee [f_name] | more**