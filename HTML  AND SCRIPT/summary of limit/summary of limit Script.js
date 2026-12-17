tw.local.inputData = new tw.object.listOf.toolkit.TWSYS.NameValuePair();

var idx = 0;

function addPair(name, value) {
    var pair = new tw.object.toolkit.TWSYS.NameValuePair();
    pair.name = name;
    pair.value = value != null ? String(value) : "";
    tw.local.inputData[idx] = pair;
    idx++;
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

if (!tw.local.headerobjuser)
    tw.local.headerobjuser = {};
 
if (!tw.local.LoanEligibility)
    tw.local.LoanEligibility = {};
 
if (!tw.local.LoanEligibility.ApplicationDetails)
    tw.local.LoanEligibility.ApplicationDetails = {};
 
if (!tw.local.LoanEligibility.ApplicationDateHistory)
    tw.local.LoanEligibility.ApplicationDateHistory = {};
 
if (!tw.local.loan)
    tw.local.loan = {};
 
if (!tw.local.loan.LoanCalculation)
    tw.local.loan.LoanCalculation = {};
 
if (!tw.local.loan.LoanCalculation.RecommendedLimit)
    tw.local.loan.LoanCalculation.RecommendedLimit = {};
 
if (!tw.local.loan.LoanCalculation.LoanProductRequested)
    tw.local.loan.LoanCalculation.LoanProductRequested = {};
 
if (!tw.local.applicantDetails)
    tw.local.applicantDetails = {};
 
if (!tw.local.applicantDetails.name)
    tw.local.applicantDetails.name = {};
 
if (!tw.local.applicantDetails.AddressDetails)
    tw.local.applicantDetails.AddressDetails = {};
 
if (!tw.local.applicantDetails.NICDetails)
    tw.local.applicantDetails.NICDetails = {};
 
if (!tw.local.applicantDetails.familyDetails)
    tw.local.applicantDetails.familyDetails = {};
 
if (!tw.local.applicantDetails.EmploymentIncomeDetails)
    tw.local.applicantDetails.EmploymentIncomeDetails = {};
 
if (!tw.local.applicantDetails.EmploymentIncomeDetails.ServiceDetails)
    tw.local.applicantDetails.EmploymentIncomeDetails.ServiceDetails = {};
 
if (!tw.local.coApplicantDetails)
    tw.local.coApplicantDetails = {};
 
if (!tw.local.coApplicantDetails.demographicSaveDetailsList)
    tw.local.coApplicantDetails.demographicSaveDetailsList = [];
 
if (!tw.local.coApplicantDetails.addressDetailsList)
    tw.local.coApplicantDetails.addressDetailsList = [];
 
if (!tw.local.coApplicantDetails.familyDetailsList)
    tw.local.coApplicantDetails.familyDetailsList = [];
 
if (!tw.local.coApplicantDetails.EmploymentIncomeDetails)
    tw.local.coApplicantDetails.EmploymentIncomeDetails = {};
 
if (!tw.local.coApplicantDetails.EmploymentIncomeDetails.IncomeDetailsList)
    tw.local.coApplicantDetails.EmploymentIncomeDetails.IncomeDetailsList = [];
 
if (!tw.local.Guarantor)
    tw.local.Guarantor = {};
 
if (!tw.local.Guarantor.demographicSaveDetailsList)
    tw.local.Guarantor.demographicSaveDetailsList = [];
 
if (!tw.local.Guarantor.addressDetailsList)
    tw.local.Guarantor.addressDetailsList = [];
 
if (!tw.local.Guarantor.EmploymentIncomeDetails)
    tw.local.Guarantor.EmploymentIncomeDetails = {};
 
if (!tw.local.Guarantor.EmploymentIncomeDetails.IncomeDetailsList)
    tw.local.Guarantor.EmploymentIncomeDetails.IncomeDetailsList = [];
 
if (!tw.local.decision)
    tw.local.decision = {};
 
if (!tw.local.decision.TermsAndCondition)
    tw.local.decision.TermsAndCondition = {};
 
if (!tw.local.decision.TermsAndCondition.ApprovedTermsAndConditionsList)
    tw.local.decision.TermsAndCondition.ApprovedTermsAndConditionsList = [];
 
if (!tw.local.decision.DecisionHistory)
    tw.local.decision.DecisionHistory = {};
 
if (!tw.local.decision.DecisionHistory.DecisionHistoryList)
    tw.local.decision.DecisionHistory.DecisionHistoryList = [];
    
if (!tw.local.decision.Deviations)
    tw.local.decision.Deviations = {};

if (!tw.local.decision.Deviations.irragularStatusOfTheCRIBDetailsList)
    tw.local.decision.Deviations.irragularStatusOfTheCRIBDetailsList = [];
    
 if(!tw.local.coreData)  tw.local.coreData = {};
 if(!tw.local.coreData.existingLoan)  tw.local.coreData.existingLoan = [];
 
 if (!tw.local.collateral)
    tw.local.collateral = {};

if (!tw.local.collateral.proposedCollateral)
    tw.local.collateral.proposedCollateral = new tw.object.proposedCollateral();
    

function setVisible(key, isVisible) {
    addPair(key + "_visible", isVisible ? "true" : "false");
}


// =========================
// Header Fields
// =========================
addPair("branchName", tw.local.headerobjuser.Branch);
addPair("wiNumber", "" + tw.local.referenceNo);                                         
addPair("loanSubType", tw.local.LoanEligibility.ApplicationDetails.ProductType + "-" + tw.local.LoanEligibility.ApplicationDetails.SubProductType);
addPair("loanAmountInFigure", "" + formatAmount(tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank));
addPair("loanPurpose", tw.local.LoanEligibility.ApplicationDetails.PurposeOfTheLoan);
addPair("loanType", ""+ tw.local.LoanEligibility.ApplicationDetails.LoanType);

var collateralList = (tw.local.collateral && tw.local.collateral.ProposedCollateralList)
    ? tw.local.collateral.ProposedCollateralList
    : [];
var colType = [];

for (var c = 0; c < collateralList.length; c++) {
    var item = collateralList[c];
    if (!item) {
        continue;
    }

    var type = item.ProposedCollateralType;
    if (type) {
        colType.push(type);
    }
}

addPair("collateralTypeMain", colType.join(", ") || "N|A");

           
//addPair("collateralTypeMain", "" + tw.local.collateral.proposedCollateral.ProposedCollateralType);                                                      
addPair("recoveryAccount", "" + tw.local.Disbursement.RepaymentDetails.RecoveryAccountNumber);                                                          


// =========================
// Co-Applicants
// =========================

// ===== Helpers (same as the first script) =====
function findByFetchAs(list, key) {
    if (!list || key === undefined || key === null) return null;
    for (var k = 0; k < list.length; k++) {
        if (list[k] && list[k].fetchAs === key) return list[k];
    }
    return null;
}

function findByFetchAsCap(list, key) {
    if (!list || key === undefined || key === null) return null;
    for (var k = 0; k < list.length; k++) {
        if (list[k] && list[k].FetchAs === key) return list[k];
    }
    return null;
}

var allApplicants = [];

// ===== Applicant (unchanged, business added from the first item of the list) =====
var apBiz = {};
var abList = tw.local.applicantDetails.BusinessOtherIncomeDetailsList;
if (abList && abList.listLength > 0) {
    apBiz = abList[0] || {};
}


function firstOrNull(list) {
    return (list && list.listLength > 0) ? list[0] : null;
}

var employment   = firstOrNull(tw.local.applicantDetails.EmploymentIncomeDetails.IncomeDetailsList);
var retirement    = firstOrNull(tw.local.applicantDetails.RetirementIncomeDetailsList);
var armedForce     = firstOrNull(tw.local.applicantDetails.ArmedForceIncomeDeailsList);
var businessOther = firstOrNull(tw.local.applicantDetails.BusinessOtherIncomeDetailsList);

var employmentSource = employment ;

allApplicants.push({

    name: tw.local.applicantDetails.name.fullNameAsNIC || "N|A",
    address: tw.local.applicantDetails.AddressDetails.Address || "N|A",
    NICNo: tw.local.applicantDetails.NICDetails.NICNo || "N|A",
    DateOfBirth: formatDateToDDMMYYYY(tw.local.applicantDetails.NICDetails.DateOfBirth) || "N|A",
    Age: tw.local.applicantDetails.NICDetails.Age || "N|A",
    MaritalStatus: tw.local.applicantDetails.familyDetails.MaritalStatus || "N|A",
    Designation:  employmentSource && employmentSource.DesignationOrPosition ? employmentSource.DesignationOrPosition : "N|A",
    EmployerName: employmentSource && employmentSource.EmployerName ? employmentSource.EmployerName : "N|A",
    EmployerAddress: employmentSource && employmentSource.EmployerAddress ? employmentSource.EmployerAddress : "N|A",
    EmploymentStatus: employmentSource && employmentSource.EmploymentStatus != null ? "" + employmentSource.EmploymentStatus : "N|A",
    RetirementDate: employmentSource && employmentSource.RetirementDate ? "" + formatDateToDDMMYYYY(employmentSource.RetirementDate) : "N|A",
    ResidualDate: employmentSource && employmentSource.ResidualPeriodForRetirement != null ? "" + employmentSource.ResidualPeriodForRetirement : "N|A",
    BusinessName: apBiz.BusinessName || "N|A",
    BusinessRegNo: apBiz.BusinessRegistrationNumber || "N|A",
    YearsInBusiness: apBiz.YearsInCurrentBusiness != null ? apBiz.YearsInCurrentBusiness : "N|A",
    GrossIncome: apBiz.GrossBusinessIncome != null ? formatAmount(apBiz.GrossBusinessIncome) : "N|A",
    NetIncome: apBiz.NetBusinessIncome != null ? formatAmount(apBiz.NetBusinessIncome) : "N|A"
});









// ===== Co-applicants (family / employer / business now matched by fetchAs) =====
var coApplicantList = tw.local.coApplicantDetails.demographicSaveDetailsList || [];
var addList = tw.local.coApplicantDetails.addressDetailsList || [];
var famList = tw.local.coApplicantDetails.familyDetailsList || [];
var empIn   = (tw.local.coApplicantDetails.EmploymentIncomeDetails &&
               tw.local.coApplicantDetails.EmploymentIncomeDetails.IncomeDetailsList) || [];
var cbI1    = tw.local.coApplicantDetails.BusinessOtherIncomeDetailsList || [];

for (var i = 0; i < coApplicantList.length; i++) {
    var ca  = coApplicantList[i] || {};
    var key = ca.fetchAs;                              // same key as the first script

    var ad = addList[i] || {};                         // address stays index based
    // inside the loop, replace `var ad = addList[i];`
	var startIdx = i * 2;
	var ad = null;
	for (var j = startIdx; j < startIdx + 2 && j < addList.length; j++) {
	    var a = addList[j];
	    if (a && a.AddressType === "Document Address") {
	        ad = a;
	        break;
	    }
	}
    var fl = findByFetchAs(famList, key) || {};        // family
    var ei = findByFetchAs(empIn, key) || {};          // employer / income
    var bi = findByFetchAsCap(cbI1, key) || {};        // business (capital FetchAs)

    allApplicants.push({
        name: ca.fullNameAsNIC || "N|A",
        address: ad.Address || "N|A",
        NICNo: ca.NICNo || "N|A",
        DateOfBirth: formatDateToDDMMYYYY(ca.DateOfBirth) || "N|A",
        Age: ca.Age || "N|A",
        MaritalStatus: fl.MaritalStatus || "N|A",
        Designation: ei.DesignationOrPosition || "N|A",
        EmployerName: ei.EmployerName || "N|A",
        EmployerAddress: ei.EmployerAddress || "N|A",
        EmploymentStatus: ei.EmploymentStatus || "N|A",
        RetirementDate: formatDateToDDMMYYYY(ei.RetirementDate) || "N|A",
        ResidualDate: ei.ResidualPeriodForRetirement || "N|A",
        BusinessName: bi.BusinessName || "N|A",
        BusinessRegNo: bi.BusinessRegistrationNumber || "N|A",
        YearsInBusiness: bi.YearsInCurrentBusiness != null ? bi.YearsInCurrentBusiness : "N|A",
        GrossIncome: bi.GrossBusinessIncome != null ? formatAmount(bi.GrossBusinessIncome) : "N|A",
        NetIncome: bi.NetBusinessIncome != null ? formatAmount(bi.NetBusinessIncome) : "N|A"
    });
}

var coApplicantCount = 0;

for (var j = 0; j < allApplicants.length; j++) {
    var ap = allApplicants[j];
    var index = j + 1;

    addPair("fullName_" + index, ap && ap.name ? ap.name : "N|A");
    addPair("address_" + index, ap && ap.address ? ap.address : "N|A");
    addPair("NIC_" + index, ap && ap.NICNo ? ap.NICNo : "N|A");
    addPair("dateOfBirth_" + index, ap && ap.DateOfBirth ? ap.DateOfBirth : "N|A");
    addPair("age_" + index, ap && ap.Age ? "" + ap.Age : "N|A");
    addPair("maritalStatus_" + index, ap && ap.MaritalStatus ? ap.MaritalStatus : "N|A");
    addPair("designation_" + index, ap && ap.Designation ? ap.Designation : "N|A");
    addPair("employerName_" + index, ap && ap.EmployerName ? ap.EmployerName : "N|A");
    addPair("employerAddress_" + index, ap && ap.EmployerAddress ? ap.EmployerAddress : "N|A");
    addPair("employmentStatus_" + index, ap && ap.EmploymentStatus ? ap.EmploymentStatus : "N|A");
    addPair("retirementDate_" + index, ap && ap.RetirementDate ? ap.RetirementDate : "N|A");
    addPair("residualDate_" + index, ap && ap.ResidualDate ? ap.ResidualDate : "N|A");

    addPair("businessName_" + index, ap && ap.BusinessName ? ap.BusinessName : "N|A");
    addPair("businessRegNo_" + index, ap && ap.BusinessRegNo ? "" + ap.BusinessRegNo : "N|A");
    addPair("yearsInBusiness_" + index, ap && ap.YearsInBusiness ? "" + ap.YearsInBusiness : "N|A");
    addPair("grossIncome_" + index, ap && ap.GrossIncome ? ap.GrossIncome : "N|A");
    addPair("netIncome_" + index, ap && ap.NetIncome ? ap.NetIncome : "N|A");

    coApplicantCount++;
}

addPair("coApplicant_count", coApplicantCount);

// =========================
// Guarantors
// =========================
var guarantorList  = tw.local.Guarantor.demographicSaveDetailsList;
var gaddress       = tw.local.Guarantor.addressDetailsList;
var gempl          = tw.local.Guarantor.EmploymentIncomeDetails.IncomeDetailsList || [];
var guarantorEmpData = tw.local.Guarantor.EmploymentIncomeDetailsList || [];
var guarantorCount = 0;

function findByFetchAs(list, key) {
    if (!list || key === undefined || key === null) return null;
    for (var k = 0; k < list.length; k++) {
        if (list[k] && list[k].fetchAs === key) return list[k];
    }
    return null;
}

for (var j = 0; j < guarantorList.length; j++) {
    var g      = guarantorList[j] || {};
    var key    = g.fetchAs;
    var gIndex = j + 1;

    // 2 addresses per guarantor, pick the "Document Address"
    var ga = null;
    var startIdx = j * 2;
    for (var m = startIdx; m < startIdx + 2 && m < gaddress.length; m++) {
        var a = gaddress[m];
        if (a && a.AddressType === "Document Address") {
            ga = a;
            break;
        }
    }

    // match rows by fetchAs, not by position
    var gae = findByFetchAs(gempl, key) || {};
    var gep = findByFetchAs(guarantorEmpData, key) || {};

    addPair("guarantorFullName_" + gIndex, g.fullNameAsNIC ? g.fullNameAsNIC : "N|A");
    addPair("guarantorAge_" + gIndex, g.Age != null && g.Age !== "" ? "" + g.Age : "N|A");
    addPair("guarantorAddress_" + gIndex, ga && ga.Address ? ga.Address : "N|A");
    addPair("guarantorNICNumber_" + gIndex, g.NICNo ? "" + g.NICNo : "N|A");
    addPair("guarantorDesignation_" + gIndex, gep.PrimaryOccupationType ? gep.PrimaryOccupationType : "N|A");
    addPair("guarantorEmployerName_" + gIndex, gae.EmployerName ? gae.EmployerName : "N|A");
    addPair("guarantorEmployerAddress_" + gIndex, gae.EmployerAddress ? gae.EmployerAddress : "N|A");
    addPair("guarantorPermanentDate_" + gIndex, gae.DateofConfirmationPermanent ? "" + formatDateToDDMMYYYY(gae.DateofConfirmationPermanent) : "N|A");
    addPair("guarantorRetireDate_" + gIndex, gae.RetirementDate ? "" + formatDateToDDMMYYYY(gae.RetirementDate) : "N|A");
    addPair("guarantorResidualPeriod_" + gIndex, gae.ResidualPeriodForRetirement != null && gae.ResidualPeriodForRetirement !== "" ? "" + gae.ResidualPeriodForRetirement : "N|A");
    addPair("guarantorGrossSalary_" + gIndex, gae.GrossSalaryIncome != null && gae.GrossSalaryIncome !== "" ? "" + formatAmount(gae.GrossSalaryIncome) : "N|A");
    addPair("guarantorNetSalary_" + gIndex, gae.netSalary != null && gae.netSalary !== "" ? "" + formatAmount(gae.netSalary) : "N|A");

    guarantorCount++;
}

addPair("guarantor_count", guarantorCount);

if(guarantorCount > 0 ){
setVisible("guarantorSection",true);
}else{
setVisible("guarantorSection",false);
addPair("isGuratntorAvailable", "No Guarantors Available");
}



//
// Proposed Loan Details
var proposedLoanDetailsList = [
    {
        product: tw.local.LoanEligibility.ApplicationDetails.ProductType,
        subProduct: tw.local.LoanEligibility.ApplicationDetails.SubProductType,
        proposedLoanAmount: "" + tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank,
        rate: "" + tw.local.loan.LoanCalculation.LoanProductRequested.EffectiveInterest,
        typeOfInterest: "" + tw.local.loan.LoanCalculation.LoanProductRequested.TypeOfRateOfInterest,
        periodOfMonth: "" + tw.local.loan.LoanCalculation.LoanProductRequested.TenorMonths,
        installment: "" + tw.local.loan.LoanCalculation.RecommendedLimit.ProposedLoanInstallment,
        gracePeriod: "" + tw.local.loan.LoanCalculation.LoanProductRequested.GracePeriodInmonthsOnlyInterestServiced
    }
];

var proposedLoanDetailsCount = 0;

for (var k = 0; k < proposedLoanDetailsList.length; k++) {

    var pl = proposedLoanDetailsList[k];
    var pIndex = k + 1;

addPair("product_" + pIndex, pl && pl.product ? pl.product : "N|A");
addPair("subProduct_" + pIndex, pl && pl.subProduct ? pl.subProduct : "N|A");
addPair("proposedLoanAmount_" + pIndex, pl && pl.proposedLoanAmount ? formatAmount(pl.proposedLoanAmount) : "N|A");
addPair("rate_" + pIndex, pl && pl.rate ? pl.rate : "N|A");
addPair("typeOfInterest_" + pIndex, pl && pl.typeOfInterest ? pl.typeOfInterest : "N|A");
addPair("periodOfMonth_" + pIndex, pl && pl.periodOfMonth ? pl.periodOfMonth : "N|A");
addPair("installment_" + pIndex, pl && pl.installment ? formatAmount(pl.installment) : "N|A");
addPair("gracePeriod_" + pIndex, pl && pl.gracePeriod ? pl.gracePeriod : "N|A");
    proposedLoanDetailsCount++;
}

addPair("proposedLoanDetails_count", proposedLoanDetailsCount);

// =========================
// Top-Up Loan Details
// NOTE: no direct equivalent in real script. Mapped to tw.local.coreData.existingLoan
// as the closest match. Confirm if this is the correct source.
// =========================
var topUpLoanDetailsList  = tw.local.coreData.existingLoan;
var topUpLoanDetailsCount = 0;

var coreData = tw.local.decision;
var selectedAccountNum = (coreData && coreData.selctedLoanAmountList) ? coreData.selctedLoanAmountList : [];

var selectedCount = 0;
if (selectedAccountNum) {
    selectedCount = (selectedAccountNum.listLength != undefined) ? selectedAccountNum.listLength : selectedAccountNum.length;
}

function isSelectedAccount(accNo) {
    var target = ("" + accNo).replace(/\s/g, "");
    if (target === "") return false;
    for (var s = 0; s < selectedCount; s++) {
        var sel = ("" + selectedAccountNum[s]).replace(/\s/g, "");
        if (sel === target) return true;
    }
    return false;
}

for (var m = 0; m < topUpLoanDetailsList.length; m++) {
    var tu = topUpLoanDetailsList[m];

    if (!tu || !isSelectedAccount(tu.loanAccountNumber)) {
        continue;
    }

    var tIndex = topUpLoanDetailsCount + 1;

    addPair("productName_" + tIndex, tu && tu.productName ? tu.productName : "N|A");
    addPair("productType_" + tIndex, tu && tu.loanType ? tu.loanType : "N|A");
    addPair("branchCode_" + tIndex, tu && tu.branchName ? tu.branchName : "N|A");
    addPair("loanAccount_" + tIndex, tu && tu.loanAccountNo ? tu.loanAccountNumber : "N|A");
    addPair("loanAmount_" + tIndex, tu && tu.loanAmount ? "" + tu.loanAmount : "N|A");
    addPair("outstanding_" + tIndex, tu && tu.outstandingBalance ? "" + tu.outstandingBalance : "N|A");
    addPair("termInMonths_" + tIndex, tu && tu.TenorInMonths ? "" + tu.TenorInMonths : "N|A");
    addPair("rateOfInterest_" + tIndex, tu && tu.interestRate ? tu.interestRate + " %": "N|A");

    topUpLoanDetailsCount++;
}

addPair("topUpLoanDetails_count", topUpLoanDetailsCount);

if(topUpLoanDetailsCount > 0) {
setVisible("topupSection", true);
}else{
setVisible("topupSection", false);
addPair("isTopUpAvailable", "No TOPUP Loans available");
}


//----------------------------------------------------------------------------

var collateralList1 = (tw.local.collateral && tw.local.collateral.ProposedCollateralList)
    ? tw.local.collateral.ProposedCollateralList
    : [];

var collateralID = "";
var collateralSeqNo = "";

if (tw.local.collateralsCreationResponsewithMasterAll &&
    tw.local.collateralsCreationResponsewithMasterAll.length > 0 &&
    tw.local.collateralsCreationResponsewithMasterAll[0] &&
    tw.local.collateralsCreationResponsewithMasterAll[0].collateralsCreationResponse &&
    tw.local.collateralsCreationResponsewithMasterAll[0].collateralsCreationResponse.COLLATERALSAS400RESULTS &&
    tw.local.collateralsCreationResponsewithMasterAll[0].collateralsCreationResponse.COLLATERALSAS400RESULTS.length > 0 &&
    tw.local.collateralsCreationResponsewithMasterAll[0].collateralsCreationResponse.COLLATERALSAS400RESULTS[0]) {

    var res = tw.local.collateralsCreationResponsewithMasterAll[0].collateralsCreationResponse.COLLATERALSAS400RESULTS[0];
    collateralID = "" + (res.referancenumber || "");
    collateralSeqNo = "" + (res.sequencenumber || "");
}

var collateralDetailsList = [];
for (var cd = 0; cd < collateralList1.length; cd++) {
    var item = collateralList1[cd] || {};
    collateralDetailsList.push({
        collateralType: item.ProposedCollateralType,
        collateralSubType: tw.local.collateralsubType,
        collateralID: collateralID,
        collateralSeqNo: collateralSeqNo,
        collateralDescription: "" + (item.CollateralDescriptionForBranch || "")
    });
}

var collateralDetailsCount = 0;

for (var n = 0; n < collateralDetailsList.length; n++) {
    var col    = collateralDetailsList[n];
    var cIndex = n + 1;

    addPair("collateralType_" + cIndex, col && col.collateralType ? col.collateralType : "N|A");
    addPair("collateralSubType_" + cIndex, col && col.collateralSubType ? col.collateralSubType : "N|A");
    addPair("collateralID_" + cIndex, col && col.collateralID ? col.collateralID : "N|A");
    addPair("sequenceNo_" + cIndex, col && col.collateralSeqNo ? col.collateralSeqNo : "N|A");
    addPair("collateralDescription_" + cIndex, col && col.collateralDescription ? col.collateralDescription : "N|A");

    collateralDetailsCount++;
}

addPair("collateralDetails_count", collateralDetailsCount);

if (collateralDetailsCount > 0) {
    setVisible("collateralSection", true);
    addPair("isCollateralAvailable", "");
} else {
    setVisible("collateralSection", false);
    addPair("isCollateralAvailable", "Unsecured");
}



//---------------------------------------------------------------------------------------------


var specialConditionsList  = tw.local.decision.TermsAndCondition.ApprovedTermsAndConditionsList;
var specialConditionsCount = 0;

for (var p = 0; p < specialConditionsList.length; p++) {
    var sc = specialConditionsList[p];

    if (sc.workStepName == "Document Generation") {
        continue;
    }

    specialConditionsCount++;
    var sIndex = specialConditionsCount;

    addPair("termsAndConditions_" + sIndex, sc && sc.TermsAndConditions ? sc.TermsAndConditions : "N|A");
    addPair("specialConditionsUserId_" + sIndex, sc && sc.userId ? sc.userId : "N|A");
    addPair("specialConditionsWorkStepName_" + sIndex, sc && sc.workStepName ? sc.workStepName : "N|A");
}

addPair("specialConditions_count", specialConditionsCount);
if(specialConditionsCount > 0) {
    addPair("isSpecialConditionsAvailable", "");
}else {
   //  addPair("isSpecialConditionsAvailable", "Special Conditions Not Available");
}


// -- CRIB Deviations --
var cribDeviationsList  = tw.local.decision.Deviations.irragularStatusOfTheCRIBDetailsList;
var deviationDetailsCount = 0;

for (var cr = 0; cr < cribDeviationsList.length; cr++) {
    var cribDev = cribDeviationsList[cr];
    var dIndex  = deviationDetailsCount + 1;

    addPair("select_"                          + dIndex, "N|A");                              // *** NOT FOUND in real script ***
    addPair("dateTime_"                        + dIndex, "N|A");                              // *** NOT FOUND in real script ***
    addPair("workStep_"                        + dIndex, "N|A");                              // *** NOT FOUND in real script ***
    addPair("deviationRaisedBy_"               + dIndex, "N|A");                              // *** NOT FOUND in real script ***
    addPair("deviationParameter_"              + dIndex, cribDev && cribDev.FacilityType ? cribDev.FacilityType : "N|A");
    addPair("deviationLevel_"                  + dIndex, "N|A");                              // *** NOT FOUND in real script ***
    addPair("deviationApprover_"               + dIndex, "N|A");                              // commented out in real script
    addPair("status_"                          + dIndex,cribDev && cribDev.status ? cribDev.status : "" );
    addPair("deviationCriteria_"               + dIndex, "N|A");                              // *** NOT FOUND in real script ***
    addPair("deviationApproverComments_"       + dIndex, cribDev && cribDev.Justification ? cribDev.Justification : "N|A");
    addPair("commentsAgainstRejectedDeviation_"+ dIndex, "N|A");                              // *** NOT FOUND in real script ***

    deviationDetailsCount++;
}





// =========================
// Decision History
// =========================
var decisionHistoryList  = tw.local.decision.DecisionHistory.DecisionHistoryList;
var decisionHistoryCount = 0;

for (var r = 0; r < decisionHistoryList.length; r++) {
    var dh     = decisionHistoryList[r];
    var hIndex = r + 1;

    addPair("date_"                       + hIndex, dh.date);   
    addPair("time_"                       + hIndex, dh.date);  
    addPair("decisionHistoryUserId_"      + hIndex, dh.userId);
    addPair("decisionHistoryWorkStepName_"+ hIndex, dh.workStepName);
    addPair("decision_"                   + hIndex, dh.decision);
    addPair("remarks_"                    + hIndex, dh.remarks);

    decisionHistoryCount++;
}

addPair("decisionHistory_count", decisionHistoryCount);

addPair("referenceNumber", tw.local.referenceNo);



// Last Approval 


var approvalDecisions = [
    "Approve",
   "Facility Approved"
];

var stepNames = [
    "Credit Evaluation",
    "Retail Section Head",
    "Deputy Chief Executive Officer",
    "Leasing Section Head",
    "Deputy Head of Credit",
    "Head Of Credit",
    "Chief Credit Officer",
    "Chief Executive Officer"
];

function isApprovalDecision(d) {
    for (var i = 0; i < approvalDecisions.length; i++) {
        if (approvalDecisions[i] == d) return true;
    }
    return false;
}

function isTargetStep(name) {
    for (var i = 0; i < stepNames.length; i++) {
        if (stepNames[i] == name) return true;
    }
    return false;
}

function esc(v) {
    if (v == null) return "";
    return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// 1) Find the LAST approval in the given steps
var approveIndex = -1;
for (var k = 0; k < decisionHistoryList.length; k++) {
    var item = decisionHistoryList[k];
    if (isTargetStep(item.workStepName) && isApprovalDecision(item.decision)) {
        approveIndex = k;
    }
}

// 2) Find the last "Recommend" that comes BEFORE that approval
var recommendIndex = -1;
if (approveIndex > -1) {
    for (var r = approveIndex - 1; r >= 0; r--) {
        var prev = decisionHistoryList[r];
        if (isTargetStep(prev.workStepName) && prev.decision == "Recommend") {
            recommendIndex = r;
            break;
        }
    }
}

// Recommend first, then approval
var matches = [];
if (recommendIndex > -1) matches.push(decisionHistoryList[recommendIndex]);
if (approveIndex > -1) matches.push(decisionHistoryList[approveIndex]);

var lastApprovalCommentHtml = "";

if (matches.length > 0) {
    lastApprovalCommentHtml =
        "<table>" +
            "<tr>" +
                "<th>Date</th><th>Time</th><th>User ID</th>" +
                "<th>Workstep Name</th><th>Decision</th><th>Remarks</th>" +
            "</tr>";

    for (var m = 0; m < matches.length; m++) {
        var row = matches[m];
        lastApprovalCommentHtml +=
            "<tr>" +
                "<td>" + esc(row.date) + "</td>" +
                "<td>" + esc(row.date) + "</td>" +
                "<td>" + esc(row.userId) + "</td>" +
                "<td>" + esc(row.workStepName) + "</td>" +
                "<td>" + (isApprovalDecision(row.decision) ? "Approve" : esc(row.decision)) + "</td>" +
                "<td>" + esc(row.remarks) + "</td>" +
            "</tr>";
    }

    lastApprovalCommentHtml += "</table>";
}

addPair("lastApprovalComment", lastApprovalCommentHtml);



// =========================
// Helpers For Deviation Tables
// =========================
function esc(v) {
    if (v == null) return "";
    return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

var cellStyle = "padding: 2px 3px; word-wrap: break-word; overflow-wrap: break-word; white-space: normal;";
var thStyle = cellStyle + " background-color: #d9d9d9;";

function th(text, styled) {
    return "<th" + (styled ? " style=\"" + thStyle + "\"" : "") + ">" + text + "</th>";
}
function td(value, styled) {
    return "<td" + (styled ? " style=\"" + cellStyle + "\"" : "") + ">" + esc(value) + "</td>";
}

var decisionList = tw.local.decision.DecisionHistory.DecisionHistoryList;

var cribOrOtherDecisions = [
    "CRIB & Other Deviation Approved",
    "CRIB Deviations Approved",
    "Other Deviation Approved"
];

function isCribOrOtherApproval(d) {
    for (var i = 0; i < cribOrOtherDecisions.length; i++) {
        if (cribOrOtherDecisions[i] === d) return true;
    }
    return false;
}

// First history row where CRIB / Other deviation was approved (null if none)
var cribOtherApprovalItem = null;
for (var j = 0; j < decisionList.length; j++) {
    if (isCribOrOtherApproval(decisionList[j].decision)) {
        cribOtherApprovalItem = decisionList[j];
        break;
    }
}

// =========================
// CRIB Deviations
// =========================
var cribDeviationsList = tw.local.decision.Deviations.irragularStatusOfTheCRIBDetailsList;
var cribTableahtml = "";

if (cribDeviationsList != null && cribDeviationsList.length > 0) {
    var cribApproved = cribOtherApprovalItem != null ? "Approved" : "Not Approved";
    var cribUser = cribOtherApprovalItem != null
        ? cribOtherApprovalItem.userId + " (" + cribOtherApprovalItem.userName + ")"
        : "";

    cribTableahtml =
    "<p> <b> 6.1 CRIB Deviations </b> </p> " +
        "<table style=\"width: 100%; table-layout: fixed; border-collapse: collapse;\">" +
        "<colgroup>" +
            "<col style=\"width: 8%\"><col style=\"width: 10%\"><col style=\"width: 8%\"><col style=\"width: 7%\">" +
            "<col style=\"width: 8%\"><col style=\"width: 8%\"><col style=\"width: 8%\"><col style=\"width: 8%\">" +
            "<col style=\"width: 6%\"><col style=\"width: 12%\"><col style=\"width: 9%\"><col style=\"width: 8%\">" +
        "</colgroup>" +
        "<tr>" +
            th("Customer Type", true) + th("Deviation Requested For", true) + th("Facility Type", true) +
            th("Ownership", true) + th("Amount Granted", true) + th("Current Balance", true) +
            th("Arrears Amount", true) + th("Date pass Due", true) + th("Status", true) +
            th("Justification", true) + th("Approved/Reject", true) + th("User ID", true) +
        "</tr>";

    for (var cr = 0; cr < cribDeviationsList.length; cr++) {
        var cribDev = cribDeviationsList[cr];
        cribTableahtml +=
            "<tr>" +
                td(cribDev.CustomerType, true) +
                td(cribDev.DeviationRequestedFor, true) +
                td(cribDev.FacilityType, true) +
                td(cribDev.Ownership, true) +
                td(formatAmount(cribDev.AmountGranted), true) +
                td(formatAmount(cribDev.CurrentBalance), true) +
                td(formatAmount(cribDev.ArrearsAmount), true) +
                td("" + cribDev.daysPastDue, true) +
                td(cribDev.status, true) +
                td(cribDev.Justification, true) +
                td(cribApproved, true) +
                td(cribUser, true) +
            "</tr>";
    }
    cribTableahtml += "</table>";
}
addPair("cribTable", cribTableahtml);

// =========================
// Interest Rate Deviations
// =========================
var intRateDeviationsList = tw.local.decision.Deviations.InterestRateDeviationList;
var interestRateDeviationTablehtml = "";

var irDesc = "";
var hasApproved = false;
var hasSendBack = false;
for (var m = 0; m < decisionList.length; m++) {
    var d = decisionList[m].decision;
    if (d === "Interest Rate Deviation Approved") {
        hasApproved = true;
        break;
    }
    if (d === "Send Back") {
        hasSendBack = true;
    }
}
if (hasApproved) {
    irDesc = "Approved";
} else if (hasSendBack) {
    irDesc = "Not Approved";
}

// Only the latest interest rate deviation is shown, and only once a decision exists
if (irDesc !== "" && intRateDeviationsList != null && intRateDeviationsList.length > 0) {
    var irDev = intRateDeviationsList[intRateDeviationsList.length - 1];

    interestRateDeviationTablehtml =
    "<p> <b> 6.2 Interest Rate Deviations </b> </p> " +
        "<table>" +
            "<tr>" +
                th("Customer Type") + th("Product /Circular rate") + th("Proposed concession %") +
                th("Effective Interest %") + th("Justification") + th("Approved/Reject") + th("User ID") +
            "</tr>" +
            "<tr>" +
                td(irDev.CustomerType) +
                td(irDev.ProductCircularInterest) +
                td(irDev.ProposedInterestConcessionPrecentage) +
                td(irDev.EffectiveInterestPrecentage) +
                td(irDev.Justification) +
                td(irDesc) +
                td(irDev.userName) +
            "</tr>" +
        "</table>";
}
addPair("interestRateDeviationTable", interestRateDeviationTablehtml);

// =========================
// Other Deviations
// =========================
var otherDeviationsList = tw.local.decision.Deviations.OtherDeviationList;
var otherDeviationTableHtml = "";

if (otherDeviationsList != null && otherDeviationsList.length > 0) {
    // Justification = remarks of the latest Branch Maker entry
    var otherJustification = "";
    for (var b = 0; b < decisionList.length; b++) {
        if (decisionList[b].workStepName === "Branch Maker" || decisionList[b].decision === "Branch Maker") {
            otherJustification = decisionList[b].remarks;
        }
    }
    var otherApproved = cribOtherApprovalItem != null ? "Approved" : "Not Approved";

    otherDeviationTableHtml =
    "<p> <b> 6.3 Other Deviations </b> </p> " +
        "<table>" +
            "<tr>" +
                th("Customer Type") + th("Sub Type of other / CCD Deviation") + th("Description of the Deviation") +
                th("Justification") + th("Approved/Reject") + th("User ID") +
            "</tr>";

    for (var od = 0; od < otherDeviationsList.length; od++) {
        var othDev = otherDeviationsList[od];
        otherDeviationTableHtml +=
            "<tr>" +
                td(othDev.CustomerType) +
                td(othDev.SubTypeOfOtherDeviation) +
                td(othDev.DescriptionOfTheDeviation) +
                td(otherJustification) +
                td(otherApproved) +
                td(othDev.userName) +
            "</tr>";
    }
    otherDeviationTableHtml += "</table>";
}
addPair("otherDeviation", otherDeviationTableHtml);

// =========================
// CCD (Credit Evaluation) Deviations
// =========================
var ccdDeviationsList = tw.local.decision.CreditEvaluationDeviationsList;
var ccdDeviationTablehtml = "";

if (ccdDeviationsList != null && ccdDeviationsList.length > 0) {
    ccdDeviationTablehtml =
    "<p> <b> 6.4 CCD (Credit Evaluation) Deviations </b> </p> " +
        "<table>" +
            "<tr>" +
                th("CCD Deviation") + th("Description of the Deviation") + th("Justification") +
                th("Approved/Reject") + th("User ID") +
            "</tr>";

    for (var cc = 0; cc < ccdDeviationsList.length; cc++) {
        var ccdDev = ccdDeviationsList[cc];
        ccdDeviationTablehtml +=
            "<tr>" +
                td(ccdDev.TypeOfDeviationDetails) +
                td(ccdDev.descriptionOfTheDeviation) +
                td(ccdDev.remarks) +
                td(ccdDev.status) +
                td(ccdDev.userID) +
            "</tr>";
    }
    ccdDeviationTablehtml += "</table>";
}
addPair("ccdDeviation", ccdDeviationTablehtml);

var noDeviationMessage = "";
if (cribTableahtml === "" && interestRateDeviationTablehtml === "" &&
    otherDeviationTableHtml === "" && ccdDeviationTablehtml === "") {
    noDeviationMessage = "<p>There are no deviations.</p>";
}
addPair("isDeviationThere", noDeviationMessage);