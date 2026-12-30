---
title: Use your setup link
description: Choose how you sign in, with the setup link or the PIN your administrator gave you.
sidebar:
  order: 1
---

Your administrator gives you a setup link, where you choose how you sign
in to your address. It looks like
`https://accounts.tambora-supply.test/r/…`. When a link is hard to send,
they give you a PIN instead. You need this even if you use your address only
to get into an app and never read mail there.

If your administrator gave you a password instead, [sign in](sign-in.md)
with it, then [change it](../sign-in-and-security/password.md#change-your-password)
or [add a passkey](../sign-in-and-security/passkeys.md).

:::tip[Your own language]
To read the page in your language, select **Language** in the top bar
before you start. See
[Profile & Preferences](../profile/profile-and-preferences.md#language-and-theme-in-the-top-bar).
:::

## Set up with the link

:::caution[The link works one time]
- You can open the link for 7 days. Opening it changes nothing.
- When you select **Begin setup**, the link stops working.
  You then have 30 minutes to finish.
- After 30 minutes, the page says the link has expired. What you set up is
  kept: if you set a password or added a passkey, sign in with it. If you
  set up nothing, ask your administrator for a new link.
:::

Before you select **Begin setup**:

- Use the phone or computer you will sign in with.
- Decide how you will sign in: a passkey, or a password.
- If you choose a password, install an
  [authenticator app](../sign-in-and-security/authenticator-app.md) on your
  phone first: your administrator may require one (step 4).

1. Open the setup link in your browser. The page shows your address,
   such as `alice@tambora-supply.test`.
2. Select **Begin setup**.
3. Choose how you will sign in. You need at least one way:
   - **Passkey** (recommended): select **Add Passkey**, then confirm with
     your fingerprint, face or screen lock when your phone or computer
     asks. You then need no password. See
     [Passkeys](../sign-in-and-security/passkeys.md).
   - **Password**: type a password and select **Set password**, or select
     **Generate a password for me**.

   Later, add a second way, such as a passkey on another device. The sign-in
   portal never emails you a link to reset your password, so the second way
   is what lets you in when the first one fails. With only one phone, a
   passkey kept by Apple, Google or a password manager is copied to your next
   phone with that account.
4. If an **Authenticator App** card appears after you set a password,
   you can add a second step to your sign-in: select **Set up an
   authenticator app** and follow
   [Authenticator app](../sign-in-and-security/authenticator-app.md#set-it-up).
   When the card shows **Necessary**, your administrator requires it:
   set it up now, or the sign-in portal asks you for it right after you
   sign in.
5. Select **Finish and sign in**, then
   [sign in](sign-in.md) with the passkey or password you set up.

**Finish and sign in** appears only once you have a way to sign in.

If you close the page before you finish, open the sign-in portal's address
with `/setup` after it, such as `https://accounts.tambora-supply.test/setup`,
in the same browser, within the 30 minutes. The setup link itself does
not open the setup again.

:::caution[A generated password is shown once]
If you select **Generate a password for me**, the page shows the
password one time. Before you go on, copy it into your password manager
(an app that keeps your passwords), or write it down.
:::

## Set up with the PIN

1. Open the address your administrator gave you with the PIN, by default
   `https://accounts.<your domain>/r`, such as
   `https://accounts.tambora-supply.test/r`. The page is **Set Up Your
   Account**.
2. Enter your **Email address** and the 8-digit **PIN**. Spaces in the
   PIN do not matter.
3. Select **Continue**, then follow steps 3 to 5 above.

After too many wrong PINs, the PIN stops working. Ask your administrator
for a new one.

## When the link has expired

The page says **Link Expired or Invalid** when:

- the link is more than 7 days old;
- the link or PIN was already used;
- your administrator made you a newer link, which cancels the older one.

Ask your administrator for a new link. If you do not know who that is, see
[Ask your administrator](../sign-in-and-security/cant-sign-in.md#ask-your-administrator).

:::danger[A link you never used]
If you see this page for a recent link you never used, tell your
administrator at once. Someone else may have used it to set up your
sign-in.
:::

## After a security reset

If your administrator reset how you sign in, the page says **Reset Your
Credentials** instead of **Welcome**. Follow the same steps.

The page may also list **Actions taken to secure your account**. Read the
list: it tells you what to set up again after you sign in, such as your
mail apps, your backup codes or the devices that approve your sign-ins.

## The first time you sign in

The sign-in portal asks you to fill in your **Name**, **Language** and
**Time Zone** before you go on (see
[Profile & Preferences](../profile/profile-and-preferences.md)). When you
save them, you get an email in your mailbox saying that it is ready. Then:

- for your mail, [set up your mail app](../email/set-up-a-mail-app.md) or
  [open webmail](../email/webmail.md);
- if you only need an app, go back to the app and sign in there. Read
  [Messages about your sign-in](an-app-sent-you-here.md#messages-about-your-sign-in)
  first: warnings about your sign-in go to a mailbox you may never open.
