---
order: 5
---
the server which we work on it, it’s considered a multi users environment, but what’s this mean 🤔

there are many users other than you so, we should cluster or group them according to a specific criteria.

and there’re three permissions for each user: read, write, excute, you will them as rwx. 

any file should be had permissions to three types of users: **file’s** **owner user, group users, other users.**

**look at this image**  

![](linux-035.png)

I hope that you didn’t forget what are configuration files, but don’t worry let’s discuss about it,

we’ve dealt with **/etc/passwd** file before, this file contains information about users.

look at this image 

![](linux-036.png)

there’re some fields characters I should interpret like **password** **x** it’s a placeholder for encrypted password because this file is accessible to all users so it’s encrypted and exist in a file accessible to root only,

 and for **Groupid** it’s possible that one user can be exist into multiple groups but there’s primary group for each user this groupid that you’ll find in groupid place,

for **[User shell]** any user can use any shell, but there’s default shell that you’ll find in this place. 

                                                                         **/etc/shadow**

I think that you can remember that the encrypted password exist in a file accessible by the root 

it’s a turn to discuss this file **/etc/shadow.**

![](linux-037.png)

shadow is a file which contains the password information for the system's accounts and optional aging information.

This file must not be readable by regular users if password security is to be maintained,
each line of this file contains 9 fields, separated by colons (“:”), in the following order

**john:$6$uU9LjM1z$g83bQzZyYxeC0rFutYYEVNaKX6K89K4J0GakNQnGUnHcP89kFbfwh5vlvn6UybA6N/7NlWYljyFcXWGa0Cp5P1:19000:0:99999:7: : :**

**login name**
       It must be a valid account name, which exist on the system.

**Encrypted password**
       This field may be empty, in which case no passwords are required to authenticate as the                  specified login name. However, some applications which read the /etc/shadow file may                    decide not to permit any access at all if the password field is empty.
       

       A password field which starts with an exclamation mark means that the password is locked.            The remaining characters on the line represent the password field before the password was            locked.

       Refer to crypt(3) for details on how this string is interpreted.

       If the password field contains some string that is not a valid result of crypt(3), for instance ! or        *, the user will not be able to use a unix password to log in (but the user may log in the                      system by other means).

   **Date of last password change**
         The date of the last password change, expressed as the number of days since Jan 1, 1970                  00:00 UTC.

         The value 0 has a special meaning, which is that the user should change her password the                next time she will log in the system.

         An empty field means that password aging features are disabled.

   **Minimum password age**
         The minimum password age is the number of days the user will have to wait before she will             be allowed to change her password again.
         An empty field and value 0 mean that there is no minimum password age.

   **Maximum password age**
        The maximum password age is the number of days after which the user will have to change              her password.

         After this number of days is elapsed, the password may still be valid. The user should be                    asked to change her password the next time she will log in.

         An empty field means that there are no maximum password age, no password warning                      period, and no password inactivity period (see below).

          If the maximum password age is lower than the minimum password age, the user cannot                 change her password.

    **password warning period**
          The number of days before a password is going to expire (see the maximum password age               above) during which the user should be warned.

           An empty field and value 0 mean that there are no password warning period.

   **password inactivity period**
        The number of days after a password has expired (see the maximum password age above)               during which the password should still be accepted (and the user should update her                         password during the next login).

        After expiration of the password and this expiration period is elapsed, no login is possible for         the user. The user should contact her administrator.

        An empty field means that there are no enforcement of an inactivity period.

    **Account expiration date**
         The date of expiration of the account, expressed as the number of days since Jan 1, 1970                  00:00 UTC.

       Note that an account expiration differs from a password expiration. In case of an account                expiration, the user shall not be allowed to login. In case of a password expiration, the user is          not allowed to login using her password.

       An empty field means that the account will never expire.

    **Reserved field**
        This field is reserved for future use.

How do I extract these fields from a row in the **/etc/shadow** file? 

See the explanation on the line that I wrote above. 

**john:$6$uU9LjM1z$g83bQzZyYxeC0rFutYYEVNaKX6K89K4J0GakNQnGUnHcP89kFbfwh5vlvn6UybA6N/7NlWYljyFcXWGa0Cp5P1:19000:0:99999:7: : :**

- **`john`** – Username.
- **`$6$uU9LjM1z$...`** – Encrypted password.
    - `$6$` indicates SHA-512 hashing algorithm.
    - The rest is the salt and the hashed password.
- **`19000`** – The number of days since Jan 1, 1970, that the password was last changed.
- **`0`** – Minimum number of days required between password changes (0 means any time).
- **`99999`** – Maximum number of days the password is valid.
- **`7`** – Number of days before the password expires that the user is warned.
- **Empty** – Password expiration (disabled here).
- **Empty** – Account inactive period after password expiration (disabled here).
- **Empty** – Account expiration date (disabled here).

Now, we’ll navigate to discuss **/etc/group** file

this file contains some information about each group, the syntax of any line in this file 

                             **group_name : password_placeholder : group_ID : user_list**

and like users, password_placeholder exists in secure file accessible by root this file called **/etc/gshadow** 

the syntax of each line in gshadow is similar to syntax of lines in group file, the only difference is there’s **encrypted password** instead of **x** (password placeholder) it’s might be empty this means there’s no password for this group.

                                                 <u>**Creating users and groups**</u>

Now, we’ve finished most properties of users and groups files so, let’s navigate to know how I can create users or groups 🤔

As you know no one can create user or group expect the root or someone has the root’s privilege, so how I can do this ???????

it’s **sudo** command role which means (super user do) this means implement this command as if the root that was requested.

**useradd** is the command which you should use to create new user.

to know more about this command look at this 

![](linux-038.png)

for practically using look at this 

![](linux-039.png)

you should know that If you don’t decide specific group for the user then system will create default one with group name like user name and each term’s value it’s a default value, but what should I do to make my customizations 🤔

look at this 

![](linux-040.png)

-u option assigns userid for the target user 

-g option assigns group for the target user

-c option assigns comment for the target user

-m option this makes home directory if isn’t exist for the target user

-d option this makes the absolute path for the target user

-s option assigns the default shell for the target user 

**what about passwords, how I can set password and navigate between users….** 🤔

you can set password for a user by using **passwd** command and switch users accounts by  

**su** (switch user) command.

look at this 

![](linux-041.png)

If you tried to type password and nothing appeared on screen don’t worry your keyboard is okay 😂

For security reasons, nothing appears on the screen, but what you typed was recorded successfully.

                                                               **modifying user information**

to modify any user information I should use **usermod** command, all options that exist in **useradd**, exist too in **usermod,** so if I want to modify user group, if I used **-g** as option that means I will modify on primary group, so to modify on secondary group use **-G,** but **-G** means that you want to remove all secondary groups and assign the user to only secondary group, but if you want to add secondary group without removing and groups you can use **-aG**

look at this 

I used -G only because 

there wasn’t any previous 

secondary groups.

![](linux-042.png)

to remove specific user, you can use **userdel** command but it will remove the user only or home directory belongs to user too ? 

It depends on how you wrote the command. If you want to delete the user's home directory as well, use:

**`userdel -r [username]`**

Otherwise, omit the `-r` option.

Now, focus with me: if you removed the user along with their home directory, there might still be other files on the system that were owned by that user. These files are known as **orphaned files**.

to change any parameter is users’ prameters, you can use these options as well as **-i** to change the time before transforming user’s account to inactive account  

![](linux-043.png)

                                                                    **discussion about passwords**

there are some restrictions that any **regular user** must follow it

![](linux-044.png)

but if you’re the root or user has **sudo** privilege then nothing can restrict you.

                                                                 **Creating groups**

It’s recommended while making groups or users it to make their names small letters.

![](linux-045.png)

 

I used **groupmod** command to modify what I want in group’s parameters.

to assign a group as secondary group for a user, you can use **usermod -aG** command

![](linux-046.png)

**keep attention !**

Don’t forget that, system makes primary group automatically for the new created user with the same name as the user if you didn’t assign one already, and keep in your mind that it’s not allowed to remove group while it’s considered primary group for a user, otherwise you can.

![](linux-047.png)

for more managing groups look at this 

![](linux-048.png)

In case of I want to change group ownership of the file that I’m the owner of it,

there’s **chgrp** command, another approach is to temporarily change my primary group, then create the file I want. This way, the file’s group will be set to my temporary primary group by **newgrp** command.

                For practical using

                 with chgrp command 

![](linux-049.png)

                 

                 For practical using

                 with newgrp command 

**Note:**

 If you want to back to your original primary group, run **exit** command

![](linux-050.png)

### 

###