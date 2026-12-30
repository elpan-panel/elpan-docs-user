---
title: When an app sent you to the sign-in page
description: Why an app opened a sign-in page at another address, which address to type there, how to tell that the page is real, and what to do when the app still does not let you in.
sidebar:
  order: 4
---

You opened an app, such as a course site or a tool at work, and it sent you
to a sign-in page at another address. That page is the sign-in portal of
whoever gave you your address. These pages call them **your
administrator**: the IT person at work, the organizer of your course, or
whoever told you to use the app. You sign in there once, and the app never
sees your password.

## Is the page real?

Look at the address in your browser before you type a password. The part
before the first single `/` must end with the domain of your address. For
`alice@tambora-supply.test`, that is
`https://accounts.tambora-supply.test/`, unless your administrator chose
another address. It is the same address that your
[setup link](use-your-setup-link.md) opened.

`https://accounts.tambora-supply.test.example.com/` is not it: that address
ends with `example.com`.

If the address does not end with your domain, and your administrator did
not give you that address, do not type your password. Close the page and
ask your administrator. A logo or a name on the page proves nothing: a fake
page can copy them.

:::tip[A passkey checks the address for you]
A [passkey](../sign-in-and-security/passkeys.md) works only on the real
sign-in portal. If yours is not offered on a page where you always use it,
check the address again.
:::

## Which address to type

In **Username**, type the full address your administrator gave you, such as
`alice@tambora-supply.test`, even if you never read mail there. Your personal
address, for example at Gmail or Outlook.com, does not work here, and
neither does its password. You can't sign in with a Google, Apple or
Microsoft account either. To have no password to remember, use a
[passkey](../sign-in-and-security/passkeys.md).

If you never set a password or a passkey for that address, you need a
[setup link](use-your-setup-link.md). Ask your administrator for one.

Then follow [Sign in](sign-in.md). You come back to the app when you are
done. The first time, the sign-in portal may ask
[what the app may do](../apps/sign-in-to-apps.md#choose-what-the-app-may-do).

## When you still can't use the app

First find out who refused you:

- **The sign-in page refuses you.** The problem is your sign-in. See
  [When you can't sign in](../sign-in-and-security/cant-sign-in.md).
- **You signed in, and the app says that you have no access.** Your sign-in
  works. The app decides who may use it, so ask whoever runs the app: your
  teacher, your manager, or the app's own support. Tell them which address
  you signed in with.
- **You signed in with the wrong address.** Open the sign-in portal,
  select **Sign out**, then open the app again and sign in with the right
  one.
- **The app says that it could not sign you in.** It may need a stronger
  sign-in than you have. See
  [When an app asks for a stronger sign-in](../apps/stronger-sign-in.md#if-the-app-refuses-you-without-asking).

If you saved the sign-in page as a bookmark, bookmark the app instead, and
start from there.

## Messages about your sign-in

When your password changes or a passkey is added, the sign-in portal
sends a message to the mailbox of this address, not to your personal
address. If you never open that mailbox, you miss the warning that someone
else changed your sign-in.

To see these messages, select **Open Webmail** on the home page of the
sign-in portal now and then. Or, in webmail,
[forward a copy](../email/filters-vacation-and-forwarding.md#forward-your-mail-to-another-address)
to an address you do read.

## On a computer that is not yours

Signing out of the app may leave you signed in to the sign-in portal, and
the next person could open the app as you. When you finish, open the
sign-in portal and select **Sign out** there, then close the browser. See
[Stay signed in, and sign out](sign-in.md#stay-signed-in-and-sign-out).

:::note[When you leave]
Your administrator can close your address, for example when a course or a
job ends. You then can't sign in to the apps that use it. Save what you
want to keep from them before that.
:::
