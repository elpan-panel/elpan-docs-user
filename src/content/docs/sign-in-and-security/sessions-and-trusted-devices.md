---
title: Sessions and trusted devices
description: See which apps you are signed in to, sign out of them from anywhere, make every browser ask for the second step again, and what to do about a new or a lost phone or computer.
sidebar:
  order: 6
---

See where you are signed in, and sign out from anywhere. For a phone or
computer you no longer have, start at
[A lost phone or computer](#a-lost-phone-or-computer).

## Active Sessions

**Active Sessions** lists the apps you are signed in to through the
sign-in portal, such as webmail, with when each session started and when
it was last used. To open it, select **Active Sessions** on your home page.

**Signed in from** is the browser, app or device you signed in with, and
roughly where it was at that moment. It does not change when you use the app
somewhere else later. It tells two sessions of the same app apart, for example
the mail app on your phone and the one on a computer you no longer have. The
place is a guess from the network, and can be wrong by a city or more. A
session without the line is older than this information: if you don't recognize
it, sign it out.

- To sign out of one app, select **Sign Out** beside it, then confirm.
- To sign out of everything, select **Sign Out All**, then confirm. This ends
  all the sessions, and signs every other browser out of the sign-in portal,
  also one that would have remembered you. Only the browser you are using
  stays signed in.

An app sends you to the sign-in portal the next time you use it. It stays
in your [Connected Apps](../apps/connected-apps.md), so it does not ask you
to allow it again.

:::caution[Signing out of one app does not sign out its browser]
A browser that is still signed in to the sign-in portal gets the app back
without a password. To shut out a browser you can't get to, select **Sign
Out All**.
:::

A mail app that signs in with an
[app password](../email/app-passwords.md) is not listed here. To stop it,
delete its app password.

[Signing out](../getting-started/sign-in.md#stay-signed-in-and-sign-out)
of the sign-in portal also ends every session on this list.

## Trusted devices

When you check **Trust this device for 30 days** at the second step of a
sign-in, that browser skips the second step for 30 days. The **Trusted
Devices** row on the **Security & Sign-In** page appears while any browser
is trusted.

The trust ends early on every browser when you
[change your password](password.md#change-your-password) or set up your
[authenticator app](authenticator-app.md#move-it-to-a-new-phone) again.

To make every browser ask for the second step again, select **Revoke** in
the **Trusted Devices** row. Do it when you lose a phone or computer you
trusted, or when you trusted a computer that is not yours. The next
sign-in on each browser asks for the second step, including on this one.

## A new phone

Do this while you still have the old one. If the old phone is lost or
broken, follow [A lost phone or computer](#a-lost-phone-or-computer), then
[When you can't sign in](cant-sign-in.md) if you need it.

1. **Passkeys.** Sign in on the new phone. If your passkey is offered there,
   it was copied with your Apple, Google or password manager account. If not,
   [add a passkey on the new phone](passkeys.md#add-a-passkey-on-another-device).
2. **Authenticator app.** [Move it](authenticator-app.md#move-it-to-a-new-phone).
3. **Mail.** [Set up your mail app](../email/set-up-a-mail-app.md) on the new
   phone.
4. **Sign-in alerts and approvals.**
   [Add the new phone](push-verification.md#add-a-device).
5. **The old phone.** Before you sell it or give it away, delete its app
   passwords and its Push Verification entry. Delete its passkey too, but
   only if the new phone does not use the same one. A passkey copied by
   Apple, Google or a password manager is the same one. Then erase the phone.

## A lost phone or computer

If you can't sign in without the lost device, tell your administrator now:
they can shut it out for you.

Otherwise sign in on another device and do all of these. The order matters:
the first steps close the ways in that a new password leaves open.

1. [Remove the passkey](passkeys.md#remove-a-passkey) that was on the device.
   If it was copied to your other devices, it stops there too: add a new one.
2. Delete its [app passwords](../email/app-passwords.md#delete-an-app-password).
   Until you do, its mail app keeps reading your mail.
3. Remove it from [Push Verification](push-verification.md#manage-your-devices).
4. [Change your password](password.md#change-your-password). This signs the
   lost device out of the sign-in portal and of every app, and ends its trust.
   Your other devices are signed out too.
5. If your authenticator app was on it,
   [set the app up again](authenticator-app.md#move-it-to-a-new-phone) on
   another phone.
6. Tell your administrator, even if the device had a screen lock.

Then lock or erase the device with its maker's service for finding lost
devices.

### Without a password

If you sign in with passkeys only, there is no password to change. Instead of
step 4, select **Sign Out All** under [Active Sessions](#active-sessions), and
**Revoke** in the **Trusted Devices** row if it is there. If you can't, ask
your administrator to reset how you sign in: you get a new
[setup link](../getting-started/use-your-setup-link.md).
