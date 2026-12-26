---
order: 12
---
We’ll start this lesson by discussing **standard hard disk partitions**. A disk can be divided into up to **four primary partitions**. One of these can be designated as an **extended partition**, which acts as a container for multiple **logical partitions**.

But what’s the difference between a **logical** and a **primary** partition? 🤔

Some operating systems, such as **Windows** and **UNIX**, can only boot from a **primary partition**, while **Linux** can run on either a primary or a logical partition.

Every file within a partition is associated with a unique number called an **inode**. Each partition maintains its own **inode table**, meaning the same inode number can exist in different partitions without conflict.

Each entry in the inode table stores information such as the details shown in this image.

![](linux-073.png)

If you look closely, you’ll notice there’s **no file name stored in the inode**. That’s right — instead of a file’s name, each file within a partition is identified by a **unique inode number**.

So, how do we find the file’s name? 🤔

The file name is actually stored in its **parent directory**, not in the inode itself.

To see the inode number of files, you can use the command:

```bash
bash
CopyEdit
ls -i

```

Now, consider this question:

If I copy a file into `new_file`, will both files have the same inode? 🤔

**Absolutely not.** The `cp` command always creates a **new file with a new inode**.

But what happens if we replace `cp` with `mv`? 🤔

- If both the source and destination are on the **same partition**, the inode number will **stay the same**.
- If they are on **different partitions**, the inode will **change**, because the file is actually recreated on the new partition.

**Soft links** 

soft link is exact as same as **short cut in windows** and it has another name is **symbolic link.**

soft link is a new entry in Inode table in parent directory and it contains the real path of the file which we made soft link to it.

to make soft link you can run this command **ln -s [original_file] [new_file_path]**

                              

       focus on each line in this image 

![](linux-074.png)

                       

Any command I run on a soft link will be executed on the original file, except for `rm`. If I remove the soft link, only the link itself is deleted, not the original file. If I remove the original file, the soft link will still exist, but it will no longer work — it will become an **(orphaned file)**.

                   to know the most disadvantages with soft links look at this screen

![](linux-075.png)

now, I want to use links but this Inodes problem prevent me from making many links, so let’s navigate to hard link.

**hard links**

Each hard_link file is assigned the same Inode value as the original value, indicating that they point to the same physical location on the disk.

to make hard link file you can run **ln [original_file] [new_file_path]**, now you’ve made two files Pointing to the same data, removing any one won’t affect on the other.

for practically using look at this and

notice there were 2 links pointing to 

same data with the same Inode, it’s 

an evidence on there’s hard link to a 

file and after removing original file,

hard link still work like original file but,

soft link became orphaned.

![](linux-076.png)

Every directory starts with 2 hard links:

1. Its own name, which you can access from its parent directory.
2. The hidden `"."` entry inside the directory itself, which refers to the directory’s own inode.

For each subdirectory you create inside a directory, the parent’s hard link count increases by 1 because the subdirectory’s `".."` entry points back to the parent.

**Searching about files with locate**

**locate** command searches through a prebuilt database containing the contents of your filesystem at the time the database was last updated.

the locate database is built by using the **updatedp** command.

the command syntax is **locate [file_name]**

The main advantage of this command is that it retrieves information very quickly. Its drawback is that the database must be updated continuously — a task handled by the root user. This means you can create a file and still not find it using `locate` until the database is updated.

**Searching about files with find**

find command you can use it to search about file using many options like size, owner, group ….etc.

look at this image to know more about options

 

![](linux-077.png)

run man find to know more

if there’s disadvantage to this command, it’s quite slow.