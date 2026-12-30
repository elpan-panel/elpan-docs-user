---
title: When an app asks for a stronger sign-in
description: Some apps ask for a passkey, a code from your authenticator app, or your password again before they let you in. What each page asks, and what to do when you can't give it.
sidebar:
  order: 2
---

An app can ask for more than your usual sign-in before it lets you in: a
passkey, a second step, or your password again. The sign-in portal asks
you for it, then sends you back to the app.

## The app needs a passkey

The page is **Confirm with a passkey**.

1. Select **Use a passkey**.
2. Unlock with your phone's or computer's screen lock, or touch your
   security key.

If the page says the app needs a hardware-bound passkey, use a
[security key](../sign-in-and-security/passkeys.md#add-a-security-key) or a
passkey that stays on one device. A passkey that your phone, computer or
password manager copies to your other devices does not count.

If the page also offers a code, you can enter the code from your
authenticator app instead.

### You have no passkey yet

If the app needs a passkey and you have none, the page is **Add a Passkey**.

1. Select **Add Passkey**, and confirm your identity when you are asked.
2. Follow the steps of your phone, computer or security key.
3. On **Confirm with a passkey**, select **Use a passkey** and unlock the
   passkey you just added. The portal then sends you back to the app.

The passkey stays on your account: you can
[sign in with it](../sign-in-and-security/passkeys.md) everywhere from now on.

If the page is **Add a Security Key**, a passkey on a phone or in a password
manager is refused. You need a
[certified security key](../sign-in-and-security/passkeys.md#add-a-security-key).
If you don't have one, select **Cancel** and ask whoever runs the app.

**Cancel** sends you back to the app, which then says that it could not sign
you in.

## The app needs a second step

The page is **Confirm with your authenticator app**.

1. Open your authenticator app on your phone.
2. Enter its 6-digit code, then select **Verify**.

Other ways, when the page offers them:

- **Use a backup code**: enter one of your
  [backup codes](../sign-in-and-security/backup-codes.md). Each works once.
- **Approve on another device**: the page shows a number. On your phone
  or other computer, open the request and pick the same number (see
  [Approve a sign-in](../sign-in-and-security/push-verification.md#approve-a-sign-in)).

**Trust this device for 30 days** lets this browser skip the second step
for 30 days. Check it only on your own phone or computer (see
[Trusted devices](../sign-in-and-security/sessions-and-trusted-devices.md#trusted-devices)).

### You have no second step yet

If the app needs a second step and you have none, the page is **Set Up an
Authenticator App**.

1. On your phone, open an authenticator app and scan the QR code on the
   page.
2. Enter the 6-digit code it shows, then select **Complete Setup and
   Continue**.
3. On **Save Your Backup Codes**, save the codes somewhere safe that is
   not this device, then select **I Saved My Codes** (see
   [Save your codes](../sign-in-and-security/backup-codes.md#save-your-codes)).

The portal then sends you back to the app. The authenticator app is now
part of your sign-in everywhere, not only for this app.

:::caution[Save them before you go on]
You can see the codes again on the **Backup Codes** page, but only once you
are signed in. If you lose your phone, a saved code is how you sign in.
:::

## The app asks you to sign in again

Some apps ask you to prove it's still you, even if you signed in a moment
ago. The page is **Confirm your identity**.

- Enter your password and select **Confirm with password**, or
- select **Confirm with a passkey**.

If the app should get another address, select **Sign in as another
user**. The portal signs you out and opens the sign-in page for the same
app.

## If the app refuses you without asking

Some apps try to sign you in without showing the sign-in portal. If such an app
needs a passkey and you have none, it says that it could not sign you in. It may
not say why.

1. Open the sign-in portal, for example
   `https://accounts.tambora-supply.test/`, and select **How You Sign In**.
2. If you have no passkey,
   [add one](../sign-in-and-security/passkeys.md#add-a-passkey-on-this-device).
3. Sign in to the app again.

If it still refuses you, ask whoever runs the app what kind of sign-in it
needs. It may need a [security key](../sign-in-and-security/passkeys.md#add-a-security-key),
or your address may have no access to it.
