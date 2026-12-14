tw.local.inputData = new tw.object.listOf.toolkit.TWSYS.NameValuePair();
var idx = 0;


if (!tw.local.headerobjuser) tw.local.headerobjuser = {};

if (!tw.local.loan) tw.local.loan = {};
if (!tw.local.loan.LoanCalculation)
    tw.local.loan.LoanCalculation = {};
if (!tw.local.loan.LoanCalculation.RecommendedLimit)
    tw.local.loan.LoanCalculation.RecommendedLimit = {};

if (!tw.local.applicantDetails)
    tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.name)
    tw.local.applicantDetails.name = {};
if (!tw.local.applicantDetails.NICDetails)
    tw.local.applicantDetails.NICDetails = {};
if (!tw.local.applicantDetails.AddressDetails)
    tw.local.applicantDetails.AddressDetails = {};

if (!tw.local.collateral)
    tw.local.collateral = {};
if (!tw.local.collateral.PropatyDetails)
    tw.local.collateral.PropatyDetails = {};

function addPair(name, value) {
    var pair = new tw.object.toolkit.TWSYS.NameValuePair();
    pair.name = name;
    pair.value = value != null ? String(value) : "";
    tw.local.inputData[idx] = pair;
    idx++;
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


function safe(val) {
    if (val === null || val === undefined) return "";
    if (typeof val === "object") return JSON.stringify(val);
    return String(val);
}



// Branch details — appears twice (header + signature)
addPair("branch",                tw.local.headerobjuser.Branch);
addPair("branchTelephoneNumber", "");

// Lawyer details
addPair("NameoftheLawyer", "");
addPair("LawyerAddress",   "");

// Subject line


//addPair("loanAmount",      formatAmount(tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank));
addPair("NIC",             tw.local.applicantDetails.NICDetails.NICNo);
//addPair("Name",            tw.local.applicantDetails.name.fullNameAsNIC);
//addPair("Documentaddress", tw.local.applicantDetails.AddressDetails.Address);
//addPair("Telephonenumber", tw.local.applicantDetails.AddressDetails.PhoneNo1);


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


addPair("branchName", safe(tw.local.headerobjuser.Branch));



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

addPair("Name", combinedAll);


// Collateral details
//addPair("collateraltype",  tw.local.collateral.PropatyDetails.TypeOfMortgage);
//addPair("deednumber",     tw.local.collateral.PropatyDetails.DeedNumber);
//addPair("plannumber",      tw.local.collateral.PropatyDetails.SurveyPlanNumberCadastralMapNo);



var collateralList = (tw.local.collateral && tw.local.collateral.ProposedCollateralList)
    ? tw.local.collateral.ProposedCollateralList
    : [];

var propertyCount = 0;
var vehicleCount = 0;
var machineryCount = 0;
var insuranceCount = 0;
var leaseCount = 0;
var goldPledgeCount = 0;


for (var c = 0; c < collateralList.length; c++) {

    var item = collateralList[c];
    if (!item) {
        continue;
    }

    var type = item.ProposedCollateralType; 

    // ---------- Property ----------
    if (type === "Land - Local" || type === "Building - Local" || type === "Land & Building - Local") {

        propertyCount++;
        var idx_p = propertyCount;
        var morgageBondValue = item.morgageBondValue;


        addPair("collateraltype", "" + item.TypeOfMortgage);
        addPair("deednumber" , "" + item.DeedNumber);
        addPair("plannumber" , "" + item.SurveyPlanNumberCadastralMapNo);
        addPair("loanAmount",   ""+   formatAmount(morgageBondValue));

        var collateralValue = "";
    }
}


addPair("referenceNumber", tw.local.referenceNo);