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
    var decPart = parts[1];
    var result = "";
    for (var i = 0; i < intPart.length; i++) {
        if (i > 0 && (intPart.length - i) % 3 === 0) result += ",";
        result += intPart[i];
    }
    return result + "." + decPart;
}


if (!tw.local.headerobjuser)                          tw.local.headerobjuser = {};
if (!tw.local.applicantDetails)                       tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.name)                  tw.local.applicantDetails.name = {};
if (!tw.local.applicantDetails.AddressDetails)        tw.local.applicantDetails.AddressDetails = {};
if (!tw.local.applicantDetails.NICDetails)            tw.local.applicantDetails.NICDetails = {};

if (!tw.local.LoanEligibility)                        tw.local.LoanEligibility = {};
if (!tw.local.LoanEligibility.ApplicationDetails)     tw.local.LoanEligibility.ApplicationDetails = {};
//if (!tw.local.LoanEligibility.SecurityDetails)        tw.local.LoanEligibility.SecurityDetails = {};
//if (!tw.local.LoanEligibility.SecurityDetails.SecurityList)
//    tw.local.LoanEligibility.SecurityDetails.SecurityList = [];

if (!tw.local.collateral)                             tw.local.collateral = {};
if (!tw.local.collateral.PropatyDetails)              tw.local.collateral.PropatyDetails = {};



addInput("branch", safe(tw.local.headerobjuser.Branch).toUpperCase());

addInput("branchTelephoneNumber", "");

addInput("NameofTheLawyer", "");

addInput("Address", "");

//addInput("NIC", safe(tw.local.applicantDetails.NICDetails.NICNo));
//
//addInput("Name", safe(tw.local.applicantDetails.name.fullNameAsNIC));
//
//addInput("documentAddress", safe(tw.local.applicantDetails.AddressDetails.Address));



var allNames     = [];
var allNICs      = [];
var allAddresses = [];
var phoneNumber = [];
var arrIndex     = 0;


// Main applicant
allNames[arrIndex]     = safe(tw.local.applicantDetails.name.fullNameAsNIC);
allNICs[arrIndex]      = safe(tw.local.applicantDetails.NICDetails.NICNo);
allAddresses[arrIndex] = safe(tw.local.applicantDetails.AddressDetails.Address);
phoneNumber[arrIndex] =  safe(tw.local.applicantDetails.AddressDetails.PhoneNo1);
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
phoneNumber[arrIndex] = ad && ad.PhoneNo1 ? ad.PhoneNo1 : "";
    arrIndex++;
      
    }


addInput("branchName", safe(tw.local.headerobjuser.Branch));



var nameAll = "";
var addrAll = "";
for (var i = 0; i < arrIndex; i++) {
    nameAll += (i > 0 ? ", " : "") + allNames[i];
    addrAll += (i > 0 ? ", " : "") + allAddresses[i];
}


var combinedAll = "";
for (var i = 0; i < arrIndex; i++) {
    if (allNames[i] === "") continue;

    var separator = "";
    if (combinedAll !== "") {
        separator = " and ";
    }
    combinedAll += separator + allNames[i] + " of " + allAddresses[i] + " (NIC No " + allNICs[i] + ") " + " Tel No " +phoneNumber[i];
}

addInput("Name", combinedAll);



var collateralList = (tw.local.collateral && tw.local.collateral.ProposedCollateralList)
    ? tw.local.collateral.ProposedCollateralList
    : [];

var securityList = [];

for (var c = 0; c < collateralList.length; c++) {
    var item = collateralList[c];
    if (!item) continue;

    var type = item.ProposedCollateralType;

    if (type === "Land - Local" || type === "Building - Local" || type === "Land & Building - Local") {
        securityList.push({
            TitleCertificateNo:      item.DeedNumber,
            CadastralMapNoAndPlanNo: item.SurveyPlanNumberCadastralMapNo,
            MortgagedBondValue:      item.morgageBondValue,
            MortgagedType:           item.TypeOfMortgage
        });
    }
}

var securityCount = 0;

for (var i = 0; i < securityList.length; i++) {
    var sec = securityList[i];
    var n   = i + 1;

    addInput("titleCertificateNo_"      + n, safe(sec.TitleCertificateNo));
    addInput("cadastralMapNoAndPlanno_" + n, safe(sec.CadastralMapNoAndPlanNo));
    addInput("morthagedBondValue_"      + n, safe(formatAmount(sec.MortgagedBondValue)));
    addInput("mortgagedType_"           + n, safe(sec.MortgagedType));

    securityCount++;
}

addInput("mortgageDetails_count", String(securityCount));



addInput("referenceNumber", tw.local.referenceNo);