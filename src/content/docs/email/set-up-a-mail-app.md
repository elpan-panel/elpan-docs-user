---
title: Set up a mail app
description: Add your mailbox to the mail app on your phone or computer, by automatic setup, the Apple profile, an AI assistant, or the settings by hand; and whether the app signs in through the browser or with a password.
sidebar:
  order: 2
---

Add your mailbox to the mail app on your phone or computer. Everything you
need is on the **Set Up a Mail App** page: open the sign-in portal, for
example `https://accounts.tambora-supply.test/`, and select **Set Up a Mail
App** on the home page.

Your username in every app is your full email address, such as
`alice@tambora-supply.test`.

On an iPhone, iPad or Mac, go to [iPhone, iPad and Mac](#iphone-ipad-and-mac).
On an Android phone, see [Android](#android). On anything else, start here.

If you only read work mail now and then, you need no mail app: open
[webmail](webmail.md) in the phone's browser, and add it to your Home Screen.

## Let the app set itself up

Most mail apps find the settings by themselves.

1. In your mail app, add an account and enter your email address. If the app
   asks what kind of account it is, choose IMAP or "Other", not Google,
   Outlook or Exchange.
2. If the app opens a browser window at your sign-in portal, sign in there.
   The first time, the sign-in portal asks whether to allow the app: allow
   it.
3. If the app asks for a password instead, as Outlook and Thunderbird do,
   give it an [app password](app-passwords.md#make-an-app-password), not the
   password you sign in with. You can make one on **Set Up a Mail App**, on
   the **Password** tab, under **Create App Password**.
4. If the app asks for a server, see
   [Enter the settings by hand](#enter-the-settings-by-hand).
5. Send yourself a message, and check that it arrives.

Every mail app that signed in through the browser shares one entry in
[Connected Apps](../apps/connected-apps.md), **Email application**.
**Revoke** there stops all of them, on all your devices. To stop only one,
end its session under
[Active Sessions](../sign-in-and-security/sessions-and-trusted-devices.md#active-sessions):
each app's sign-in has its own row there, with when it started and when it
was last used.

:::tip[Passkeys in a mail app]
If your app offers to sign in with your usual web browser, turn that on:
your passkey or security key then works there.
:::

## iPhone, iPad and Mac

Under **Automatic Configuration**, **Apple Devices (iPhone, iPad, Mac)** has a
profile that sets up Mail, Calendar and Contacts in one step, with your
address filled in.

1. On the iPhone, iPad or Mac itself, open **Set Up a Mail App** in Safari.
2. Open the **Password** tab. If your own password does not work in mail
   apps, or you want an app password, make one under **Create App
   Password** and copy it. The device asks for it in step 5.
3. Select **Download Apple Configuration Profile**.
4. Open the device's Settings (System Settings on a Mac), where the
   downloaded profile waits, and install it.
5. Each time the device asks for your password, paste the app password, or
   type your own password if your administrator allows it.

If it does not install, let Mail set itself up from your email address
instead.

:::tip[Is it safe to put work mail on your own phone?]
The profile sets up only mail, calendar and contacts. It does not let your
administrator see or erase the rest of your phone. See
[What they can't see on your phone](../profile/what-your-administrator-can-see.md#what-they-cant-see-on-your-phone).
:::

## Android

The mail app that came with your phone, such as Gmail or Samsung Email, can
keep your work address beside a personal one. These steps are for Gmail;
other apps ask the same questions. Your phone shows its own words in its
own language.

1. On the phone, open **Set Up a Mail App** in the browser. On the
   **Password** tab, make an app password under **Create App Password**,
   and copy it.
2. In Gmail, tap your picture, then **Add another account**, then
   **Other**.
3. Type your full email address.
4. If Gmail asks for the kind of account, choose **Personal (IMAP)**.
5. When it asks for a password, paste the app password.
6. If it asks for the servers, copy them from **Manual Configuration**:
   **Receive Mail (IMAP)** for the incoming server, **Send Mail (SMTP)** for
   the outgoing one, with the port and the security the page shows.

For your calendar and contacts on Android, see
[Calendar and contacts on your phone or computer](../calendar-and-contacts/on-your-phone-or-computer.md).

## How the app signs in

A mail app signs in in one of two ways, and the page has a tab for each
under **How You Sign In**. Select the one your app uses: the settings
further down the page change with it.

- **OpenID Connect or OAuth2**: the app opens a browser window, and you
  sign in there. The app never sees your password. Use this when your app
  offers it.
- **Password**: the app asks for a password and keeps it. Use an
  [app password](app-passwords.md), made for that one app, rather than your
  own password.

An app that signed in through the browser stops getting mail when you
[sign out](../getting-started/sign-in.md#stay-signed-in-and-sign-out) of
webmail or the sign-in portal, on any device, until you sign in to it again.
An app password is not affected.

:::note
If your administrator does not let mail apps use your own password, the
**Password** tab says so, and an app password is the only password that
works.
:::

## Enter the settings by hand

If the app finds nothing, open **Manual Configuration** and copy each value
into the app:

- **Send Mail (SMTP)** to send mail;
- **Receive Mail (IMAP)** or **Receive Mail (POP3)** to receive it. Choose
  IMAP. With POP3, mail you read or delete on one device does not change on
  your others;
- **Contacts (CardDAV)** and **Calendar (CalDAV)**: see
  [Calendar and contacts on your phone or computer](../calendar-and-contacts/on-your-phone-or-computer.md).

Copy the **Server** from the page rather than guessing it: it is not
always `mail.` and your domain.

For ports, OAuth2 values and other details, see
[Mail app settings in detail](mail-app-settings-in-detail.md).

## Ask an AI assistant

If you are not sure what to tap in your app, an AI assistant can guide
you. Select **Ask AI**, then an assistant, or **Copy Prompt** to paste the
request into the one you use. Tell it which app and device you have.

:::danger[Never give a password to an AI assistant]
The request holds your address and the settings, never a password. Type
your password or app password only into your mail app.
:::

## When the app cannot connect

- **The app refuses your password, but webmail works.** Your administrator
  probably requires an app password for mail apps. Make one and use it.
- **A setting is missing from the page.** Your administrator turned it off
  for your address, for example POP3. An app that already used it can no
  longer connect. Use IMAP, or ask them.
- **It worked before and stopped.** An app that signs in through the
  browser asks you to sign in again after you
  [sign out](../getting-started/sign-in.md#stay-signed-in-and-sign-out) of
  the sign-in portal, or after its access is revoked: sign in again. An app
  password may have been deleted: make a new one. If you changed your own
  password, an app that uses it needs the new one.

**Mail App Access** lists every app that opened your mailbox. See
[Mail History and Mail App Access](mail-history-and-mail-app-access.md).

If the page also shows **AI Applications (MCP)**, your administrator lets
AI apps use your mailbox. See
[Connect an AI app to your mailbox](../apps/ai-apps.md).
