/* =========================
  SAMPLE DATA
========================= */

var headerobjuser = {
   Branch: "colombo main"
};

var applicantDetails = {
   name: {
       fullNameAsNIC: "Kamal Perera"
   },
   AddressDetails: {
       Address: "No. 45, Galle Road, Colombo 03"
   }
};

var loan = {
   LoanCalculation: {
       LoanProductRequested: {},
       RecommendedLimit: {
           LimitRecommendedByBank: 1500000.75
       }
   }
};

var coApplicantDetails = {
   demographicSaveDetailsList: [
       { fullName: "Nimal Silva" },
       { fullName: "Sunethra Fernando" }
   ],
   addressDetailsList: [
       { address: "No. 10, Kandy Road, Peradeniya" },
       { address: "No. 22, Negombo Road, Wattala" }
   ],
   fetchedCustomer: []
};

var decision = {
   Deviations: {
       InterestRateDeviation: {
           EffectiveInterestPrecentage: 12.5
       }
   }
};

/* =========================
  SCRIPT LOGIC
========================= */

tw.local.inputData = new tw.object.listOf.NameValuePair();
var inputIndex = 0;

function safe(val) {
   if (val === null || val === undefined) return "";
   if (typeof val === "object") return JSON.stringify(val);
   return String(val);
}

function addInput(name, value) {
   var pair = new tw.object.NameValuePair();
   pair.name = name;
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
if (!headerobjuser) headerobjuser = {};
if (!applicantDetails) applicantDetails = {};
if (!applicantDetails.name) applicantDetails.name = {};
if (!applicantDetails.AddressDetails) applicantDetails.AddressDetails = {};
if (!loan) loan = {};
if (!loan.LoanCalculation) loan.LoanCalculation = {};
if (!loan.LoanCalculation.LoanProductRequested) loan.LoanCalculation.LoanProductRequested = {};
if (!loan.LoanCalculation.RecommendedLimit) loan.LoanCalculation.RecommendedLimit = {};
if (!coApplicantDetails) coApplicantDetails = {};
if (!coApplicantDetails.fetchedCustomer) coApplicantDetails.fetchedCustomer = [];
if (!decision) decision = {};
if (!decision.Deviations) decision.Deviations = {};
if (!decision.Deviations.InterestRateDeviation) decision.Deviations.InterestRateDeviation = {};

/* === BUILD inputData === */
var approvedAmt = 0;
if (loan.LoanCalculation.RecommendedLimit) {
   approvedAmt = parseFloat(safe(loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank)) || 0;
}

var allNames     = [];
var allAddresses = [];
var arrIndex     = 0;

allNames[arrIndex]     = safe(applicantDetails.name.fullNameAsNIC);
allAddresses[arrIndex] = safe(applicantDetails.AddressDetails.Address);
arrIndex++;

var coList = (coApplicantDetails && coApplicantDetails.demographicSaveDetailsList)
   ? coApplicantDetails.demographicSaveDetailsList
   : [];

var addrList = (coApplicantDetails && coApplicantDetails.addressDetailsList)
   ? coApplicantDetails.addressDetailsList
   : [];

for (var i = 0; i < coList.length; i++) {
   allNames[arrIndex]     = safe(coList[i].fullName);
   allAddresses[arrIndex] = safe(addrList[i].address);
   arrIndex++;
}

var nameAll = "";
var addrAll = "";
for (var i = 0; i < arrIndex; i++) {
   nameAll += (i > 0 ? "<br>" : "") + "(" + (i + 1) + "). " + allNames[i];
   addrAll += (i > 0 ? "<br>" : "") + "(" + (i + 1) + "). " + allAddresses[i];
}

addInput("applicantName", nameAll);
addInput("address",       addrAll);
addInput("branchName",    safe(headerobjuser.Branch).toUpperCase());
addInput("loanAmount",    formatAmount(approvedAmt));

var rupees = Math.floor(approvedAmt);
var cents  = Math.round((approvedAmt - rupees) * 100);
var words  = numberToWords(rupees) + " Rupees";
if (cents > 0) {
   words += " and " + numberToWords(cents) + " Cents";
}

addInput("loanAmountInWords", words);
addInput("rate", "" + decision.Deviations.InterestRateDeviation.EffectiveInterestPrecentage);