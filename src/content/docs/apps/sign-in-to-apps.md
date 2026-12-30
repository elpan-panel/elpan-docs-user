---
title: Sign in to other apps with your address
description: Apps that let you sign in with your address send you to the sign-in portal. Signing in, choosing what an app may do, using another address, and signing out.
sidebar:
  order: 1
---

Some apps let you sign in with your address, such as
`alice@tambora-supply.test`, instead of a password of their own. They send
you to the sign-in portal, and you come back to the app signed in. The app never
sees your password. If you use your address only for such an app, start with
[When an app sent you to the sign-in page](../getting-started/an-app-sent-you-here.md).

## Sign in to an app

1. In the app, select its sign-in button.
2. The app opens the sign-in portal, for example
   `https://accounts.tambora-supply.test/`. The sign-in page names the app
   you came from.
3. [Sign in](../getting-started/sign-in.md) as you always do.
4. The first time, the portal asks what the app may do
   ([below](#choose-what-the-app-may-do)). Choose, then select **Allow**.

You are back in the app, signed in.

If you are already signed in to the sign-in portal in this browser, for
example because you use webmail, the portal skips the sign-in. It also
remembers your answer, so the next time the app sends you there you come
straight back, unless the app asks for more than before.

If the portal asks you for something on the way, such as a second step or
a new setting, it brings you back to the app when you are done.

:::caution[Check the address before you sign in]
The sign-in page is always at your sign-in portal's address, such as
`accounts.tambora-supply.test`. If an app opens a page at another
address that asks for your password, close it. See
[Is the page real?](../getting-started/an-app-sent-you-here.md#is-the-page-real)
:::

## Choose what the app may do

The **Authorization Consent** screen says which app is asking, which
address it gets (**Signed in as**), and what it asks for.

How it names the app tells you how far you can trust the name:

- **A name and a logo**: your administrator set up this app.
- **A web address in large letters**: the app is known by that address.
  A name under it ("The application calls itself …") is only what the app
  says about itself. Check that the address belongs to the app you meant.
- **"A third-party application wants to access your account"**, with a
  warning that nobody verified it: the app registered itself. Allow it
  only if you set up this app a moment ago. You then tick **I understand
  that this application is not verified, and I want to give it access to
  my account.** before you select **Allow**.

Under **Permissions**, a ticked box you cannot change is something the app
needs to work. The others are yours to tick or untick. Two of them need a
thought:

- **Stay signed in, so that you do not need to sign in again**: the app
  keeps its access after you close it, until you
  [disconnect it](connected-apps.md) or sign out of the sign-in portal.
- **Full access to your mailbox: read, send and delete mail**: what a mail
  app asks for. Allow it only to a mail app you are setting up.

An AI app that connects to your mailbox shows a **Your mailbox** choice
instead: see [Connect an AI app to your mailbox](ai-apps.md#what-an-app-may-do).

**Cancel** tells the app that you said no. Nothing is remembered, and the
app can ask again.

The screen can warn that the application receives the sign-in on this
computer. That is an app installed on this computer, such as a code editor
or a command-line app, not a website. The sign-in portal cannot tell it
apart from another program on the same computer. Allow it only if you
started connecting that app on this computer yourself.

:::danger[Allow only what you started]
If a consent screen appears when you did not start signing in to an
app, for example after you followed a link in a message, select
**Cancel**. An app you allow can act with your address.
:::

## Use another address

If **Signed in as** shows the wrong address, select **Sign in as another
user**, next to "Not alice@tambora-supply.test?". The portal signs you out in
this browser and opens the sign-in page for the same app. The address you
sign in with next is the one the app gets. The apps you use with the first
address stay signed in.

The same choice is on the **Confirm your identity** page, when an app asks
you to sign in again ([When an app asks for a stronger
sign-in](stronger-sign-in.md#the-app-asks-you-to-sign-in-again)).

## Sign out

When you sign out in an app, it may send you to the sign-in portal, which
asks **Sign out?**. Select **Sign Out**, or **Cancel** to stay signed in.

If the app does not send you there, you are signed out of the app only. On a
shared computer, open the sign-in portal and select **Sign out** there too, or
the next person can open the app as you.

:::note[Signing out of the sign-in portal signs out your apps everywhere]
Signing out of the sign-in portal, from an app or from the portal itself,
signs you out of every app you signed in to with your address, on all your
devices. **Sign in as another user** does not: it signs you out of the
sign-in portal in this browser only. See
[Stay signed in, and sign out](../getting-started/sign-in.md#stay-signed-in-and-sign-out).
:::
