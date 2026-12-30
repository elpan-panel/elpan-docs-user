---
title: Connect a device with a code
description: A TV, a small device or a command-line app that can't open the sign-in portal shows a code instead. Enter it on your phone or computer to sign the device in.
sidebar:
  order: 4
---

Some apps can't open the sign-in portal themselves, such as an app on a
TV or one that runs in a command line. They show a short code instead,
and you enter it on your phone or computer to sign them in with your
address.

## Connect the device

1. On the device, start signing in. It shows a code and an address, such
   as `https://accounts.tambora-supply.test/identity/device`.
2. On your phone or computer, open that address. If the device shows a
   QR code or a link that already holds the code, open that instead, and
   skip step 4.
3. Sign in, if the portal asks.
4. On **Connect a device**, type the code under **Code**, then select
   **Continue**. Capitals, spaces and dashes don't matter.
5. Check that the app's name and the **Code** match what the device
   shows, and that **Signed in as** is the address the device should use.
6. Choose what the app may do, as on any [consent
   screen](sign-in-to-apps.md#choose-what-the-app-may-do), then select
   **Allow**.

When the page says **Device connected**, go back to the device: it is
signed in. It appears in your [Connected Apps](connected-apps.md), where
you can disconnect it.

**Cancel** refuses the device, and it is not signed in.

## If the code doesn't work

A code works once, for ten minutes. If the page says the code is invalid
or has expired, check that you typed it right. If you did, start signing
in again on the device to get a new code.

:::danger[Never enter a code someone gives you]
Enter only a code shown on a device in front of you, after you started
signing in on it yourself. A code someone sends you, or reads to you on
the phone, connects *their* device to your address: they could then read
your mail or act as you.
:::
