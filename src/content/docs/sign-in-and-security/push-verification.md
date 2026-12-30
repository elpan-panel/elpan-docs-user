---
title: Push Verification
description: Get a notification on your phone when someone signs in to your account, and approve your own sign-ins from it.
sidebar:
  order: 5
---

On the **Push Verification** page, add your phone or computer as a
device, and it can do two things:

- **Sign-in alerts**: it tells you when someone signs in to your account,
  or types your password.
- **Approvals**: when you sign in with your password somewhere else, you
  approve the sign-in on it instead of typing a code. This needs an
  [authenticator app](authenticator-app.md), your administrator must allow
  it, and you need two devices: a device never approves its own sign-in.

The **Security & Sign-In** page leads to it under **Improving Security**, and
also under **Second Steps** when devices can approve your sign-ins.

If the page says **This site does not send notifications to your
devices.**, notifications are off for your address. Ask your
administrator.

## Add a device

Do this on the phone or computer you want to add, in its browser.

1. On an iPhone or iPad, first add the sign-in portal to your Home
   Screen: in Safari, tap **Share**, then **Add to Home Screen**. Open the
   sign-in portal from its Home Screen icon, and sign in.
2. Open the **Security & Sign-In** page and select **Push Verification**.
3. Check **Tell me on this device when someone signs in to my account**,
   **Approve my sign-ins on this device**, or both.
4. Select **Add This Device**, and
   [confirm it's you](../getting-started/sign-in.md#confirm-its-you).
5. When the browser asks, allow notifications.

To check that it works, select **Send a Test Notification** beside the
device.

If the page says the browser does not allow notifications, allow them for
this site in the browser's settings, then try again. On an iPhone or iPad,
notifications work only from the Home Screen icon, not from a Safari tab.

## Approve a sign-in

1. Sign in with your password on your computer. On the second step, select
   **Approve on another device** if the page does not open it by itself.
   The page shows a number.
2. On your phone, open the **Sign-in request** notification. The page
   **Is this you signing in?** shows where the sign-in comes from.
3. Check the place and the device. If it is you, pick the number your
   computer shows.

The request lasts two minutes. If it expires, select **Send Again** on your
computer, or use another way the page offers. To sign in on your phone,
approve on another device or use your authenticator app.

:::caution[Check before you approve]
A fake sign-in page can show you the real number. Look at the place and
the device before you pick a number. A sign-in from a city you are not in
is not yours.
:::

:::danger[A sign-in that is not yours]
Select **No, It Was Not Me**. Someone knows your password:
[change it](password.md#change-your-password) now. After a refusal, the
sign-in portal does not ask your devices again for a while: until then,
sign in with your authenticator app or a
[backup code](backup-codes.md#use-a-backup-code).
:::

## Sign-in alerts

A device with alerts on shows a notification when:

- **New sign-in to your account**: someone signed in from another browser.
  If it was not you, follow
  [When someone else used your account](someone-else-used-your-account.md).
- **Someone entered your password**: someone typed your correct password
  but did not finish the sign-in. If it was not you, change your password
  now.
- **Someone asked for help signing in**: someone used **Can't sign in?**
  with your address. Nothing on your account changed. If it was not you,
  tell your administrator (see
  [A request you did not make](cant-sign-in.md#a-request-you-did-not-make)).

## Manage your devices

Beside each device on the **Push Verification** page:

- **Approve Sign-ins** and **Stop Approvals** turn approvals on and off.
  Turning them on asks you to confirm it's you.
- **Get Alerts** and **Stop Alerts** turn alerts on and off.
- **Rename** gives the device a name you recognise.
- **Remove Device** removes it. Remove a phone you sold or lost.

If a device shows that the browser no longer has its key, select **Add
This Device Again**.
