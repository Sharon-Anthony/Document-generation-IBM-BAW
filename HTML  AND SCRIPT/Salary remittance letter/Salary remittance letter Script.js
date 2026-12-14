tw.local.inputData = new tw.object.listOf.toolkit.TWSYS.NameValuePair();

var idx = 0;

function addPair(name, value) {
    var pair = new tw.object.toolkit.TWSYS.NameValuePair();
    pair.name = name;
    pair.value = value != null ? String(value) : "";
    tw.local.inputData[idx] = pair;
    idx++;
}


function safe(fn) {
    try {
        var v = fn();
        return (v === null || v === undefined) ? "" : v;
    } catch (e) {
        return "";
    }
}

function formatAmount(value) {
    if (value === null || value === undefined || value === "N|A") return "";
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

function firstOrNull(list) {
    return (list && list.listLength > 0) ? list[0] : null;
}


var branchNameVal = "" + safe(function () { return tw.local.headerobjuser.Branch; });


var branchCodeVal = "" + safe(function () { return tw.local.headerobjuser.BranchCode; });

var applicantName = "" + safe(function () { return tw.local.applicantDetails.name.fullNameAsNIC; });
var applicantNIC  = "" + safe(function () { return tw.local.applicantDetails.NICDetails.NICNo; });


var employment = safe(function () { return firstOrNull(tw.local.applicantDetails.EmploymentIncomeDetails.IncomeDetailsList); });
var empNo = "" + safe(function () { return employment.EmployeeNumber; });

var recLimit  = safe(function () { return tw.local.loan.LoanCalculation.RecommendedLimit; });
var loanProd  = safe(function () { return tw.local.loan.LoanCalculation.LoanProductRequested; });

var loanAmountVal  = formatAmount(safe(function () { return recLimit.LimitRecommendedByBank; }));
var installmentVal = formatAmount(safe(function () { return recLimit.ProposedLoanInstallment; }));
var rateVal        = "" + safe(function () { return loanProd.EffectiveInterest; });
var tenorVal       = "" + safe(function () { return loanProd.TenorMonths; });

var loanTypeVal = "" + safe(function () { return tw.local.LoanEligibility.ApplicationDetails.LoanType; });


addPair("branch", branchNameVal.toUpperCase());
addPair("branchCode", branchCodeVal);
addPair("branchName", branchNameVal);


function findByFetchAs(list, key) {
    if (!list || key === undefined || key === null) return null;
    for (var k = 0; k < list.length; k++) {
        if (list[k] && list[k].fetchAs === key) return list[k];
    }
    return null;
}

var employees = [];
employees.push({ name: applicantName, nic: applicantNIC, empNo: empNo });

var coList = safe(function () { return tw.local.coApplicantDetails.demographicSaveDetailsList; }) || [];
var coEmpIn = safe(function () { return tw.local.coApplicantDetails.EmploymentIncomeDetails.IncomeDetailsList; }) || [];

for (var c = 0; c < coList.length; c++) {
    var co = coList[c] || {};
    var coEi = findByFetchAs(coEmpIn, co.fetchAs) || {};
    employees.push({
        name: co.fullNameAsNIC || "",
        nic: co.NICNo || "",
        empNo: "" + safe(function () { return coEi.EmployeeNumber; })   
    });
}

for (var e = 0; e < employees.length; e++) {
    var index = e + 1;
    addPair("allpicantFullName_" + index, employees[e].name);
    addPair("applicantNIC_" + index, employees[e].nic);
    addPair("applicantEMPNO_" + index, employees[e].empNo);
    addPair("monthlyInstallment_" + index, installmentVal);
}
addPair("employeeRows_count", employees.length);

addPair("loanType", loanTypeVal);
addPair("loanAmount", loanAmountVal ? "Rs. " + loanAmountVal : "");
addPair("interesrtRate", rateVal ? rateVal + " %" : "");
addPair("repaymentPeriod", tenorVal ? tenorVal + " Months" : "");

addPair("applicantNameComa", applicantName);
addPair("empNoComma", empNo);

addPair("referenceNumber", "" + safe(function () { return tw.local.referenceNo; }));