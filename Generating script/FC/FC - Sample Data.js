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

// Common / shared details (same across all guarantor pages)
var branchName   = "COLOMBO";
var borrowerName = "Kamal Perera";
var referenceNo  = "SDB/LN/2026/00123";

// Guarantors (each one gets a full page)
var guarantorList = [
   {
       name:            "Ruwan Jayasooriya",
       nic:             "198745678901",
       address:         "No. 12, Temple Road, Nugegoda",
       employerName:    "ABC Manufacturing (Pvt) Ltd",
       employerAddress: "No. 55, Industrial Zone, Biyagama"
   },
   {
       name:            "Chamari Dissanayake",
       nic:             "199156789012",
       address:         "No. 8, Lake Road, Kandy",
       employerName:    "Ceylon Textile Mills Ltd",
       employerAddress: "No. 120, Peradeniya Road, Kandy"
   }
];

/* =========================
  REFERENCE NUMBER
========================= */

addInput("referenceNumber", referenceNo);

/* =========================
  GUARANTOR PAGE FIELDS
========================= */

var guarantorCount = 0;
for (var g = 0; g < guarantorList.length; g++) {
   var gt   = guarantorList[g];
   var gIdx = g + 1;

   addInput("nameOfTheGuarantor_"            + gIdx, gt.name);
   addInput("addressOfTheGuarantor_"         + gIdx, gt.address);
   addInput("nameOfTheGuarantorEmployer_"    + gIdx, gt.employerName);
   addInput("addressOfTheGuarantorEmployer_" + gIdx, gt.employerAddress);
   addInput("borrowerName_"                  + gIdx, borrowerName);
   addInput("guarantorName_"                 + gIdx, gt.name);
   addInput("guarantorNIC_"                  + gIdx, gt.nic);
   addInput("branchName_"                    + gIdx, branchName);

   guarantorCount++;
}

addInput("guarantor_count", String(guarantorCount));

/* =========================
  LOGGING
========================= */

