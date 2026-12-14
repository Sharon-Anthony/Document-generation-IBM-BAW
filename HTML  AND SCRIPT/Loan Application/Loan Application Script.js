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
if (!tw.local.applicantDetails.EmploymentIncomeDetails)
    tw.local.applicantDetails.EmploymentIncomeDetails = {};
if (!tw.local.applicantDetails.EmploymentIncomeDetails.EmploymentIncomeDetails)
    tw.local.applicantDetails.EmploymentIncomeDetails.EmploymentIncomeDetails = {};
if (!tw.local.applicantDetails.EmploymentIncomeDetails.IncomeDetails)
    tw.local.applicantDetails.EmploymentIncomeDetails.IncomeDetails = {};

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

if (!tw.local.Guarantor) tw.local.Guarantor = {};
if (!tw.local.Guarantor.demographicSaveDetailsList) tw.local.Guarantor.demographicSaveDetailsList = [];


if (!tw.local.loan.LoanCalculation.RecommendedLimit)
    tw.local.loan.LoanCalculation.RecommendedLimit = {};

if (!tw.local.decision) tw.local.decision = {};
if (!tw.local.decision.Deviations) tw.local.decision.Deviations = {};
if (!tw.local.decision.Deviations.InterestRateDeviation)
    tw.local.decision.Deviations.InterestRateDeviation = {};

if (!tw.local.applicantDetails.EmploymentIncomeDetails.ServiceDetails)
    tw.local.applicantDetails.EmploymentIncomeDetails.ServiceDetails = {};

if (!tw.local.collateral) tw.local.collateral = {};
if (!tw.local.collateral.ProposedCollateralList) tw.local.collateral.ProposedCollateralList = [];

//---------------------------- Main Applicant ---------------------

addInput("fullName1",
    safe(tw.local.applicantDetails.name.fullNameAsNIC));

addInput("address1",
    safe(tw.local.applicantDetails.AddressDetails.Address));

addInput("NIC1",
    safe(tw.local.applicantDetails.NICDetails.NICNo));

addInput("age1",
    safe(tw.local.applicantDetails.NICDetails.Age));

addInput("occupation1",
    safe(tw.local.applicantDetails.EmploymentIncomeDetails
        .EmploymentIncomeDetails.PrimaryOccupationType));


var serviceDetails = tw.local.applicantDetails.EmploymentIncomeDetails.ServiceDetails;
addInput("income1", formatAmount(tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome.TotalIncome));


var branch = tw.local.headerobjuser.Branch;
addInput("branchNameInCap", branch ? branch.toUpperCase() : "");

//-----------Co Applicant ------------------------

var coList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.demographicSaveDetailsList)
    ? tw.local.coApplicantDetails.demographicSaveDetailsList
    : [];

var adList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.addressDetailsList)
    ? tw.local.coApplicantDetails.addressDetailsList
    : [];

var empList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.EmploymentIncomeDetailsList)
    ? tw.local.coApplicantDetails.EmploymentIncomeDetailsList
    : [];

var coCount = 0;

function findByFetchAs(list, key) {
    if (!list || key === undefined || key === null) return null;
    for (var k = 0; k < list.length; k++) {
        if (list[k] && list[k].fetchAs === key) return list[k];
    }
    return null;
}

for (var i = 0; i < coList.length; i++) {
    var co = coList[i];
    var index = i + 2;
    var key = co ? co.fetchAs : null;
    var el = findByFetchAs(empList, key);

    // this co-applicant's 2 addresses (Document + CIF)
    var startIdx = i * 2;
    var ad = null;

    for (var j = startIdx; j < startIdx + 2 && j < adList.length; j++) {
        var a = adList[j];
        if (a && a.AddressType === "Document Address") {
            ad = a;
            break;
        }
    }

    var occupation = (co && co.CoApplicantType === "For Security")
        ? ""
        : (el && el.PrimaryOccupationType ? el.PrimaryOccupationType : "");

    addInput("fullNameX_" + index, safe(co ? co.fullNameAsNIC : ""));
    addInput("addressX_" + index, safe(ad ? ad.Address : ""));
    addInput("NICX_" + index, "" + safe(co ? co.NICNo : ""));
    addInput("ageX_" + index, "" + safe(co ? co.Age : ""));
    addInput("occupationX_" + index, safe(occupation));
    addInput("coApplicantIndex_" + index, String(index + 1));

    coCount++;
}

addInput("coApplicant_count", String(coCount));



addInput("purpose", "" + safe(tw.local.LoanEligibility.ApplicationDetails.PurposeOfTheLoan));


addInput("proposedLoanInstallment", "" + formatAmount(tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome.ProposedLoanInstallment));

addInput("noOfInstallments", "" + safe(tw.local.loan.LoanCalculation.LoanProductRequested.TenorMonths));



var amtRaw = tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank;

if (amtRaw === null || amtRaw === undefined || amtRaw === "") {
    amtRaw = 0;
}


amtRaw = String(amtRaw).replace(/,/g, "");

var amtVal = parseFloat(amtRaw);

if (isNaN(amtVal)) {
    amtVal = 0;
}

var rupees = Math.floor(amtVal);
var cents = Math.round((amtVal - rupees) * 100);

var words = numberToWords(rupees);

if (cents > 0) {
    words += " and " + numberToWords(cents) + " Cents";
}

addInput("AmountOfAdvance", formatAmount(amtVal));
addInput("amountInWords", words);

addInput("interestRate", "" + tw.local.loan.LoanCalculation.LoanProductRequested.EffectiveInterest);

addInput("typeOfInterest", "" + tw.local.loan.LoanCalculation.LoanProductRequested.TypeOfRateOfInterest);
addInput("penaltyRate", "" + tw.local.loan.LoanCalculation.LoanProductRequested.penaltyRate)


//===========================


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

    guarantorBlocks.push(
        "(" + gIndex + ") (Persnl Gtee / Pro Nt - Local) " +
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
        safe(item.ProposedCollateralType) + "," + safe(item.CollateralDescriptionForCAU)
    );
}

//-----------------------------------------------------------------------------------

var finalHtml = "";

if (guarantorCount > 0) {
    
    finalHtml = guarantorBlocks.join("<br>");
    finalHtml += "<br>And<br>On Demand Promissory Note";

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


var totalApplicants = 1 + coCount;
var signatureHtml = "";

for (var s = 2; s <= totalApplicants; s++) {
    signatureHtml +=
        "<tr>" +
        "<td>&nbsp;</td>" +
        "<td style=\"text-align:right; white-space:nowrap;\">" +
        s + ". .....................................</td>" +
        "</tr>";
}

addInput("signatue", signatureHtml);



addInput("referenceNumber", tw.local.referenceNo);


