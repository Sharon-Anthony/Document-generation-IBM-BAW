tw.local.inputData = new tw.object.listOf.toolkit.TWSYS.NameValuePair();
var idx = 0;

function safe(val) {
    if (val === null || val === undefined) return "";
    if (typeof val === "object") return JSON.stringify(val);
    return String(val);
}

function formatDateToDDMMYYYY(inputDate) {
	if (!inputDate) {
		return "";
	}

	var dateObj = new Date(inputDate);

	if (isNaN(dateObj.getTime())) {
		return "";
	}

	var dd = ("0" + dateObj.getDate()).slice(-2);
	var mm = ("0" + (dateObj.getMonth() + 1)).slice(-2);
	var yyyy = dateObj.getFullYear();

	return dd + "-" + mm + "-" + yyyy;
}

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

if (!tw.local.collateral) tw.local.collateral = {};
if (!tw.local.collateral.ProposedCollateralList) tw.local.collateral.ProposedCollateralList = [];

if (!tw.local.applicantDetails) tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.name) tw.local.applicantDetails.name = {};
if (!tw.local.applicantDetails.NICDetails) tw.local.applicantDetails.NICDetails = {};
if (!tw.local.applicantDetails.AddressDetails) tw.local.applicantDetails.AddressDetails = {};

if (!tw.local.loan) tw.local.loan = {};
if (!tw.local.loan.LoanCalculation) tw.local.loan.LoanCalculation = {};
if (!tw.local.loan.LoanCalculation.RecommendedLimit)
    tw.local.loan.LoanCalculation.RecommendedLimit = {};

if (!tw.local.headerobjuser) tw.local.headerobjuser = {};

/* =========================
   SHARED VALUES (same on every vehicle's bond)
========================= */




var applicantNICName = safe(tw.local.applicantDetails.name.fullNameAsNIC);
var applicantNIC      = safe(tw.local.applicantDetails.NICDetails.NICNo);
var address           = safe(tw.local.applicantDetails.AddressDetails.Address);
var branchName        = safe(tw.local.headerobjuser.Branch);

addPair("mortgagor_1", applicantNICName + " of " + address + "<br>" );

var approvedAmt = 0;
if (tw.local.loan.LoanCalculation.RecommendedLimit) {
    approvedAmt = parseFloat(safe(tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank)) || 0;
}

// NOTE: interest rate source not yet confirmed — placeholder path used below
var interestRate = safe(
    tw.local.loan.LoanCalculation.LoanProductRequested &&
    tw.local.loan.LoanCalculation.LoanProductRequested.EffectiveInterest
);
//if (tw.local.loan.LoanCalculation.RecommendedLimit) {
//    interestRate = parseFloat(safe(tw.local.loan.LoanCalculation.LoanProductRequested.EffectiveInterest)) || 0;
//}
var interestRateInWords  = numberToWords(Math.floor(interestRate)) + " percent";
var interestRateInFigure = String(interestRate);


var amtRaw = tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank;



var allNames = [];
var allNICs = [];
var allAddresses = [];
var arrIndex = 0;


allNames[arrIndex] = safe(tw.local.applicantDetails.name.fullNameAsNIC);
allNICs[arrIndex] = safe(tw.local.applicantDetails.NICDetails.NICNo);
allAddresses[arrIndex] = safe(tw.local.applicantDetails.AddressDetails.Address);
arrIndex++;


var coList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.demographicSaveDetailsList)
    ? tw.local.coApplicantDetails.demographicSaveDetailsList
    : [];


var adList = (tw.local.coApplicantDetails && tw.local.coApplicantDetails.addressDetailsList) ? tw.local.coApplicantDetails.addressDetailsList : [];

var coCount = 0;

//for (var i = 0; i < coList.length; i++) {
//    var co = coList[i];
//    var index = i + 2;
//
//    var startIdx = i * 2;
//    var ad = null;
//
//    for (var j = startIdx; j < startIdx + 2 && j < adList.length; j++) {
//        var a = adList[j];
//        if (a && a.AddressType === "Document Address") {
//            ad = a;
//            break;
//        }
//    }
//
//    allNames[arrIndex] = co && co.fullNameAsNIC ? co.fullNameAsNIC : "";
//    allNICs[arrIndex] = co && co.NICNo ? co.NICNo : "";
//    allAddresses[arrIndex] = ad && ad.Address ? ad.Address : "";
//    arrIndex++;
//
//}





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
        separator = " and ";
    }
    combinedAll += separator + allNames[i] + " of " + allAddresses[i];
}




/* =========================
   FILTER ONLY MOTOR VEHICLE COLLATERALS
   (there can be more than one)
========================= */

var collateralList = tw.local.collateral.ProposedCollateralList;   
var vehicleList = [];

for (var c = 0; c < collateralList.length; c++) {
    var item = collateralList[c];
    if (item && item.ProposedCollateralType === "Motor Vehicles - Local") {
        vehicleList.push(item);
    }
}

/* =========================
   EMIT ONE FULL BOND DOCUMENT OF FIELDS PER VEHICLE
========================= */

var vehicleCount = 0;

for (var v = 0; v < vehicleList.length; v++) {
    var vItem = vehicleList[v];
    var vIdx  = v + 1;

    // NOTE: mortgage bond value field name confirmed earlier as "morgageBondValue"
    var mortgageBondAmt = parseFloat(safe(vItem.morgageBondValue)) || 0;

    // NOTE: market value field name not yet confirmed — placeholder path used below
    var marketValueAmt = parseFloat(safe(vItem.MarketValue)) || 0;
    addPair("LoanAmount_" + vIdx, formatAmount(amtRaw));
    addPair("loanRegistryNumber_"        + vIdx, tw.local.referenceNo);
    addPair("applicantsNameall_" + vIdx, combinedAll);
    addPair("ApplicantNICName_"          + vIdx, applicantNICName);
    addPair("ApplicantNIC_"              + vIdx, applicantNIC);
    addPair("address_"                   + vIdx, address);
    addPair("MortgagedBondValueinwords_" + vIdx, numberToWords(Math.floor(mortgageBondAmt)) + " Rupees");
    addPair("MortgagedBondValueinfigures_" + vIdx, formatAmount(mortgageBondAmt));
    addPair("Interestrateinwords_"       + vIdx, interestRateInWords);
    addPair("InterestrateinFigure_"      + vIdx, interestRateInFigure);
    addPair("branchName_"                + vIdx, branchName);
    addPair("InvoiceDate_" + vIdx, formatDateToDDMMYYYY(vItem.invoiceDate));
    
    

    addPair("RegiNo_"                    + vIdx, safe(vItem.VehicleRegistrationNumber));
    addPair("makeModel_"                 + vIdx, safe(vItem.ModelDescription));
    addPair("ChassisNo_"                 + vIdx, safe(vItem.ChassisNumber));
    addPair("engineNo_"                  + vIdx, safe(vItem.MotorEngineNumber));
    addPair("typeOfVehicle_"             + vIdx, safe(vItem.VehicleType));
    addPair("SupplierCompanyName_" + vIdx, safe(vItem.supplierName));  
    addPair("AddressOftheSupplier_" + vIdx, safe(vItem.addressOfTheSupllier));
    addPair("registrationStatus_" + vIdx, safe("" +vItem.VehicleRegistrationStatus));
    addPair("VehicleModel_" + vIdx, safe(vItem.ModelDescription)); 
    addPair("AmountTobePaidToSellerInFigure_" + vIdx, formatAmount(safe(vItem.PurchaseValue))+" ");
    addPair("LoanApplicationNo_" + vIdx, ""+ tw.local.LoanEligibility.ApplicationDateHistory.LoanApplicationNumber);

    addPair("marketValueInWords_"        + vIdx, numberToWords(Math.floor(marketValueAmt)) + " Rupees");
    addPair("MarketValueInFigures_"      + vIdx, formatAmount(marketValueAmt));
    addPair("customerDocumentAddress_"   + vIdx, address);
    //addPair("ApprovedLoanAmount_" + + vIdx, ""+formatAmount());

    vehicleCount++;
}

addPair("vehicle_count", String(vehicleCount));

addPair("referenceNumber", tw.local.referenceNo);
