---
title: Authenticator app
description: Add a second step after your password with a code from an authenticator app, move it to a new phone, or remove it.
sidebar:
  order: 3
---

An authenticator app on your phone, such as Google Authenticator or Authy,
shows a 6-digit code that keeps changing. Install one from your phone's app
store before you start. The code comes from the app, never by text
message. With it set up, a sign-in with
your password also asks for the code, so a stolen password alone cannot
sign you in. A sign-in with a [passkey](passkeys.md) never asks for it.

The authenticator app is offered only while you sign in with a password.
If your account signs in with passkeys only, there is no second step.

## Set it up

1. On your home page, select **How You Sign In**.
2. Under **Second Steps**, select **Authenticator App**, or, under
   **Improving Security**, select **Enable Two-Step Verification**.
3. [Confirm it's you](../getting-started/sign-in.md#confirm-its-you).
4. Under **Step 1: Add the Key to Your App**, scan the QR code with your
   authenticator app. If the app is on the phone you are using, select **Open
   in Authenticator App** instead. If no app opens, or you cannot scan, copy
   the code shown there and choose "enter a key" or similar in the app.
5. Under **Step 2: Enter Authentication Code**, type the 6-digit code the
   app shows, and select **Complete Setup**.
6. Save the [backup codes](backup-codes.md) the sign-in portal shows you,
   and select **I Saved My Codes**.

From now on, a sign-in with your password asks for a code. You get an
email in your mailbox when an authenticator app is added.

## When your administrator requires a second step

If your administrator requires a second step and you have none, the sign-in
portal shows **A Second Step Is Necessary** after you sign in with your
password. Choose one:

- **Authenticator App**: follow steps 4 to 6 above. The button is
  **Complete the Necessary Setup**.
- **Passkey**: under **Set Up a Passkey**, select **Add Passkey**. The
  sign-in portal then sends you to the sign-in page: sign in with the
  passkey. From then on, the passkey needs no second step.

If you have a passkey and no authenticator app, the sign-in portal asks for
the passkey after your password, and you set up nothing. You can add an
authenticator app once you are signed in.

## Move it to a new phone

Many authenticator apps copy your accounts to a new phone by themselves.
If yours does, you have nothing to do here. Otherwise, or if someone else
may have a copy of your setup:

1. Under **Second Steps**, select **Authenticator App**, and confirm it's
   you.
2. Select **Set Up Again**.
3. Add the new key to the app on your new phone, as in step 4 of
   [Set it up](#set-it-up), type the code it
   shows, and select **Complete Setup**.

The old setup works until you finish. Afterwards, codes from it no longer
work. Your backup codes do not change.

:::danger[Before you wipe your old phone]
Move the authenticator app to the new phone first. If you lose the app
and have no backup codes, you cannot sign in with your password until your
administrator helps you. See [When you can't sign in](cant-sign-in.md).
:::

## Remove it

1. Under **Second Steps**, select **Authenticator App**, and confirm it's
   you.
2. Read what changes, and select **Remove Authenticator App**.

Your backup codes stop working, and your devices no longer approve your
sign-ins. If your administrator requires a second step, you can set the app
up again on a new phone, but you cannot remove it.
