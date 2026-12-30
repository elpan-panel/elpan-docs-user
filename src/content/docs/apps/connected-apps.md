---
title: Connected Apps
description: See every app you allowed to use your address, AI apps and devices included, and disconnect the ones you no longer use.
sidebar:
  order: 3
---

**Connected Apps** in the sign-in portal lists every app you allowed to
use your address: apps you sign in to, AI apps on your mailbox, and
devices you connected with a code. You can disconnect any of them.

## Open the list

1. Sign in at your sign-in portal, such as
   `https://accounts.tambora-supply.test/`.
2. On the home page, under **Security & Sign-In**, select **Connected
   Apps**.

From webmail, the **AI apps** page has a link to the same list: **See and
disconnect connected apps**.

Each app shows its web address or its maker in brackets after its name,
when you last allowed it (**Last updated**), and what you allowed.

## Disconnect an app

1. Select **Revoke** next to the app.
2. In **Revoke Access**, select **Confirm**.

The app is signed out at once, everywhere it was signed in with your
address. If you use it again, it sends you to the sign-in portal and asks
for your permission from the start.

Every mail app that signs in through the browser is one entry,
**Email application**: revoking it stops all of them, on all your devices.
To stop only one, end its session under
[Active Sessions](../sign-in-and-security/sessions-and-trusted-devices.md#active-sessions).

:::caution[Removing an app on its side is not enough]
Deleting an app from your phone, or removing a connector from an AI app,
does not take back what you allowed. Revoke it here.
:::

## Change what an app may do

The portal does not change an app's permissions in place. Revoke the
app, then sign in to it or connect it again, and choose again on the
consent screen.

## Connected Apps and Active Sessions

[Active Sessions](../sign-in-and-security/sessions-and-trusted-devices.md#active-sessions),
also under **Security & Sign-In**, lists where you are signed in now. Signing
out of a session there ends that sign-in, but the app stays allowed: the next
time, it does not ask you to allow it again.
**Revoke** here does both: it signs the app out and forgets that you
allowed it.

:::danger[An app you don't recognize]
Revoke it. Then look at your [Account activity](../profile/account-activity.md).
If anything there is not yours, follow
[When someone else used your account](../sign-in-and-security/someone-else-used-your-account.md).
:::
