---
title: Chat with Matrix
description: Sign in to your organization's Matrix server with Element or another Matrix app, find your Matrix ID, keep your encrypted messages when you change devices, and what happens when you lose access.
sidebar:
  order: 7
---

If your administrator set up a Matrix server, you can chat with your
colleagues, and with people on other Matrix servers, in a Matrix app. You
sign in with your address; there is no other account to make.

Your *Matrix ID* is your address written another way:
`alice@tambora-supply.test` is `@alice:tambora-supply.test`. Give it to people
who want to write to you.

## Sign in

These steps are for [Element](https://element.io/download). Other Matrix
apps are similar.

1. Open the app and choose to sign in.
2. If it shows a server such as `matrix.org`, select **Edit** and type the
   part of your address after the `@`: `tambora-supply.test`.
3. Continue. Your organization's sign-in portal opens.
4. [Sign in](../getting-started/sign-in.md) as you always do, and allow it.

You are back in the app, signed in.

If the app doesn't find the server, type `https://matrix.` in front of the
domain instead, as in `https://matrix.tambora-supply.test`, or ask your
administrator.

If the portal says you can't use the app, you are not in a group that may
use the Matrix server. Ask your administrator.

## Keep your encrypted messages

Private conversations are encrypted, and only your own devices can read
them. Nobody else can open them for you, your administrator included.

- When the app offers a *recovery key*, save it somewhere safe that isn't
  the device itself, such as a password manager.
- When you sign in on a new device, confirm it with a device you already
  use, or with the recovery key.

:::caution[Before you sign out of your only device]
Without another device or the recovery key, your old encrypted messages
can't be read again.
:::

## Don't deactivate your account in the app

Matrix apps have a setting to *deactivate* or *delete* your account. It
can't be undone, and your Matrix ID can't be used again after it. To stop
using a device, sign out on it instead.

## If you lose access

If your administrator takes you out of the group, all your devices stop at
once. Your messages are kept. When you are back in the group, your devices
work again.
