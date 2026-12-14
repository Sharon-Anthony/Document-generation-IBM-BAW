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



if (!tw.local.headerobjuser)                        tw.local.headerobjuser = {};
if (!tw.local.applicantDetails)                     tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.name)                tw.local.applicantDetails.name = {};
if (!tw.local.applicantDetails.AddressDetails)      tw.local.applicantDetails.AddressDetails = {};
if (!tw.local.applicantDetails.NICDetails)          tw.local.applicantDetails.NICDetails = {};
if (!tw.local.coApplicantDetails)                 tw.local.coApplicantDetails = {};
if (!tw.local.coApplicantDetails.fetchedCustomer) tw.local.coApplicantDetails.fetchedCustomer = [];
if (!tw.local.Guarantor)                 tw.local.Guarantor = {};
if (!tw.local.Guarantor.fetchedCustomer) tw.local.Guarantor.fetchedCustomer = [];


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


addInput("branchName", safe(tw.local.headerobjuser.Branch));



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



for (var i = 0; i < arrIndex; i++) {
    var index = i + 1;
    addInput("applicantsName_" + index, allNames[i]);
    addInput("applicantsNIC_"  + index, allNICs[i]);
}



addInput("applicantSignature_count", String(arrIndex));
addInput("referenceNumber", safe(tw.local.referenceNo));

