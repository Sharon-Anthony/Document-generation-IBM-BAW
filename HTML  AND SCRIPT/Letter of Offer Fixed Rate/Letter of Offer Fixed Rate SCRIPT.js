tw.local.inputData = new tw.object.listOf.NameValuePair();
var inputIndex = 0;



function safe(val) {
    if (val === null || val === undefined) return "";
    if (typeof val === "object") return JSON.stringify(val);
    return String(val);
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

function addInput(name, value) {
    var pair = new tw.object.NameValuePair();
    pair.name = name;
    pair.value = safe(value);
    tw.local.inputData[inputIndex] = pair;
    inputIndex++;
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
            return convert(Math.floor(n / 1000)) + "Thousand " +
                   convert(n % 1000);
        } else if (n < 1000000000) {
            return convert(Math.floor(n / 1000000)) + "Million " +
                   convert(n % 1000000);
        } else if (n < 1000000000000) {
            return convert(Math.floor(n / 1000000000)) + "Billion " +
                   convert(n % 1000000000);
        } else {
            return convert(Math.floor(n / 1000000000000)) + "Trillion " +
                   convert(n % 1000000000000);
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
if (!tw.local.LoanEligibility) tw.local.LoanEligibility = {};
if (!tw.local.LoanEligibility.ApplicationDetails) tw.local.LoanEligibility.ApplicationDetails = {};
if (!tw.local.loan) tw.local.loan = {};
if (!tw.local.loan.LoanCalculation) tw.local.loan.LoanCalculation = {};
if (!tw.local.loan.LoanCalculation.LoanProductRequested)
    tw.local.loan.LoanCalculation.LoanProductRequested = {};
if (!tw.local.coApplicantDetails.demographicSaveDetailsList)
    tw.local.coApplicantDetails.demographicSaveDetailsList = [];
if (!tw.local.coApplicantDetails.addressDetailsList)
    tw.local.coApplicantDetails.addressDetailsList = [];
if (!tw.local.Guarantor.demographicSaveDetailsList)
    tw.local.Guarantor.demographicSaveDetailsList = [];
if (!tw.local.Guarantor.NICList)
    tw.local.Guarantor.NICList = [];
    
if (!tw.local.Disbursement)                                   tw.local.Disbursement = {};
if (!tw.local.Disbursement.RepaymentDetails)                   tw.local.Disbursement.RepaymentDetails = {};
if (!tw.local.Disbursement.RepaymentDetails.RecoveryAccountNumber)  tw.local.Disbursement.RepaymentDetails.RecoveryAccountNumber = "";


if (!tw.local.collateral) tw.local.collateral = {};
if (!tw.local.collateral.ProposedCollateralList) tw.local.collateral.ProposedCollateralList = [];


var acceptanceNames = [];
var nicNo = [];
acceptanceNames.push(safe(tw.local.applicantDetails.name.fullNameAsNIC)); 
addInput("fullName1", safe(tw.local.applicantDetails.name.fullNameAsNIC));
addInput("address1", safe(tw.local.applicantDetails.AddressDetails.Address));
addInput("branchName", safe(tw.local.headerobjuser.Branch).toUpperCase());
nicNo.push(safe(tw.local.applicantDetails.NICDetails.NICNo));


var coList = tw.local.coApplicantDetails.demographicSaveDetailsList;
var coListA = tw.local.coApplicantDetails.addressDetailsList;
var coCount = 0;
var coLen = coList.listLength || 0;

for (var i = 0; i < coLen; i++) {
    var co = coList[i];
    var index = i + 2;

    // this co-applicant's 2 addresses (Document + CIF)
    var startIdx = i * 2;
    var coA = null;

    for (var j = startIdx; j < startIdx + 2 && j < coListA.length; j++) {
        var a = coListA[j];
        if (a && a.AddressType === "Document Address") {
            coA = a;
            break;
        }
    }

    addInput("fullNameX_" + index, safe(co.fullNameAsNIC));
    addInput("addressX_" + index, safe(coA ? coA.Address : ""));
    acceptanceNames.push(safe(co.fullNameAsNIC));
    nicNo.push(safe(co.NICNo));
    coCount++;
}
addInput("coApplicant_count", String(coCount));



var lpr = tw.local.loan.LoanCalculation.RecommendedLimit;

var amtRaw = safe(lpr.LimitRecommendedByBank);
var amtVal = (amtRaw === "") ? 0 : parseFloat(amtRaw);
if (isNaN(amtVal)) amtVal = 0;

var rupees = Math.floor(amtVal);
var cents = Math.round((amtVal - rupees) * 100);
var words = numberToWords(rupees);
if (cents > 0) words += " and " + numberToWords(cents) + " Cents";


addInput("approvedLoanAmount", formatAmount(amtVal));
addInput("approvedLoanAmountInWords", words);
addInput("type", "");  //safe(tw.local.loan.LoanCalculation.LoanProductRequested.TypeOfRateOfInterest)
addInput("purpose", safe(tw.local.LoanEligibility.ApplicationDetails.PurposeOfTheLoan));
addInput("interestRate", safe(tw.local.loan.LoanCalculation.LoanProductRequested.EffectiveInterest));
addInput("penaltyRate", safe(tw.local.loan.LoanCalculation.LoanProductRequested.penaltyRate));
addInput("repaymentPeriodInMonths", safe(tw.local.loan.LoanCalculation.LoanProductRequested.TenorMonths));
addInput("installmentInFigures", "" + formatAmount(tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome.ProposedLoanInstallment));
addInput("referenceNumber" , tw.local.referenceNo);
addInput("savingsAccountNo", ""+tw.local.Disbursement.RepaymentDetails.RecoveryAccountNumber);



var additionalTermsList = [];
var conditionList = tw.local.termsList || [];
for (var i = 0; i < conditionList.listLength; i++) {
    var term = conditionList[i].TermsAndConditions;
    if (term) {
        additionalTermsList.push(term);
    }
}
addInput("additionalTerms", additionalTermsList.map(function(t, idx) {
    var formatted = String(t)
        .replace(/(For the outstanding capital balance of the loan,)/g, "<br>$1")
        .replace(/\s*(\d+(?:\.\d+)?\s?% if balance repayment)/g, "<br>$1");

    return "<p style=\"margin:0; padding-left:1.2em; text-indent:-1.2em;\">" + (idx + 1) + ". " + formatted + "</p> <br>";
}).join(""));

var predefinedTermsList = [];
var cauConditionList =
    (tw.local.decision &&
     tw.local.decision.TermsAndCondition &&
     tw.local.decision.TermsAndCondition.CAUPreDefinedConditions &&
     tw.local.decision.TermsAndCondition.CAUPreDefinedConditions.CCDPreDefinedConditionList)
    ? tw.local.decision.TermsAndCondition.CAUPreDefinedConditions.CCDPreDefinedConditionList
    : [];
for (var i = 0; i < cauConditionList.length; i++) {
    var term = safe(cauConditionList[i].TermsAndConditions);
    if (term !== "") predefinedTermsList.push(term);
}
addInput("predefinedTerms", predefinedTermsList.map(function(t, idx) {
    return "<p style=\"margin:0; padding-left:2em; text-indent:-2em;\">" + (idx + 1) + ". " + t + "</p>";
}).join(""));

//--------------------------------------------------------------------------------------------

var guarantorList = (tw.local.Guarantor && tw.local.Guarantor.demographicSaveDetailsList)
    ? tw.local.Guarantor.demographicSaveDetailsList
    : [];

var guarantorCount = 0;
var guarantorBlocks = [];

for (var g = 0; g < guarantorList.length; g++) {
    var guarantor = guarantorList[g];
    if (!guarantor) {
        continue;
    }
    guarantorCount++;
    var gIndex = guarantorCount;

    guarantorBlocks.push( "" +
        
        safe(guarantor.fullNameAsNIC) + " &ndash; " + "NIC No " +
        safe(guarantor.NICNo)
    );
}

//-----------------------------------------------------------------------------------

var collateralList = (tw.local.collateral && tw.local.collateral.ProposedCollateralList)
    ? tw.local.collateral.ProposedCollateralList
    : [];

var collateralBlocks = [];

for (var c = 0; c < collateralList.length; c++) {
    var item = collateralList[c];
    if (!item) {
        continue;
    }
    if (item.ProposedCollateralType === "Persnl Gtee /Pro Nt - Local") {
        continue;
    }
    collateralBlocks.push(
        safe(item.ProposedCollateralType) + "," + safe(item.SecurityDocumentDescription)
    );
}

//-----------------------------------------------------------------------------------

var finalHtml = "";

if (guarantorCount > 0) {
    
    finalHtml = guarantorBlocks.join(" <br>");
    finalHtml += "<br>And<br>On Demand Promissory Note";
    finalHtml = "Joint and several guarantees <br>" + finalHtml;
    if (collateralBlocks.length > 0) {
        finalHtml += "<br>And<br>" + collateralBlocks.join("<br>And<br>");
    }
} else if (collateralBlocks.length > 0) {
    finalHtml = collateralBlocks.join("<br>And<br>");
} else {
    finalHtml = "On Demand Promissory Note";
}

addInput("guarantordetails", finalHtml);
addInput("guarantor_count", String(guarantorCount));



/* =========================
   ACCEPTANCE SECTION
========================= */

for (var a = 0; a < acceptanceNames.length; a++) {
    addInput("acceptanceName_"  + (a + 1), acceptanceNames[a] +"<p>&nbsp;&nbsp;&nbsp;NIC No: "+  nicNo[a] + "</p>");
    addInput("acceptanceIndex_" + (a + 1), String(a + 1));
}

addInput("applicantAcceptance_count", String(acceptanceNames.length));
addInput("referenceNumber", tw.local.referenceNo);