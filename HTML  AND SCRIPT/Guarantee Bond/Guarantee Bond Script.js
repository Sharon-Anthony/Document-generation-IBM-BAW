tw.local.inputData = new tw.object.listOf.NameValuePair();
var inputIndex = 0;


function safe(val) {
    if (val === null || val === undefined) return "";
    if (typeof val === "object") return JSON.stringify(val);
    return String(val);
}

function addInput(name, value) {
    var pair = new tw.object.NameValuePair();
    pair.name = name;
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
    var decPart = parts[1];
    var result = "";
    for (var i = 0; i < intPart.length; i++) {
        if (i > 0 && (intPart.length - i) % 3 === 0) result += ",";
        result += intPart[i];
    }
    return result + "." + decPart;
}

function numberToWords(num) {
    num = parseInt(num, 10);
    if (isNaN(num) || num === 0) return "Zero";

    var ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
        "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
        "Sixteen", "Seventeen", "Eighteen", "Nineteen"];

    var tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty",
        "Sixty", "Seventy", "Eighty", "Ninety"];

    function convertBelowThousand(n) {
        var str = "";
        if (n >= 100) {
            str += ones[Math.floor(n / 100)] + " Hundred ";
            n %= 100;
        }
        if (n >= 20) {
            str += tens[Math.floor(n / 10)] + " ";
            n %= 10;
        }
        if (n > 0) {
            str += ones[n] + " ";
        }
        return str;
    }

    function convert(n) {
        if (n < 1000) {
            return convertBelowThousand(n);
        } else if (n < 1000000) {
            return convert(Math.floor(n / 1000)) + "Thousand " + convert(n % 1000);
        } else if (n < 1000000000) {
            return convert(Math.floor(n / 1000000)) + "Million " + convert(n % 1000000);
        } else if (n < 1000000000000) {
            return convert(Math.floor(n / 1000000000)) + "Billion " + convert(n % 1000000000);
        } else {
            return convert(Math.floor(n / 1000000000000)) + "Trillion " + convert(n % 1000000000000);
        }
    }

    return convert(num).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}


if (!tw.local.headerobjuser) tw.local.headerobjuser = {};
if (!tw.local.applicantDetails) tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.name) tw.local.applicantDetails.name = {};
if (!tw.local.applicantDetails.AddressDetails) tw.local.applicantDetails.AddressDetails = {};
if (!tw.local.applicantDetails.NICDetails) tw.local.applicantDetails.NICDetails = {};
if (!tw.local.coApplicantDetails) tw.local.coApplicantDetails = {};
if (!tw.local.coApplicantDetails.fetchedCustomer) tw.local.coApplicantDetails.fetchedCustomer = [];
if (!tw.local.Guarantor) tw.local.Guarantor = {};
if (!tw.local.Guarantor.fetchedCustomer) tw.local.Guarantor.fetchedCustomer = [];

if (!tw.local.loan) tw.local.loan = {};
if (!tw.local.loan.LoanCalculation) tw.local.loan.LoanCalculation = {};
if (!tw.local.loan) tw.local.loan = {};
if (!tw.local.loan.LoanCalculation.RecommendedLimit) tw.local.loan.LoanCalculation.RecommendedLimit = {};

//-------------------------------------------------------


addInput("branchName", safe(tw.local.headerobjuser.Branch));
addInput("branch", safe(tw.local.headerobjuser.Branch));



var allNames = [];
var allNICs = [];
var allAddresses = [];
var arrIndex = 0;


allNames[arrIndex] = safe(tw.local.applicantDetails.name.fullNameAsNIC);
allNICs[arrIndex] = safe(tw.local.applicantDetails.NICDetails.NICNo);
allAddresses[arrIndex] = safe(tw.local.applicantDetails.AddressDetails.Address);
arrIndex++;


var coList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.demographicSaveDetailsList)
    ? tw.local.coApplicantDetails.demographicSaveDetailsList
    : [];


var adList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.addressDetailsList) ? tw.local.coApplicantDetails.addressDetailsList : [];

var coCount = 0;

for (var i = 0; i < coList.length; i++) {
    var co = coList[i];
    var index = i + 2;

    var startIdx = i * 2;
    var ad = null;

    for (var j = startIdx; j < startIdx + 2 && j < adList.length; j++) {
        var a = adList[j];
        if (a && a.AddressType === "Document Address") {
            ad = a;
            break;
        }
    }

    allNames[arrIndex] = co && co.fullNameAsNIC ? co.fullNameAsNIC : "";
    allNICs[arrIndex] = co && co.NICNo ? co.NICNo : "";
    allAddresses[arrIndex] = ad && ad.Address ? ad.Address : "";
    arrIndex++;

}





var nameAll = "";
var addrAll = "";
for (var i = 0; i < arrIndex; i++) {
    nameAll += (i > 0 ? ", " : "") + allNames[i];
    addrAll += (i > 0 ? ", " : "") + allAddresses[i];
}


var combinedAll = "";
for (var i = 0; i < arrIndex; i++) {
    var separator = "";
    if (i > 0) {
        separator = " and ";
    }
    combinedAll += separator + allNames[i] + " of " + allAddresses[i];
}
addInput("applicantsNameall", combinedAll);




//------------------------------------------------------------------------------

var gadres = (tw.local.Guarantor && tw.local.Guarantor.addressDetailsList) ? tw.local.Guarantor.addressDetailsList : [];

var guarantorList = (tw.local.Guarantor && tw.local.Guarantor.demographicSaveDetailsList)
    ? tw.local.Guarantor.demographicSaveDetailsList
    : [];
var guarantorCount = 0;
var len = (tw.local.Guarantor && tw.local.Guarantor.fetchedCustomer && tw.local.Guarantor.fetchedCustomer.listLength) || 0;

var guarantorNameOfAddress = "";

for (var g = 0; g < len; g++) {
    var guarantor = guarantorList[g];
    var n = g + 1;

    // this guarantor's 2 addresses (Document + CIF)
    var gStartIdx = g * 2;
    var gad = null;

    for (var k = gStartIdx; k < gStartIdx + 2 && k < gadres.length; k++) {
        var ga = gadres[k];
        if (ga && (ga.AddressType === "Document Address" || ga.AddressType === "Permanent Address")) {  //Permanent Address
            gad = ga;   // <-- only change (was: gad = a;)
            break;
        }
    }

    var gName = safe(guarantor ? guarantor.fullNameAsNIC : "");
    var gAddr = safe(gad ? gad.Address : "");
    var letter = String.fromCharCode(97 + g); // a, b, c...

    //guarantorNameOfAddress += (g > 0 ? "\n\n" : "") + "(" + letter + "). " + gName + "\n        of " + gAddr;

    addInput("guarantorName_" + n, safe(guarantor ? guarantor.fullNameAsNIC : ""));
    addInput("guarantorAddress_" + n, safe(gad ? gad.Address : ""));

    addInput("guarantorNameOfAddress_" + n, "(" + letter + "). " + gName);
    addInput("guarantorAddressLine_" + n, "     of " + gAddr);

    guarantorCount++;
}

addInput("guarantor_count", String(guarantorCount));
addInput("guarantorSignature_count", String(guarantorCount));
addInput("guarantorNameOfAddress", guarantorNameOfAddress);



var loanAmount = parseFloat(safe(tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank));
addInput("loanAmountInFigure", "" + formatAmount(loanAmount));

var lpr = tw.local.loan.LoanCalculation.RecommendedLimit;
var amtRaw = safe(lpr.LimitRecommendedByBank);
var amtVal = (amtRaw === "") ? 0 : parseFloat(amtRaw);
if (isNaN(amtVal)) amtVal = 0;

var rupees = Math.floor(amtVal);
var cents = Math.round((amtVal - rupees) * 100);
var words = numberToWords(rupees) ;
if (cents > 0) words += " and " + numberToWords(cents) + " Cents Only";
else words += " Only";

addInput("loanAmountInWords", "" + words);
addInput("referenceNumber", tw.local.referenceNo);

