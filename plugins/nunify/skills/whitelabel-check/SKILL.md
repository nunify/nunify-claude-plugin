---
name: whitelabel-check
description: Check whether a Nunify event is ready to go out under the customer's own brand: a white-label mobile app for the App Store and Play Store, a custom web address, and email sent from their own domain. Use when the user asks if their white-label setup is complete, why their app has not been submitted, whether their DNS is right, or what is left before launch.
---

# White-label readiness check

White-labelling has three independent parts. An event can have any of them:

- **Mobile app**: the event's own app on the App Store and Play Store.
- **Web address**: the event website on the customer's own domain.
- **Mailer**: event email sent from the customer's own domain.

This check produces a list of what is done, what is missing and who has to do each missing thing.

## Where the facts come from

The Nunify tools do not return white-label settings. They live on one page of the CMS: the event's **Settings, then White-labelling**. So:

1. Find the event with `search_events` so you have its name, code and dates.
2. Ask the user to open that page and either paste what it shows or share a screenshot of each card.
3. Check what you were given against the lists below.

Never report an item as done because it is likely. If the user has not shown it, mark it **not checked**. Do not ask for passwords, and tell the user to cover the review login's password in any screenshot.

Start by asking which of the three parts the event has bought. A part that is not on the plan shows as read-only on the page; report it as not included and skip its checks.

## Mobile app

The page has a "Before you submit" list. All eight must be filled in, because the stores reject incomplete listings:

| Item | Rule |
| --- | --- |
| App name | 30 characters at most. Must be unique on the App Store. |
| App icon | Set in the Event app designer. |
| Splash image | Set in the Event app designer. |
| Cover image | The Play Store feature graphic, 1024 by 500. Google refuses a listing without one. |
| Short description | 80 characters at most. |
| Full description | 4,000 characters at most. |
| App Store account name | The customer's Apple developer account. |
| Play Store account name | The customer's Google Play developer account. |

Also check:

- **Subtitle**: 30 characters at most.
- **Store review access**: a review login has been created. Both stores need a working login to review the build.
- **Developer accounts**: Nunify has been given access to the customer's Apple developer and Google Play accounts. This is done outside the CMS, so ask.
- **Store links**: they appear only once the build is approved and live. Their absence before then is normal.

Count the characters of the name, subtitle and descriptions yourself and report any that are over. Offer to shorten them.

Tell the user that store review is outside Nunify's control and usually takes days, sometimes longer on a first submission. If the event is less than three weeks away and the listing is not ready, call that out as the main risk.

## Web address

1. A custom domain is saved. It must be a bare hostname such as `events.example.com`: no `https://`, no path.
2. A **CNAME** record for it points at `app.nunify.app`.
3. The page's status is one of:
   - **Not checked yet**: no CNAME found. The record is missing, wrong, or still spreading. DNS changes can take up to 48 hours.
   - **CNAME found: verification pending**: the record is right. Nunify still has to complete verification.
   - **Live**: done.

If the page says the domain points somewhere else, the CNAME has the wrong target.

## Mailer

1. **Mail domain** is saved. It should be a subdomain the customer controls, such as `mail.example.com`. It cannot be changed once DNS records are generated, so check the spelling before that step.
2. **DNS records** are generated and each shows **Verified**. Report the count the page gives, such as "3 of 5 records verified", and name each record that is not verified with its type and name. "Not checked yet" means nobody has pressed Check records.
3. **Domain** shows DNS verified. Until then, email goes out from Nunify's domain.
4. **Sender**: the from address is on the mail domain. Left empty, a default address is used and the sender name is the event name.
5. **Secure tracking links**: the status should be **Enabled**. "Not set up" needs one click on the page. "Setup failed" usually means the tracking DNS record is missing.

For a record that will not verify, compare the value the page expects with the value it says is currently in DNS. The usual causes are: the DNS provider added the domain a second time to the record name, the value was pasted with quotes or a trailing space, or there are two SPF records where there must be one.

## Report

Give a short verdict first: **Ready**, **Ready except** a named list, or **Not ready**. Then one table per part:

| Item | Status | What to do | Who |
| --- | --- | --- | --- |

- Status is Done, Missing, Waiting or Not checked.
- "Who" is the organiser, their IT or DNS administrator, Nunify, or the app stores.

End with the next three actions in order, putting anything that takes waiting time first: DNS changes and store review start the clock, so they come before copy edits.

## What this check cannot do

It cannot look up DNS itself, see the store review status, or change any white-label setting. Changes are made on the White-labelling page, and questions about a stuck verification or build go to Nunify support.
