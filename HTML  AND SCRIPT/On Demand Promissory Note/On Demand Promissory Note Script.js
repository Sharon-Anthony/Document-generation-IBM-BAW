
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
    var result = "";
    for (var i = 0; i < intPart.length; i++) {
        if (i > 0 && (intPart.length - i) % 3 === 0) result += ",";
        result += intPart[i];
    }
    return result + "." + parts[1];
}

function numberToWords(num) {
    num = parseInt(num || 0);
    var a = ["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine",
             "Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen",
             "Seventeen","Eighteen","Nineteen"];
    var b = ["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
    function convert(n) {
        if (n === 0) return "";
        if (n < 20)  return a[n];
        if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
        if (n < 1000) {
            var rem = n % 100;
            return a[Math.floor(n / 100)] + " Hundred" + (rem ? " " + convert(rem) : "");
        }
        if (n < 1000000) {
            var rem = n % 1000;
            return convert(Math.floor(n / 1000)) + " Thousand" + (rem ? " " + convert(rem) : "");
        }
        var rem = n % 1000000;
        return convert(Math.floor(n / 1000000)) + " Million" + (rem ? " " + convert(rem) : "");
    }
    return num === 0 ? "Zero" : convert(num);
}


/* === SAFE INIT GUARDS === */
if (!tw.local.headerobjuser)
    tw.local.headerobjuser = {};
if (!tw.local.applicantDetails)
    tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.name)
    tw.local.applicantDetails.name = {};
if (!tw.local.applicantDetails.AddressDetails)
    tw.local.applicantDetails.AddressDetails = {};
if (!tw.local.loan)
    tw.local.loan = {};
if (!tw.local.loan.LoanCalculation)
    tw.local.loan.LoanCalculation = {};
if (!tw.local.loan.LoanCalculation.LoanProductRequested)
    tw.local.loan.LoanCalculation.LoanProductRequested = {};
if (!tw.local.loan.LoanCalculation.RecommendedLimit)
    tw.local.loan.LoanCalculation.RecommendedLimit = {};
if (!tw.local.coApplicantDetails)                 tw.local.coApplicantDetails = {};
if (!tw.local.coApplicantDetails.fetchedCustomer) tw.local.coApplicantDetails.fetchedCustomer = [];

if (!tw.local.loan) tw.local.loan = {};
if (!tw.local.loan.LoanCalculation) tw.local.loan.LoanCalculation = {};
if (!tw.local.loan.LoanCalculation.LoanProductRequested) {
    tw.local.loan.LoanCalculation.LoanProductRequested = {};
}

if (!tw.local.applicantDetails) tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.AddressDetails) tw.local.applicantDetails.AddressDetails = {};


/* === BUILD inputData === */
var approvedAmt = 0;
if (tw.local.loan.LoanCalculation.RecommendedLimit) {
    approvedAmt = parseFloat(safe(tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank)) || 0;
}



var allNames     = [];
var allAddresses = [];
var arrIndex     = 0;

allNames[arrIndex]     = safe(tw.local.applicantDetails.name.fullNameAsNIC); 
allAddresses[arrIndex] = safe(tw.local.applicantDetails.AddressDetails.Address);
arrIndex++;

var coList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.demographicSaveDetailsList)
    ? tw.local.coApplicantDetails.demographicSaveDetailsList
    : [];

 var addrList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.addressDetailsList) ? tw.local.coApplicantDetails.addressDetailsList : [];
   
for (var i = 0; i < coList.length; i++) {
    var startIdx = i * 2;
    var docAddr = "";

    for (var j = startIdx; j < startIdx + 2 && j < addrList.length; j++) {
        var a = addrList[j];
        if (a && a.AddressType === "Document Address") {
            docAddr = a.Address;
            break;
        }
    }

    allNames[arrIndex]     = safe(coList[i] ? coList[i].fullNameAsNIC : "");
    allAddresses[arrIndex] = safe(docAddr);
    arrIndex++;
}

var nameAll = "";
var addrAll = "";
for (var i = 0; i < arrIndex; i++) {
    nameAll += (i > 0 ? "<br>" : "") + "(" + (i + 1) + "). " + allNames[i];
    addrAll += (i > 0 ? "<br>" : "") + "(" + (i + 1) + "). " + allAddresses[i];
}

addInput("applicantName",     nameAll);
addInput("address",           addrAll);
addInput("branchName", safe(tw.local.headerobjuser.Branch).toUpperCase());
addInput("loanAmount",       formatAmount(approvedAmt));
addInput("rateType", tw.local.loan.LoanCalculation.LoanProductRequested.TypeOfRateOfInterest)

var rupees = Math.floor(approvedAmt);
var cents  = Math.round((approvedAmt - rupees) * 100);
var words  = numberToWords(rupees) ;
if (cents > 0) {
    words += " and " + numberToWords(cents) + " Cents";
}
//loan.LoanCalculation.LoanProductRequested.EffectiveInterest
addInput("loanAmountInWords", words);
addInput("rate",    "" + tw.local.loan.LoanCalculation.LoanProductRequested.EffectiveInterest);

var signatureHtml = "";
for (var s = 0; s < arrIndex; s++) {
    var num = s + 1;
    signatureHtml += num + ". ............................";
    if (num % 2 === 1 && num < arrIndex) {
        signatureHtml += " &nbsp;&nbsp;&nbsp;&nbsp; ";
    } else {
        signatureHtml += "<br><br>";
    }
}

addInput("signature", signatureHtml);
addInput("referenceNumber", safe(tw.local.referenceNo));