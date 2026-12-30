---
title: Filters, out-of-office replies and forwarding
description: Sort incoming mail into folders, answer automatically while you are away, and send your mail on to another address, from webmail's settings.
sidebar:
  order: 4
---

Webmail's **Settings** has three sections that act on mail as it arrives:
**Filters**, **Out of Office** and **Forwarding**. They run on the mail
system itself, not in your browser, so they work while webmail is closed,
and every mail app you use sees the result.

:::note
If you do not see these sections, or saving fails, your administrator may
have turned them off for your address. Ask them.
:::

## Sort mail into folders

1. In webmail, select **Settings**, then **Filters**.
2. Select **Create**.
3. Give the filter a **Filter name**, such as "Invoices".
4. Under **For incoming mail:**, choose **matching all of the following
   rules** or **matching any of the following rules**, and fill in the rule,
   for example: Subject **contains** "invoice".
5. Under **...execute the following actions:**, choose **Move message to**
   and the folder.
6. Select **Save**.

Filters act on new mail only, not on messages already in your mailbox.
They run in their list's order, top first.

:::tip
To test a filter, send yourself a message that matches it, from another
address.
:::

## Reply while you are away

1. In webmail, select **Settings**, then **Out of Office**.
2. Under **Reply message**, write the **Subject** and the **Body**.
3. Set the **Start time** and **End time**, so you do not have to remember to
   turn it off.
4. Set **Status** to **On**.
5. Select **Save**.

To test it, set a **Start time** that has passed, and send yourself a
message from a personal address. Check that the reply comes. Then set the
**Start time** back to when you leave: until you do, everyone who writes to
you gets the reply. Test from your own address rather than a coworker's:
a sender gets the reply only once in each **Reply interval** (below).

Set it here even if you read your mail in a mail app such as Outlook. A
mail app's own automatic reply works, if at all, only while that app is
open.

Each sender gets your reply once, not once for every message: **Reply
interval**, under **Advanced settings**, sets how many days pass before the
same sender gets it again.

If you receive mail sent to a group address you belong to, such as
`support@tambora-supply.test`, add it to **My e-mail addresses** under
**Advanced settings** to answer that mail too. **Fill with all my
addresses** adds every address you can send from. If your coworkers answer
that mail while you are away, leave the group address out: people would get
your away message although someone is there.

The replies you send are listed in
[Mail History](mail-history-and-mail-app-access.md#mail-history), as
automatic replies.

## Forward your mail to another address

1. In webmail, select **Settings**, then **Forwarding**.
2. Under **For incoming mails execute the following action:**, choose:
   - **Redirect to**: your mail goes to the other address, and none stays
     here;
   - **Send copy to**: a copy goes to the other address, and your mail stays
     here too.
3. Enter the address.
4. Set **Status:** to **On**.
5. Select **Save**.

:::caution
With **Redirect to**, nothing stays in your mailbox. If the other address
stops working, the mail is lost to you. **Send copy to** is the safer
choice.
:::

A forward also carries the messages about your sign-in, such as a changed
password. If you are not sure that you may send work mail to a personal
address, ask your administrator first.

## Check your rules after a break-in

A filter or a forward that someone else added can send your mail to them
quietly, and it keeps working after you change your password. If someone
else may have used your account, or your outgoing mail is held, look at
**Filters**, **Out of Office** and **Forwarding**, and delete what you did
not create. For the other steps, see
[When someone else used your account](../sign-in-and-security/someone-else-used-your-account.md).

The forwards and automatic replies your mailbox sends are also listed in
**Mail History**. See
[Mail History and Mail App Access](mail-history-and-mail-app-access.md).
