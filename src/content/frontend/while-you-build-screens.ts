import type { Step } from "../types";

export const screenSteps: Step[] = [
  {
    id: "screen-states",
    group: "Every screen",
    title: "Handle every state, not just the happy one",
    teaser: "Loading, empty, error, offline, and a real address for every screen.",
    intro:
      "Real users meet slow networks, empty accounts, and failed requests every day. Each screen needs an answer for all of them, not only for the moment when everything works.",
    outcome: "No screen is ever blank, stuck, or lost.",
    points: [
      {
        id: "loading-empty-error",
        title: "Every data view has loading, empty, and error states",
        summary:
          "Every screen that loads data shows something useful while it loads, explains what to do when there is nothing to show, and offers a retry when loading fails.",
        why: "Users judge the app by what they see while waiting or when something fails. A blank screen or an endless spinner looks like a broken app.",
        ifMissed: "Users stare at blank pages, click again and again, and call support.",
        example:
          "A new client opens their dashboard before adding any data. The page is blank, so they think the app is broken and raise a support ticket.",
        gain: "Users always know what is happening and what to do next.",
        owner: "Frontend lead",
        goodEnough:
          "Every data view has a loading state shaped like the content, an empty state with a next step, and an error state with a clear message and a retry. No spinner runs forever.",
        howOften: "Checked in design and code review for every new screen.",
        proof: "The shared loading, empty, and error components, and a review checklist that includes them.",
      },
      {
        id: "contained-failures",
        title: "One failure does not break the whole page",
        summary:
          "If one part of a page fails, only that part shows an error. If the whole app crashes, users see a friendly page with a way back, and the crash is reported.",
        why: "A bug in a small widget should not take down the screen around it, or throw away what the user was doing.",
        ifMissed: "One bad record in a side panel turns the whole screen white, with no message and no report.",
        example:
          "A chart cannot handle a missing value. Instead of hiding the chart, the whole dashboard goes blank for every user of that account.",
        gain: "Problems stay small, users can carry on, and the team hears about every crash.",
        owner: "Frontend lead",
        goodEnough:
          "Main page areas catch their own errors and show a message in place. A crash page offers a way back and a reference the user can quote, and every crash is reported to error tracking.",
        howOften: "Set up once. Checked when new page areas are added.",
        proof: "A test or demo showing a failing area contained, and the crash report it created.",
      },
      {
        id: "slow-and-offline",
        title: "Slow or lost connections are handled",
        summary:
          "When the connection is slow or drops, the app says so, keeps what the user typed, and lets them try again when it is back.",
        why: "Mobile users move in and out of signal, and office networks have bad moments. The app should bend, not break.",
        ifMissed: "A dropped connection wipes a long form, or a save fails without anyone noticing.",
        example:
          "A field engineer fills in a long report on a phone. The signal drops as they press save, the page shows an error, and the report is gone.",
        gain: "Bad connections cost users a moment, not their work.",
        note: "Working fully offline is a large feature of its own. Most apps only need to notice it, warn, and keep the user's input.",
        owner: "Frontend lead",
        goodEnough:
          "Lost connection is detected and shown, typed input survives a failed save, slow actions show progress after a second or two, and the user can retry.",
        howOften: "Checked before go-live, and for every new form.",
        proof: "A test of the main forms with the network slowed down and cut off.",
      },
      {
        id: "addressable-screens",
        title: "Every screen has its own address",
        summary:
          "Each screen, and its important state such as filters, tabs, or the open record, has an address that survives refresh, back, and sharing.",
        why: "Users refresh, use the back button, open things in new tabs, and send links to colleagues. All of that depends on the address.",
        ifMissed:
          "Refreshing throws away the user's filters, the back button leaves the app, and shared links open the wrong place.",
        example:
          "A manager filters a report to one region and sends the link to a colleague. The colleague sees the unfiltered report and decides on the wrong numbers.",
        gain: "Links, bookmarks, and the back button work the way people expect.",
        owner: "Frontend lead",
        goodEnough:
          "Screens and key state have their own addresses, refresh and back keep the user in place, unknown addresses show a not-found page, and pages the user may not open show a no-access page.",
        howOften: "Checked for every new screen.",
        proof: "A test that opens key screens from saved links, refreshes, and goes back.",
      },
    ],
  },
  {
    id: "forms",
    group: "Every screen",
    title: "Make forms safe to use",
    teaser: "One click does one thing, errors are clear, and work is never lost.",
    intro:
      "Forms are where users do real work: orders, payments, settings. They must never do things twice, confuse people, or throw away what was typed.",
    outcome: "Forms are safe, clear, and never lose work.",
    points: [
      {
        id: "no-double-submit",
        title: "One click does one thing",
        summary:
          "While a form is being sent, it cannot be sent again. Important actions carry a unique request number, so the server can ignore a repeat.",
        why: "People double-click, and slow responses make them click again. Without protection, that creates duplicate orders, payments, or messages.",
        ifMissed: "Customers are charged twice, and the team spends days cleaning up duplicates.",
        example:
          "The payment page is slow on a busy evening. Customers click Pay again, and 40 of them are charged twice.",
        gain: "No duplicates, however impatient the user or slow the network.",
        note: "The unique request number only helps if the server checks it. That part is in the Backend track's 'Keep data correct' step.",
        owner: "Frontend lead",
        goodEnough:
          "Submit controls are disabled while a request is in progress and come back if it fails, and payments and other important actions send a unique request number with every attempt.",
        howOften: "Checked for every new form.",
        proof: "A test that double-submits key forms and shows only one result.",
      },
      {
        id: "clear-validation",
        title: "Validation is clear and matches the server",
        summary:
          "Forms check input as the user goes, using the same rules as the server, and show the server's errors next to the right field.",
        why: "Users should learn about a mistake at the field, in plain words, not from a vague error after pressing save.",
        ifMissed:
          "The form accepts something the server rejects, and the user sees 'Something went wrong' without knowing what to fix.",
        example:
          "The form allows a 60-character name, but the server stops at 50. Users get an error after saving, with no hint, and give up.",
        gain: "Fewer failed saves, fewer support calls, and data that arrives clean.",
        note: "Checks in the browser are for convenience. The server must check everything again, because anyone can skip the browser.",
        owner: "Frontend lead",
        goodEnough:
          "Browser checks use the same limits and formats as the server, errors say what is wrong and how to fix it, and server validation errors appear at the matching fields.",
        howOften: "Checked whenever a form or its server rules change.",
        proof: "The shared validation rules, and a test showing a server error at the right field.",
      },
      {
        id: "keep-work",
        title: "Unsaved work is not lost",
        summary: "Users are warned before they leave a page with unsaved changes, and long forms keep a draft.",
        why: "Losing ten minutes of typing is one of the fastest ways to make people hate an app.",
        ifMissed: "A misclick, a closed tab, or an expired session throws away work, and the user has to start again.",
        example:
          "A user writes a long reply, clicks a menu link by mistake, and the reply is gone without a warning.",
        gain: "Users trust the app with long or important work.",
        owner: "Frontend lead",
        goodEnough:
          "Leaving a page with unsaved changes asks for confirmation, and forms that take more than a few minutes keep a draft that survives a refresh, without storing sensitive fields.",
        howOften: "Checked for every new long form.",
        proof: "A demo of the warning, and of a draft surviving a refresh.",
      },
    ],
  },
  {
    id: "api-calls",
    group: "Data and API",
    title: "Call the API safely",
    teaser: "Clear errors, deliberate retries, and no stale answers.",
    intro:
      "Almost every screen depends on the backend. Handle its answers in one consistent way, including when it is slow, failing, or answering out of order.",
    outcome: "API problems turn into clear, safe behavior on screen.",
    points: [
      {
        id: "error-mapping",
        title: "API errors become clear messages, in one place",
        summary:
          "One shared layer turns every kind of API error into the right behavior: sign in again, no access, not found, conflict, fix this field, or try again later.",
        why: "If each screen handles errors its own way, users get a mix of raw codes, silent failures, and wrong advice.",
        ifMissed:
          "Users see technical messages, some failures show nothing at all, and support cannot match a complaint to the server logs.",
        example:
          "Two people edit the same record. The second save fails with a conflict, but the screen says 'Saved', and the change is quietly lost.",
        gain: "Every failure tells the user what to do, and support can trace it.",
        owner: "Frontend lead",
        goodEnough:
          "One layer maps each error type to a standard behavior and message, never shows raw technical errors, and shows a reference ID that support can match to the server logs.",
        howOften: "Set up once. Checked when the API adds new error types.",
        proof: "The error mapping table, and an example error screen with its reference ID.",
      },
      {
        id: "timeouts-retries",
        title: "Timeouts and retries are deliberate",
        summary:
          "Every request has a time limit, and only requests that are safe to repeat are retried automatically, a few times, with growing waits.",
        why: "Without a time limit, a hung request leaves the screen stuck. Blind retries can repeat a payment, or flood a server that is already struggling.",
        ifMissed:
          "Screens hang forever on a slow call, or every open browser retries at once and keeps the backend down.",
        example:
          "The API has a five-minute outage. Thousands of open tabs retry every second, and the flood keeps the API down for an hour.",
        gain: "Short glitches fix themselves, and real outages are not made worse.",
        owner: "Frontend lead",
        goodEnough:
          "Every request has a timeout. Only reads, and writes the server can safely repeat, are retried automatically, at most a few times with growing, randomized waits. Users can retry the rest themselves.",
        howOften: "Set up once. Reviewed when new kinds of calls are added.",
        proof: "The shared request settings for timeouts and retries.",
      },
      {
        id: "no-stale-answers",
        title: "Old answers never replace new ones",
        summary:
          "When the user changes a search or filter, or leaves the page, older requests are cancelled or ignored.",
        why: "Responses do not always arrive in the order they were sent. A slow old answer can overwrite the one the user actually asked for.",
        ifMissed: "Screens show results for a search the user already changed, and nobody can explain why.",
        example:
          "A user searches for 'Smith', then quickly changes it to 'Smithson'. The slower 'Smith' results arrive last, and the user opens the wrong customer.",
        gain: "What is on screen always matches what the user asked for.",
        owner: "Frontend lead",
        goodEnough:
          "Requests for searches, filters, and page changes are cancelled or ignored when a newer one starts or the user leaves, and a test covers responses arriving out of order.",
        howOften: "Checked for every screen with search or filters.",
        proof: "The shared request handling, and the test for out-of-order responses.",
      },
    ],
  },
  {
    id: "data-correct",
    group: "Data and API",
    title: "Keep data correct on screen",
    teaser: "Fresh after every change, and safe when the API changes.",
    intro:
      "Data on screen is a copy of what is on the server. Make sure the copy stays fresh, and that changes to the API cannot quietly break it.",
    outcome: "What users see matches what is really stored.",
    points: [
      {
        id: "fresh-data",
        title: "Data is refreshed after every change",
        summary:
          "Cached data has a set freshness time, and after the user changes something, every view that shows it updates.",
        why: "Caching makes the app fast, but stale data looks like a bug, or leads users to act on old information.",
        ifMissed: "Users change a record and still see the old value elsewhere, then change it again or report a bug.",
        example:
          "A user updates a customer's address. The order screen still shows the old one, and the delivery goes to the wrong place.",
        gain: "The app stays fast, and users can trust what they see.",
        owner: "Frontend lead",
        goodEnough:
          "Cached data has written freshness rules, changes update or reload every affected view, and data is reloaded when the user comes back to a tab where it matters.",
        howOften: "Checked for every new feature that changes data.",
        proof: "The caching rules, and a test that changes a record and checks the other views.",
      },
      {
        id: "api-contract",
        title: "API changes cannot quietly break the screens",
        summary:
          "The frontend follows the API's published description (contract), checks data where it matters, and keeps working while a release rolls out.",
        why: "The backend and frontend are released separately. If the shape of the data changes without warning, screens break in front of users.",
        ifMissed: "A renamed field in the API turns into empty columns or crashes, found by users, not tests.",
        example:
          "The backend renames 'amount' to 'total'. The invoice screen shows blank amounts for two days before anyone notices.",
        gain: "API changes are caught by the build or the tests, not by users.",
        owner: "Frontend lead, with the backend lead",
        goodEnough:
          "Data types come from the API contract or are checked when data arrives, extra fields are ignored, breaking changes are agreed in advance, and the frontend works with the current and previous API version during a release.",
        howOften: "On every API change.",
        proof: "The contract in the repository, and a build or test that fails when it changes.",
      },
    ],
  },
];
