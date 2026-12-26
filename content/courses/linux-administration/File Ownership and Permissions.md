---
order: 6
---
![](linux-051.png)

to change user or group ownership,

 you can use **chown** command,

 for better understanding look at this

![](linux-052.png)

We should revise basic permissions for any file or directory

1. **BASIC PERMISSIONS (rwx):**
- r (read) = 4
- w (write) = 2
- x (execute) = 1

Examples:

- 7 = rwx
- 6 = rw-
- 5 = r-x
- 0 = ---

Structure:  [User][Group][Others]
Octal:        7      5      5   → rwxr-xr-x

1. **SETUID / SETGID / STICKY BIT:**

Special Permissions (1st digit):

- 4 = Set UID (SUID)
- 2 = Set GID (SGID)
- 1 = Sticky Bit

Examples:

- 4755 → SUID + rwsr-xr-x
- 2755 → SGID + rwxr-sr-x
- 1755 → Sticky + rwxr-xr-t
- 777 → All permissions for everyone (not secure)

to know more about special permissions look at the coming tables

| Special Permission | On **File** | On **Directory** |
| --- | --- | --- |
| **SUID** | ✅ When executed, the file runs with the **owner’s privileges** (usually root) | 🚫 No effect — **SUID has no impact on directories** |
| **SGID** | ✅ When executed, the file runs with the **group's privileges** | ✅ New files created inside the directory inherit the **directory’s group** |
| **Sticky Bit** | 🚫 No meaningful effect on regular files | ✅ Prevents users from deleting or renaming files **they don’t own** inside the directory |

Practical examples 

| Permission | File Example | Directory Example |
| --- | --- | --- |
| **SUID** | `passwd` → a regular user can change their password as if they were root | 🚫 Not used on directories |
| **SGID** | A program runs with the group permissions it belongs to | A team-shared folder: all files get the same group |
| **Sticky Bit** | 🚫 Useless on regular files | `/tmp` → anyone can write, but only the owner can delete their files |

to control on permissions of each file you can use **chmod** and it’s syntax is

**chmod SYNTAX:**

chmod [permissions] [filename]

Examples:

- chmod 755 file.txt → rwxr-xr-x
- chmod 4755 [script.sh](http://script.sh/) → SUID + rwxr-xr-x
- chmod 2775 folder → SGID on directory
- chmod 1777 /tmp/shared → Sticky bit on shared folder

To remove:

- chmod u-s file → Remove SUID
- chmod g-s file → Remove SGID
- chmod -t folder → Remove Sticky Bit

Now, we’ve two approaches to represent permissions and they are

 **Symbolic mode**                                                                                                                      **Octal mode**

![](linux-053.png)

![](linux-054.png)

                         

             for practical examples 

![](linux-055.png)

but what are the default permissions when I create file or directory for the first time 🤔

You can check the default permission mask using the command `**umask**`. This command returns a value — for example:

**022** — This means:

- **User (owner)**: no permissions are masked → full permissions allowed (read and write). (files)
- **Group**: **write** permission is masked → only **read** is allowed. **(files)**
- **Others**: **write** permission is masked → only **read** is allowed. (files)

so, with files permissions will be **644** and with directories permissions will be **755.**

**NOTE!**

By default, **new files do not get execute permission**, even if the `umask` allows it. That's because the system does **not** assign execute permission to regular files unless explicitly specified.

However, for **directories**, execute permission *can* be assigned by default if the `umask` allows it, because execute permission on a directory is required to enter/access it.

###