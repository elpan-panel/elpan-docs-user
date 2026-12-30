---
title: Calendar and contacts on your phone or computer
description: Sync your calendar and contacts with the apps on your phone and computer, with the Apple profile or with one address and your email address as the username.
sidebar:
  order: 2
---

Your calendar and contacts sync with the calendar and contacts apps on
your phone and computer, the same ones you see in webmail. A change made in
one place appears everywhere.

Most calendar and contacts apps can sync them. The app must support
CalDAV (for calendars) and CardDAV (for contacts). Some, such as Outlook, do
not by themselves. Without such an app, use the calendar in
[webmail](in-webmail.md).

## iPhone, iPad and Mac

The Apple profile on **Set Up a Mail App** sets up Calendar and Contacts
together with Mail. See
[Set up a mail app](../email/set-up-a-mail-app.md#iphone-ipad-and-mac).

## Other apps

You need three things, all on the sign-in portal's **Set Up a Mail App**
page, under **Manual Configuration** → **Calendar (CalDAV)** or **Contacts
(CardDAV)**:

- the **Server URL**: one address for calendars and contacts alike, such as
  `https://mail.tambora-supply.test/dav`. Copy it from the page;
- the **Username**: your full email address, such as
  `alice@tambora-supply.test`;
- a way to sign in: see below.

Then, in your app:

1. Add an account of the type CalDAV for your calendar, or CardDAV for your
   contacts. Some apps do both in one account.
2. Enter the **Server URL**, your email address and the password, or choose to
   sign in through the browser if the app offers it.
3. Choose which calendars and address books to sync, if the app asks.

On Android, the built-in apps cannot sync CalDAV and CardDAV by themselves.
To look at your calendar now and then, open it in webmail in the phone's
browser. To have it in the phone's own calendar and contacts apps, install
a sync app from the app store, such as DAVx⁵, and set it up as above. The
sync app adds your calendar and contacts to the phone's own apps.

## Which password

- An app that offers to sign in through the browser needs no password:
  you sign in on the sign-in portal, as you do for mail (the **OpenID
  Connect or OAuth2** tab of **Set Up a Mail App**). Choose it when you
  can.
- Otherwise, give the app an app password. See
  [App Passwords](../email/app-passwords.md). Your own password works only
  if your administrator allows it, and the **Password** tab of **Set Up a
  Mail App** says whether it does.

Make a separate app password for the calendar app, even on a device whose
mail app has one: then you can stop each app on its own.

## When it does not sync

- **The app refuses the password.** Use an app password, and check that
  the username is your full email address.
- **The app cannot connect.** Enter the **Server URL** exactly as
  the page shows it, starting with `https://`.
- **It worked before and stopped.** The app password may have been
  deleted: make a new one. An app that signs in through the browser asks
  you to sign in again after you
  [sign out](../getting-started/sign-in.md#stay-signed-in-and-sign-out) of
  the sign-in portal.
- **Nothing works for calendar and contacts, but mail does.** Your
  administrator may have turned calendar and contacts off for your address.
  Ask them.

**Mail App Access** in the sign-in portal lists each app that synced your
calendar or contacts, as **CalDAV/CardDAV**. See
[Mail History and Mail App Access](../email/mail-history-and-mail-app-access.md).
