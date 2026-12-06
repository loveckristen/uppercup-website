/**
 * Café L'Uppercup — creates the Game Day sign-up Google Form, with its response
 * spreadsheet, and prints the settings the website's Game Day pages need.
 *
 * The form has the same four questions and options as the café's original
 * "Game day" form, plus "How many people are coming?" (a number from 1 to 20) at the
 * top, so the website's sign-up form works with it unchanged apart from the form
 * address and the field IDs.
 *
 * How to run (in the Google account that should receive sign-ups):
 *   1. Go to https://script.google.com and click "New project".
 *   2. Delete the sample code, paste this whole file, and click Save.
 *   3. Choose the function "setup" and click Run. Google asks you to authorize the
 *      script (it creates a form and a spreadsheet in your Drive): allow it.
 *   4. Open "Execution log". It prints the form's address and field IDs; put them in
 *      journee-jeux.html and en/game-day.html (see "Game Day sign-up" in README.md).
 *
 * Optional: put an existing form's ID in REUSE to rebuild that form instead of
 * creating a new one (the ID is in its edit URL: /forms/d/<ID>/edit). Rebuilding
 * replaces its questions, so its field IDs change.
 */

var REUSE = "";

// Make the response spreadsheet viewable by anyone with its link (for showing the
// café owner a demo). Turn OFF before real customers sign up: the sheet then holds
// their names.
var SHARE_SHEET_BY_LINK = true;

var TITLE = "Game day";
var DESCRIPTION =
  "Come join us for an afternoon of fun games for only 12$ (taxes included) with a coffee " +
  "included. You can expect Uno, Monopoly deal and many more!\n\n" +
  "Café L'Uppercup, 550 Av. du Président-Kennedy, Montréal, QC, H3A 1L8\n" +
  "Contact us at (514) 774-7310 or info@boxeoffice.com";

// The original form's questions and option text, plus "How many people are coming?". The website sends these exact
// option values, so keep them in step with the value="…" attributes on both pages.
var QUESTIONS = [
  { key: "count", title: "How many people are coming?", number: true },
  { key: "names", title: "What are the names of people attending?" },
  { key: "slot", title: "Which time slot would you want",
    choices: ["1pm till 3pm", "3pm till 5pm"] },
  { key: "heard", title: "How did you hear about this event?",
    choices: ["Website", "Friend", "Poster", "Instagram/TikTok"] },
  { key: "paid", title: "Did you e-transfer 12$ to info@boxeoffice.com to confirm your spot?",
    choices: ["Yes", "No"] }
];

function setup() {
  var form = REUSE ? FormApp.openById(REUSE) : FormApp.create(TITLE);
  form.setTitle(TITLE).setDescription(DESCRIPTION);
  DriveApp.getFileById(form.getId()).setName(TITLE);

  form.getItems().forEach(function (item) { form.deleteItem(item); });
  var items = QUESTIONS.map(function (q) {
    return addQuestion(form, q);
  });

  var hasSheet = false;
  try { form.getDestinationId(); hasSheet = true; } catch (e) { hasSheet = false; }
  if (!hasSheet) {
    var sheet = SpreadsheetApp.create(TITLE + " (responses)");
    form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());
  }
  var sheetId = form.getDestinationId();
  if (SHARE_SHEET_BY_LINK) {
    DriveApp.getFileById(sheetId).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  }

  form.setAcceptingResponses(true);
  if (typeof form.setPublished === "function") {
    try { form.setPublished(true); } catch (e) { /* older forms are always published */ }
  }

  Logger.log("=====\n" + JSON.stringify({
    formAction: form.getPublishedUrl().replace(/\/viewform.*$/, "/formResponse"),
    entries: entryIds(form, items)
  }, null, 2) + "\n=====");
  Logger.log("Edit the form: " + form.getEditUrl());
  Logger.log("Responses sheet" + (SHARE_SHEET_BY_LINK ? " (view-only link sharing ON)" : "") +
             ": https://docs.google.com/spreadsheets/d/" + sheetId + "/edit");
}

function addQuestion(form, q) {
  var item;
  if (q.choices) {
    item = form.addMultipleChoiceItem().setTitle(q.title).setChoiceValues(q.choices);
  } else {
    item = form.addTextItem().setTitle(q.title);
    if (q.number) {
      item.setValidation(FormApp.createTextValidation()
        .setHelpText("Enter a number from 1 to 20.").requireNumberBetween(1, 20).build());
    }
  }
  return item.setRequired(true);
}

// For a form already made by setup() before the "How many people" question existed:
// put its ID in REUSE and run this instead of setup(). It adds that one question at the
// top and prints its field ID; the other questions and their IDs stay as they are.
function addPeopleCount() {
  var form = FormApp.openById(REUSE);
  var q = QUESTIONS[0];
  var item = form.getItems().filter(function (it) { return it.getTitle() === q.title; })[0];
  if (!item) {
    item = addQuestion(form, q);
    form.moveItem(item.getIndex(), 0);
  }
  var resp = form.createResponse().withItemResponse((item.asTextItem ? item.asTextItem() : item).createResponse("7"));
  var m = resp.toPrefilledUrl().match(/(entry\.\d+)=7/);
  Logger.log(q.key + ": " + (m ? m[1] : "NOT FOUND"));
}

// Field IDs (entry.NNN) for each question, read from a pre-filled link.
function entryIds(form, items) {
  var resp = form.createResponse();
  var marks = QUESTIONS.map(function (q, i) {
    var mark = q.choices ? q.choices[0] : q.number ? "7" : "v" + i;
    resp.withItemResponse(items[i].createResponse(mark));
    return mark;
  });
  // The link's query is entry.NNN=<answer>&…; match each answer back to its question.
  var found = {};
  resp.toPrefilledUrl().split("?")[1].split("&").forEach(function (pair) {
    var kv = pair.split("=");
    if (/^entry\.\d+$/.test(kv[0])) found[decodeURIComponent((kv[1] || "").replace(/\+/g, " "))] = kv[0];
  });
  var out = {};
  QUESTIONS.forEach(function (q, i) { out[q.key] = found[marks[i]] || "NOT FOUND"; });
  return out;
}
