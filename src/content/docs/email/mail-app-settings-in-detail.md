---
title: Mail app settings in detail
description: For people who set up their own mail programs and scripts. Ports, sign-in methods, filter scripts, app password reach, size limits, plus addresses, and copying your mail out.
sidebar:
  order: 10
---

Most people never need this page: a mail app
[sets itself up](set-up-a-mail-app.md). Use it when your program or script
asks for more than the **Set Up a Mail App** page explains.

## Connections

The **Server** names are on **Set Up a Mail App**, under **Manual
Configuration**.

| For | Port and security | Or |
| --- | --- | --- |
| Receiving, IMAP | 993, SSL/TLS | 143, STARTTLS |
| Receiving, POP3 | 995, SSL/TLS | 110, STARTTLS |
| Sending, SMTP | 465, SSL/TLS | 587, STARTTLS |
| Calendar and contacts, CalDAV and CardDAV | The **Server URL**, over HTTPS | |
| Filters, ManageSieve | 4190, STARTTLS, on the IMAP server | |

There is no sign-in without encryption. The username is always your full
email address, and every connection takes the same sign-in methods.

Your administrator can turn off each of these for your address. The page
still lists it.

## Sign-in methods

- **A password**: your app password, or your own password if your
  administrator allows it.
- **OAuth2**: `XOAUTH2` or `OAUTHBEARER`. The program is a public client: it
  uses PKCE and has no client secret. The values are on the **OpenID Connect
  or OAuth2** tab, under **Manual OpenID Connect or OAuth2 Settings**.

An app password has no expiry date, and can't be limited: whoever has one can
read, send and delete your mail, and change your calendar and contacts. Make
one for each script, and delete it when the script is gone.

For a script or a program that runs unattended, use an app password. An
OAuth2 sign-in ends whenever you sign out of the sign-in portal, on any
device, and then needs you at a browser. All programs that sign in with
OAuth2 share one entry in Connected Apps, **Email application**. An
[AI app](../apps/ai-apps.md#what-an-app-may-do) is the only kind you can
allow to read without also allowing it to send.

## Filters from a program

What you set under **Filters**, **Out of Office** and **Forwarding** is a
Sieve script named `webmail`. A program that edits Sieve scripts can connect
with ManageSieve on port 4190 with STARTTLS, but only if your administrator
turned that on for your address. Webmail itself shows no script to edit.

:::caution
Only one script is active at a time. If you activate another one, the rules
you made in webmail stop until you activate `webmail` again.
:::

## Size limits

A message can be up to 70 MB as it is sent. Attachments grow by about a third
on the way, so keep them under about 50 MB in total. Many receiving sides
accept much less, often 25 MB.

## Plus addresses

Mail to your address with a `+` and a word before the `@`, such as
`alice+shop@tambora-supply.test`, reaches your own mailbox. Use it to filter
what one site sends you. Test it with a message to yourself first: some sites
refuse a `+` in an address.

## Copy your mail out

- **All of it**: add your mailbox to a program such as Thunderbird over IMAP,
  let it download every message, then copy the folders to its own local
  folders or export them.
- **Some messages**: in webmail, select them, then **More** → **Export...**,
  up to 50 MB at a time. You get a `.zip`: with **Mbox format (.zip)**, one
  mbox file; with the other formats, one `.eml` file for each message.
- **Calendar and contacts**: see
  [Calendar and contacts in webmail](../calendar-and-contacts/in-webmail.md).

To see how a message traveled, open it in webmail and select **More** →
**Show source**.
