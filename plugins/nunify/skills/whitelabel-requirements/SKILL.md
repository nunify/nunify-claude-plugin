---
name: whitelabel-requirements
description: Explain what a Nunify customer has to prepare to go out under their own brand: a white-label mobile app on the App Store and Play Store, the event website on their own domain, and event email from their own domain. Use when the user asks what is needed for white-labelling, for image sizes or text limits for the app listing, what DNS records to add, or what to send their designer or IT team.
---

# White-label requirements

White-labelling has three independent parts. Ask which the customer has bought before listing requirements, and cover only those:

- **Mobile app**: the event's own app on the App Store and Play Store.
- **Web address**: the event website on the customer's own domain.
- **Mailer**: event email sent from the customer's own domain.

Everything is entered on one page of the Nunify CMS: the event's **Settings, then White-labelling**. The app icon and splash image are set in the **Event app designer**.

This skill gives the requirements. It cannot read or change an event's white-label settings: the Nunify tools do not cover them. Do not say whether a particular event is ready; say what is needed and where to enter it.

## Mobile app

### Images

| Image | Size in pixels | Notes |
| --- | --- | --- |
| App icon | 1024 by 1024 | Square. The launcher icon and the logo inside the app. |
| Splash image | 1080 by 1920 | Portrait. Shown while the app opens. |
| Cover image | 1024 by 500 | The feature graphic on the Play Store listing. Google refuses a listing without one. |

Nunify rejects an image that is not exactly these dimensions, so export at the exact size; do not send something close and expect it to be scaled.

### Store listing text

| Field | Limit | Notes |
| --- | --- | --- |
| App name | 30 characters | The title on both stores. Must be unique on the App Store. |
| Short app name | optional | Shown under the icon on phones. Blank uses the app name. |
| Subtitle | 30 characters | |
| Short description | 80 characters | |
| Full description | 4,000 characters | |

When the user gives draft text, count the characters and say which fields are over. Offer a shorter version that keeps their meaning.

### Accounts and access

- **Apple developer account** in the customer's name, with its account name entered on the page.
- **Google Play developer account** in the customer's name, with its account name entered on the page.
- **Access for Nunify** to both accounts, so the build can be submitted. This is arranged with Nunify, outside the CMS.
- **Store review login**: created with one click on the page. Both stores need a working login to review the app.

Opening developer accounts is the slowest step for most customers, because Apple and Google verify the organisation. Tell the user to start it first.

### Timing

The stores review every app, and Nunify does not control how long that takes. It is usually days and can be longer for a first submission. Advise having everything in at least three weeks before the event. Links to the finished app appear on the page once it is approved and live.

## Web address

1. Choose a hostname on a domain the customer controls, such as `events.example.com`.
2. In the customer's DNS, add a **CNAME** record for that hostname pointing at `app.nunify.app`.
3. Enter the hostname on the page as a bare hostname: no `https://` and no path.
4. Press Check DNS. When the record is found, Nunify completes the verification and the site goes live on that address.

DNS changes can take up to 48 hours to spread.

## Mailer

1. Choose a mail domain. Use a subdomain the customer controls, such as `mail.example.com`, not the main domain. **It cannot be changed once DNS records are generated**, so settle the spelling first.
2. Save it on the page and press Generate DNS records. The page then lists the records to add, each with a type, name and value.
3. Add every record in the customer's DNS exactly as shown, then press Verify. Spreading can take a few hours.
4. Set the sender: the from address is always on the mail domain, so only the part before the `@` is chosen. Left empty, a default address is used, and the sender name defaults to the event name.
5. Set up secure tracking links: one click on the page once the domain is verified.

Until the domain is verified, email keeps going out from Nunify's own domain, so nothing breaks while DNS is pending.

The exact record values are generated per domain. Never invent or guess them; the user reads them from the page.

## Handing it over

Customers usually pass this to two people. Offer to write each a short brief:

- **Designer**: the three images with exact pixel sizes, and the text fields with their limits.
- **IT or DNS administrator**: the CNAME for the web address, and the mail records once they are generated.

Put the slow items first in any plan: developer accounts, then DNS, then store review. Text and images can be prepared while those are in progress.

For anything that will not verify or a build that is stuck, the user contacts Nunify support.
