---
title: Your password, or none
description: Change your password, act on a leaked one, or remove it and sign in with passkeys only.
sidebar:
  order: 2
---

Change your password on the **Security & Sign-In** page, or remove it once
a passkey signs you in. To reach the page, select **How You Sign In** on
your home page.

## Change your password

:::caution[It signs out your other devices]
A new password signs out every app and every other browser. Mail apps that
use your own password stop getting mail until you type the new one there. Do
it when you have your phone and computer with you. Mail apps with an
[app password](../email/app-passwords.md) keep working.
:::

1. In the **Password** row, select **Change**.
2. [Confirm it's you](../getting-started/sign-in.md#confirm-its-you).
3. Type the new password in **New Password** and again in **Confirm New
   Password**.
4. Select **Update Password**.

The sign-in portal refuses a password that is in a public list of leaked
passwords. Choose another one.

To give a mail app the new password, wait for the app to ask, or open the
account in the app's settings, and type it there. An app that has no box for
it must be [set up again](../email/set-up-a-mail-app.md). If the app keeps
asking, and refuses the new password although it works on the sign-in
portal, your administrator may not let mail apps use your own password:
give the app an [app password](../email/app-passwords.md#make-an-app-password)
instead.

You get an email in your mailbox each time your password changes: if
you did not change it, tell your administrator at once.

A **System generated** mark in the **Password** row means the password was
made for you, not chosen by you. Change it if anyone else may have seen
it.

:::danger[A leaked password]
When your home page says **Your password is in a list of leaked
passwords**, anyone with that list can try your password. Change it now,
everywhere you used it.
:::

## Go passwordless

With a [passkey](passkeys.md), you do not need a password at all, and a
password you do not have cannot be guessed, stolen or leaked. Once you
have a passkey, the **Security & Sign-In** page offers **Go Passwordless**
under **Improving Security**. It is **Remove Your Password** when only your
mail apps still use the password. Once a passkey has signed you in, your
home page suggests it too.

1. Select **Go Passwordless** or **Remove Your Password**.
2. Read the page. **Still Using Your Password** lists the mail apps that
   signed in with your password lately.
3. If the page shows **No Backup Passkey**, your only passkey cannot leave
   its device. Select **Add a Backup Security Key** first.
4. Select **Continue With a Passkey**, and confirm with a passkey.
5. If the page asks, check that you know these apps stop working.
6. Select **Remove My Password**.

Afterwards, set your mail apps up again so they sign in through the
browser, or give each one an
[app password](../email/app-passwords.md). See
[Set up a mail app](../email/set-up-a-mail-app.md).

**Not Now** stops the sign-in portal from suggesting this on your home
page and your **Passkeys** page. **Go Passwordless** stays on the
**Security & Sign-In** page.

:::danger[Keep more than one passkey]
Without a password, your passkeys are your only way in. If you lose them
all, you cannot sign in until your administrator sends you a new
[setup link](../getting-started/use-your-setup-link.md). A passkey kept
by Apple, Google or a password manager comes back on a new phone with that
account. A passkey that stays on one device does not: add a second passkey
on another device, or a security key, before you remove your password.
:::

## Set a password again

1. On the **Security & Sign-In** page, under **Other Options**, select
   **Set a Password**.
2. Confirm it's you with a passkey.
3. Type the password twice, and select **Set Password**.

Your passkeys keep working. Depending on your administrator's settings,
the page says whether the password signs you in, works only in mail apps,
or both.
