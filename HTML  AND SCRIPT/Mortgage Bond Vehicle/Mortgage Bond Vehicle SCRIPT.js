tw.local.inputData = new tw.object.listOf.toolkit.TWSYS.NameValuePair();
var idx = 0;

function safe(val) {
    if (val === null || val === undefined) return "";
    if (typeof val === "object") return JSON.stringify(val);
    return String(val);
}

function addPair(name, value) {
    var pair = new tw.object.toolkit.TWSYS.NameValuePair();
    pair.name = name;
    pair.value = value != null ? String(value) : "";
    tw.local.inputData[idx] = pair;
    idx++;
}

function words(num) {
    if (num === null || num === undefined || num === "") return "";

    num = parseFloat(num);
    if (isNaN(num)) return "";

    var ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
    var teens = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
                 "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
    var tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

    function twoDigits(n) {
        if (n < 10) return ones[n];
        if (n >= 10 && n < 20) return teens[n - 10];
        return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + ones[n % 10] : "");
    }

    function threeDigits(n) {
        var str = "";
        if (n >= 100) {
            str += ones[Math.floor(n / 100)] + " Hundred";
            if (n % 100 !== 0) str += " and ";
        }
        if (n % 100 !== 0) str += twoDigits(n % 100);
        return str.trim();
    }

    function convert(n) {
        if (n === 0) return "Zero";

        var result = "";

        var million = Math.floor(n / 1000000);
        var thousand = Math.floor((n % 1000000) / 1000);
        var remainder = n % 1000;

        if (million > 0) result += threeDigits(million) + " Million ";
        if (thousand > 0) result += threeDigits(thousand) + " Thousand ";
        if (remainder > 0) result += threeDigits(remainder);

        return result.trim();
    }

    var parts = num.toString().split(".");
    var whole = parseInt(parts[0], 10);
    var decimal = parts.length > 1 ? parts[1] : null;

    var output = convert(whole);

    if (decimal) {
        output += " and " + convert(parseInt(decimal, 10)) + " Cents";
    }

    return output;
}

function percentageToWords(value) {
    if (value === null || value === undefined || value === "") {
        return "";
    }

    var ones = [
        "Zero", "One", "Two", "Three", "Four",
        "Five", "Six", "Seven", "Eight", "Nine"
    ];

    function numberToWords(num) {
        var belowTwenty = [
            "", "One", "Two", "Three", "Four", "Five", "Six", "Seven",
            "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen",
            "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"
        ];

        var tens = [
            "", "", "Twenty", "Thirty", "Forty",
            "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
        ];

        if (num < 20) return belowTwenty[num];

        if (num < 100) {
            return tens[Math.floor(num / 10)] +
                (num % 10 ? " " + belowTwenty[num % 10] : "");
        }

        if (num < 1000) {
            return belowTwenty[Math.floor(num / 100)] + " Hundred" +
                (num % 100 ? " " + numberToWords(num % 100) : "");
        }

        return String(num);
    }

    value = String(value);

    if (value.indexOf(".") === -1) {
        return numberToWords(parseInt(value, 10)) + " Percent";
    }

    var parts = value.split(".");
    var result = numberToWords(parseInt(parts[0], 10)) + " Point";

    for (var i = 0; i < parts[1].length; i++) {
        result += " " + ones[parseInt(parts[1].charAt(i), 10)];
    }

    return result + " Percent";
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

// Safe initialization
if (!tw.local.LoanEligibility) tw.local.LoanEligibility = {};
if (!tw.local.LoanEligibility.ApplicationDateHistory)
    tw.local.LoanEligibility.ApplicationDateHistory = {};

if (!tw.local.applicantDetails) tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.name) tw.local.applicantDetails.name = {};
if (!tw.local.applicantDetails.NICDetails) tw.local.applicantDetails.NICDetails = {};
if (!tw.local.applicantDetails.AddressDetails)
    tw.local.applicantDetails.AddressDetails = {};

if (!tw.local.headerobjuser) tw.local.headerobjuser = {};

if (!tw.local.collateral) tw.local.collateral = {};
if (!tw.local.collateral.ProposedCollateralList)
    tw.local.collateral.ProposedCollateralList = [];

if (!tw.local.decision) tw.local.decision = {};
if (!tw.local.decision.Deviations)
    tw.local.decision.Deviations = {};
if (!tw.local.decision.Deviations.InterestRateDeviation)
    tw.local.decision.Deviations.InterestRateDeviation = {};

/* =========================
   SHARED VALUES (same on every vehicle's bond)
========================= */

//var referenceNumber  = safe(tw.local.referenceNo);
var loanRegistryNumber = safe(tw.local.LoanEligibility.ApplicationDateHistory.LoanApplicationNumber);
var applicantNICName = safe(tw.local.applicantDetails.name.fullNameAsNIC);
var applicantNIC      = safe(tw.local.applicantDetails.NICDetails.NICNo);
var address           = safe(tw.local.applicantDetails.AddressDetails.Address);
var branchName        = safe(tw.local.headerobjuser.Branch);

var interestRateInWords  = percentageToWords(tw.local.loan.LoanCalculation.LoanProductRequested.EffectiveInterest);
var interestRateInFigure = safe(tw.local.loan.LoanCalculation.LoanProductRequested.EffectiveInterest);

//----------------------------------------------------------------


var allNames     = [];
var allNICs      = [];
var allAddresses = [];
var arrIndex     = 0;


// Main applicant
allNames[arrIndex]     = safe(tw.local.applicantDetails.name.fullNameAsNIC);
allNICs[arrIndex]      = safe(tw.local.applicantDetails.NICDetails.NICNo);
allAddresses[arrIndex] = safe(tw.local.applicantDetails.AddressDetails.Address);
arrIndex++;

var applicantName = safe(tw.local.applicantDetails.name.fullNameAsNIC);  //+ " (NIC No "+ safe(tw.local.applicantDetails.NICDetails.NICNo) + ") of " + safe(tw.local.applicantDetails.AddressDetails.Address);

addPair("applicantName", applicantName);
var coList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.demographicSaveDetailsList)
    ? tw.local.coApplicantDetails.demographicSaveDetailsList
    : [];


var adList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.addressDetailsList) ? tw.local.coApplicantDetails.addressDetailsList : [];

var coCount = 0;

for (var i = 0; i < coList.length; i++) {
    var co    = coList[i];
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

allNames[arrIndex]     = co && co.fullNameAsNIC ? co.fullNameAsNIC : "";
allNICs[arrIndex]      = co && co.NICNo ? co.NICNo : "";
allAddresses[arrIndex] = ad && ad.Address ? ad.Address : "";
    arrIndex++;
      
    }






var nameAll = "";
var addrAll = "";
var nicAll  = "";
for (var i = 0; i < arrIndex; i++) {
    nameAll += (i > 0 ? ", " : "") + allNames[i];
    addrAll += (i > 0 ? ", " : "") + allAddresses[i];
    nicAll  += (i > 0 ? ", " : "") + allNICs[i];
}

var combinedAll = "";
for (var i = 0; i < arrIndex; i++) {
    var separator = "";
    if (i > 0) {
        separator =  " and ";
    }
    combinedAll += separator + allNames[i] + " (NIC No "+ allNICs[i] + " )" + " of " + allAddresses[i];
}
//addInput("applicantsNameall", combinedAll);



/* =========================
   FILTER ONLY MOTOR VEHICLE COLLATERALS
   (there can be more than one)
========================= */

var collateralList = tw.local.collateral.ProposedCollateralList;
var vehicleList = [];

for (var c = 0; c < collateralList.length; c++) {
    var item = collateralList[c];
    if (item && item.ProposedCollateralType === "Motor Vehicles - Local") {
        vehicleList.push(item);
    }
}

/* =========================
   EMIT ONE FULL BOND DOCUMENT OF FIELDS PER VEHICLE
========================= */

var vehicleCount = 0;

for (var v = 0; v < vehicleList.length; v++) {
    var vItem = vehicleList[v];
    var vIdx  = v + 1;

    addPair("loanRegistryNumber_"          + vIdx, loanRegistryNumber);
    addPair("ApplicantNICName_"            + vIdx, combinedAll);
    addPair("ApplicantNIC_"                + vIdx, "");
    addPair("address_"                     + vIdx, "");
    addPair("branchName_"                  + vIdx, branchName);

    addPair("MortgagedBondValueinwords_"   + vIdx, words(vItem.morgageBondValue));
    addPair("MortgagedBondValueinfigures_" + vIdx, formatAmount(safe(vItem.morgageBondValue)));

    addPair("Interestrateinwords_"         + vIdx, interestRateInWords);
    addPair("InterestrateinFigure_"        + vIdx, interestRateInFigure);

    addPair("RegiNo_"                      + vIdx, safe(vItem.VehicleRegistrationNumber));
    addPair("makeModel_"                   + vIdx, safe(vItem.ModelDescription + " - " + vItem.Manufacturer));
    addPair("ChassisNo_"                   + vIdx, safe(vItem.ChassisNumber));
    addPair("EngineNo_"                    + vIdx, safe(vItem.MotorEngineNumber));
    addPair("typeOfVehicle_"               + vIdx, safe(vItem.VehicleType));

    addPair("marketValueInWords_"          + vIdx, words(vItem.MarketValue));
    addPair("MarketValueInFigures_"        + vIdx, formatAmount(safe(vItem.MarketValue)));

    addPair("customerDocumentAddress_"     + vIdx, address);

    vehicleCount++;
}

addPair("vehicle_count", String(vehicleCount));

addPair("referenceNumber", tw.local.referenceNo);
