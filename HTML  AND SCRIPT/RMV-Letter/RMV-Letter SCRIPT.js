tw.local.inputData = new tw.object.listOf.toolkit.TWSYS.NameValuePair();
var idx = 0;

if (!tw.local.collateral)
    tw.local.collateral = {};

if (!tw.local.collateral.ProposedCollateralList)
    tw.local.collateral.ProposedCollateralList = [];

if (!tw.local.loan)
    tw.local.loan = {};

if (!tw.local.loan.LoanCalculation)
    tw.local.loan.LoanCalculation = {};

if (!tw.local.loan.LoanCalculation.RecommendedLimit)
    tw.local.loan.LoanCalculation.RecommendedLimit = {};

if (!tw.local.applicantDetails)
    tw.local.applicantDetails = {};

if (!tw.local.applicantDetails.name)
    tw.local.applicantDetails.name = {};

if (!tw.local.headerobjuser)
    tw.local.headerobjuser = {};

if (!tw.local.LoanEligibility) tw.local.LoanEligibility = {};
if (!tw.local.LoanEligibility.ApplicationDateHistory)
    tw.local.LoanEligibility.ApplicationDateHistory = {};

function addPair(name, value) {
    var pair = new tw.object.toolkit.TWSYS.NameValuePair();
    pair.name = name;
    pair.value = value != null ? String(value) : "";
    tw.local.inputData[idx] = pair;
    idx++;
}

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
    var result = "";
    for (var i = 0; i < intPart.length; i++) {
        if (i > 0 && (intPart.length - i) % 3 === 0) result += ",";
        result += intPart[i];
    }
    return result + "." + parts[1];
}

/* =========================
   SHARED VALUES (same across every vehicle page)
========================= */

var fileRegistrationNo = safe(tw.local.LoanEligibility.ApplicationDateHistory.LoanApplicationNumber);

var approvedAmt = 0;
if (tw.local.loan.LoanCalculation.RecommendedLimit) {
    approvedAmt = parseFloat(safe(tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank)) || 0;
}
var approvedLoanAmountInFigures = formatAmount(approvedAmt);

var ownerName = safe(tw.local.applicantDetails.name.fullNameAsNIC);
var branch    = safe(tw.local.headerobjuser.Branch);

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
   EMIT ONE FULL PAGE OF FIELDS PER VEHICLE
========================= */

var vehicleCount = 0;

for (var v = 0; v < vehicleList.length; v++) {
    var vItem = vehicleList[v];
    var vIdx  = v + 1;

    var mortgageBondAmt = parseFloat(safe(vItem.morgageBondValue)) || 0;

    addPair("fileRegistrationNo_"                  + vIdx, fileRegistrationNo);
    addPair("mortgagedBondValueInFigures_"          + vIdx, formatAmount(mortgageBondAmt));
    addPair("engineNo_"                             + vIdx, safe(vItem.MotorEngineNumber));
    addPair("chassisNumber_"                        + vIdx, safe(vItem.ChassisNumber));
//    if (vehicleList.length === 1) {
//    addPair("approvedLoanAmountInFigures_" + vIdx, approvedLoanAmountInFigures);
//} else {
    addPair("approvedLoanAmountInFigures_" + vIdx, formatAmount(mortgageBondAmt));
//}
    addPair("vehicleRegistrationNo_"                + vIdx, safe(vItem.VehicleRegistrationNumber));
    addPair("nameCurrentOwnerAfterNewRegistration_" + vIdx, ownerName);
    addPair("branch_"                               + vIdx, branch);

    vehicleCount++;
}

addPair("vehicle_count", String(vehicleCount));

addPair("referenceNumber", safe(tw.local.referenceNo));