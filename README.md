## Section 1: Table with Team Members Information

| Name              | GitHub Username |
| ----------------- | --------------- |
| Rachel Gao        | rgao05          |
| Shritan Kondaveti | skondaveti-sys  |
| Nitya Vobugari    | nityavobugari18 |

## Section 2: Working Agreement
- We will communicate day-to-day using our group chat on iMessages. Occasionally we can call or use zoom if needed.
- "Done" for a pull request means that it is complete, doesn't cause any errors, and is reviewed by at least one team member.
- We will solve disagreements by bringing them up and discussing the problem with one another in a civil manner. Each of us can voice our thoughts on the matter and then as a team come to some sort of compromise where the issue is addressed/solved in a way that everyone agrees seems fit and benefits the project. If the disagreement is still unresolved we can ask an outside party for advice.

## Section 3: Project Domain
Our team was thinking of building some sort of public transportation helper. Some of us found that information like cost, time schedules, and routes were not easily accessible. We would have to dig through multiple links online, or read the many confusing signs on public transportation stops to get the information we needed. So this helper can make transit information less confusing to navigate and have all of it in one place. This would benefit other students like us, those who come from a low-income background, and senior citizens.

## Section 4: How to run it
1. Clone the repository: `git clone https://github.com/skondaveti-sys/Team3-workspace`
2. Make sure you are in the folder: `cd Team3-workspace`
3. Download all necessary dependencies:  `npm install`
4. Run `npm start` to run the server on your local machine (this first builds the Tailwind stylesheet into `public/style.css` automatically). After css is built, stop the server, and return back to terminal line.
5. Follow these next steps:
  - `cp .env.example .env`
  - go into the `.env` file and change SECRET_SESSION
6. Set up/Connect to MongoDB: `dc-up mongo`
  - To check that it is running make sure that when running `dps` it lists `mongo`. Finally connect by typing `mongo-dev` into your terminal. Type `exit` to leave the shell.
7. Run `npm start`  to run up the server again, and you should be able to view it on `http://localhost:3000/`
#### How to run tests:
(make sure to have run all the steps above first)
1. Run `npm test` in order to run all tests.
2. Run `npm test -- __tests__/addressesService.test.js` to run only tests for the addresses feature.
3. Run `npm test -- __tests__/outagesService.test.js` to run only tests for the outages feature.

## Feature: Report an outage
Go to `/outages`. Enter a station and a description of what is not working (for example "Elevator to platform B is out"), next you press "Report outage". The report is sent to the server (`POST /outages`), saved, and appears in the "Reported outages" list on the page without a reload. It is still there after a refresh or a server restart.

If either field is empty, the server answers 400 with "Enter both a station and a description of the problem." and nothing is saved. If the server cannot be reached, the page informs us of that. A malformed request body also gets a 4xx response, and the server keeps running.

Checking trips against reported outages is not built yet.

## Feature: Allowing User to Input Starting and End Address
This feature allows us to understand where the user is currently and then the destination they want to go to from what they type in. To use this feature, head to the `/addresses` route. There should be a form side by side, one side would allow the user to input the starting location and the other side would allow the user to input their destination.

## How an Admin is Made?
- Create an account following the regular sign up instructions (refer below to Authentication part in Sprint 4 changes section if needed).
- Connect to MongoDB: `mongo-dev`
- Run this command (change the email to the one used during sign up): `db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })`
- To verify admin change worked: `db.users.findOne({ email: "admin@example.com" })`
- Exit the shell: `exit`

## System Diagrams

![System Diagrams](images/sprint-4-sd.jpg)

## Sprint 3 Changes
1. Swap to MongoDB: Both the /addresses and /outages feature routes hit MongoDB. Both the repository files changed for these features. Rather than reading and writing to addresses.json and data outages.json, the data can now be more flexibly managed in MongoDB. When swapping from file to real database we ran into the exception. Changes were made to views/outages.ejs and dtos/outageDto.js as previously outage.id was used to refer to the assumed array position however now due to swapping to MongoDB outage.id becomes outage._id in order to get the real MongoDB id.
2. Jest tests for the service layer: Both services, addressesService.js and outagesService.js, now have Jest tests in the __tests__ folder (addressesService.test.js and outagesService.test.js). For addresses the tests check that empty or whitespace-only addresses are rejected, that addresses over 50 characters are rejected while exactly 50 is accepted, and that a valid journey is saved. For outages they check that a missing station, a missing description, whitespace-only fields, non-string fields, and no data at all are rejected, that valid input is trimmed before it is saved, and that listOutages returns what the repository has. Rather than connecting to MongoDB, the tests replace the repositories and the outage DTO with fakes using jest.unstable_mockModule, so they run in about a second with no database. To see it run npm install and then npm test, which should show 2 passing suites and 13 passing tests with MongoDB stopped.
3. HTMX: The "Report outage" form on `/outages` now uses HTMX instead of a fetch call. It sends `hx-post="/outages"`, and the server sends back just the new `<li>` from `views/partials/outage-item.ejs`. To see it, report an outage: it appears in the list without the page reloading. The old `public/outages.js` is gone.
4. Tailwind: The app is now styled with Tailwind. The input file is `src/input.css`, and `npm start` builds it into `public/style.css` automatically. The layout changes with screen size: on a phone everything stacks, and on a wider screen the two address fields sit side by side (`sm:grid-cols-2`) and the outage form sits next to the list (`lg:grid-cols-5`). To see it, open `/addresses` or `/outages` and make the browser window narrow and then wide.

## Sprint 4 Changes
1. Authentication: Adding this part to the web app allows the user to have a sense of themselves on the actual web app by having an account, being able to sign up for an account and login when revisiting the web app. When an account is made, passwords are hashed as well. The `express-session + connect-mongo` authentication was chosen so that revoking a user's account can be done instantly and not have to wait on an expiration (if token based authentication was done instead). Once you followed the steps in Section 4, to sign up for an account head to this route, `/signup`, input an email that would like to be associated with your account and make a password. To log into your account, head to `/login`, input the same email and password you used when creating the account.

### Health check

`GET /health` returns `{"status":"ok"}` with a 200 and `Content-Type:
application/json`. It is registered before any auth middleware, so it
needs no login. To check it, run `curl -i http://localhost:3000/health`

### Accessibility audit

**Keyboard walkthrough.** I tabbed through `/addresses` and `/outages`
using only the keyboard. Every link, input and button was reachable in a sensible order.

**Skip link.** When I first tested, the "Skip to main content" link
appeared on the first Tab but did nothing, because no element had
`id="main"`. The Tailwind restyle added `id="main"` to `<main>` on
`/addresses` and `/outages`, which fixed it. To check: load `/addresses`,
press Tab once to reveal the link, press Enter, then press Tab again.
Focus lands on the Start address input which is the first control in the main
content.

**Labels.** Every input on /addresses and /outages has a `<label for>`
matching its `id`; I checked by inspecting each input.

**Focus after updates.** I submitted a report on /outages with the
keyboard. Focus landed on: start address.

**Contrast.** I ran Lighthouse's accessibility audit on `/addresses`. It
scored 100, and the contrast audit passed for resting states. Lighthouse
does not check hover or focus states, so I measured those by hand in
DevTools by forcing `:hover` and `:focus` and reading the ratio from the
color picker: "Find route" button on hover is above 4.5:1, and the skip link
on focus is is also above 4.5:1. So it passed the check.
To verify: open DevTools, select the element, click `:hov` and check the
state, then click the color swatch in the Styles pane to read the ratio.

## Design Decisions

### Sprint 2
Shritan Kondaveti: I created the feature that reports the outages. I made the decision to create a check that makes sure the station and description are filled in is in the service file (outagesService.js), not the controller. The controller simply just passes the form data to the service and sends back whatever the service says. An alternative is to do the check in the controller. That would have been worse because we won't be able to test the rule without faking a request, and any other code that creates an outage would skip the check.I think what we have is a lot better overall because the service only works with plain data, so the rule can be tested on its own and applies everywhere.

Rachel Gao: For the address feature I placed validations in both the controller layer and the service layer. The reason for this is because in the controller level I wanted to check to make sure the addresses/stations inputted were strings and not coordinates or a bunch of random numbers. This relates to a request being well-formed. Because if the address/station is not even valid or is a request we can't take, it would send an error right away instead of just allowing it to continue to the service layer. This is why I chose not to put all the validation in the service layer even though that could have been an option. Then in the service layer validation relating to business rules were implemented here, including both the start and end addresses being inputted and not empty, and also making sure the user isn't inputting paragraphs.

Nitya Vobugari: For the address form I made the browser submit with fetch in public/app.js instead of a normal form POST that reloads the page. Our controller answers with JSON, either the saved route or an error message with a 400 status, so the script checks response.ok and writes that message into an aria-live area on the same page, and the user keeps what they typed. The alternative was a plain form POST where the controller re-renders addresses.ejs with an error variable. That works without JavaScript, but a full reload on every submit means a screen reader has to read the page again, and the controller would have to build page data for every failure. The cost of my version is that the page depends on JavaScript: if app.js fails to load, the form falls back to a plain POST and shows raw JSON.

### Sprint 3
Shritan Kondaveti: In this sprint, I wrote Jest tests for our service layer with the repositories mocked using `jest.unstable_mockModule`, following Unit 13, instead of testing against a real MongoDB. Our services, `saveAddresses` and `createOutage`, hold the rules like required fields and the 50-character limit, and they only call the repository through its exported functions therefore a mock can stand in for it. That keeps the suite at about one second and lets it pass with no database running, which is required in this sprint. It also lets a test check that the repository was never called when input is rejected. An alternative would be to run integration tests against a real MongoDB. That would have
cost us a running database for every test run and slower tests. The tradeoff is that mocked tests can't catch bugs between layers, such as a view reading `_id` when the DTO returns `id`, so we still have to check that by hand in the browser.

Rachel Gao: For the schema shape nothing much was weighed. For the addresses we designed it so that we need both the start and end addresses to be saved, so the alternative to design it without the `required: true` or to design it without either start or end wouldn't make much sense. For the outages we designed it so that both a station and description is required and in the shape of the schema. Here there is a feasible alternative where just the station can be required however we did not design it that way because we believed it would be more helpful to have a description of the outage and not just simply stating there is one at a specific station/location. The cost of not requiring a description would mean inefficient maneuvering and addressing of the issue on the journey path. Without the description, specifics on how to help the elderly and disabled would be unknown. All the types in the schema are strings as that is what was the most fitting for what we are building.

Nitya Vobugari: I converted the “Report outage” form to HTMX. The form uses hx-post, and the server returns one `<li>` from the partial views/partials/outage-item.ejs. The alternative was keeping the fetch code in public/outages.js, which built each new list item in the browser with buildItem. I chose HTMX because that form was the only interaction on the page that did a manual fetch and DOM update, and the outages page has no delete or edit to convert instead. Now one EJS partial renders both the rows on page load and each new row, so the markup and the id live in one place. Keeping the old way would have meant a second copy of the list-item markup in JavaScript that had to stay in sync with the template, and the move to MongoDB had already broken that script once when ids changed from id to _id. The tradeoff is that the page now depends on the htmx script loading, and the server has to check the HX-Request header to return a fragment instead of JSON.

### Sprint 4
Shritan Kondaveti: I registered GET /health before the auth middleware so it needs no login. The alternative was putting it behind requireLogin like our other routes. That would have been consistent, but a monitoring tool or deployment platform polling the app has no session and therefore it would get a redirect or a 401 and report the app as down when it is actually fine. The cost of my choice is that the route is public, so it returns only {"status":"ok"} and nothing about the database or users.

Rachel Gao: For the authentication I chose to do an `express session + connect mongo` based one instead of using tokens. This is fitting as our web app was swapped to using MongoDB. While using a token based authentication would mean that any sever that knows the signing secret would be able to verify the token instantly, and scales across many servers, we weighed the cost of using token based authentication more heavily. Express session allows for instant revoking of access while token doesn't. If someone were to use our outage feature to post outages that aren't actually real or posting malicious content, using the session based allows us to revoke their access/account to the web app right away. However using token based authentication would mean they would continued access to the web app until their token expires.

Nitya Vobugari: I chose to implement outage ownership and role authorization inside the `outagesService` rather than placing the authorization logic in the controller. An alternative would have been to check whether the logged-in user owns an outage directly in `outagesController`. However, keeping this rule in the service layer makes the authorization logic part of the application's business rules, so it can be consistently enforced regardless of which controller or route calls the service. This is especially important because both regular members and admins have different deletion permissions. Placing the check only in the controller could lead to duplicated logic or an authorization bypass if another route later calls the service without repeating the check. Although service-layer authorization requires passing the authenticated user into the service, it provides a more centralized and maintainable security boundary.
