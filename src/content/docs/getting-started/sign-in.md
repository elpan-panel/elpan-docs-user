---
title: Sign in
description: Sign in to the sign-in portal with a passkey or a password, get through the second step, and sign out.
sidebar:
  order: 2
---

Sign in at the sign-in portal, by default `https://accounts.<your domain>/`,
such as `https://accounts.tambora-supply.test/`. Your administrator may have
chosen another address. Webmail and the other apps that use your address
send you there to sign in too. If an app sent you and you have not been
there before, see
[When an app sent you to the sign-in page](an-app-sent-you-here.md).

Before the sign-in page opens, you may see a short check of your browser.
It finishes by itself.

## With a passkey

1. Open the sign-in portal.
2. Select **Sign in with Passkey**.
3. Confirm with your fingerprint, face or screen lock, or touch your
   security key.

A passkey needs no second step. If your administrator requires a security
key, the button is **Sign in with Security Key**, and passkeys kept on a
phone, a computer or in a password manager do not work.

## With a password

1. In **Username**, type the full address your administrator gave you, such
   as `alice@tambora-supply.test`. Your personal address, for example at Gmail,
   does not work here.
2. Type your password in **Password**.
3. Select **Sign In**.
4. If your sign-in has a second step, the **Second Step** page opens
   (below).

If the page has no **Password** box, or it says that your account does
not sign in with a password, your account signs in with passkeys only.
Use your passkey.

## The second step

After your password, the sign-in portal may ask for one more proof that
it is you. Use any of the ways the page offers:

- Type the 6-digit code from your
  [authenticator app](../sign-in-and-security/authenticator-app.md) and
  select **Verify**.
- Select **Use a passkey**.
- Select **Approve on another device**, then pick the number the page
  shows on your phone. See
  [Push Verification](../sign-in-and-security/push-verification.md#approve-a-sign-in).
- Select **Use a backup code**, type one of your
  [backup codes](../sign-in-and-security/backup-codes.md) and select
  **Verify**.

The page offers only the ways you have set up.

### Trust this device

If your administrator allows it, the page shows **Trust this device for
30 days**. Check it on your own computer or phone, and that browser skips
the second step for 30 days. Never check it on a shared computer. See
[Trusted devices](../sign-in-and-security/sessions-and-trusted-devices.md#trusted-devices)
for when the trust ends, and how to end it everywhere.

## When an app sends you here

When an app such as webmail sends you to sign in, the page names it, and
after you sign in the sign-in portal sends you back to the app. The first
time, it asks what the app may do. See
[Sign in to other apps with your address](../apps/sign-in-to-apps.md).

## Confirm it's you

Before a change to how you sign in, such as adding a passkey, changing
your password or seeing your backup codes, the sign-in portal opens
**Confirm your identity**. Select **Confirm with a passkey**, or type your
password and select **Confirm with password**. The page says which of the
two it accepts for that change.

After you confirm, you have five minutes to make the change before the
page asks again.

## Stay signed in, and sign out

The sign-in portal keeps you signed in on this browser until you have not
used it for 30 days.

- **On your own phone or computer**, stay signed in. You have no need to
  sign out when you finish.
- **On a shared computer**, use a private window if you can. When you
  finish, select **Sign out** in the top bar of the sign-in portal, then
  close the browser.

Signing out of the sign-in portal, here or from an app that sends you to it,
such as webmail, has effects elsewhere:

- **Every app you signed in to through the sign-in portal is signed out, on
  all your devices.** This includes webmail, an AI app, and a mail app that
  signs in through the browser: that mail app gets no mail until you sign in
  to it again. You don't have to allow the apps again.
- **Your other browsers stay signed in to the sign-in portal.** An app you
  open there comes back without asking for your password. To sign them out
  too, select **Sign Out All** under
  [Active Sessions](../sign-in-and-security/sessions-and-trusted-devices.md#active-sessions).
- A mail app that uses an [app password](../email/app-passwords.md) goes on
  as before.

To sign out of one app only, see
[Active Sessions](../sign-in-and-security/sessions-and-trusted-devices.md#active-sessions).
For a phone or computer you no longer have, follow
[A lost phone or computer](../sign-in-and-security/sessions-and-trusted-devices.md#a-lost-phone-or-computer):
signing out here is not enough.

:::tip[Can't sign in?]
Select **Can't sign in?** under the sign-in form. See
[When you can't sign in](../sign-in-and-security/cant-sign-in.md).
:::
