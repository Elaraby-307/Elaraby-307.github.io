---
order: 8
---
You can find out your device name (hostname) by using the `hostname` command. If you want to change it, you can do so with `hostname [desired_name]`, but this will change the hostname temporarily.

If you want to change it permanent you should modify it on the configuration file **/etc/hosts**

What about network interfaces ?

Look at this

![](linux-059.png)

Now, let’s navigate to the topic of **initialization files**.

These are files that the system runs when a user logs in. They may contain commands, environment variable settings, aliases, and more. The system uses these files to **set up the user’s shell environment**.

There are **three types of initialization files**:

---

- **Global initialization files**
    
    These are system-wide files that only the **root user can modify**, such as `/etc/profile`.
    

---

- **User initialization files**
    
    These are hidden files in the user's home directory, created to customize and set up the user’s environment. Examples include:
    
    - `~/.profile`
    - `~/.bash_profile`
    - `~/.bash_login`
    
    > 🔹 Note: ~/.profile is used when starting a graphical (GUI) session, while the others are used in command-line (CLI) login shells.
    > 

---

- **Setup files**
    
    These include files like `~/.bashrc`. This file is executed every time a new **interactive shell** is opened, including when launching a terminal in a graphical environment.
    
                                                    **Environment Variables**
    
    There are predefined variables in linux like **$SHELL**, **$PATH, $HOME …..,** notice the dollar sign before the variable and capital letters **(case sensitive)** 
    
    there’s **echo** command which uses to print you want, you can alter on any variable but be careful because if you changed anything without full awareness of the consequences of change, problems can occur.
    
    Now, we want to discuss about **$PATH** variable this contains a lot of paths which must be common for the environment to implement specific commands for example,
    
    **command ls**, this command to be implemented, the path of it’s file in device should be exist in environment variables 
    
    for practical using
    
    ![](linux-060.png)
    

If you download new application and this application exist in a path not defined in environment variables so, you must add the file’s path of your application through this manner 

**PATH = $PATH : (new path)**

Do you know that you can change prompt string from kali@kali to anything you want ?

you can do this through this command **export PS1=“wanted name”** 

**Note !**

Anything I’ve changed it was temporarily, to make it permanent you must alter on **.[you shell]rc** file via run this command **vi .zshrc** and add at the end **export PS1=”wanted name”.**

You can learn more about environment variables that have assigned values to better understand this information. For example, if you don’t have a printer, you won’t see a related environment variable. You can view the current environment variables by running the `env` command. If you want to see all possible environment variables, including those without values, refer to the manual page of your shell by running `man [your shell name]`

                                                                       **aliases command**

If you frequently run a long or repetitive command in the terminal, you can simplify it by creating an **alias** — a short abbreviation for the original command.

For example, if you often use the `clear` command, you can create a shorter alias like this:

**alias c=’clear’** 

don’t forget to always use single or double quotes around the original command, especially if it contains spaces (e.g., for options or arguments).

**Note!**

Aliases created using this syntax are

**temporary**— they only last for the current terminal session.

If you want to make an alias

**permanent**

, you need to add it to your shell’s configuration file (e.g., .bashrc, .zshrc, etc.), then save the file. After that, the alias will persist across all future sessions.

If you want to remove it, if it’s permanent you should remove it from the **configuration file** and it’s temporary you can run this command **unalias [alias_name].**