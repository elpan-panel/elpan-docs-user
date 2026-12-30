---
title: Use your organization's git server
description: Sign in to the git server your administrator set up, clone and push over HTTPS with git-credential-oauth or Git Credential Manager, make an access token for a program that can't open a browser, and what happens when you lose access.
sidebar:
  order: 6
---

If your administrator set up a git server, such as
`https://git.tambora-supply.test/`, you sign in to it with your address.
There is no other account to make.

## Open it in the browser

1. Open the address your administrator gave you.
2. If a sign-in button appears, select it. It opens the sign-in portal.
3. [Sign in](../getting-started/sign-in.md) as you always do.

You are back on the git server, signed in. Your name there is the first
part of your address: `alice` for `alice@tambora-supply.test`. If somebody
already has that name, or the git server reserves it, the domain is added
to it, as in `admin-tambora-supply.test`.

If the portal says you can't use the app, you are not in a group that may
use the git server. Ask your administrator.

## Clone and push

Copy the repository's address from its page. It starts with `https://`;
SSH addresses don't work on this git server.

The easiest way to sign in from git is a helper that opens your browser.
Install one of these on your computer:

- [git-credential-oauth](https://github.com/hickford/git-credential-oauth)
- [Git Credential Manager](https://github.com/git-ecosystem/git-credential-manager),
  which comes with Git for Windows

Then use git as usual:

```
git clone https://git.tambora-supply.test/alice/shop.git
```

The first time, your browser opens. Sign in, allow it, and git goes on by
itself.

:::note[Your mailbox password doesn't work in git]
If git asks for a username and a password, no helper is installed. Install
one, or use an access token as the password.
:::

## Make an access token

A program that can't open a browser, such as a script, needs an *access
token* instead of a password.

1. On the git server, open **Settings**, then **Applications**.
2. Make a token. Give it only the access the program needs.
3. Copy it. The git server shows it once.

In the program, use your name on the git server as the username and the
token as the password. Anyone who has the token can use the git server as
you, so delete it there when you no longer need it.

## If you lose access

If your administrator takes you out of the group, the web page, git and
your access tokens all stop working within a minute. Your repositories are
kept. When you are back in the group, sign in again.
