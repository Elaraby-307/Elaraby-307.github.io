---
order: 11
---
### **`wc` command (word count)**

The `wc` command returns **three numbers** as output:

- The **first number** is the number of **lines** in the file.
- The **second number** is the number of **words**.
- The **third number** is the number of **characters**.

✅ **Syntax:**

```bash

wc [file_name]

```

### **`diff` command**

The `diff` command compares two files and shows the differences between them.

✅ **Syntax:**

```bash

diff file1 file2

```

This command tells you **what changes need to be made to `file1` to make it identical to `file2`.**

                                                       

                                                         for practically using look at this screen

![](linux-072.png)

**cut** command is much useful command, in such file like **/etc/passwd,** if you forget the syntax of each line in this file don’t worry I will remind you 

                                              **john:x:1001:1001:John Doe:/home/john:/bin/bash**

but what should I do if I don’t want all fields, it’s possible to choose specific fields 🤔

Yeah, it’s possible and it’s the syntax

                                           cut -f[nom_of_fields] -d[separate symbol] [file_name] 

for example: 

                                                     **cut -f1,6 -d: /etc/passwd** 

it will output **login user**, **home directory**

**grep** command, you can search for a specific word or pattern in a particular file and it’s syntax is 

**grep [option] pattern [file_name]** 

you search to discover it’s important options or just run **man grep**

                                     

The `**sort**` command, as the name suggests, is used to sort lines in a text file. For example, if we want to sort the `/etc/passwd` file based on the **fourth field** (which represents the **group ID**), we might try a command like:

```bash

sort -t4 /etc/passwd

```

However, this is incorrect because `-t4` is not a valid option. We also need to specify the field separator and the field number correctly.

Since `/etc/passwd` uses a colon (`:`) as a field separator, a more correct command would be:

```bash

sort -t: -k4 /etc/passwd

```

This sorts by the fourth field, treating it as text. But because we are dealing with **numeric values** (group IDs), we should use numeric sorting with the `-n` option.

✅ The **most correct version** of the command is:

```bash

sort -t: -k4 -n /etc/passwd

```

### 🔔 **Note:**

The default field separator in `sort` is **whitespace** (spaces or tabs), so when working with colon-separated files like `/etc/passwd`, you must explicitly set the separator using `-t:`.