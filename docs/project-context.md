# TravelAgency project context

TravelAgency is a WEB1 group project for travelers exploring Albania and the Balkans.

## Visitor journey

Visitors can browse destinations, open a destination page, or select **Request a Quote** from Home or Destinations. The link takes them directly to the form at `contact.html#quote`.

## Planned pages

| Page | Purpose |
| --- | --- |
| `home.html` | Introduce the agency and link to destinations and quote requests. |
| `destinations.html` | Browse and filter destinations by interest. |
| Destination pages such as `ksamil.html` | Show highlights and activities for a selected destination. |
| `contact.html` | Show contact details and collect trip preferences for a personalized quote. |
| `compare.html` | Compare selected destinations by climate, activities, and recommended travel months. |

## Quote requests

The form asks for a name, email address, destination, departure date, and number of travelers. Visitors can also add a phone number and a message. The current prototype has a disabled **Send request** button and does not deliver requests.

The main site runs in the browser with static files and client-side data. Accounts, bookings, and live weather are outside the first version. Contact Us is a candidate for the separate React exercise.
