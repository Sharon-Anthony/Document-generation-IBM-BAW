tw.local.inputData = new tw.object.listOf.NameValuePair();
var inputIndex = 0;

function safe(val) {
    if (val === null || val === undefined) return "";
    if (typeof val === "object") return JSON.stringify(val);
    return String(val);
}

function addInput(name, value) {
    var pair = new tw.object.NameValuePair();
    pair.name  = name;
    pair.value = safe(value);
    tw.local.inputData[inputIndex] = pair;
    inputIndex++;
}

function formatAmount(value) {
    if (value === null || value === undefined || value === "") return "";
    var num = parseFloat(value);
    if (isNaN(num)) return "";
    var parts = num.toFixed(2).split(".");
    var intPart = parts[0];
    var result = "";
    for (var i = 0; i < intPart.length; i++) {
        if (i > 0 && (intPart.length - i) % 3 === 0) result += ",";
        result += intPart[i];
    }
    return result + "." + parts[1];
}

function numberToWords(num) {
    num = parseInt(num || 0);
    var a = ["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine",
             "Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen",
             "Seventeen","Eighteen","Nineteen"];
    var b = ["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
    function convert(n) {
        if (n === 0) return "";
        if (n < 20)  return a[n];
        if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
        if (n < 1000) {
            var rem = n % 100;
            return a[Math.floor(n / 100)] + " Hundred" + (rem ? " " + convert(rem) : "");
        }
        if (n < 1000000) {
            var rem = n % 1000;
            return convert(Math.floor(n / 1000)) + " Thousand" + (rem ? " " + convert(rem) : "");
        }
        var rem = n % 1000000;
        return convert(Math.floor(n / 1000000)) + " Million" + (rem ? " " + convert(rem) : "");
    }
    return num === 0 ? "Zero" : convert(num);
}

/* =========================
   SAFE INITIALIZATION
========================= */

if (!tw.local.headerobjuser)                      tw.local.headerobjuser = {};
if (!tw.local.applicantDetails)                   tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.name)              tw.local.applicantDetails.name = {};
if (!tw.local.applicantDetails.AddressDetails)    tw.local.applicantDetails.AddressDetails = {};
if (!tw.local.coApplicantDetails)                 tw.local.coApplicantDetails = {};
if (!tw.local.coApplicantDetails.fetchedCustomer) tw.local.coApplicantDetails.fetchedCustomer = [];
if (!tw.local.Disbursement)                                        tw.local.Disbursement = {};
if (!tw.local.Disbursement.DocumentGenerationDetails)               tw.local.Disbursement.DocumentGenerationDetails = {};
if (!tw.local.Disbursement.DocumentGenerationDetails.MultipleDisbursalList)
    tw.local.Disbursement.DocumentGenerationDetails.MultipleDisbursalList = [];
if (!tw.local.Disbursement.DocumentGenerationDetails.DocumentGeneration)
    tw.local.Disbursement.DocumentGenerationDetails.DocumentGeneration = {};

/* =========================
   APPLICANT + CO-APPLICANT NAMES / ADDRESSES
========================= */

var allNames     = [];
var allAddresses = [];
var arrIndex     = 0;

allNames[arrIndex]     = safe(tw.local.applicantDetails.name.fullNameAsNIC);
allAddresses[arrIndex] = safe(tw.local.applicantDetails.AddressDetails.Address);
arrIndex++;

var coList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.demographicSaveDetailsList)
    ? tw.local.coApplicantDetails.demographicSaveDetailsList
    : [];

var addrList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.addressDetailsList)
    ? tw.local.coApplicantDetails.addressDetailsList
    : [];

for (var i = 0; i < coList.length; i++) {

    allNames[arrIndex] = safe(coList[i].fullNameAsNIC ? coList[i].fullNameAsNIC : "");

    var startIdx = i * 2;
    var ad = null;

    for (var j = startIdx; j < startIdx + 2 && j < addrList.length; j++) {
        var a = addrList[j];
        if (a && a.AddressType === "Document Address") {
            ad = a;
            break;
        }
    }

    allAddresses[arrIndex] = safe(ad ? ad.Address : "");

    arrIndex++;
}

addInput("branchName", safe(tw.local.headerobjuser.Branch).toUpperCase());

var approvedAmt = "";
if (tw.local.loan && tw.local.loan.LoanCalculation && tw.local.loan.LoanCalculation.RecommendedLimit) {
    approvedAmt = safe(tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank);
}
addInput("ApprovedloanAmountInFigures", formatAmount(approvedAmt));

/* =========================
   COMBINED NAMES + ADDRESSES
========================= */

var combinedAll = "";
for (var i = 0; i < arrIndex; i++) {
    combinedAll += (i > 0 ? " and " : "") + allNames[i] + " of " + allAddresses[i];
}
addInput("applicantsNameall", combinedAll);

var totalApplicants = allNames.length;
var signatureHtml = "";

for (var s = 1; s <= totalApplicants; s++) {
    signatureHtml +=
        "<p>" + s + ". &#x2026;&#x2026;&#x2026;&#x2026;&#x2026;&#x2026;&#x2026;&#x2026;&#x2026;&#x2026;</p>";
}

addInput("signatue", signatureHtml);

addInput("referenceNumber", tw.local.referenceNo);

/* =========================
   DISBURSAL STAGES (multiple or single)
========================= */

var disbursalCount = 0;
var multiList = tw.local.Disbursement.DocumentGenerationDetails.MultipleDisbursalList;

if (multiList && multiList.length > 0) {

    for (var d = 0; d < multiList.length; d++) {
        var idx = d + 1;
        var stage = multiList[d];

        var stageAmountRaw = parseFloat(safe(stage.StageDisbursementAmount)) || 0;

        addInput("disbursementAmount_" + idx, formatAmount(stageAmountRaw));

        var rupees = Math.floor(stageAmountRaw);
        var cents  = Math.round((stageAmountRaw - rupees) * 100);
        var words  = numberToWords(rupees) + "";
        if (cents > 0) {
            words += " and " + numberToWords(cents) + " Cents";
        }
        addInput("disbursementAmountInWords_" + idx, words);

        addInput("disbursalStageName_" + idx, "");
        addInput("disbursementDate_" + idx, "");

        disbursalCount++;
    }

} else {

    var singleRaw = 0;
    if (tw.local.Disbursement.DocumentGenerationDetails.DocumentGeneration.SingleDisbursalAmount) {
        singleRaw = parseFloat(safe(tw.local.Disbursement.DocumentGenerationDetails.DocumentGeneration.SingleDisbursalAmount)) || 0;
    }

    addInput("disbursementAmount_1", formatAmount(singleRaw));

    var rupees = Math.floor(singleRaw);
    var cents  = Math.round((singleRaw - rupees) * 100);
    var words  = numberToWords(rupees) + "";
    if (cents > 0) {
        words += " and " + numberToWords(cents) + " Cents";
    }
    addInput("disbursementAmountInWords_1", words);

    addInput("disbursalStageName_1", "");
    addInput("disbursementDate_1", "");

    disbursalCount = 1;
}

addInput("disbursal_count", String(disbursalCount));

