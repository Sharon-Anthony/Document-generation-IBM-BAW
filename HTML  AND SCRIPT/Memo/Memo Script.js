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



if (!tw.local.headerobjuser)                          tw.local.headerobjuser = {};
if (!tw.local.applicantDetails)                       tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.name)                  tw.local.applicantDetails.name = {};
if (!tw.local.applicantDetails.NICDetails)            tw.local.applicantDetails.NICDetails = {};
if (!tw.local.coApplicantDetails)                     tw.local.coApplicantDetails = {};
if (!tw.local.coApplicantDetails.fetchedCustomer)     tw.local.coApplicantDetails.fetchedCustomer = [];
if (!tw.local.LoanEligibility)                        tw.local.LoanEligibility = {};
if (!tw.local.LoanEligibility.ApplicationDetails)     tw.local.LoanEligibility.ApplicationDetails = {};
//if (!tw.local.Disbursement)                                   tw.local.Disbursement = {};
//if (!tw.local.Disbursement.RepaymentDetails)                   tw.local.Disbursement.RepaymentDetails = {};
//if (!tw.local.Disbursement.RepaymentDetails.RecoveryAccountNumber)  tw.local.Disbursement.RepaymentDetails.RecoveryAccountNumber = {};
if (!tw.local.collateral)                                   tw.local.collateral = {};
if (!tw.local.collateral.proposedCollateral)                   tw.local.collateral.proposedCollateral = {};
if (!tw.local.collateral.proposedCollateral.ProposedCollateralType)
    tw.local.collateral.proposedCollateral.ProposedCollateralType = "";


addInput("branch", safe(tw.local.headerobjuser.Branch));

addInput("RecoveryAccount", safe(tw.local.Disbursement.RepaymentDetails.RecoveryAccountNumber));

addInput("collateralType", safe(tw.local.collateral.proposedCollateral.ProposedCollateralType));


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


addInput("BranchName", safe(tw.local.headerobjuser.Branch));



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
    combinedAll += separator + allNames[i] + " of " + allAddresses[i];
}
addInput("applicantsNameall", combinedAll);


var applicantsNameNumbered = "";
for (var i = 0; i < arrIndex; i++) {
    applicantsNameNumbered += "(" + (i + 1) + ") " + allNames[i] + "<br>";
}

addInput("applicantsName", applicantsNameNumbered);

var applicantsNICNumbered = "";
for (var i = 0; i < arrIndex; i++) {
    applicantsNICNumbered += "(" + (i + 1) + ") " + allNICs[i] + "<br>";
}

addInput("applicantsNIC", applicantsNICNumbered);



var coList  = tw.local.coApplicantDetails.demographicSaveDetailsList || [];
var coCount = 0;

for (var i = 0; i < coList.length; i++) {
    var index = i + 2;
    addInput("applicantsNameX_" + index, safe(coList[i].fullNameAsNIC));
    addInput("applicantsNICX_"  + index, safe(coList[i].NICNo));
    coCount++;
}

var totalApplicants = coCount + 1;
addInput("applicantsName_count", String(totalApplicants));
addInput("applicantsNIC_count",  String(totalApplicants));

addInput("referenceNumber",  tw.local.referenceNo);


var additionalTermsList = [];
var conditionList = tw.local.termsList || [];
for (var i = 0; i < conditionList.listLength; i++) {
    var term = conditionList[i].TermsAndConditions;
    if (term) {
        additionalTermsList.push(term);
    }
}
var rows = additionalTermsList.map(function(t, idx) {
    return "<tr>" +
           "<td class=\"item-text\">" + (idx + 16) + ". " + t + "</td>" +
           "<td class=\"item-box\"><span class=\"document-box\"></span></td>" +
           "</tr>";
}).join("");

addInput("additionalTerms", additionalTermsList.length > 0
    ? "<table class=\"items-table\">" + rows + "</table>"
    : "");

