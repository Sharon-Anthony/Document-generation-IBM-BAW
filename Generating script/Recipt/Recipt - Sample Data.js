tw.local.inputData = new tw.object.listOf.NameValuePair();
var inputIndex = 0;

/* =========================
  SAFE HELPER
========================= */

function safe(val) {
   return (val === null || val === undefined) ? "" : val;
}

function addInput(name, value) {
   var pair = new tw.object.NameValuePair();
   pair.name  = name;
   pair.value = safe(value);
   tw.local.inputData[inputIndex] = pair;
   inputIndex++;
}

/* =========================
  SAMPLE DATA
========================= */

var referenceNo             = "SDB/LN/2026/00456";
var branchName               = "Nugegoda";
var approvedLoanAmountFigures = "5,000,000.00";
var applicantsNameAll        = "Kamal Perera, Nadeeka Perera";
var signature                = ""; // left blank for wet-ink signature

// Multiple Disbursal Table (from the widget)
var disbursalList = [
   {
       stage:       "1st Stage",
       amount:      "400,000.00",
       amountWords: "Four Hundred Thousand Rupees Only",
       date:        "23.09.2026"
   },
   {
       stage:       "2nd Stage",
       amount:      "40,000.00",
       amountWords: "Forty Thousand Rupees Only",
       date:        ""
   },
   {
       stage:       "3rd Stage",
       amount:      "500,000.00",
       amountWords: "Five Hundred Thousand Rupees Only",
       date:        ""
   }
];

/* =========================
  GLOBAL / CONSTANT FIELDS
  (same across every disbursal receipt)
========================= */

addInput("referenceNumber", referenceNo);
addInput("branchName", branchName);
addInput("ApprovedloanAmountInFigures", approvedLoanAmountFigures);
addInput("applicantsNameall", applicantsNameAll);
addInput("signatue", signature);

/* =========================
  PER-DISBURSAL FIELDS
========================= */

var disbursalCount = 0;
for (var d = 0; d < disbursalList.length; d++) {
   var idx = d + 1;
   var dis = disbursalList[d];

   addInput("disbursementAmount_"        + idx, dis.amount);
   addInput("disbursementAmountInWords_" + idx, dis.amountWords);
   addInput("disbursalStageName_"        + idx, dis.stage);
   addInput("disbursementDate_"          + idx, dis.date);

   disbursalCount++;
}

addInput("disbursal_count", String(disbursalCount));

/* =========================
  LOGGING
========================= */

tw.local.debugString = "";
for (var i = 0; i < tw.local.inputData.listLength; i++) {
   tw.local.debugString += tw.local.inputData[i].name + "=" + tw.local.inputData[i].value + " | ";
}