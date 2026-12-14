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
if (!tw.local.coApplicantDetails.fetchedCustomer)      tw.local.coApplicantDetails.fetchedCustomer = [];
if (!tw.local.coApplicantDetails.addressDetailsList)              tw.local.coApplicantDetails.addressDetailsList = [];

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

/* =========================
   APPLICANT
========================= */
var acceptanceNames = [];
var nicNo = [];
acceptanceNames.push(safe(tw.local.applicantDetails.name.fullNameAsNIC)); // index 1 = primary applicant
addInput("title",             "");
addInput("Applicant1FullName", safe(tw.local.applicantDetails.name.fullNameAsNIC));
addInput("addressLine1",       safe(tw.local.applicantDetails.AddressDetails.Address));
addInput("branch",             safe(tw.local.headerobjuser.Branch).toUpperCase());
nicNo.push(safe(tw.local.applicantDetails.NICDetails.NICNo));

/* =========================
   CO-APPLICANTS
========================= */

var coList    = tw.local.coApplicantDetails.demographicSaveDetailsList;
var addList   = tw.local.coApplicantDetails.addressDetailsList;
var coCount   = 0;
var coLen     = coList.length || 0;

for (var i = 0; i < coLen; i++) {
    var coName = safe(coList[i].fullNameAsNIC);
    var index  = i + 2;
    var nicNo1 = safe(coList[i].NICNo);

    // this co-applicant's 2 addresses (Document + CIF)
    var startIdx  = i * 2;
    var coAddress = "";

    for (var j = startIdx; j < startIdx + 2 && j < addList.length; j++) {
        var a = addList[j];
        if (a && a.AddressType === "Document Address") {
            coAddress = safe(a.Address);
            break;
        }
    }

    addInput("ApplicantXFullName_" + index, coName);
    addInput("addressLineX_" + index, coAddress);

    nicNo.push(nicNo1);
    acceptanceNames.push(coName);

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
var words  = numberToWords(rupees);
if (cents > 0) words += " and " + numberToWords(cents) + " Cents";

addInput("approvedLoanAmount",        formatAmount(amtVal));
addInput("approvedLoanAmountInWords", words);
addInput("facilityType",        ""      ); //safe(tw.local.LoanEligibility.ApplicationDetails.LoanType)
addInput("purpose",                   safe(tw.local.LoanEligibility.ApplicationDetails.PurposeOfTheLoan));
addInput("interestRate",             ""+ safe(tw.local.loan.LoanCalculation.LoanProductRequested.EffectiveInterest));
addInput("lockInPeriod",             ""+ safe(tw.local.loan.LoanCalculation.LoanProductRequested.proposedLockInPeriod));
addInput("revisedFrequency",         ""+ safe(tw.local.loan.LoanCalculation.LoanProductRequested.interestRateReviseFrequency));
addInput("variance",                 ""+ safe(tw.local.loan.LoanCalculation.LoanProductRequested.VarianceFromIndex));
addInput("penaltyRate",              ""+ safe(tw.local.loan.LoanCalculation.LoanProductRequested.penaltyRate));
addInput("repaymentPeriodMonths",    ""+ safe(tw.local.loan.LoanCalculation.LoanProductRequested.TenorMonths));
addInput("installmentAmount",        ""+ formatAmount(tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome.ProposedLoanInstallment));
addInput("savingsAccountNo" , ""+tw.local.Disbursement.RepaymentDetails.RecoveryAccountNumber);
var relation = tw.local.LoanEligibility.ApplicationDetails.RelationshipWithBank;
var sraffText = "Based on your preference for a floating rate, please note that the interest rate for the above facility, will be fixed for a tenor of " +  safe(tw.local.loan.LoanCalculation.LoanProductRequested.proposedLockInPeriod) +" commencing from the date of first disbursement and will be revised based on the SDB bank Normal Savings Deposit rate + " + safe(tw.local.loan.LoanCalculation.LoanProductRequested.VarianceFromIndex) + "% per annum. SDB bank saving rate, which is the bench mark rate for the revision of floating rate and will be decided at the discretion of the bank and be published in the bank’s internal circulars.  Please note that in view of the above revision of interest rate, installment of the proposed loan will be varied with the interest rate changes accordingly. The end date of the facility will remain unchanged, with the installment being adjusted for interest rate change."
var nonStaffRext = "Based on your preference for a floating rate, please note that the interest rate for the above facility, will be fixed for a tenure of " + safe(tw.local.loan.LoanCalculation.LoanProductRequested.proposedLockInPeriod) + " months commencing from the date of first disbursement and will be revised thereafter " + safe(tw.local.loan.LoanCalculation.LoanProductRequested.interestRateReviseFrequency) + " based on the SDB Bank internal rate + " + safe(tw.local.loan.LoanCalculation.LoanProductRequested.VarianceFromIndex) + "% per annum. SDB bank internal rate, which is the bench mark rate for the revision of floating rate and will be decided at the discretion of the bank and be published in the bank’s website. Please note that in view of the possible revision of interest as stated above, installment of the proposed loan will varied with the changes of the interest rate. The end date of the facility will remain unchanged, with the installment being adjusted in line with interest rate changes."
if(relation === "Staff"){
    addInput("repaymentText", sraffText);
}else{
    addInput("repaymentText", nonStaffRext);
}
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

/* =========================
   GUARANTORS
========================= */

var guaranteeList  = tw.local.Guarantor.demographicSaveDetailsList;
var nicList        = tw.local.Guarantor.NICList;
var guarantorCount = 0;
var gLen           = guaranteeList.length || 0;

for (var j = 0; j < gLen; j++) {
    var guarName = safe(guaranteeList[j].fullNameAsNIC);
    var guarNIC  = safe(guaranteeList[j].NICNo);
    var gIndex   = j + 1;

    addInput("guarantorName_" + gIndex, guarName);
    addInput("guarantorNIC_"  + gIndex, guarNIC);

   // acceptanceNames.push(guarName);

    guarantorCount++;
}

addInput("guarantor_count",""+guarantorCount);

//=============================================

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
        
        safe(guarantor.fullNameAsNIC) + " &ndash; " +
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
    finalHtml = "Joint and several guarantees of <br>" + finalHtml;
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