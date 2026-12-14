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
    pair.name  = name;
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

/* =========================
   SAFE INITIALIZATION
========================= */

if (!tw.local.headerobjuser)                                      tw.local.headerobjuser = {};
if (!tw.local.applicantDetails)                                   tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.name)                              tw.local.applicantDetails.name = {};
if (!tw.local.applicantDetails.AddressDetails)                    tw.local.applicantDetails.AddressDetails = {};
if (!tw.local.applicantDetails.NICDetails)                        tw.local.applicantDetails.NICDetails = {};

if (!tw.local.coApplicantDetails)                                 tw.local.coApplicantDetails = {};
if (!tw.local.coApplicantDetails.demographicSaveDetailsList)      tw.local.coApplicantDetails.demographicSaveDetailsList = [];
if (!tw.local.coApplicantDetails.addressDetailsList)              tw.local.coApplicantDetails.addressDetailsList = [];
if (!tw.local.coApplicantDetails) {
    tw.local.coApplicantDetails = {};
}

if (!tw.local.coApplicantDetails.fetchedCustomer) {
    tw.local.coApplicantDetails.fetchedCustomer = [];
}

if (!tw.local.loan)                                               tw.local.loan = {};
if (!tw.local.loan.LoanCalculation)                               tw.local.loan.LoanCalculation = {};
if (!tw.local.loan.LoanCalculation.RecommendedLimit)              tw.local.loan.LoanCalculation.RecommendedLimit = {};
if (!tw.local.loan.LoanCalculation.LoanProductRequested)          tw.local.loan.LoanCalculation.LoanProductRequested = {};
if (!tw.local.loan.RepaymentCapacityCalculation)                  tw.local.loan.RepaymentCapacityCalculation = {};
if (!tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome)
    tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome = {};

if (!tw.local.LoanEligibility)                                    tw.local.LoanEligibility = {};
if (!tw.local.LoanEligibility.ApplicationDetails)                 tw.local.LoanEligibility.ApplicationDetails = {};

if (!tw.local.decision)                                           tw.local.decision = {};
if (!tw.local.decision.Deviations)                                tw.local.decision.Deviations = {};
if (!tw.local.decision.Deviations.InterestRateDeviation)          tw.local.decision.Deviations.InterestRateDeviation = {};

if (!tw.local.Guarantor)                                          tw.local.Guarantor = {};
if (!tw.local.Guarantor.demographicSaveDetailsList)               tw.local.Guarantor.demographicSaveDetailsList = [];
if (!tw.local.Guarantor.NICList)                                  tw.local.Guarantor.NICList = [];

if (!tw.local.Disbursement)                                   tw.local.Disbursement = {};
if (!tw.local.Disbursement.RepaymentDetails)                   tw.local.Disbursement.RepaymentDetails = {};
if (!tw.local.Disbursement.RepaymentDetails.RecoveryAccountNumber)  tw.local.Disbursement.RepaymentDetails.RecoveryAccountNumber = "";

//if (!tw.local.loan.DisbursementDetails)                           tw.local.loan.DisbursementDetails = {};

/* =========================
   APPLICANT
========================= */

//addInput("title",              safe(tw.local.applicantDetails.name.title));
addInput("Applicant1FullName", safe(tw.local.applicantDetails.name.nameAsPerCIF));
addInput("addressLine1",       safe(tw.local.applicantDetails.AddressDetails.Address));
addInput("branch",             safe(tw.local.headerobjuser.Branch).toUpperCase());

/* =========================
   CO-APPLICANTS
========================= */

var coList  = tw.local.coApplicantDetails.fetchedCustomer;
var addList = tw.local.coApplicantDetails.addressDetailsList;
var coCount = 0;
var coLen   = coList.length || 0;

for (var i = 0; i < coLen; i++) {
    var coName    = safe(coList[i].fullName);
    var coAddress = (addList.length > i) ? safe(addList[i].Address) : "";
    var index     = i + 2;

    addInput("fullNameX_"  + index, coName);
    addInput("addressX_"   + index, coAddress);

    coCount++;
}

addInput("coApplicant_count", String(coCount));

/* =========================
   LOAN DETAILS
========================= */

var lpr    = tw.local.loan.LoanCalculation.RecommendedLimit;
var amtRaw = safe(lpr.LimitRecommendedByBank);
var amtVal = (amtRaw === "") ? 0 : parseFloat(amtRaw);
if (isNaN(amtVal)) amtVal = 0;

var rupees = Math.floor(amtVal);
var cents  = Math.round((amtVal - rupees) * 100);
var words  = numberToWords(rupees) + " Rupees";
if (cents > 0) words += " and " + numberToWords(cents) + " Cents";

addInput("approvedLoanAmount",        formatAmount(amtVal));
addInput("approvedLoanAmountInWords", words);
addInput("facilityType",              safe(tw.local.LoanEligibility.ApplicationDetails.LoanType));
addInput("purpose",                   safe(tw.local.LoanEligibility.ApplicationDetails.PurposeOfTheLoan));
addInput("interestRate",              safe(tw.local.loan.LoanCalculation.LoanProductRequested.EffectiveInterest));
addInput("penaltyRate",               safe(tw.local.loan.LoanCalculation.LoanProductRequested.penaltyRate));
addInput("repaymentPeriodMonths",     safe(tw.local.loan.LoanCalculation.LoanProductRequested.TenorMonths));
addInput("installmentAmount",         formatAmount(tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome.ProposedLoanInstallment));

/* =========================
   DISBURSEMENT
========================= */

addInput("savingsAccountNo",""+tw.local.Disbursement.RepaymentDetails.RecoveryAccountNumber);

/* =========================
   TERMS AND CONDITIONS
========================= */

var additionalTermsList = [];
var conditionList = tw.local.termsList || [];
for (var i = 0; i < conditionList.listLength; i++) {
    var term = conditionList[i].TermsAndConditions;
    if (term) {
        additionalTermsList.push(term);
    }
}
addInput("additionalTerms", additionalTermsList.map(function(t, idx) {
    return "<p style=\"margin:0; padding-left:2em; text-indent:-2em;\">" + (idx + 1) + ". " + t + "</p>";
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

addInput("predefinedTerms", predefinedTermsList.length > 0 ? "- " + predefinedTermsList.join("\n- ") : "");

/* =========================
   GUARANTORS
========================= */

var guaranteeList  = tw.local.Guarantor.fetchedCustomer;
var nicList        = tw.local.Guarantor.NICList;
var guarantorCount = 0;
var gLen           = guaranteeList.length || 0;

for (var j = 0; j < gLen; j++) {
    var guarName = safe(guaranteeList[j].fullName);
    var guarNIC  = safe(guaranteeList[j].NICNumber);
    var gIndex   = j + 1;

    addInput("guarantorName_" + gIndex, guarName);
    addInput("guarantorNIC_"  + gIndex, guarNIC);

    

    guarantorCount++;
}

addInput("guarantor_count",""+guarantorCount);

/* =========================
   ACCEPTANCE SECTION
========================= */

addInput("acceptanceName_1",  safe(tw.local.applicantDetails.name.nameAsPerCIF));
addInput("acceptanceIndex_1", "1");

for (var k = 0; k < coLen; k++) {
    var ind = k + 2;
    addInput("acceptanceName_"  + ind, safe(coList[k].fullName));
    addInput("acceptanceIndex_" + ind, String(ind));
}

addInput("applicantAcceptance_count", String(1 + coCount));
addInput("referenceNumber", safe(tw.local.referenceNo));