import type { Step } from "../types";

const group = "For every user";

export const userSteps: Step[] = [
  {
    id: "accessibility",
    group,
    title: "Make it work for everyone",
    teaser: "Keyboard, screen readers, readable text, and clear forms.",
    intro:
      "About one in six people lives with a disability, and enterprise clients audit for it. Build each screen so it works with a keyboard, a screen reader, and zoomed-in text.",
    outcome: "People can use every screen, whatever their abilities.",
    points: [
      {
        id: "keyboard",
        title: "Everything works with a keyboard",
        summary:
          "Every action can be done with the keyboard alone, focus is always visible, and it moves in a sensible order, including into and out of dialogs.",
        why: "Many people cannot use a mouse, and power users prefer the keyboard. If one control is mouse-only, the whole task can become impossible.",
        ifMissed: "Keyboard users get stuck in a menu or a dialog, or cannot reach the button that finishes the task.",
        example:
          "A custom dropdown only opens on a mouse click. Keyboard users cannot choose a country, so they cannot finish signing up.",
        gain: "Every task can be finished without a mouse.",
        owner: "Frontend lead",
        goodEnough:
          "Every control works with the keyboard, focus is always visible, the order follows the page, dialogs keep focus inside and return it when closed, focus moves to new content on page change, and a 'skip to content' link exists.",
        howOften: "Checked for every new screen, and in every release check.",
        proof: "The keyboard test results for the key journeys.",
      },
      {
        id: "screen-readers",
        title: "Screen readers understand every screen",
        summary:
          "Pages use real headings, buttons, and lists, every control and image has a clear name, and changes such as 'Saved' or errors are announced.",
        why: "Screen reader users hear the page instead of seeing it. Without proper structure and names, they hear 'button, button, button' and cannot tell them apart.",
        ifMissed: "Blind users cannot find their way around, and miss messages that only appear on screen.",
        example:
          "A save confirmation appears for two seconds in a corner. Screen reader users never hear it, so they save again and create duplicates.",
        gain: "People who listen to the page get the same information as people who look at it.",
        owner: "Frontend lead",
        goodEnough:
          "Pages use proper headings and landmarks, every control and meaningful image has a name, status changes are announced, and custom widgets follow the standard patterns for their role (ARIA).",
        howOften: "Checked for every new screen, and tested by hand before major releases.",
        proof: "The automated check results, and notes from the manual screen reader test.",
      },
      {
        id: "readable",
        title: "Text is readable, and layouts survive zoom",
        summary:
          "Text has enough contrast, pages work when zoomed in, color is never the only signal, and motion can be reduced.",
        why: "Low vision, color blindness, bright sunlight, and small screens all make poor contrast and tiny fixed layouts unusable.",
        ifMissed: "Some users cannot read the text, or miss errors shown only in red.",
        example:
          "Required fields are marked only with red labels. A color-blind user cannot tell which fields are missing and gives up.",
        gain: "The app is readable for more people, in more situations.",
        owner: "Design lead",
        goodEnough:
          "Contrast is at least 4.5 to 1 for text and 3 to 1 for large text and controls, pages work at 200% zoom and 320 pixels wide without sideways scrolling, color is never the only signal, and reduced motion is respected.",
        howOften: "Checked in design review and in the release checks.",
        proof: "The contrast check results, and screenshots at 200% zoom.",
      },
      {
        id: "accessible-forms",
        title: "Forms and errors are accessible",
        summary:
          "Every field has a visible label, errors say what is wrong and how to fix it, and errors are linked to their fields and announced.",
        why: "Forms are where people get things done. A form nobody can understand or correct blocks the task completely.",
        ifMissed: "Users submit, see that something failed, and cannot find out what or where.",
        example:
          "A form shows 'Invalid input' at the top in red. A screen reader user hears nothing, and a sighted user cannot tell which of twelve fields is wrong.",
        gain: "Everyone can complete forms, and fix mistakes quickly.",
        owner: "Frontend lead",
        goodEnough:
          "Every field has a visible label, required fields and formats are stated up front, errors are specific and linked to their fields, and after a failed submit, focus moves to the first error or an error summary.",
        howOften: "Checked for every new form.",
        proof: "The accessibility check results for the key forms.",
      },
    ],
  },
  {
    id: "speed",
    group,
    title: "Make it fast",
    teaser: "Load only what is needed, keep media light, and stay fast all day.",
    intro:
      "Speed is part of how good the app feels, and slow apps lose users. Keep each page light, and keep it fast during a long working day, not only on first load.",
    outcome: "Pages meet the speed targets, and stay fast all day.",
    points: [
      {
        id: "load-what-is-needed",
        title: "Each page loads only what it needs",
        summary:
          "Code is split so each page loads only its own parts, heavy features load when they are used, and the build fails when a page goes over its size budget.",
        why: "Most slowness on first load comes from sending too much code. Users should not download the reporting module just to sign in.",
        ifMissed: "Every page pays for every feature, and the first screen gets slower with each release.",
        example:
          "A rich text editor used on one settings page is loaded on every page. Sign-in takes four seconds longer on phones than it needs to.",
        gain: "First screens load fast, and the size budget holds release after release.",
        owner: "Frontend lead",
        goodEnough:
          "Pages and heavy features load on demand, the size budget from the targets is checked by the build, and a release over budget needs a written exception.",
        howOften: "Checked on every build.",
        proof: "The budget check in the build, and its latest results.",
      },
      {
        id: "light-media",
        title: "Images and fonts are light and do not shift the page",
        summary:
          "Images are sized for the screen, compressed, loaded later when off screen, and have their space reserved. Fonts are few and do not hide text while loading.",
        why: "Images are often the heaviest part of a page, and content that jumps as it loads makes people click the wrong thing.",
        ifMissed: "Pages are slow on phones, and buttons move just as users tap them.",
        example:
          "A banner image loads late and pushes the page down. Users trying to press Cancel press Confirm instead.",
        gain: "Faster pages, and layouts that stay still.",
        owner: "Frontend lead",
        goodEnough:
          "Images come in sizes for each screen, in modern compressed formats, with their dimensions set, and off-screen images load later. Fonts are limited to a few files, and text shows while they load.",
        howOften: "Checked in code review and in the release speed check.",
        proof: "The release speed check, showing image sizes and layout shift.",
      },
      {
        id: "long-sessions",
        title: "Big lists and long sessions stay fast",
        summary:
          "Long lists and tables are paged or show only the rows on screen, and the app stays fast after a full working day open in a tab.",
        why: "Enterprise users keep the app open for hours and work with thousands of records. Problems that never show in a quick demo show up there.",
        ifMissed: "Big tables freeze the browser, and the app gets slower through the day until users reload.",
        example:
          "A table draws all 20,000 rows at once. Scrolling freezes on office laptops, and by the afternoon the tab uses so much memory that it crashes.",
        gain: "The app feels the same at five in the afternoon as it did at nine in the morning.",
        owner: "Frontend lead",
        goodEnough:
          "Lists and tables with more than a few hundred rows are paged or show only visible rows, typing and scrolling stay smooth on a mid-range device, and memory stays steady over a long session.",
        howOften: "Checked before go-live, and for every new large list.",
        proof: "A test with realistic data volumes, and a memory check over a long session.",
      },
    ],
  },
  {
    id: "everywhere",
    group,
    title: "Work for every user, everywhere",
    teaser: "Every screen size, every supported browser, and every user's local formats.",
    intro:
      "Your users have different screens, browsers, countries, and time zones. The app should feel made for each of them.",
    outcome: "The app works on every supported device, browser, and locale.",
    points: [
      {
        id: "responsive",
        title: "Layouts work from phone to wide screen",
        summary:
          "Every screen works at the supported sizes, touch targets are big enough, and nothing breaks with the on-screen keyboard or when the phone is turned.",
        why: "Users switch between phones, tablets, and large monitors. A screen that only works on a laptop fails everyone else.",
        ifMissed: "Mobile users cannot reach buttons, tables overflow the screen, and forms hide behind the keyboard.",
        example:
          "On phones, the Approve button sits under the on-screen keyboard. Managers cannot approve requests while traveling, and work stalls.",
        gain: "Users get their work done on whatever device they have.",
        owner: "Frontend lead, with the design lead",
        goodEnough:
          "Every screen is checked at the smallest supported width, on a tablet, and on a wide screen, touch targets are at least 24 by 24 pixels, and forms stay usable with the on-screen keyboard.",
        howOften: "Checked for every new screen.",
        proof: "Screenshots or test results at each supported size.",
      },
      {
        id: "browser-testing",
        title: "Key journeys are tested on every supported browser",
        summary:
          "The most important journeys are tested on each supported browser and device type before major releases, and unsupported browsers get a clear message.",
        why: "Browsers differ in small ways that break real features. Testing only in the team's favorite browser hides those bugs from you, not from users.",
        ifMissed: "A feature works for the team and fails for a large group of users on another browser.",
        example:
          "Date pickers work in the team's browser but not on one popular phone browser. Bookings from phones drop by half after a release.",
        gain: "Bugs on other browsers are found by the team, not by customers.",
        owner: "Frontend lead",
        goodEnough:
          "The key journeys run on every supported browser and device type before major releases, automatically where possible, and unsupported browsers see a clear message instead of a broken page.",
        howOften: "Before every major release.",
        proof: "The browser test results for the last major release.",
      },
      {
        id: "local-formats",
        title: "Dates, numbers, money, and time zones follow the user",
        summary:
          "Dates, times, numbers, and money are shown in the user's format, times say which time zone they are in, and amounts are shown exactly as the server sends them.",
        why: "A date like 03/04 means March or April depending on the country. Wrong formats and time zones cause missed deadlines and billing disputes.",
        ifMissed: "Deadlines are missed by a day, and amounts look wrong to clients in other countries.",
        example:
          "A deadline is stored as midnight in one time zone and shown without a zone. A client in another country submits on the day shown, and it counts as late.",
        gain: "Every user reads dates, times, and amounts the way they expect.",
        note: "Decide early whether you will need more than one language. Adding translation later means touching every screen.",
        owner: "Frontend lead",
        goodEnough:
          "Dates, numbers, and money use the user's locale, times show their time zone, and money is formatted from the server's amount and currency. With more than one language, all text comes from translation files and layouts survive longer words.",
        howOften: "Checked for every new screen that shows dates, times, or money.",
        proof: "Screenshots of key screens in two locales and two time zones.",
      },
      {
        id: "search-visibility",
        title: "Public pages can be found, and private ones cannot",
        summary:
          "Public pages have clear titles, descriptions, and previews, and can be read by search engines. Signed-in pages are kept out of search results.",
        onlyIf: "Only if the product has public-facing pages.",
        why: "Public pages bring in customers only if search engines can read them. Private pages in search results are a privacy problem.",
        ifMissed: "Marketing pages never show up in search, while a shared private link does.",
        example:
          "A public pricing page shows its content only after scripts run, so search engines see an empty page. Meanwhile, a shared report link appears in search results.",
        gain: "New customers can find you, and private pages stay private.",
        owner: "Frontend lead, with the delivery lead",
        goodEnough:
          "Public pages have unique titles, descriptions, and share previews, can be read without scripts or sign-in, and are listed in a sitemap. Signed-in pages are marked not to be indexed.",
        howOften: "Checked when public pages change. Reviewed every quarter.",
        proof: "A search engine check of public pages, and the rules that keep private pages out.",
      },
    ],
  },
  {
    id: "privacy",
    group,
    title: "Respect users' privacy",
    teaser: "Consent first, approved tracking only, and no personal data where it does not belong.",
    intro:
      "The browser is where tracking happens and personal data is shown. Ask before tracking, collect only what you need, and keep personal data out of places it can leak from.",
    outcome: "Users' privacy is respected, and you can show how.",
    points: [
      {
        id: "consent",
        title: "Consent comes before tracking",
        summary:
          "Cookies and scripts that are not strictly needed load only after the user agrees, refusing is as easy as accepting, and the choice can be changed.",
        why: "Privacy laws such as GDPR and the ePrivacy rules require consent for non-essential cookies, and clients check this in their reviews.",
        ifMissed: "Tracking runs before anyone agrees, which regulators and clients treat as breaking the rules.",
        example:
          "A cookie banner appears, but the analytics script has already loaded and set its cookies. A client's privacy team spots it in a five-minute review.",
        gain: "Tracking only happens when users have said yes, and you can prove it.",
        owner: "Delivery lead, with legal",
        goodEnough:
          "No non-essential cookie or script loads before consent, refusing takes no more effort than accepting, the choice is remembered and can be changed, and a check of the live site confirms it.",
        howOften: "Checked on every release that adds a tag. Reviewed every quarter.",
        proof: "The consent settings, and a live-site check showing nothing loads before consent.",
      },
      {
        id: "analytics-governance",
        title: "Every data collector is approved and listed",
        summary:
          "Each analytics, session-recording, or marketing tool on the site is approved, listed with its owner and purpose, and collects no personal data unless agreed.",
        why: "Tools are easy to add and forget. Each one sends data about your users to another company.",
        ifMissed:
          "Nobody can tell a client which companies receive their users' data, and a recording tool captures what users type.",
        example:
          "A session-recording tool added for a two-week test is still running a year later. It has been recording what users typed into forms, including health details.",
        gain: "You know where users' data goes, and can answer clients' privacy questions in minutes.",
        owner: "Delivery lead",
        goodEnough:
          "A list of every data collector with its owner, purpose, data collected, and approval date. New tools need approval, recordings mask all typed input, and unused tools are removed.",
        howOften: "On every new tool. Reviewed every quarter.",
        proof: "The data collector list, and the latest review.",
      },
      {
        id: "minimal-data",
        title: "Personal data stays out of places it can leak from",
        summary:
          "The browser receives only the personal data a screen needs, and personal data never goes into addresses, browser storage, logs, or error reports.",
        why: "Addresses end up in history and logs, storage outlives the session, and error reports are read by many people. Personal data in them spreads quietly.",
        ifMissed: "Personal data leaks through browser history, screenshots of errors, and outside tools.",
        example:
          "Search addresses include customers' email addresses. They end up in analytics reports, server logs, and the browser history of a shared office computer.",
        gain: "Less personal data in the browser means less to leak, and fewer privacy questions.",
        owner: "Frontend lead",
        goodEnough:
          "Screens get only the fields they need, no personal data appears in addresses, storage, or telemetry, error reports mask personal data, and anything stored is cleared on sign-out.",
        howOften: "Checked in code review. Sampled every quarter.",
        proof: "A sample check of addresses, storage, and error reports.",
      },
    ],
  },
];
