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

if (!tw.local.headerobjuser)                          tw.local.headerobjuser = {};
if (!tw.local.applicantDetails)                       tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.name)                  tw.local.applicantDetails.name = {};
// -- Guarantor --
if (!tw.local.Guarantor)
    tw.local.Guarantor = {};
if (!tw.local.Guarantor.demographicSaveDetailsList)
    tw.local.Guarantor.demographicSaveDetailsList = [];
if (!tw.local.Guarantor.NICList)
    tw.local.Guarantor.NICList = [];
if (!tw.local.Guarantor.EmploymentIncomeDetails)
    tw.local.Guarantor.EmploymentIncomeDetails = {};
if (!tw.local.Guarantor.EmploymentIncomeDetails.ServiceDetails)
    tw.local.Guarantor.EmploymentIncomeDetails.ServiceDetails = {};
if (!tw.local.Guarantor.BusinessOtherIncomeDetailsList)
    tw.local.Guarantor.BusinessOtherIncomeDetailsList = [];
if (!tw.local.Guarantor.EmploymentIncomeDetails.IncomeDetailsList)
    tw.local.Guarantor.EmploymentIncomeDetails.IncomeDetailsList = [];
if (!tw.local.loan)                                   tw.local.loan = {};
if (!tw.local.loan.LoanCalculation)                   tw.local.loan.LoanCalculation = {};
if (!tw.local.loan.LoanCalculation.RecommendedLimit)  tw.local.loan.LoanCalculation.RecommendedLimit = {};
if (!tw.local.applicantDetails.AddressDetails)      tw.local.applicantDetails.AddressDetails = {};
if (!tw.local.applicantDetails.NICDetails)          tw.local.applicantDetails.NICDetails = {};
if (!tw.local.coApplicantDetails)                 tw.local.coApplicantDetails = {};
if (!tw.local.coApplicantDetails.fetchedCustomer) tw.local.coApplicantDetails.fetchedCustomer = [];
if (!tw.local.Guarantor)                 tw.local.Guarantor = {};
if (!tw.local.Guarantor.fetchedCustomer) tw.local.Guarantor.fetchedCustomer = [];



var branchName   = safe(tw.local.headerobjuser.Branch).toUpperCase();
var borrowerName = safe(tw.local.applicantDetails.name.fullNameAsNIC);

addInput("referenceNumber", tw.local.referenceNo);

addInput("monthlyInstalment", formatAmount(tw.local.loan.LoanCalculation.RecommendedLimit.ProposedLoanInstallment));


var allNames     = [];
var allNICs      = [];
var allAddresses = [];
var arrIndex     = 0;


// Main applicant
allNames[arrIndex]     = safe(tw.local.applicantDetails.name.fullNameAsNIC);
allNICs[arrIndex]      = safe(tw.local.applicantDetails.NICDetails.NICNo);
allAddresses[arrIndex] = safe(tw.local.applicantDetails.AddressDetails.Address);
arrIndex++;


var coList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.demographicSaveDetailsList)
    ? tw.local.coApplicantDetails.demographicSaveDetailsList
    : [];


var adList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.addressDetailsList) ? tw.local.coApplicantDetails.addressDetailsList : [];

var coCount = 0;

for (var i = 0; i < coList.length; i++) {
    var co    = coList[i];
    var index = i + 2;
    var ad = adList[i];
   
    
allNames[arrIndex]     = co && co.fullNameAsNIC ? co.fullNameAsNIC : "";
allNICs[arrIndex]      = co && co.NICNo ? co.NICNo : "";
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
        separator =  " and ";
    }
    combinedAll += separator + allNames[i] ;
}
addInput("borrowerName", combinedAll);




function getProp(obj, name) {
    try {
        var v = obj[name];
        return (v === null || v === undefined) ? "" : v;
    } catch (e) {
        return "";
    }
}


var G = tw.local.Guarantor || {};
var guarantorList = G.demographicSaveDetailsList || [];
var adListg = G.addressDetailsList || [];
var gempl = (G.EmploymentIncomeDetails && G.EmploymentIncomeDetails.IncomeDetailsList) || [];
var guarantorEmpData = G.EmploymentIncomeDetailsList || [];

var EMPLOYEE_TYPE = "Service";

var guarantorCount = 0;

for (var g = 0; g < guarantorList.length; g++) {

    var guar = guarantorList[g];
    if (!guar) continue;

    var gep = guarantorEmpData[g] || {};
    if (gep.PrimaryOccupationType !== EMPLOYEE_TYPE) continue;

    guarantorCount++;
    var gIndex = guarantorCount;
    

    // this guarantor's 2 addresses (Document + CIF)
    var startIdx = g * 2;
    var ad = null;

    for (var k = startIdx; k < startIdx + 2 && k < adListg.length; k++) {
        var a = adListg[k];
        if (a && (a.AddressType === "Document Address" || a.AddressType === "Permanent Address")) {
            ad = a;
            break;
        }
    }
    
    

    // find the employment record whose fetchAs matches THIS guarantor's ID
    var emp = null;
    for (var e = 0; e < gempl.length; e++) {
        if (gempl[e] && safe(getProp(gempl[e], "fetchAs")) === safe(guar.GuarantorID)) {
            emp = gempl[e];
            break;
        }
    }

    addInput("nameOfTheGuarantor_" + gIndex, safe(guar.fullNameAsNIC));
    addInput("addressOfTheGuarantor_" + gIndex, safe(ad ? ad.Address : ""));
    addInput("nameOfTheGuarantorEmployer_" + gIndex, emp ? safe(emp.EmployerName) : "");
    addInput("addressOfTheGuarantorEmployer_" + gIndex, emp ? safe(emp.EmployerAddress) : "");
    addInput("borrowerName_" + gIndex, combinedAll);
    addInput("guarantorName_" + gIndex, safe(guar.fullNameAsNIC));
    addInput("guarantorNIC_" + gIndex, safe(guar.NICNo));
    addInput("branchName_" + gIndex, branchName);
}

addInput("guarantor_count", String(guarantorCount));

addInput("installmentAmount",""+formatAmount(tw.local.loan.LoanCalculation.RecommendedLimit.ProposedLoanInstallment));
