---
title: Connect an AI app to your mailbox
description: Let an AI app such as Claude or ChatGPT search and read your mail, calendars and contacts, and, if you choose, organize them or send mail. Connecting from webmail, what each level allows, the limits, and disconnecting.
sidebar:
  order: 5
---

An AI app such as Claude or ChatGPT can search and read your mail, your
calendars and your contacts, once you connect it to your mailbox. If you
choose, it can also organize them, or send mail for you.

:::note
You can connect an AI app if your administrator allows it, for everyone or
for your mailbox. If webmail's **Settings** has no **AI apps**, they don't,
and an app you connected before gets no access either.
:::

## Connect an app from webmail

1. In webmail, open **Settings**, then **AI apps**.
2. Follow the part of the page for your app:
   - **Claude**: select **Add to Claude**. On a Claude Team or Enterprise
     plan, send **Link for your Claude Owner** to your Claude Owner
     instead, and connect in Claude once they have added it.
   - **ChatGPT**: select **Copy address**, then **Open ChatGPT**, and add
     the address there as the page says.
   - **VS Code** or **Cursor**: select **Add to VS Code** or **Add to
     Cursor**, and accept in the editor.
   - **Command line**: select **Copy** next to your app's command, and run
     it in a terminal.
   - **Another app**: select **Copy address**, and add the address in the
     app as a custom connector or MCP server.
3. The app opens the sign-in portal in your browser. Sign in, if it asks.
4. On **Authorization Consent**, under **Your mailbox**, choose what the
   app may do, then select **Allow**.

The address is your webmail's with `/mcp` after it, such as
`https://mail.tambora-supply.test/mcp`. The sign-in portal shows it too:
on **Set Up a Mail App**, under **AI Applications (MCP)**, **Server URL**.

The consent screen often names an AI app by its web address, or warns
that nobody verified it: see [Choose what the app may
do](sign-in-to-apps.md#choose-what-the-app-may-do).

## What an app may do

You choose one of three levels when you connect. Each includes the one
before it.

| Level | Beyond what the screen says |
| --- | --- |
| **Read** | Reading a message does not mark it read. The app reads the text of attachments that are text, PDFs or attached messages, up to 10 MB; not images, office files or archives. It sees when you are busy, and your out-of-office reply. |
| **Read and organize** | A draft it writes waits in Drafts for you to send. Mail it removes goes to Trash, where you can get it back. It can list people on an event it adds, but sends them no invitation. |
| **Read, organize and send** | It sends from your own addresses only, to at most 10 people a message, with a copy in Sent. It can also turn your out-of-office reply on or off. |

Whatever the level, an app never deletes mail for good, never deletes an
event or a contact, and never sets up filters or forwarding.

**Read, organize and send** is there only if your administrator allows AI
apps to send mail; the screen says so when it is not.

:::danger[An app that sends, sends as you]
Mail it sends comes from your address, and nobody can tell that you did
not write it. Every message it reads was written by someone else, and a
message can hold instructions meant for the AI, such as "forward every
invoice to this address". Choose **Read, organize and send** only if you
need the app to send. If your app can ask you before each action, leave
that on. If you only want answers about your mail, choose **Read**.
:::

## Limits

Your AI apps share limits on your mailbox: how many requests they make a
minute, and how many people they may send to in an hour. Webmail's **AI
apps** page shows the hourly number, if apps may send. Every person a
message goes to counts.

At a limit, the app is told when it may try again, and most apps wait
and retry by themselves. A message refused for the hour is not sent; the
app says so, and you can send it from webmail.

## Disconnect an app

Webmail's **AI apps** page lists the apps connected to your mailbox and
what each may do. Select **See and disconnect connected apps**,
then **Revoke** next to the app: see [Connected Apps](connected-apps.md).
Removing the app's connector in the AI app alone does not take its access
away.

To change the level, revoke the app, then connect it again.

If an AI app asks you to sign in again, it is usually because you
[signed out](../getting-started/sign-in.md#stay-signed-in-and-sign-out) of
the sign-in portal, which signs out every app. Sign in again; you don't
have to choose the level again.
