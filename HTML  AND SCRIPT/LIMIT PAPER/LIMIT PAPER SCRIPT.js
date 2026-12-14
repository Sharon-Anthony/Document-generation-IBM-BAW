tw.local.inputData = new tw.object.listOf.toolkit.TWSYS.NameValuePair();
var idx = 0; 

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


function formatMoney(n) {
    if (isNaN(n)) return "0.00";
    var fixed = n.toFixed(2);
    var parts = fixed.split(".");
    var intPart = parts[0];
    var decPart = parts[1];
    var negative = intPart.charAt(0) === "-";
    if (negative) intPart = intPart.substring(1);
    var rev = intPart.split("").reverse().join("");
    var chunks = [];
    for (var i = 0; i < rev.length; i += 3) {
        chunks.push(rev.substring(i, i + 3));
    }
    var withCommas = chunks.join(",").split("").reverse().join("");
    return (negative ? "-" : "") + withCommas + "." + decPart;
}


function na(v) {
    return (v !== null && v !== undefined && v !== "") ? "" + v : "N|A";
}


if (!tw.local.coApplicantDetails)
    tw.local.coApplicantDetails = {};
if (!tw.local.coApplicantDetails.demographicSaveDetailsList)
    tw.local.coApplicantDetails.demographicSaveDetailsList = [];
if (!tw.local.coApplicantDetails.addressDetailsList)
    tw.local.coApplicantDetails.addressDetailsList = [];
if (!tw.local.coApplicantDetails.familyDetailsList)
    tw.local.coApplicantDetails.familyDetailsList = [];
if (!tw.local.coApplicantDetails.EmploymentIncomeDetailsList)
    tw.local.coApplicantDetails.EmploymentIncomeDetailsList = [];
if (!tw.local.coApplicantDetails.EmploymentIncomeDetails)
    tw.local.coApplicantDetails.EmploymentIncomeDetails = {};
if (!tw.local.coApplicantDetails.EmploymentIncomeDetails.IncomeDetailsList)
    tw.local.coApplicantDetails.EmploymentIncomeDetails.IncomeDetailsList = [];
if (!tw.local.coApplicantDetails.cribDetails)
    tw.local.coApplicantDetails.cribDetails = {};
if (!tw.local.coApplicantDetails.cribDetails.cribDetailsList)
    tw.local.coApplicantDetails.cribDetails.cribDetailsList = [];
 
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
 
// -- loan --
if (!tw.local.loan)
    tw.local.loan = {};
if (!tw.local.loan.LoanCalculation)
    tw.local.loan.LoanCalculation = {};
if (!tw.local.loan.LoanCalculation.RecommendedLimit)
    tw.local.loan.LoanCalculation.RecommendedLimit = {};
if (!tw.local.loan.LoanCalculation.LoanProductRequested)
    tw.local.loan.LoanCalculation.LoanProductRequested = {};
if (!tw.local.loan.LoanCalculation.RecommendedLimitHistory)
    tw.local.loan.LoanCalculation.RecommendedLimitHistory = [];
if (!tw.local.loan.RepaymentCapacityCalculation)
    tw.local.loan.RepaymentCapacityCalculation = {};
if (!tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome)
    tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome = {};
 
// -- decision --
if (!tw.local.decision)
    tw.local.decision = {};
if (!tw.local.decision.TermsAndCondition)
    tw.local.decision.TermsAndCondition = {};
if (!tw.local.decision.TermsAndCondition.CCDPreDefinedConditions)
    tw.local.decision.TermsAndCondition.CCDPreDefinedConditions = {};
if (!tw.local.decision.TermsAndCondition.CCDPreDefinedConditions.CCDPreDefinedConditionList)
    tw.local.decision.TermsAndCondition.CCDPreDefinedConditions.CCDPreDefinedConditionList = [];
if (!tw.local.decision.TermsAndCondition.CAUPreDefinedConditions)
    tw.local.decision.TermsAndCondition.CAUPreDefinedConditions = {};
if (!tw.local.decision.TermsAndCondition.CAUPreDefinedConditions.CCDPreDefinedConditionList)
    tw.local.decision.TermsAndCondition.CAUPreDefinedConditions.CCDPreDefinedConditionList = [];
if (!tw.local.decision.TermsAndCondition.ApprovedTermsAndConditionsList)
    tw.local.decision.TermsAndCondition.ApprovedTermsAndConditionsList = [];
if (!tw.local.decision.Deviations)
    tw.local.decision.Deviations = {};
if (!tw.local.decision.Deviations.irragularStatusOfTheCRIBDetailsList)
    tw.local.decision.Deviations.irragularStatusOfTheCRIBDetailsList = [];
if (!tw.local.decision.Deviations.InterestRateDeviationList)
    tw.local.decision.Deviations.InterestRateDeviationList = [];
if (!tw.local.decision.Deviations.OtherDeviationList)
    tw.local.decision.Deviations.OtherDeviationList = [];
if (!tw.local.decision.CreditEvaluationDeviationsList)
    tw.local.decision.CreditEvaluationDeviationsList = [];
if (!tw.local.decision.CreditRiskAssessment)
    tw.local.decision.CreditRiskAssessment = {};
if (!tw.local.decision.CreditRiskAssessment.RiskObservation)
    tw.local.decision.CreditRiskAssessment.RiskObservation = {};
if (!tw.local.decision.CreditRiskAssessment.RiskObservation.RiskObservationsList)
    tw.local.decision.CreditRiskAssessment.RiskObservation.RiskObservationsList = [];
if (!tw.local.decision.CreditRiskAssessment.RiskConcerns)
    tw.local.decision.CreditRiskAssessment.RiskConcerns = {};
if (!tw.local.decision.CreditRiskAssessment.RiskConcerns.RiskObservationsList)
    tw.local.decision.CreditRiskAssessment.RiskConcerns.RiskObservationsList = [];
if (!tw.local.decision.CreditRiskAssessment.RiskOpinion)
    tw.local.decision.CreditRiskAssessment.RiskOpinion = {};
if (!tw.local.decision.CreditRiskAssessment.RiskOpinion.RiskObservationsList)
    tw.local.decision.CreditRiskAssessment.RiskOpinion.RiskObservationsList = [];
if (!tw.local.decision.DecisionHistory)
    tw.local.decision.DecisionHistory = {};
if (!tw.local.decision.DecisionHistory.DecisionHistoryList)
    tw.local.decision.DecisionHistory.DecisionHistoryList = [];
if (!tw.local.decision.Querys)
    tw.local.decision.Querys = {};
if (!tw.local.decision.Querys.QueryList)
    tw.local.decision.Querys.QueryList = [];
 
// -- collateral --
if (!tw.local.collateral)
    tw.local.collateral = {};
if (!tw.local.collateral.PropatyDetails)
    tw.local.collateral.PropatyDetails = {};
if (!tw.local.collateral.VehicleDetails)
    tw.local.collateral.VehicleDetails = {};
if (!tw.local.collateral.MachineryDetails)
    tw.local.collateral.MachineryDetails = {};
if (!tw.local.collateral.InsuranceDetails)
    tw.local.collateral.InsuranceDetails = {};
if (!tw.local.collateral.LeaseAgreementDetails)
    tw.local.collateral.LeaseAgreementDetails = {};
if (!tw.local.collateral.GoldPledgeDetails)
    tw.local.collateral.GoldPledgeDetails = {};
if (!tw.local.collateral.ExistingTimeDepositDetailsList)
    tw.local.collateral.ExistingTimeDepositDetailsList = [];
 
// -- coreData --
if (!tw.local.coreData)
    tw.local.coreData = {};
if (!tw.local.coreData.existingTimeDeposit)
    tw.local.coreData.existingTimeDeposit = [];
if (!tw.local.coreData.existingSavingAccounts)
    tw.local.coreData.existingSavingAccounts = [];
if (!tw.local.coreData.existingLoan)
    tw.local.coreData.existingLoan = [];
if (!tw.local.coreData.existingLeaseTable)
    tw.local.coreData.existingLeaseTable = [];
 
// -- loanInfo --
if (!tw.local.loanInfo)
    tw.local.loanInfo = {};
if (!tw.local.loanInfo.GroupExposureDetails)
    tw.local.loanInfo.GroupExposureDetails = {};
if (!tw.local.loanInfo.GroupExposureDetails.ExposureDetails)
    tw.local.loanInfo.GroupExposureDetails.ExposureDetails = {};
 
// -- LoanEligibility --
if (!tw.local.LoanEligibility)
    tw.local.LoanEligibility = {};
if (!tw.local.LoanEligibility.ApplicationDetails)
    tw.local.LoanEligibility.ApplicationDetails = {};
if (!tw.local.LoanEligibility.ApplicationDateHistory)
    tw.local.LoanEligibility.ApplicationDateHistory = {};
 
// -- Scorecard --
if (!tw.local.Scorecard)
    tw.local.Scorecard = {};
if (!tw.local.Scorecard.ScorecardDataDetailsList)
    tw.local.Scorecard.ScorecardDataDetailsList = [];
 
// -- applicantDetails --
if (!tw.local.applicantDetails)
    tw.local.applicantDetails = {};
if (!tw.local.applicantDetails.name)
    tw.local.applicantDetails.name = {};
if (!tw.local.applicantDetails.AddressDetails)
    tw.local.applicantDetails.AddressDetails = {};
if (!tw.local.applicantDetails.demographicDetails)
    tw.local.applicantDetails.demographicDetails = {};
if (!tw.local.applicantDetails.familyDetails)
    tw.local.applicantDetails.familyDetails = {};
if (!tw.local.applicantDetails.EmploymentIncomeDetails)
    tw.local.applicantDetails.EmploymentIncomeDetails = {};
if (!tw.local.applicantDetails.EmploymentIncomeDetails.EmploymentIncomeDetails)
    tw.local.applicantDetails.EmploymentIncomeDetails.EmploymentIncomeDetails = {};
if (!tw.local.applicantDetails.cribDetails)
    tw.local.applicantDetails.cribDetails = {};
if (!tw.local.applicantDetails.cribDetails.DirectObligations)
    tw.local.applicantDetails.cribDetails.DirectObligations = {};
if (!tw.local.applicantDetails.cribDetails.IndirectObligations)
    tw.local.applicantDetails.cribDetails.IndirectObligations = {};
if (!tw.local.applicantDetails.cribDetails.ScoreCardRelatedData)
    tw.local.applicantDetails.cribDetails.ScoreCardRelatedData = {};
 
 
// -- relatedPartyDataList --
if (!tw.local.relatedPartyDataList)
    tw.local.relatedPartyDataList = [];
    
    
// -- headerobjuser --
if (!tw.local.headerobjuser)
    tw.local.headerobjuser = {};

function addPair(name, value) {
    var pair = new tw.object.toolkit.TWSYS.NameValuePair();
    pair.name = name;
    pair.value = value != null ? String(value) : "";
    tw.local.inputData[idx] = pair;
    idx++;
}
var black = "Not BlackListed"
if(tw.local.isBlackList) { black = "BlackListed";}
var num = tw.local.decision.DecisionHistory.DecisionHistoryList.length;
var dlist = tw.local.decision.DecisionHistory.DecisionHistoryList;
var bmName =  "";
var userID = "";
if (num>0){
bmName = dlist[0].userId;
userID = dlist[0].userName;
}else{
bmName = tw.local.headerobjuser.UserFullName;
}

var num3 = tw.local.decision.DecisionHistory.DecisionHistoryList.length;
var branchCheckerName = "";
var deligateUserName = "";
var branchCheckerUserId = "";
var deligateuserId = "";
for (var j = 0; j < num3; j++) {
    var stepAtJ = tw.local.decision.DecisionHistory.DecisionHistoryList[j].workStepName;
    var bcName = tw.local.decision.DecisionHistory.DecisionHistoryList[j].userId;
    var bcid = tw.local.decision.DecisionHistory.DecisionHistoryList[j].userName;
    if (stepAtJ ===  "Branch Checker" || stepAtJ ===  "Branch Checker - Interest Rate Deviation Approval" || stepAtJ ===  "Branch Checker") { //
        branchCheckerName = bcName;
        branchCheckerUserId = bcid;
         branchCheckerName = branchCheckerName + " (" + branchCheckerUserId + ")";
    }else if (stepAtJ === "Delegate User"){
       deligateUserName = bcName;
       deligateuserId = bcid;
       
       deligateUserName = deligateUserName + " (" + deligateuserId + ")";
    }
}

var relatedPartConfirm = "Not related party";
for(var i =0 ; i< tw.local.relatedPartyDataList.listLength ; i++){
var confirmed = tw.local.relatedPartyDataList[i].confirmRealtedParty;
if(confirmed === "Yes"){
relatedPartConfirm = "related party";
break;
}

}

function setVisible(key, isVisible) {
    addPair(key + "_visible", isVisible ? "true" : "false");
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





// =========================
if(deligateUserName == ""){
deligateUserName = "N|A";
}
if(branchCheckerName == ""){
branchCheckerName = "N|A";
}
addPair("branch", tw.local.headerobjuser.Branch);
addPair("loanCategory", tw.local.LoanEligibility.ApplicationDetails.ProductType  + "-" +  tw.local.LoanEligibility.ApplicationDetails.SubProductType);
addPair("loanAmount", ""+formatAmount(tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank));
addPair("region", ""+tw.local.headerobjuser.Region);
addPair("loanRegistrationNo", "" + tw.local.referenceNo);
addPair("preparedBy", bmName +" (" + userID + ")");   //Branch Maker Name
addPair("applicationDate", "" +formatDateToDDMMYYYY(tw.local.LoanEligibility.ApplicationDateHistory.LoanApplicationReceivedDate));
addPair("delegateUser", deligateUserName);   //in Template it's mentioned "If any Delegate user then take the name of the user."
addPair("loanApplicationNo", ""+ tw.local.LoanEligibility.ApplicationDateHistory.LoanApplicationNumber);
addPair("confirmedBy", branchCheckerName);  //Name of “Branch Checker” under relevant W/F item
addPair("blacklistStatus", black); //Picked from LOS
addPair("relatedPartyStatus", relatedPartConfirm); //Picked from LOS
addPair("sanctionList", tw.local.sanctionList); //Picked from LOS

var historyData = null;
if (tw.local.decision != null && tw.local.decision.DecisionHistory != null) {
    historyData = tw.local.decision.DecisionHistory.DecisionHistoryData;
}

var isEs = false;
if (historyData != null && historyData.isEcecutiveSummary === true) {
    isEs = true;
}

if (isEs) {
    var exeSummary = historyData.ExecutiveSummery;
    addPair("eccRichText", exeSummary != null ? exeSummary : "");
}

setVisible("exeSumSection", isEs);

var reportOnApplication = true;

if(isEs){
reportOnApplication = false;
}

setVisible("reportOnApplication", reportOnApplication);



// Applicant (main) personal details
var ApplicantSecondOcup = "";
var ApplicantSecondOcupSub = "";
var ApplicantMarStatus = "";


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
    allNames[arrIndex]     = safe(coList[i] ? coList[i].fullNameAsNIC : "");
    allAddresses[arrIndex] = safe((addrList[i +1] && addrList[i+1].Address) ? addrList[i+1].Address : "");
    arrIndex++;
}

var nameAll = "";
var addrAll = "";
for (var i = 0; i < arrIndex; i++) {
    nameAll += (i > 0 ? " | " : "") + allNames[i];
    addrAll += (i > 0 ? " | " : "") + allAddresses[i];
}





addPair("applicantFullNames", nameAll);
addPair("applicantFullName", tw.local.applicantDetails.name.fullNameAsNIC);
addPair("applicantAddress", tw.local.applicantDetails.AddressDetails.Address);
addPair("applicantNIC", "" + tw.local.applicantDetails.demographicDetails.NICNo);
addPair("applicantDOB", ""+ formatDateToDDMMYYYY(tw.local.applicantDetails.demographicDetails.DateOfBirth));
addPair("applicantAge", "" + tw.local.applicantDetails.demographicDetails.Age || "N|A");
addPair("applicantMaritalStatus", tw.local.applicantDetails.familyDetails.MaritalStatus || "N|A");
ApplicantMarStatus = tw.local.applicantDetails.familyDetails.MaritalStatus;
addPair("applicantDependents", "" + (tw.local.applicantDetails.familyDetails.MaritalStatus === "Single" ? 0 : tw.local.applicantDetails.familyDetails.TotalNumberOfDependents));
addPair("applicantrelationshipwithapplicant", "N|A" );
addPair("applicantSDBRelationship", tw.local.applicantDetails.demographicDetails.yearsOfRelationship);
addPair("applicantPrimaryOccupation", tw.local.applicantDetails.EmploymentIncomeDetails.EmploymentIncomeDetails.PrimaryOccupationType || "N|A");
addPair("applicantPrimaryOccupationSub", tw.local.applicantDetails.EmploymentIncomeDetails.EmploymentIncomeDetails.PrimaryOccupationSubType || "N|A");
addPair("applicantSecondaryOccupation", tw.local.applicantDetails.EmploymentIncomeDetails.EmploymentIncomeDetails.SecondaryOccupationType || "N|A");
ApplicantSecondOcup = tw.local.applicantDetails.EmploymentIncomeDetails.EmploymentIncomeDetails.SecondaryOccupationType || "N|A";
addPair("applicantSecondaryOccupationSub", tw.local.applicantDetails.EmploymentIncomeDetails.EmploymentIncomeDetails.SecondaryOccupationSubType);
ApplicantSecondOcupSub = tw.local.applicantDetails.EmploymentIncomeDetails.EmploymentIncomeDetails.SecondaryOccupationSubType || "N|A";
addPair("applicantSpouseName", tw.local.applicantDetails.familyDetails.SpouseName || "N|A");
addPair("applicantSpouseNIC", tw.local.applicantDetails.familyDetails.SpouseNIC || "N|A");
addPair("applicantSpouseOccupation", tw.local.applicantDetails.familyDetails.SpouseOccupation || "N|A");


function firstOrNull(list) {
    return (list && list.listLength > 0) ? list[0] : null;
}

var employment   = firstOrNull(tw.local.applicantDetails.EmploymentIncomeDetails.IncomeDetailsList);
var retirement    = firstOrNull(tw.local.applicantDetails.RetirementIncomeDetailsList);
var armedForce     = firstOrNull(tw.local.applicantDetails.ArmedForceIncomeDeailsList);
var businessOther = firstOrNull(tw.local.applicantDetails.BusinessOtherIncomeDetailsList);


var employmentSource = employment ;

addPair("applicantEmployer", employmentSource && employmentSource.EmployerName ? employmentSource.EmployerName : "N|A");
addPair("applicantEmployerAddress", employmentSource && employmentSource.EmployerAddress ? employmentSource.EmployerAddress : "N|A");
addPair("applicantDesignation", employmentSource && employmentSource.DesignationOrPosition ? employmentSource.DesignationOrPosition : "N|A");
addPair("applicantEmploymentStatus", employmentSource && employmentSource.EmploymentStatus != null ? "" + employmentSource.EmploymentStatus : "N|A");
addPair("applicantPermanentDate", employmentSource && employmentSource.DateofConfirmationPermanent ? "" + formatDateToDDMMYYYY(employmentSource.DateofConfirmationPermanent) : "N|A");
addPair("applicantServicePeriod", employmentSource && employmentSource.YearsofExperienceIncurrentprofessionVocation != null ? "" + employmentSource.YearsofExperienceIncurrentprofessionVocation : "N|A");


addPair("applicantRetirementDate", employmentSource && employmentSource.RetirementDate ? "" + formatDateToDDMMYYYY(employmentSource.RetirementDate) : "");
addPair("applicantRetirementAge", employmentSource && employmentSource.RetirementAge != null ? "" + employmentSource.RetirementAge : "");
addPair("applicantResidualPeriod", employmentSource && employmentSource.ResidualPeriodForRetirement != null ? "" + employmentSource.ResidualPeriodForRetirement : "");

// Section 5 & 6
var applicantData = tw.local.applicantDetails.EmploymentIncomeDetails.IncomeDetails.IncomeForRepaymentOfLoan;
			 
addPair("applicantReport", applicantData.trim());
addPair("purposeOfFacility", tw.local.LoanEligibility.ApplicationDetails.PurposeOfTheLoan);
addPair("");

// Section 8 - Repayment

addPair("repaymentCapacityDescription", "Repayments are in 84 monthly installments. Applicable interest rate is "+tw.local.loan.LoanCalculation.LoanProductRequested.EffectiveInterest+"%. The monthly installments of "+formatAmount(tw.local.loan.LoanCalculation.RecommendedLimit.ProposedLoanInstallment) +" have to be paid by the applicant.");


var income = {};

if (
    tw.local.applicantDetails &&
    tw.local.applicantDetails.EmploymentIncomeDetails &&
    tw.local.applicantDetails.EmploymentIncomeDetails.IncomeDetailsList &&
    tw.local.applicantDetails.EmploymentIncomeDetails.IncomeDetailsList.length > 0
){
    income = tw.local.applicantDetails.EmploymentIncomeDetails.IncomeDetailsList[0];
}



var abList = tw.local.applicantDetails.BusinessOtherIncomeDetailsList || [];
var applicantHasBusiness = false;
var otherIcome = false;

if (abList.length > 0) {
    applicantHasBusiness = true;
    var ab = abList[0] || {};

    addPair("applicantBusinessName", ab.BusinessName ? ab.BusinessName : "N|A");
  //  addPair("applicantBusinessAddress", ab.BusinessAddress ? ab.BusinessAddress : "N|A");
    addPair("applicantBusinessRegNo", "" + (ab.BusinessRegistrationNumber ? ab.BusinessRegistrationNumber : "N|A"));
    addPair("applicantYearsInBusiness", ab.YearsInCurrentBusiness != null ? ab.YearsInCurrentBusiness : "N|A");
    addPair("applicantGrossIncome", ab.GrossBusinessIncome != null ? formatAmount(ab.GrossBusinessIncome) : "N|A");
    addPair("applicantNetIncome", ab.ProfitAfterTax != null ? formatAmount(ab.ProfitAfterTax) : "N|A");
    if(ab.BusinessOtherIncome == "Other Income"){
    otherIcome = true;
    }
    addPair("applicantNetOtherIncome", ab.NetIncomeFromOtherIncomeSources != null ? formatAmount(ab.NetIncomeFromOtherIncomeSources) : "N|A");
    
}
 //BusinessOtherIncome



// Section 9 - Proposed/Existing

//addPair("proposedProduct", "");   // no data
//addPair("proposedMaturityDate", "");  // no need


//// Section 10.9
addPair("overallTotalMarketValue", "" + formatMoney(tw.local.collateral.totalMarketValue));
addPair("overallAssumedCollateralValue", ""+""); //need to calculate all the assumen vaulesf of each col
addPair("overallTotalForceSaleValue", "" + formatMoney(tw.local.collateral.totalForcedSaleValue));
addPair("overallLTVRatio", "" + formatMoney(tw.local.collateral.ProposedCollateralListData.TotalLTVOfProposedLoan) + "%");

// Section 13
addPair("groupCompanyName", tw.local.loanInfo.GroupExposureDetails.ExposureDetails.NameOfTheCompanyInstitution);
addPair("groupInstitutionCode", ""+ tw.local.loanInfo.GroupExposureDetails.ExposureDetails.InstitutionsCode);
addPair("groupApprovedLimit", ""+ tw.local.loanInfo.GroupExposureDetails.ExposureDetails.GroupExposureApprovedLimit);
addPair("groupGrantedAmount", ""+tw.local.loanInfo.GroupExposureDetails.ExposureDetails.GroupExposureGrantedAmount);
addPair("groupOSBalance", "" + tw.local.loanInfo.GroupExposureDetails.ExposureDetails.GroupExposureOutstandingBalance);
addPair("groupActiveLoans", ""+ tw.local.loanInfo.GroupExposureDetails.ExposureDetails.LoansActive);

var isPersonal = false;
var personalLoan = [
  "801 - PL - Government Employee - Floating",
  "805 - PL - Government Employee - Fixed",
  "805 - PL - Private Employee - Fixed",
  "801 - PL - Private Employee - Floating"
];

var subProductType = (tw.local.LoanEligibility && tw.local.LoanEligibility.ApplicationDetails)
  ? tw.local.LoanEligibility.ApplicationDetails.SubProductTypeMaster
  : null;

if (personalLoan.indexOf(subProductType) !== -1) {
  isPersonal = true;
}

setVisible("groupExposureSection", isPersonal);



// =========================
// Co-Applicants
// =========================


var coApplicantList = tw.local.coApplicantDetails.demographicSaveDetailsList;
var addList = tw.local.coApplicantDetails.addressDetailsList;
var famList = tw.local.coApplicantDetails.familyDetailsList;
var empList = tw.local.coApplicantDetails.EmploymentIncomeDetailsList || [];
var empIn = tw.local.coApplicantDetails.EmploymentIncomeDetails.IncomeDetailsList || [];
var cbI1 = tw.local.coApplicantDetails.BusinessOtherIncomeDetailsList || [];
var coApplicantSecondOcup = "";
var coApplicantSecondOcupSub = "";
var coApplicantMarStatus = "";
var coApplicantCount = 0;
var isOtherIncome = false;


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

for (var i = 0; i < coApplicantList.length; i++) {
    var ca = coApplicantList[i];
    var key = ca ? ca.fetchAs : null;
    
	var startIdx = i * 2;
	var ad = null;
	for (var j = startIdx; j < startIdx + 2 && j < addList.length; j++) {
	    var a = addList[j];
	    if (a && a.AddressType === "Document Address") {
	        ad = a;
	        break;
	    }
	}
    var fl = findByFetchAs(famList,key);
    var el = findByFetchAs(empList, key);
    var ei = findByFetchAs(empIn, key);
    var bi = findByFetchAsCap(cbI1, key) || {};
    var idx_ca = i + 1;

    addPair("coApplicantFullName_" + idx_ca, ca && ca.fullNameAsNIC ? ca.fullNameAsNIC : "N|A");
    addPair("coApplicantAddress_" + idx_ca, ad && ad.Address ? ad.Address : "N|A");
    addPair("coApplicantNIC_" + idx_ca, "" + (ca && ca.NICNo ? ca.NICNo : "N|A"));
    addPair("coApplicantDOB_" + idx_ca, ca && ca.DateOfBirth ? formatDateToDDMMYYYY(ca.DateOfBirth) : "N|A");
    addPair("coApplicantAge_" + idx_ca, "" + (ca && ca.Age ? ca.Age : "N|A"));
    addPair("coApplicantMaritalStatus_" + idx_ca, fl && fl.MaritalStatus ? fl.MaritalStatus : "N|A");
    coApplicantMarStatus = fl && fl.MaritalStatus ? fl.MaritalStatus : "N|A";
    addPair("coApplicantDependents_" + idx_ca, "" + (fl ? ((fl.MaritalStatus === "Single" || fl.MaritalStatus === "") ? 0 : (fl.TotalNumberOfDependents ? fl.TotalNumberOfDependents : "N|A")) : "N|A"));
    addPair("corelationshipwithapplicant_" + idx_ca, "" + (ca ? (ca.RelationshipWithApplicant === "Others" ? (ca.other ? ca.other : "N|A") : (ca.RelationshipWithApplicant ? ca.RelationshipWithApplicant : "N|A")) : "N|A"));
    addPair("coApplicantSDBRelationship_" + idx_ca, "N|A");
    addPair("coApplicantPrimaryOccupation_" + idx_ca, ca && ca.CoApplicantType === "For Security" ? "N|A" : (el && el.PrimaryOccupationType ? el.PrimaryOccupationType : "N|A"));
    addPair("coApplicantPrimaryOccupationSub_" + idx_ca, el && el.PrimaryOccupationSubType ? el.PrimaryOccupationSubType : "N|A");
    addPair("coApplicantSecondaryOccupation_" + idx_ca, el && el.SecondaryOccupationType ? el.SecondaryOccupationType : "N|A");
    coApplicantSecondOcup = el && el.SecondaryOccupationType ? el.SecondaryOccupationType : "N|A";
    addPair("coApplicantSecondaryOccupationSub_" + idx_ca, el && el.SecondaryOccupationSubType ? el.SecondaryOccupationSubType : "N|A");
    coApplicantSecondOcupSub = el && el.SecondaryOccupationSubType ? el.SecondaryOccupationSubType : "N|A";
    addPair("coApplicantSpouseName_" + idx_ca, fl && fl.SpouseName ? fl.SpouseName : "N|A");
    addPair("coApplicantSpouseNIC_" + idx_ca, fl && fl.SpouseNIC ? fl.SpouseNIC : "N|A");
    addPair("coApplicantSpouseOccupation_" + idx_ca, fl && fl.SpouseOccupation ? fl.SpouseOccupation : "N|A");
    addPair("coApplicantEmployer_" + idx_ca, ei && ei.EmployerName ? ei.EmployerName : "N|A");
    addPair("coApplicantEmployerAddress_" + idx_ca, ei && ei.EmployerAddress ? ei.EmployerAddress : "N|A");
    addPair("coApplicantDesignation_" + idx_ca, ei && ei.DesignationOrPosition ? ei.DesignationOrPosition : "N|A");
    addPair("coApplicantEmploymentStatus_" + idx_ca, ei && ei.EmploymentStatus ? ei.EmploymentStatus : "N|A");
    addPair("coApplicantPermanentDate_" + idx_ca, ei && ei.DateofConfirmationPermanent ? formatDateToDDMMYYYY(ei.DateofConfirmationPermanent) : "N|A");
    addPair("coApplicantServicePeriod_" + idx_ca, "" + (ei && ei.YearsofExperienceIncurrentprofessionVocation ? ei.YearsofExperienceIncurrentprofessionVocation : "N|A"));
    addPair("coApplicantRetirementDate_" + idx_ca, "" + (ei && ei.RetirementDate ? formatDateToDDMMYYYY(ei.RetirementDate) : "N|A"));
    addPair("coApplicantRetirementAge_" + idx_ca, "" + (ei && ei.RetirementAge ? ei.RetirementAge : "N|A"));
    addPair("coApplicantResidualPeriod_" + idx_ca, ei && ei.ResidualPeriodForRetirement ? ei.ResidualPeriodForRetirement : "N|A");

    if (el && (el.PrimaryOccupationType === "Business" || el.SecondaryOccupationType === "Business")) {
        applicantHasBusiness = true;
    }

    addPair("coApplicantBusinessName_" + idx_ca, bi.BusinessName ? bi.BusinessName : "N|A");
   // addPair("coApplicantBusinessAddress_" + idx_ca, bi.BusinessAddress ? bi.BusinessAddress : "N|A");
    addPair("coApplicantBusinessRegNo_" + idx_ca, "" + (bi.BusinessRegistrationNumber ? bi.BusinessRegistrationNumber : "N|A"));
    addPair("coApplicantYearsInBusiness_" + idx_ca, bi.YearsInCurrentBusiness != null ? bi.YearsInCurrentBusiness : "N|A");
    addPair("coApplicantGrossIncome_" + idx_ca, bi.GrossBusinessIncome != null ? formatAmount(bi.GrossBusinessIncome) : "N|A");
    addPair("coApplicantNetIncome_" + idx_ca, bi.ProfitAfterTax != null ? formatAmount(bi.ProfitAfterTax) : "N|A");
    addPair("coApplicantNetOtherIncome_" + idx_ca, bi.NetIncomeFromOtherIncomeSources ? bi.NetIncomeFromOtherIncomeSources : "N|A");
    
    var otherIncome = bi.BusinessOtherIncome ;
    
    if(otherIncome == "Other Income"){
    isOtherIncome = true;
    }
    

    coApplicantCount++;coreData
}
addPair("coApplicant_count", coApplicantCount);
setVisible("coApplicantBussines", applicantHasBusiness);


if (coApplicantSecondOcup === "N|A" && ApplicantSecondOcup === "N|A") {
    setVisible("SecondaryOccupation", false);
}

if (coApplicantSecondOcupSub === "N|A" && ApplicantSecondOcupSub === "N|A") {
    setVisible("SecondaryOccupationSub", false);
}

if (coApplicantMarStatus === "Single" && ApplicantMarStatus === "Single") {
    setVisible("Spouse", false);
}

setVisible("netOtherIncome", (isOtherIncome || otherIcome));

// =========================
// Guarantors
// =========================

var guarantorList = tw.local.Guarantor.demographicSaveDetailsList;
var gaddress = tw.local.Guarantor.addressDetailsList;
var gempl = tw.local.Guarantor.EmploymentIncomeDetails.IncomeDetailsList || [];
var gret = tw.local.Guarantor.RetirementIncomeDetailsList || [];
var garmed = tw.local.Guarantor.ArmedForceIncomeDeailsList || [];
var gbI1 = tw.local.Guarantor.BusinessOtherIncomeDetailsList || [];
var guarantorCount = 0;
var guarantorEmpData = tw.local.Guarantor.EmploymentIncomeDetailsList || [];
var isBuss = false;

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

for (var j = 0; j < guarantorList.length; j++) {
    var g = guarantorList[j] || {};
    var key = g.fetchAs;

    var startIdx = j * 2;
    var ga = null;
    for (var m = startIdx; m < startIdx + 2 && m < gaddress.length; m++) {
        var a = gaddress[m];
        if (a && a.AddressType === "Document Address") {
            ga = a;
            break;
        }
    }
    var gae = findByFetchAs(gempl, key) || {};
    var gret1 = findByFetchAs(gret, key);
    var garm = findByFetchAsCap(garmed, key) || {};
    var garet = gret1 || garm;
    var gbI = findByFetchAsCap(gbI1, key) || {};
    var gep = findByFetchAs(guarantorEmpData, key) || {};
    var idx_g = j + 1;

    addPair("guarantorFullName_" + idx_g, g && g.fullNameAsNIC ? g.fullNameAsNIC : "N|A");
    addPair("guarantorAge_" + idx_g, "" + (g && g.Age != null ? g.Age : "N|A"));
    addPair("guarantorAddress_" + idx_g, ga && ga.Address ? ga.Address : "N|A");
    addPair("guarantorNIC_" + idx_g, "" + (g && g.NICNo ? g.NICNo : "N|A"));
    addPair("guarantorOccupation_" + idx_g, gep && gep.PrimaryOccupationType ? gep.PrimaryOccupationType : "N|A");
    addPair("guarantorEmployerName_" + idx_g, gae && gae.EmployerName ? gae.EmployerName : "N|A");
    addPair("guarantorEmployerAddress_" + idx_g, gae && gae.EmployerAddress ? gae.EmployerAddress : "N|A");
    addPair("guarantorPermanentDate_" + idx_g, "" + (gae && gae.DateofConfirmationPermanent ? formatDateToDDMMYYYY(gae.DateofConfirmationPermanent) : "N|A"));
    addPair("guarantorRetirementDate_" + idx_g, "" + (gae && gae.RetirementDate ? formatDateToDDMMYYYY(gae.RetirementDate) : "N|A"));
    addPair("guarantorResidualPeriod_" + idx_g, "" + (gae && gae.ResidualPeriodForRetirement != null ? gae.ResidualPeriodForRetirement : "N|A"));
    addPair("guarantorGrossSalary_" + idx_g, "" + (gep && gep.PrimaryOccupationType === "Retire" ? (gret1 && gret1.grossPension != null ? formatAmount(gret1.grossPension) : "N|A") : (gae && gae.GrossSalaryIncome != null ? formatAmount(gae.GrossSalaryIncome) : "N|A")));
    addPair("guarantorNetSalary_" + idx_g, "" + (gep && gep.PrimaryOccupationType === "Retire" ? (gret1 && gret1.netPension != null ? formatAmount(gret1.netPension) : "N|A") : (gae && gae.netSalary != null ? formatAmount(gae.netSalary) : "N|A")));
    addPair("guarantorBusinessOccupation_" + idx_g, gae && gae.OccupationType ? gae.OccupationType : "N|A");

    if (gae && gae.OccupationType === "Business") {
        isBuss = true;
    }

    addPair("guarantorBusinessName_" + idx_g, gbI && gbI.BusinessName ? gbI.BusinessName : "N|A");
    //addPair("guarantorBusinessAddress_" + idx_g, gae ? gae.businessAddress : "");
    addPair("guarantorBusinessRegNo_" + idx_g, "" + (gbI && gbI.BusinessRegistrationNumber ? gbI.BusinessRegistrationNumber : "N|A"));
    addPair("guarantorYearsInBusiness_" + idx_g, gbI && gbI.YearsInCurrentBusiness != null ? gbI.YearsInCurrentBusiness : "N|A");
    addPair("guarantorGrossIncome_" + idx_g, gbI && gbI.GrossBusinessIncome != null ? formatAmount(gbI.GrossBusinessIncome) : "N|A");
    addPair("guarantorNetIncome_" + idx_g, gbI && gbI.ProfitAfterTax != null ? formatAmount(gbI.ProfitAfterTax) : "N|A");

    var gDesc = (tw.local.Guarantor.EmploymentIncomeDetails.IncomeDetails && tw.local.Guarantor.EmploymentIncomeDetails.IncomeDetails.repaymentOfLoan)
        || (tw.local.Guarantor.RetirementIncomeDetails && tw.local.Guarantor.RetirementIncomeDetails.repaymentOfLoan)
        || (tw.local.Guarantor.ArmedForceIncomeDeailsList && tw.local.Guarantor.ArmedForceIncomeDeails.repaymentOfLoan)
        || (tw.local.Guarantor.BusinessOtherIncomeDetails && tw.local.Guarantor.BusinessOtherIncomeDetails.repaymentOfLoan)
        || "N|A";

    addPair("guarantorDescription_" + idx_g, gDesc);

    guarantorCount++;
}
addPair("guarantor_count", guarantorCount);
setVisible("guarantorSection", guarantorCount > 0);
setVisible("guarantorBussiness", isBuss);


// =========================
// Collatral Details
// =========================

var assumePropValue = 0;
var timeDeposit = false;
var savingDeposit = false;

var collateralList = (tw.local.collateral && tw.local.collateral.ProposedCollateralList)
    ? tw.local.collateral.ProposedCollateralList
    : [];

var propertyCount = 0;
var vehicleCount = 0;
var machineryCount = 0;
var insuranceCount = 0;
var leaseCount = 0;
var goldPledgeDetailsCount = 0;
var depositDetailsCount = 0;
var totaldepositAmount = 0.0;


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

        addPair("propertyHeaderLabel_" + idx_p, "Property (" + idx_p + ")");
        addPair("propType_" + idx_p, "" + item.ProposedCollateralType);
        addPair("propDeedNo_" + idx_p, "" + item.DeedNumber);
        addPair("propDeedRegDate_" + idx_p, "" + formatDateToDDMMYYYY(item.DeedRegistrationDate));
        addPair("propLotNo_" + idx_p, "" + item.LotNo);
        addPair("propExtentOfLand_" + idx_p, "" + item.ExtentOfLand);
        addPair("propSurveyPlanNo_" + idx_p, "" + item.SurveyPlanNumberCadastralMapNo);
        addPair("propSurveyPlanDate_" + idx_p, "" + formatDateToDDMMYYYY(item.SurveyPlanDateCadastralMapDate));
        addPair("propSecurityDesc_" + idx_p, "" + item.SecurityDocumentDescription);
        addPair("propMarketValue_" + idx_p, "" + formatAmount(item.MarketValue));
        addPair("propForcedSaleValue_" + idx_p, "" + formatAmount(item.ForcedSaleValue));
        addPair("assumedPropVal_" + idx_p, ""+formatAmount(item.AssumPropertyValue));
        if(item.MarginPercentageStandardLTV == null || item.MarginPercentageStandardLTV == undefined){
         item.MarginPercentageStandardLTV = 0.0 ;
        }
        addPair("propStandardLTV_" + idx_p, "" + item.MarginPercentageStandardLTV + "%");
        var collateralValue = "";

	  if (tw.local.collateral != null &&
	    tw.local.collateral.ProposedCollateralListData != null &&
	    tw.local.collateral.ProposedCollateralListData.TotalCollateralValueAsPerStandardLTV != null) {
	    
	    collateralValue = "" + tw.local.collateral.ProposedCollateralListData.TotalCollateralValueAsPerStandardLTV;
	  }
	
	  addPair("propCollateralValue_" + idx_p, formatAmount(collateralValue));
        addPair("propProposedLTV_" + idx_p, "" + item.LTVOfProposedLoan + "%"); //this should be 70% like wise not 0.7

        // ---------- Vehicles ----------
    } else if (type === "Motor Vehicles - Local") {

        vehicleCount++;
        var idx_v = vehicleCount;

        addPair("vehicleHeaderLabel_" + idx_v, "Vehicle" + idx_v);
        addPair("vehType_" + idx_v, "" + item.ProposedCollateralType);
        addPair("vehManufacture_" + idx_v, "" + item.Manufacturer);
        addPair("vehModel_" + idx_v, "" + item.ModelDescription);
        addPair("vehFuelType_" + idx_v, "" + item.FuelType);
        addPair("vehYearOfManufacture_" + idx_v, "" + item.ModelYear);
        addPair("vehCountryOfOrigin_" + idx_v, "" + item.CountryOfOrigin);
        addPair("vehChassisNo_" + idx_v, "" + item.ChassisNumber);
        addPair("vehEngineNo_" + idx_v, "" + item.MotorEngineNumber);
        addPair("vehRegStatus_" + idx_v, "" + item.VehicleRegistrationStatus);
        addPair("vehRegNo_" + idx_v, "" + item.VehicleRegistrationNumber);
        addPair("vehSerialNo_" + idx_v, "" + item.SerialNumber);
        addPair("vehMarketValue_" + idx_v, "" + formatAmount(item.MarketValue));
        addPair("vehForcedSaleValue_" + idx_v, "" + formatAmount(item.ForcedSaleValue));
        addPair("vehStandardLTV_" + idx_v, "" + item.marginPrecentage);
        addPair("vehProposedLTV_" + idx_v, "" + item.LTVofProposeLoan);
        addPair("vehPurchaseValue_" + idx_v, "" + formatAmount(item.PurchaseValue));
        addPair("vehValuerName_" + idx_v, "" + item.NameOfValuer);
        addPair("vehValuationDate_" + idx_v, "" + formatDateToDDMMYYYY(item.ValuationDate));

        // ---------- Machineries ----------
    } else if (type === "Imm.Prop Plnt & Mc - Local" || type === "MovablePla.&Machinery-local") {

        machineryCount++;
        var idx_m = machineryCount;

        addPair("machineryHeaderLabel_" + idx_m, "Machinery " + idx_m);
        addPair("machType_" + idx_m, "" + item.ProposedCollateralType);
        addPair("machModelNo_" + idx_m, "" + item.ModuleNumber);
        addPair("machYearOfManufacture_" + idx_m, "" + item.YearOfManufacture);
        addPair("machCountryOfOrigin_" + idx_m, "" + item.CountryOfOrigin);
        addPair("machSerialNo_" + idx_m, "" + item.SerialNumber);
        addPair("machMachineValue_" + idx_m, "" + formatAmount(item.MachineValue));
        addPair("machMarketValue_" + idx_m, "" + formatAmount(item.MarketValue));
        addPair("machForcedSaleValue_" + idx_m, "" + formatAmount(item.ForcedSaleValue));
        addPair("machStandardLTV_" + idx_m, "" + item.MarginPercentageStandardLTV);
        addPair("machProposedLTV_" + idx_m, "" + item.LTVOfProposedLoan);
        addPair("machValuerName_" + idx_m, "" + item.NameOfValuer);
        addPair("machValuationDate_" + idx_m, "" + formatDateToDDMMYYYY(item.ValuationDate));
        // ---------- Insurance Policies ----------
    } else if (type === "Insurance Policies - Local") {

        insuranceCount++;
        var idx_ins = insuranceCount;

        addPair("insuranceHeaderLabel_" + idx_ins, "Policy " + idx_ins);
        addPair("insPolicyHolder_" + idx_ins, "" + item.PolicyHolderName);
        addPair("insCompanyName_" + idx_ins, "" + item.NameOfTheInsuranceCompany);
        addPair("insPolicyNo_" + idx_ins, "" + item.PolicyNumber);
        addPair("insPolicyDate_" + idx_ins, "" + formatDateToDDMMYYYY(item.PolicyDate));
        addPair("insPolicyExpireDate_" + idx_ins, "" + formatDateToDDMMYYYY(item.PolicyExpireDate));
        addPair("insPremiumValue_" + idx_ins, "" + formatAmount(item.ValueOfPremium));
        addPair("insRemainingPremium_" + idx_ins, "" + item.RemainingNumberOfPremium);
        addPair("insArrearsPremium_" + idx_ins, "" + item.DueArrearsPremium);
        addPair("insPremiumFreq_" + idx_ins, "" + item.PremiumFrequency);
        addPair("insSurrenderValue_" + idx_ins, "" + formatAmount(item.SurrenderValue));

        // ---------- Lease Agreements ----------
    } else if (type === "Lease Agreement - Local") {

        leaseCount++;
        var idx_l = leaseCount;

        addPair("leaseHeaderLabel_" + idx_l, "Lease " + idx_l);
        addPair("leaseType_" + idx_l, "" + item.ProposedCollateralType);
        addPair("leaseAgreementNo_" + idx_l, "" + item.LeaseAgreementNo);
        addPair("leaseAgreementDate_" + idx_l, "" + formatDateToDDMMYYYY(item.LeaseAgreementDate));
        addPair("leaseAgreementValue_" + idx_l, "" + formatAmount(item.LeaseAgreementValue));
        addPair("leaseName_" + idx_l, "" + item.LeaseName);
        addPair("leaseLessorName_" + idx_l, "" + item.LessorName);
        addPair("leasePeriodFrom_" + idx_l, "" + item.LeaseAgreementPeriodFrom);
        addPair("leasePeriodTo_" + idx_l, "" + item.LeaseAgreementPeriodTo);
        addPair("leaseRentalAmount_" + idx_l, "" + item.RentalAmount);
    }
    else if (type === "Gold Pledge - Local") {
        goldPledgeDetailsCount++;
        var idx_gp = goldPledgeDetailsCount;
        addPair("goldGrossWeight_" + idx_gp, "" + item.GrossWeightOfGoldsInGrams);
        addPair("goldNetWeight_" + idx_gp, "" + item.NetWeightOfGoldsInGrams);
        addPair("goldCartage_" + idx_gp, "" + item.KaratageOfGold);
       // addPair("goldTotalValue_" + idx_gp, "" + item.TotalValueOfGold);
    }
    
    else if (type === "Time Deposits - Local") {
        timeDeposit = true;
        var selectedTimeIndex = item.selectedTimeIndex;

        var depositDetailsList = tw.local.collateral.ExistingTimeDepositDetailsList;

        for (var dd = 0; dd < depositDetailsList.length; dd++) {
            var dep = depositDetailsList[dd];



            if (dep.index !== selectedTimeIndex) {
                continue;
            }
            depositDetailsCount++;
            var idx_dd = depositDetailsCount;

            addPair("depositProductName_" + idx_dd, dep.producttName);
            addPair("depositAccountType_" + idx_dd, dep.accountType);
            addPair("depositAccountNo_" + idx_dd, dep.accountNumber);
            addPair("depositAmount_" + idx_dd, formatAmount(dep.amount));
            totaldepositAmount = totaldepositAmount + toNumber(dep.amount);
            addPair("depositInterestRate_" + idx_dd, dep.interestRate + "%");
            addPair("depositRenewalFreq_" + idx_dd, dep.renewelFrequency);

        }

    }
    else if (type === "Savings Deposits - Local") {
        savingDeposit = true;
        var selectedSavingsIndex = item.SelectedSavingIndex;

        var depositDetailsList = tw.local.collateral.ExistingSavingAccountDetailsList;

        for (var dd = 0; dd < depositDetailsList.length; dd++) {
            var dep = depositDetailsList[dd];



            if (dep.index !== selectedSavingsIndex) {
                continue;
            }
            depositDetailsCount++;
            var idx_dd = depositDetailsCount;

            addPair("depositProductName_" + idx_dd, dep.productName);
            addPair("depositAccountType_" + idx_dd, dep.accountType);
            addPair("depositAccountNo_" + idx_dd, dep.accountNumber);
            addPair("depositAmount_" + idx_dd, formatAmount(dep.availablebalance));
            totaldepositAmount = totaldepositAmount + toNumber(dep.availablebalance);
            addPair("depositInterestRate_" + idx_dd, "N|A");
             addPair("depositRenewalFreq_" + idx_dd, "N|A");

        }

    }

}

addPair("property_count", propertyCount);
addPair("vehicle_count", vehicleCount);
addPair("machinery_count", machineryCount);
addPair("insurance_count", insuranceCount);
addPair("lease_count", leaseCount);
addPair("goldPledgeDetails_count", goldPledgeDetailsCount);
addPair("depositDetails_count", depositDetailsCount);
addPair("totalDepositAmounts", "" + formatMoney(totaldepositAmount));

setVisible("propertySection", propertyCount > 0);
setVisible("vehicleSection", vehicleCount > 0);
setVisible("machinerySection", machineryCount > 0);
setVisible("insuranceSection", insuranceCount > 0);
setVisible("leaseSection", leaseCount > 0);
setVisible("goldPledgeSection", goldPledgeDetailsCount > 0);
setVisible("timeDeposit",timeDeposit);
setVisible("savingDeposit", savingDeposit);




// =========================
// TD Details
// =========================
var tdDetailsList = tw.local.coreData.existingTimeDeposit;
var tdDetailsCount = 0;
for (var t = 0; t < tdDetailsList.length; t++) {
    var td = tdDetailsList[t];
    var idx_t = t + 1;
    addPair("tdCustomerType_" + idx_t, td.customerType);
    addPair("tdBranch_" + idx_t, td.branchName);
    addPair("tdProductName_" + idx_t,  td.productName);
    addPair("tdAccountNumber_" + idx_t,""+ td.accountNumber);
    addPair("tdCurrentBalance_" + idx_t,""+ td.Amount);
    addPair("tdMaturityDate_" + idx_t, td.maturityDate);
    addPair("tdInterestRate_" + idx_t, td.interestRate);
    tdDetailsCount++;
}
addPair("tdDetails_count", tdDetailsCount);

// =========================
// Savings Details
// =========================
var savingsDetailsList = tw.local.coreData.existingSavingAccounts;
var savingsDetailsCount = 0;
for (var s = 0; s < savingsDetailsList.length; s++) {
    var sav = savingsDetailsList[s];
    var idx_s = s + 1;
    addPair("savingsCustomerType_" + idx_s, sav.customerType);
    addPair("savingsBranch_" + idx_s, sav.branchName);
    addPair("savingsProductName_" + idx_s, sav.productName);
    addPair("savingsAccountNo_" + idx_s, sav.accountNo);
    addPair("savingsAvailableBalance_" + idx_s, sav.availableBalance);
    savingsDetailsCount++;
}
addPair("savingsDetails_count", savingsDetailsCount);

// =========================
// Previous Loans
// =========================
var coreData = tw.local.coreData;
var previousLoansList = (coreData && coreData.closedLoan) ? coreData.closedLoan : [];
var previousLoansCount = 0;

var excludedLoanTypes = ["27", "101", "106", "107", "108"];

function isExcludedLoanType(type) {
    if (type === undefined || type === null) return false;
    var t = ("" + type).replace(/^\s+|\s+$/g, "");   // trim + convert to string
    for (var k = 0; k < excludedLoanTypes.length; k++) {
        if (excludedLoanTypes[k] === t) return true;
    }
    return false;
}

for (var pl = 0; pl < previousLoansList.length; pl++) {
    var prev = previousLoansList[pl];

    if (prev && isExcludedLoanType(prev.loanType)) {
        continue;
    }

    var idx_pl = previousLoansCount + 1;

    addPair("prevCustomerType_" + idx_pl, prev && prev.customerType ? prev.customerType : "N|A");
    addPair("prevLoanNo_" + idx_pl, prev && prev.loanAccountNumber ? prev.loanAccountNumber : "N|A");
    addPair("prevBranch_" + idx_pl, prev && prev.branchName ? prev.branchName : "N|A");
    addPair("prevLoanType_" + idx_pl, prev && prev.loanType ? prev.loanType : "N|A");
    addPair("prevAmount_" + idx_pl, prev && prev.loanAmount != null ? prev.loanAmount : 0.0);
    addPair("prevGrantedDate_" + idx_pl, prev && prev.accountOpenDate ? prev.accountOpenDate : "N|A"); //accountOpenDate
    addPair("prevSettledDate_" + idx_pl, prev && prev.MaturityDate ? prev.MaturityDate : "N|A");
    addPair("prevNPLFlag_" + idx_pl, prev && prev.NPL ? prev.NPL : "N|A");

    previousLoansCount++;
}
addPair("previousLoans_count", previousLoansCount);

// =========================
// Guarantor Records
// =========================                        //API Required.  Mahendra @ SDB confirmed on 3rd March via email that API has been given to Pasan.
var coreData = tw.local.coreData;
var guarantorRecordsList = (coreData && coreData.existingLoan) ? coreData.existingLoan : [];
var userBranch = tw.local.headerobjuser ? tw.local.headerobjuser.Branch : "";
var guarantorRecordsCount = 0;

for (var gr = 0; gr < guarantorRecordsList.length; gr++) {
    var grec = guarantorRecordsList[gr];
    if (grec == null) continue;
    
    
    var custType = (grec.customerType == null) ? "" : String(grec.customerType);
    if (custType.indexOf("Gua") !== 0) {
        continue;
    }

    var idx_gr = guarantorRecordsCount + 1;   
    addPair("grtCustomerType_" + idx_gr, grec.customerType);
    addPair("grtLoanNo_" + idx_gr, ""+ grec.loanAccountNumber);
    var jointHolderDetails = grec.jointHolderDetails;
    if(grec.jointHolderDetails == "SOW"){
    jointHolderDetails = "Direct";
    }else{
    jointHolderDetails = "Indirect";
    }
     addPair("grtDirectIndirect_" + idx_gr, jointHolderDetails);
    addPair("grtBranch_" + idx_gr, userBranch);
    //addPair("grtLoanType_" + idx_gr, grec.loanType);
    addPair("grtAmount_" + idx_gr, grec.loanAmount);
    addPair("grtBalanceOS_" + idx_gr, grec.outstandingBalance);
    addPair("grtDPD_" + idx_gr, grec.DPD);
    var npl = grec.NPL;
    if(npl == "" || npl == null || npl == undefined || npl == " "){
    npl = "No";
    }
    addPair("grtNPLFlag_" + idx_gr, npl);
    guarantorRecordsCount++;
}

var  guarantorRecordsList1 = (coreData && coreData.guarantorTootherloans) ? coreData.guarantorTootherloans : [];
//var co = tw.local.coreData.guarantorTootherloans[].loanOutstandingBalance

for (var gr = 0; gr < guarantorRecordsList.length; gr++) {
    var grec = guarantorRecordsList1[gr];
    if (grec == null) continue;
    
    
    var custType = (grec.customerType == null) ? "" : String(grec.customerType);
    if (custType.indexOf("Gua") !== 0) {
        continue;
    }

    var idx_gr = guarantorRecordsCount + 1;   
    addPair("grtCustomerType_" + idx_gr, grec.customerType);
    addPair("grtLoanNo_" + idx_gr, ""+ grec.accountNumber);
     addPair("grtDirectIndirect_" + idx_gr, grec.directIndirect);
    addPair("grtBranch_" + idx_gr, userBranch);
    addPair("grtLoanType_" + idx_gr, grec.loanType);
    addPair("grtAmount_" + idx_gr, grec.loanGrantedAmount);
    addPair("grtBalanceOS_" + idx_gr, grec.loanOutstandingBalance);
    addPair("grtDPD_" + idx_gr, grec.DPD);
    var npl = grec.NPL;
    if(npl == "" || npl == null || npl == undefined || npl == " "){
    npl = "No";
    }
    addPair("grtNPLFlag_" + idx_gr, npl);
    guarantorRecordsCount++;
}


addPair("guarantorRecords_count", guarantorRecordsCount);

// =========================
// Existing Facilities
// =========================
var existingFacilitiesList = [];

var loansSrc = tw.local.coreData.existingLoan;
for (var i = 0; loansSrc && i < loansSrc.listLength; i++) {
    existingFacilitiesList.push(loansSrc[i]);
}

var leaseSrc = tw.local.coreData.existingLeaseTable;
for (var i = 0; leaseSrc && i < leaseSrc.listLength; i++) {
    var ls = leaseSrc[i];
    if (!ls) continue;
    existingFacilitiesList.push({
        customerType: ls.customerType,
        branchName: ls.branchName,
        productName: ls.product,
        loanAccountNumber: ls.account,
        MaturityDate: ls.leaseEndDate,
        loanAmount: ls.leaseAmount,
        outstandingBalance: ls.outstandingBalance,
        interestRate: "",
        TenorInMonths: "",
        DPD: ls.overdue,
        NPL: ls.NPL
    });
}
var existingFacilitiesCount = 0;
var totalloanAmount = 0.00;
var totaloutstandingBalance = 0.00;
var totAmount = 0.00;
var totalob = 0.00;

function toNumber(val) {
    if (val === null || val === undefined || val === "") return 0;
    var cleaned = ("" + val).replace(/,/g, "");
    var n = parseFloat(cleaned);
    return isNaN(n) ? 0 : n;
}



var idx_ef = 0; 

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

for (var ef = 0; ef < existingFacilitiesList.length; ef++) {
    var efac = existingFacilitiesList[ef];

    if (!efac || (efac.customerType == "Guarantor 1" || efac.customerType == "Guarantor 2" || efac.customerType == "Guarantor 3"  || efac.customerType == "Guarantor 4" || efac.customerType == "Guarantor 5")) {
        continue; 
    }

    
    idx_ef++;

    addPair("efCustomerType_" + idx_ef, efac.customerType);
    addPair("efBranch_" + idx_ef, efac.branchName);
    addPair("efProduct_" + idx_ef, efac.productName);
    addPair("efLoanNo_" + idx_ef, efac.loanAccountNumber);
    addPair("efMaturityDate_" + idx_ef, efac.MaturityDate);

    var loanAmt = toNumber(efac.loanAmount);
    var outstandingBal = toNumber(efac.outstandingBalance);


    addPair("efLoanAmount_" + idx_ef, formatMoney(loanAmt));
    totAmount = totAmount + loanAmt;

    addPair("efOutstandingBalance_" + idx_ef, formatMoney(outstandingBal));
   

    addPair("efIntRate_" + idx_ef, efac.interestRate + "%");
    var isTopUp = isSelectedAccount(efac.loanAccountNumber);
for (var s = 0; s < selectedAccountNum.length; s++) {
    if (selectedAccountNum[s] === efac.loanAccountNumber) {
        isTopUp = true;
        break;
    }
}
if(!isTopUp){
 totalob = totalob + outstandingBal;
}

if (!isTopUp) {
    totalloanAmount = totalloanAmount + loanAmt;
    totaloutstandingBalance = totaloutstandingBalance + outstandingBal;
}

addPair("efLoanType_" + idx_ef, isTopUp ? "TOPUP" : "NON TOPUP");
    addPair("efPeriod_" + idx_ef, "" + efac.TenorInMonths);
    addPair("efDPD_" + idx_ef, "" + efac.DPD);   
    addPair("efNPLFlag_" + idx_ef, efac.NPL);

    existingFacilitiesCount++;
}
addPair("existingFacilities_count", existingFacilitiesCount);
addPair("efTotalLoanAmount", formatMoney(totAmount));
addPair("efTotalOutstanding", formatMoney(totalob));


var cmA = 0.00;
var cmAo = 0.00;
var cashMarginlist = tw.local.coreData.ExistingCashMarginLoan;
for(var i=0 ; i< cashMarginlist.listLength ; i++ ){
 cmA = cmA + toNumber(cashMarginlist[i].loanAmount);
 cmAo = cmAo + toNumber(cashMarginlist[i].outstandingBalance);
}
var pawnigLoanAmount = 0.00;
var pawnigLoanAmounto = 0.00;
var pawnigLoanAmountList = tw.local.coreData.existingPawning;
for(var i=0 ; i< pawnigLoanAmountList.listLength ; i++ ){
 pawnigLoanAmount = pawnigLoanAmount + toNumber(pawnigLoanAmountList[i].loanAmount);
 pawnigLoanAmounto = pawnigLoanAmounto + toNumber(pawnigLoanAmountList[i].outstandingBalance);
}
var totalGuanteAmount = tw.local.coreData.totalBankGuaranteeAmounts;

var nonCumulativeAmounts = cmA + pawnigLoanAmount + totalGuanteAmount;
var nonCumulativeOutstandings = cmAo + pawnigLoanAmounto + totalGuanteAmount;


addPair("proposedLoanAmount", "" + formatMoney(tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank));
addPair("proposedOutstanding", "" + formatMoney(tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank));
addPair("proposedIntRate", "" + tw.local.loan.LoanCalculation.LoanProductRequested.EffectiveInterest + "%");
addPair("proposedInstallment", "" + formatMoney(tw.local.loan.LoanCalculation.RecommendedLimit.ProposedLoanInstallment));
addPair("proposedPeriod", "" + tw.local.loan.LoanCalculation.LoanProductRequested.TenorMonths);
addPair("totalAssessmentAmount", ""+ formatMoney(totalloanAmount + tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank)); 
addPair("totalAssessmentOutstanding", ""+ formatMoney(tw.local.loan.LoanCalculation.RecommendedLimit.ExposureAmountAssessmentAmount));
addPair("nonCumulativeAmount", "" + formatMoney(nonCumulativeAmounts));
addPair("nonCumulativeOutstanding", "" + formatMoney(nonCumulativeOutstandings));
var totalAssementAmount = totalloanAmount + tw.local.loan.LoanCalculation.RecommendedLimit.LimitRecommendedByBank + nonCumulativeAmounts;
addPair("totalOutstandingCumulative", "" + formatMoney(totalAssementAmount)); 
addPair("totalOutstandingAll", "" + formatMoney(tw.local.loan.LoanCalculation.RecommendedLimit.ExposureAmountAssessmentAmount + nonCumulativeOutstandings));   




// =========================
// Salary Details
// =========================

var salaryDetailsCount = 0;

function num(v) {
    return parseFloat(v || 0);
}

function listLen(l) {
    if (!l) return 0;
    if (l.listLength != null) return l.listLength;
    if (l.length != null) return l.length;
    return 0;
}

var armedMap = {
    fixed: "PermanentMonthlyDisabilitySalaryPension1",
    avgVar: "AverageVariableIncome",
    pct: "VariableIncomeconsideredPrecentage",
    gross: "PermanentMonthlyDisabilitySalaryPension1",
    dedLimit: "DeductionLimit",
    totalDed: "TotalDeduction",
    loan: "MonthlyLoanRepaymentFromSalary",
    avail: "IncomeAvailableForInstallment",
    remit: "ModeOfInstallmentSalaryRemittance"
};
var normalMap = {
    fixed: "MonthlyFixedsalary",
    avgVar: "AverageVariableIncome",
    pct: "VariableIncomeconsideredPrecentage",
    gross: "GrossSalaryIncome",
    dedLimit: "Deductionlimit",
    totalDed: "TotalDeductionAsInPaySlip",
    loan: "MonthlyLoanRepaymentFromSalary",
    avail: "IncomeAvailableForInstallment",
    remit: "ModeOfInstallmentSalaryRemittance"
};
// NEW: retirement reads PermanentMonthlyPension
var retirementMap = {
    fixed: "PermanentMonthlyPension",
    avgVar: "AverageVariableIncome",
    pct: "VariableIncomeconsideredPrecentage",
    gross: "PermanentMonthlyPension",
    dedLimit: "Deductionlimit",
    totalDed: "TotalDeductionAsInPaySlip",
    loan: "MonthlyLoanRepaymentFromSalary",
    avail: "IncomeAvailableForInstallment",
    remit: "ModeOfInstallmentSalaryRemittance"
};

function getList(fn, label) {
    try {
        var v = fn();
        return v ? v : null;
    } catch (e) {
        log.info("SALARY SECTION - cannot read " + label + " : " + e);
        return null;
    }
}

function getProp(obj, name) {
    try {
        return obj[name];
    } catch (e) {
        log.info("SALARY SECTION - property " + name + " not readable : " + e);
        return null;
    }
}

var tables = [
    { type: "Applicant", method: "RepaymentcapacitycalculationMethod", map: normalMap,
      list: getList(function () { return tw.local.applicantDetails.EmploymentIncomeDetails.IncomeDetailsList; }, "applicant.Employment") },
    { type: "Applicant", method: "RepaymentCapacitycalculationMethod", map: retirementMap,
      list: getList(function () { return tw.local.applicantDetails.RetirementIncomeDetailsList; }, "applicant.Retirement") },
    { type: "Applicant", method: "RepaymentCapacityCalculationMethod", map: armedMap,
      list: getList(function () { return tw.local.applicantDetails.ArmedForceIncomeDeailsList; }, "applicant.ArmedForce") },
    { type: "Co applicant", method: "RepaymentcapacitycalculationMethod", map: normalMap,
      list: getList(function () { return tw.local.coApplicantDetails.EmploymentIncomeDetails.IncomeDetailsList; }, "coApplicant.Employment") },
    { type: "Co applicant", method: "RepaymentCapacitycalculationMethod", map: retirementMap,
      list: getList(function () { return tw.local.coApplicantDetails.RetirementIncomeDetailsList; }, "coApplicant.Retirement") },
    { type: "Co applicant", method: "RepaymentCapacityCalculationMethod", map: armedMap,
      list: getList(function () { return tw.local.coApplicantDetails.ArmedForceIncomeDeailsList; }, "coApplicant.ArmedForce") }
];

var totalGrossIncome = 0;
var totalDeduction = 0;
var totalLoanRepayment = 0;
var totalIncomeAvail = 0;
var totalFixed = 0;

for (var t = 0; t < tables.length; t++) {
    var list = tables[t].list;
    var applicantType = tables[t].type;
    var methodProp = tables[t].method;
    var m = tables[t].map;
    var len = listLen(list);

    for (var sd = 0; sd < len; sd++) {
        var sal = list[sd];
        if (sal == null) continue;

        salaryDetailsCount++;
        var idx_sd = salaryDetailsCount;

        var repayMethodRaw = getProp(sal, methodProp);
        var repayMethod = repayMethodRaw ? "" + repayMethodRaw : "N|A";

        var fixedSalary = getProp(sal, m.fixed);
        var avgVariable = getProp(sal, m.avgVar);
        var variablePct = getProp(sal, m.pct);
        var grossIncome = getProp(sal, m.gross);
        var deductionLim = getProp(sal, m.dedLimit);
        var totalDeduct = getProp(sal, m.totalDed);
        var loanRepayment = getProp(sal, m.loan);
        var incomeAvail = getProp(sal, m.avail);
        var remittance = getProp(sal, m.remit);

        if (variablePct == null) variablePct = 0.0;

        var incomeType = getProp(sal, "OccupationType");
        var EmploymentClassification = getProp(sal,"EmploymentClassification");

        var fa = getProp(sal, "fetchAs") || getProp(sal, "FetchAs");
        addPair("salaryApplicantType_" + idx_sd, fa ? "" + fa : applicantType);
        addPair("salaryIncomeType_" + idx_sd, incomeType ? "" + incomeType : "N|A");
        addPair("salaryPrimaryOrSecondary_" + idx_sd, EmploymentClassification ? EmploymentClassification : "N|A");
        addPair("salaryFixedSalary_" + idx_sd, "" + formatAmount(fixedSalary != null ? fixedSalary : 0.0));
        addPair("salaryAvgOT_" + idx_sd, "" + formatAmount(avgVariable != null ? avgVariable : 0.0));
        addPair("salaryOTPercent_" + idx_sd, "" + variablePct + "%");
        addPair("salaryGrossIncome_" + idx_sd, "" + formatAmount(grossIncome != null ? grossIncome : 0.0));
        addPair("salaryRepayMethod_" + idx_sd, repayMethod);
        addPair("salaryDeductionLimit_" + idx_sd, formatAmount(deductionLim != null ? deductionLim : 0.0));
        addPair("salaryTotalDeduction_" + idx_sd, formatAmount(totalDeduct != null ? totalDeduct : 0.0));
        addPair("salaryLoanRepayment_" + idx_sd, "" + formatAmount(loanRepayment != null ? loanRepayment : 0.0));
        addPair("salaryIncomeAvail_" + idx_sd, "" + formatAmount(incomeAvail != null ? incomeAvail : 0.0));
        addPair("salaryProposedInstallment_" + idx_sd, remittance ? "" + remittance : "N|A");

        totalFixed += toNumber(fixedSalary);
        totalGrossIncome += toNumber(grossIncome);
        totalDeduction += toNumber(totalDeduct);
        totalLoanRepayment += toNumber(loanRepayment);
        totalIncomeAvail += toNumber(incomeAvail);
    }
}

// =========================
// Business / Other Income
// =========================

var dstiBusinessTotal = 0;        // display: sum of Gross column
var businessForTotalIncome = 0;   // Total Income: same rule as old script

var businessTables = [
    { type: "Applicant",
      list: getList(function () { return tw.local.applicantDetails.BusinessOtherIncomeDetailsList; }, "applicant.Business") },
    { type: "Co applicant",
      list: getList(function () { return tw.local.coApplicantDetails.BusinessOtherIncomeDetailsList; }, "coApplicant.Business") }
];

for (var b = 0; b < businessTables.length; b++) {
    var businessList = businessTables[b].list;
    var businessApplicantType = businessTables[b].type;
    var bLen = listLen(businessList);

    for (var bi = 0; bi < bLen; bi++) {
        var business = businessList[bi];
        if (business == null) continue;

        salaryDetailsCount++;
        var idx_b = salaryDetailsCount;

        var isOther = (business.BusinessOtherIncome == "Other Income");
        var EmploymentClassification = getProp(business, "EmploymentClassification");

		// Gross Income column: Profit before Tax (or Other Income)
		var bizGrossAmt = isOther ? toNumber(business.NetIncomeFromOtherIncomeSources) : toNumber(business.ProfitbeforeTax);
		
		// Income avail column: Profit after Tax (or Other Income)
		var bizIncomeAmt = isOther ? toNumber(business.NetIncomeFromOtherIncomeSources) : toNumber(business.ProfitAfterTax);
		
		dstiBusinessTotal += bizGrossAmt;
		businessForTotalIncome += bizGrossAmt;

        var fb = getProp(business, "FetchAs") || getProp(business, "fetchAs");
        addPair("salaryApplicantType_" + idx_b, fb ? "" + fb : businessApplicantType);
        addPair("salaryIncomeType_" + idx_b, isOther ? "Other Income" : "Business");
        addPair("salaryPrimaryOrSecondary_" + idx_b, EmploymentClassification ? "" + EmploymentClassification : "N|A");
        addPair("salaryFixedSalary_" + idx_b, "N|A");
        addPair("salaryAvgOT_" + idx_b, "N|A");
        addPair("salaryOTPercent_" + idx_b, "N|A");
        addPair("salaryGrossIncome_" + idx_b, "" + formatAmount(bizGrossAmt));
        addPair("salaryRepayMethod_" + idx_b, "N|A");
        addPair("salaryDeductionLimit_" + idx_b, "N|A");
        addPair("salaryTotalDeduction_" + idx_b, "N|A");
        addPair("salaryLoanRepayment_" + idx_b, "N|A");
        addPair("salaryIncomeAvail_" + idx_b, "" + formatAmount(bizIncomeAmt));
        addPair("salaryProposedInstallment_" + idx_b, "N|A");

        totalIncomeAvail += bizIncomeAmt;
    }
}

// =========================
// TOTAL INCOME
// =========================

var totalIncome = totalGrossIncome + businessForTotalIncome;

tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome.TotalIncome = totalIncome;

addPair("salaryDetails_count", salaryDetailsCount);
addPair("salaryTotalFixed", "" + formatMoney(totalFixed));
addPair("salaryTotalGross", "" + formatMoney(totalGrossIncome));
addPair("salaryTotalIncome", "" + formatMoney(totalIncome));
addPair("salaryTotalDeductionSum", "" + formatMoney(totalDeduction));
addPair("salaryTotalLoanRepayment", "" + formatMoney(totalLoanRepayment));
addPair("salaryTotalIncomeAvail", "" + formatMoney(totalIncomeAvail));

// DSTI
var dstiSalaryTotal = totalGrossIncome;

addPair("dstiSalaryIncome", "" + formatMoney(dstiSalaryTotal));
addPair("dstiBussinessOrOtherIncome", "" + formatMoney(dstiBusinessTotal));

if (dstiBusinessTotal > 0) {
    setVisible("bussOrOtherInc", true);
} else {
    setVisible("bussOrOtherInc", false);
}

addPair("dstiTotalIncome", "" + formatMoney(dstiSalaryTotal + businessForTotalIncome));

// DSTI
//addPair("dstiTotalIncome", "" + formatMoney(dstiBusinessTotal + dstiSalaryTotal));
addPair("dstiBusinessTax", "" + formatMoney(tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome.BusinessRelatedTax));
addPair("dstiPersonalTax", "" + formatMoney(tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome.PersonalTax));
addPair("dstiInsurancePremium", "" + formatMoney(tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome.InsurancePremium));
addPair("dstiDisposableIncome", "" + formatMoney(tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome.DisposableIncome));
addPair("dstiDebtPayments","" + formatMoney(tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome.TotalMonthlyDebtPaymentsIncludingProposedInstallment));
addPair("dstiPercent", "" + formatMoney(tw.local.loan.RepaymentCapacityCalculation.DebtServiceToIncome.DSTI) + " %");

// =========================
// Collateral Details
// =========================
var collateralDetailsCount = 0;
var collateralList1 = (tw.local.collateral && tw.local.collateral.ProposedCollateralList)
    ? tw.local.collateral.ProposedCollateralList
    : [];
 
 


for (var cd = 0; cd < collateralList1.length; cd++) {
    var col = collateralList1[cd];
    var idx_cd = cd + 1;
    addPair("collateralType_" + idx_cd, col.ProposedCollateralType);
   // addPair("collateralSubType_" + idx_cd, col.collateralSubType);
    var collateralID = "";
    var collateralSeqNo = "";

    if (tw.local.collateralsCreationResponsewithMasterAll &&
        tw.local.collateralsCreationResponsewithMasterAll.length > 0 &&
        tw.local.collateralsCreationResponsewithMasterAll[0] &&
        tw.local.collateralsCreationResponsewithMasterAll[0].collateralsCreationResponse &&
        tw.local.collateralsCreationResponsewithMasterAll[0].collateralsCreationResponse.COLLATERALSAS400RESULTS &&
        tw.local.collateralsCreationResponsewithMasterAll[0].collateralsCreationResponse.COLLATERALSAS400RESULTS.length > 0 &&
        tw.local.collateralsCreationResponsewithMasterAll[0].collateralsCreationResponse.COLLATERALSAS400RESULTS[0]) {

        collateralID = "" + (tw.local.collateralsCreationResponsewithMasterAll[0].collateralsCreationResponse.COLLATERALSAS400RESULTS[0].referancenumber || "");
        
        collateralSeqNo = "" + (tw.local.collateralsCreationResponsewithMasterAll[0].collateralsCreationResponse.COLLATERALSAS400RESULTS[0].sequencenumber || "");
    }

    addPair("collateralID_" + idx_cd, collateralID);
    addPair("collateralSeqNo_" + idx_cd, collateralSeqNo);
    addPair("collateralDescription_" + idx_cd, col.CollateralDescriptionForCAU);
    collateralDetailsCount++;
}
addPair("collateralDetails_count", collateralDetailsCount);

// =========================
// Deposit Details
// =========================
//var depositDetailsList = tw.local.collateral.ExistingTimeDepositDetailsList;
//var depositDetailsCount = 0;
//var totaldepositAmount = 0.0;
//for (var dd = 0; dd < depositDetailsList.length; dd++) {
//    var dep = depositDetailsList[dd];
//    var idx_dd = dd + 1;
//    addPair("depositProductName_" + idx_dd, dep.producttName);
//    addPair("depositAccountType_" + idx_dd, dep.accountType);
//    addPair("depositAccountNo_" + idx_dd, dep.accountNumber);
//    addPair("depositAmount_" + idx_dd, formatAmount(dep.amount));
//    totaldepositAmount = totaldepositAmount + toNumber(dep.amount);
//    addPair("depositInterestRate_" + idx_dd, dep.interestRate);
//    addPair("depositRenewalFreq_" + idx_dd, dep.renewelFrequency);
//    depositDetailsCount++;
//}
//addPair("depositDetails_count", depositDetailsCount);
//
//addPair("totalDepositAmounts" , ""+ formatMoney(totaldepositAmount));

// =========================
// Gold Pledge Details
// =========================
//var goldPledgeDetailsList = [];
//var goldPledgeDetailsCount = 1;
//for (var gp = 0; gp < goldPledgeDetailsList.length; gp++) {
   // var gold = goldPledgeDetailsList[gp];
//    var idx_gp =  1;
//    addPair("goldGrossWeight_" + idx_gp, "" + tw.local.collateral.GoldPledgeDetails.GrossWeightOfGoldsInGrams);
//    addPair("goldNetWeight_" + idx_gp, "" + tw.local.collateral.GoldPledgeDetails.NetWeightOfGoldsInGrams);
//    addPair("goldCartage_" + idx_gp, "" + tw.local.collateral.GoldPledgeDetails.KaratageOfGold);
//    addPair("goldTotalValue_" + idx_gp, "" + tw.local.collateral.GoldPledgeDetails.NetWeightOfGoldsInGrams);
   // goldPledgeDetailsCount++;
//}
//addPair("goldPledgeDetails_count", goldPledgeDetailsCount);

// =========================
// CRIB Deviations
// =========================
var cribDeviationsList = tw.local.decision.Deviations.irragularStatusOfTheCRIBDetailsList;
var cribDeviationsCount = 0;
for (var cr = 0; cr < cribDeviationsList.length; cr++) {
    var cribDev = cribDeviationsList[cr];
    var idx_cr = cr + 1;
    addPair("cribCustomerType_" + idx_cr, cribDev.CustomerType);
    addPair("cribDevDeviationFor_" + idx_cr, cribDev.DeviationRequestedFor);
    addPair("cribDevFacilityType_" + idx_cr, cribDev.FacilityType);
    addPair("cribDevOwnership_" + idx_cr, cribDev.Ownership);
    addPair("cribDevAmountGranted_" + idx_cr, formatMoney(cribDev.AmountGranted));
    addPair("cribDevCurrentBalance_" + idx_cr, formatMoney(cribDev.CurrentBalance));
    addPair("cribDevArrearsAmount_" + idx_cr, formatMoney(cribDev.ArrearsAmount));
    addPair("cribDevDatePassDue_" + idx_cr, ""+cribDev.daysPastDue);
    addPair("cribDevStatus_" + idx_cr, cribDev.status);
    var decisionList = tw.local.decision.DecisionHistory.DecisionHistoryList;
	var cribOrotherdeviationApproved  = false;
	var userNameg = "";
	var userId = "";
for (var j = 0; j < decisionList.length; j++) {
    var decisionAtJ = decisionList[j].decision;
    var userName = decisionList[j].userName;
    
    userNameg = userName;
    userId = decisionList[j].userId;

    if (decisionAtJ === "CRIB & Other Deviation Approved" ||
        decisionAtJ === "CRIB Deviations Approved" ||
        decisionAtJ === "Other Deviation Approved") {
        cribOrotherdeviationApproved = true;
        break;
    } 
}

    addPair("cribDevJustification_" + idx_cr, cribDev.Justification);
    var ApprovedOrReject = "Not Approved";
    if(cribOrotherdeviationApproved && cribDev.userName == userNameg){
      ApprovedOrReject = "Approved";
    }
    
    addPair("cribDevApprovedReject_" + idx_cr, ApprovedOrReject);
    addPair("cribDevUserID_" + idx_cr, userId + "("+ userNameg+ ")");
    cribDeviationsCount++;
}
addPair("cribDeviations_count", cribDeviationsCount);

// =========================
// Interest Rate Deviations
// =========================


var intRateDeviationsList = tw.local.decision.Deviations.InterestRateDeviationList;
var decisionList = tw.local.decision.DecisionHistory.DecisionHistoryList;
var intRateDeviationsCount = 0;

var desc = "";            
var hasApproved = false;
var hasSendBack = false;

for (var j = 0; j < decisionList.length; j++) {
    var d = decisionList[j].decision;
    if (d === "Interest Rate Deviation Approved") {
        hasApproved = true;
        break;           
    }
    if (d === "Send Back") {
        hasSendBack = true;
    }
}

if (hasApproved) {
    desc = "Approved";
} else if (hasSendBack) {
    desc = "Not Approved";
}

// Always write to slot _1 so the row is overridden until approved
if (desc !== "" && intRateDeviationsList.length > 0) {
    var irDev = intRateDeviationsList[intRateDeviationsList.length - 1];
    var idx_ir = 1;

addPair("irDevCustomerType_" + idx_ir, irDev.CustomerType);
    addPair("irDevProductRate_" + idx_ir, irDev.ProductCircularInterest);
    addPair("irDevProposedConcession_" + idx_ir, irDev.ProposedInterestConcessionPrecentage);
    addPair("irDevEffectiveInterest_" + idx_ir, irDev.EffectiveInterestPrecentage);
    addPair("irDevJustification_" + idx_ir, irDev.Justification);
    addPair("irDevApprovedReject_" + idx_ir, desc);
    addPair("irDevUserID_" + idx_ir, irDev.userName);
    intRateDeviationsCount++;
}

addPair("intRateDeviations_count", intRateDeviationsCount);




// =========================
// Other Deviations
// =========================
var otherDeviationsList = tw.local.decision.Deviations.OtherDeviationList;
var otherDeviationsCount = 0;
for (var od = 0; od < otherDeviationsList.length; od++) {
    var othDev = otherDeviationsList[od];
    var idx_od = od + 1;
    
        var decisionList = tw.local.decision.DecisionHistory.DecisionHistoryList;
var cribOrotherdeviationApproved  = false;
var justification = "";
for (var j = 0; j < decisionList.length; j++) {
    var decisionAtJ = decisionList[j].decision;
   
    var workItem = decisionList[j].decision;

    if (workItem === "Branch Maker") {
        justification = decisionList[j].remarks;
        
    } 

    if (decisionAtJ === "CRIB & Other Deviation Approved" ||
        decisionAtJ === "CRIB Deviations Approved" ||
        decisionAtJ === "Other Deviation Approved") {
        cribOrotherdeviationApproved = true;
    } 
}

    
    addPair("otherCustomerType_" + idx_od, othDev.CustomerType);
    addPair("otherDevSubType_" + idx_od, othDev.SubTypeOfOtherDeviation);
    addPair("otherDevDescription_" + idx_od, othDev.DescriptionOfTheDeviation);
    addPair("otherDevJustification_" + idx_od, justification);

var otherApproved = "Not Approved";
if (cribOrotherdeviationApproved === true) {
    otherApproved = "Approved";
}
    addPair("otherDevApprovedReject_" + idx_od, otherApproved);
    addPair("otherDevUserID_" + idx_od, othDev.userName);
    otherDeviationsCount++;
}
addPair("otherDeviations_count", otherDeviationsCount);



//============================
//CCD Deviation
// =======================



var otherDeviationsList = tw.local.decision.CreditEvaluationDeviationsList;
var otherDeviationsCount = 0;
for (var od = 0; od < otherDeviationsList.length; od++) {
    var othDev = otherDeviationsList[od];
    var idx_od = od + 1;

//addPair("ccdCustomerType_" + idx_od, othDev.TypeOfDeviationDetails);
    addPair("ccdDevSubType_" + idx_od, othDev.TypeOfDeviationDetails);
    addPair("ccdDevDescription_" + idx_od, othDev.descriptionOfTheDeviation);
    addPair("ccdDevJustification_" + idx_od, othDev.remarks);
    addPair("ccdDevApprovedReject_" + idx_od, othDev.status);
    addPair("ccdDevUserID_" + idx_od, othDev.userID);
    otherDeviationsCount++;
}
addPair("ccdDevDeviations_count", otherDeviationsCount);



// =========================
// Risk Observations
// =========================
var riskObservationsCount = 0;
var riskObservationsList = tw.local.decision.CreditRiskAssessment.RiskObservation.RiskObservationsList;
for (var ro = 0; ro < riskObservationsList.length; ro++) {
    var riskObs = riskObservationsList[ro];
    var idx_ro = ro + 1;
    addPair("riskObservation_" + idx_ro, riskObs.RiskObservations);
    addPair("riskObsUserID_" + idx_ro, riskObs.UserIDAndName);
    addPair("riskObsDate_" + idx_ro, ""+ formatDateToDDMMYYYY(riskObs.RiskObservationsDateTime));
    riskObservationsCount++;
}
addPair("riskObservations_count", riskObservationsCount);

// =========================
// Risk Concerns
// =========================
var riskConcernsCount = 0;
var riskConcernsList = tw.local.decision.CreditRiskAssessment.RiskConcerns.RiskObservationsList;
for (var rc = 0; rc < riskConcernsList.length; rc++) {
    var riskCon = riskConcernsList[rc];
    var idx_rc = rc + 1;
    addPair("riskConcern_" + idx_rc, riskCon.RiskConcerns);
    addPair("riskConcernUserID_" + idx_rc, riskCon.UserIDAndName);
    addPair("riskConcernDate_" + idx_rc, formatDateToDDMMYYYY(riskCon.RiskObservationsDateTime));
    riskConcernsCount++;
}
addPair("riskConcerns_count", riskConcernsCount);

// =========================
// Risk Opinions
// =========================
var riskOpinionsCount = 0;
var riskOpinionsList = tw.local.decision.CreditRiskAssessment.RiskOpinion.RiskObservationsList;
for (var rop = 0; rop < riskOpinionsList.length; rop++) {
    var riskOpin = riskOpinionsList[rop];
    var idx_rop = rop + 1;
    addPair("riskOpinion_" + idx_rop, riskOpin.RiskOpinion);
    addPair("riskOpinionUserID_" + idx_rop, riskOpin.UserIDAndName);
    addPair("riskOpinionDate_" + idx_rop, formatDateToDDMMYYYY(riskOpin.RiskObservationsDateTime));
    riskOpinionsCount++;
}
addPair("riskOpinions_count", riskOpinionsCount);

// =========================
// Risk Ratings
// =========================

// addPair("riskRating" , tw.local.Scorecard.ScorecardData.ValidatedRiskRating);
// addPair("riskRatingUserID" , tw.local.Scorecard.ScorecardData.);
// addPair("riskRatingDate" , tw.local.Scorecard.ScorecardData.ValidatedRiskRating);
 var riskRatingsList = tw.local.Scorecard.ScorecardDataDetailsList;
var riskRatingsCount = 0;
for (var rr = 0; rr < riskRatingsList.length; rr++) {
    var riskRat = riskRatingsList[rr];
    var idx_rr = rr + 1;
    addPair("riskRating_" + idx_rr, riskRat.RatingGradeAsPerScoreCard); 
    addPair("riskRatingClassification_" + idx_rr, riskRat.RiskClassificationAsPerScoreCcard);
    addPair("riskRatingUserID_" + idx_rr, riskRat.QueueName);
    addPair("riskRatingDate_" + idx_rr, formatDateToDDMMYYYY(riskRat.DateTime));
    riskRatingsCount++;
}
addPair("riskRatings_count", riskRatingsCount);

// =========================
// Query History
// =========================
var queryHistoryCount = 0;
var queryHistoryList = tw.local.decision.Querys.QueryList;
for (var qh = 0; qh < queryHistoryList.length; qh++) {
    var query = queryHistoryList[qh];
    var idx_qh = qh + 1;
    addPair("queryWorkstepName_" + idx_qh, query.RaisedWorkStep);
    addPair("queryType_" + idx_qh, query.QueryType);
    addPair("queryRaisedBy_" + idx_qh, query.RaisedBy);
    addPair("queryRemarks_" + idx_qh, query.QueryDetails);
    addPair("queryDate_" + idx_qh, formatDateToDDMMYYYY(query.DateTime));
    addPair("queryResolutionComment_" + idx_qh, query.QueryResolution);
    addPair("queryResolvedBy_" + idx_qh, query.ResolvedBy);
    addPair("queryStatus_" + idx_qh, query.Status);
    queryHistoryCount++;
}
addPair("queryHistory_count", queryHistoryCount);

// =========================
// Terms & Conditions
// =========================
var termsConditionsCount = 0;
var termsConditionsList = tw.local.decision.TermsAndCondition.ApprovedTermsAndConditionsList;

for (var tc = 0; tc < termsConditionsList.length; tc++) {

    var term = termsConditionsList[tc];

    if (term.workStepName == "Document Generation") {
        continue;
    }

    termsConditionsCount++;
    
    addPair("termsCondition_" + termsConditionsCount, term.TermsAndConditions);
    addPair("termsUserID_" + termsConditionsCount, term.userId);
    addPair("termsWorkstepName_" + termsConditionsCount, term.workStepName);
    
    addPair("termsDate_" + termsConditionsCount, formatDateToDDMMYYYY(term.date));
}

addPair("termsConditions_count", termsConditionsCount);

// =========================
// Limit Recommendations
// =========================
var limitRecommendationsCount = 0;
var limitRecommendationsList = tw.local.loan.LoanCalculation.RecommendedLimitHistory;
for (var lr = 0; lr < limitRecommendationsList.length; lr++) {
    var lim = limitRecommendationsList[lr];
    var idx_lr = lr + 1;
    addPair("limitWorkstepName_" + idx_lr, lim.WorkStepName);
    addPair("limitUserName_" + idx_lr, lim.UserName);
    addPair("limitUserID_" + idx_lr, lim.UserID);
    addPair("limitRecommendedAmount_" + idx_lr, ""+ formatAmount(lim.LimitRecommendedByBank));
    addPair("limitInstallmentChange_" + idx_lr, formatAmount(lim.ChangeInInstallmentAmount));
    addPair("limitJustification_" + idx_lr, lim.Justification);
    addPair("limitHistoryDate_" + idx_lr, ""+ lim.HistoryDate);
    limitRecommendationsCount++;
}
addPair("limitRecommendations_count", limitRecommendationsCount);

// =========================
// Decision History
// =========================
var decisionHistoryCount = 0;
var decisionHistoryList = tw.local.decision.DecisionHistory.DecisionHistoryList;
var len = decisionHistoryList ? decisionHistoryList.listLength : 0;

for (var dh = 0; dh < len; dh++) {
    var dec = decisionHistoryList[dh];
    var idx_dh = dh + 1;
    addPair("decisionDateTime_" + idx_dh, dec.date);
    addPair("decisionUserID_" + idx_dh, dec.userId +" ("+ dec.userName + ")" );
    addPair("decisionWorkstepName_" + idx_dh, dec.workStepName);
    addPair("decisionDecision_" + idx_dh, dec.decision);
    addPair("decisionRemarks_" + idx_dh, dec.remarks);
    decisionHistoryCount++;
}
addPair("decisionHistory_count", decisionHistoryCount);

// =========================
// ECC Approval History
// =========================
var eccApprovalHistoryCount = 0;

if (tw.local.EccApprovalDetails != null) {
    for (var ecc = 0; ecc < tw.local.EccApprovalDetails.length; ecc++) {
        var eccItem = tw.local.EccApprovalDetails[ecc];
        if (eccItem != null) {
            var idx_ecc = ecc + 1;
            addPair("eccMemberName_" + idx_ecc, eccItem.eccusername != null ? "" + eccItem.eccusername : "");
            addPair("eccStatus_" + idx_ecc, eccItem.action != null ? "" + eccItem.action : "");
            addPair("eccComments_" + idx_ecc, eccItem.approvalComents != null ? "" + eccItem.approvalComents : "");
            eccApprovalHistoryCount++;
        }
    }
}

addPair("eccApprovalHistory_count", eccApprovalHistoryCount);


var eccCame = false;
if(eccApprovalHistoryCount > 0){
    eccCame = true;
}

setVisible("eccSection", eccCame);


var cribCoApplicantList = tw.local.coApplicantDetails.cribDetails.cribDetailsList;

var remark = tw.local.coApplicantDetails.cribDetails.remark;
var cribCoApplicantCount = 0;
for (var ci = 0; ci < cribCoApplicantList.length; ci++) {
    var crib = cribCoApplicantList[ci];
    
    var idx_ci = ci + 1;
	addPair("cribCoDirectFacilities_" + idx_ci, crib ? na(crib.AvailableDirectobligationInCRIB) : "N|A");
	addPair("cribCoDirectBalance_" + idx_ci, (crib && na(crib.BalanceOutstandingOfAllDirectFacilities) !== "N|A") ? "" + formatAmount(crib.BalanceOutstandingOfAllDirectFacilities) : "N|A");
	addPair("cribCoMonthlyInstallment_" + idx_ci, (crib && na(crib.TotalmonthlyInstallmentAmountOfDirectFacilities) !== "N|A") ? "" + formatAmount(crib.TotalmonthlyInstallmentAmountOfDirectFacilities) : "N|A");
	addPair("cribCoRecentStatus_" + idx_ci, crib ? na(crib.CurrentStatus) : "N|A");
	addPair("cribCoIndirectObligations_" + idx_ci, crib ? na(crib.AvailableIndirectObligationInCRIB) : "N|A");
	addPair("cribCoIndirectStatus_" + idx_ci, crib ? na(crib.CurrentStatus) : "N|A");
	addPair("cribCoScore_" + idx_ci, crib ? na(crib.CRIBScore) : "N|A");
	addPair("cribCoRemarks_" + idx_ci, na(remark));
    cribCoApplicantCount++;
}
addPair("cribCoApplicant_count", cribCoApplicantCount);

var applicantCribDetailsList = tw.local.applicantDetails.cribDetails.cribDetailsList;
var remarks = tw.local.applicantDetails.cribDetails.remark;
var applicantCribCount = 0;
for (var ai = 0; ai < applicantCribDetailsList.length; ai++) {
    var crib = applicantCribDetailsList[ai];
    var idx_ai = ai + 1;
	addPair("cribDirectFacilities_" + idx_ai, crib ? na(crib.AvailableDirectobligationInCRIB) : "N|A");
	addPair("cribDirectBalance_" + idx_ai, (crib && na(crib.BalanceOutstandingOfAllDirectFacilities) !== "N|A") ? "" + formatAmount(crib.BalanceOutstandingOfAllDirectFacilities) : "N|A");
	addPair("cribMonthlyInstallment_" + idx_ai, (crib && na(crib.TotalmonthlyInstallmentAmountOfDirectFacilities) !== "N|A") ? "" + formatAmount(crib.TotalmonthlyInstallmentAmountOfDirectFacilities) : "N|A");
	addPair("cribRecentStatus_" + idx_ai, crib ? na(crib.CurrentStatus) : "N|A");
	addPair("cribIndirectObligations_" + idx_ai, crib ? na(crib.AvailableIndirectObligationInCRIB) : "N|A");
	addPair("cribIndirectStatus_" + idx_ai, crib ? na(crib.CurrentStatus) : "N|A");
	addPair("cribScore_" + idx_ai, crib ? na(crib.CRIBScore) : "N|A");
	addPair("cribRemarks_" + idx_ai, na(remarks));
    applicantCribCount++;
}
addPair("cribApplicant_count", applicantCribCount);




// ===== Dynamic numbering for Section 10 =====
// ===== Main section numbering (compute FIRST) =====
var hasCcdDev = tw.local.decision.CreditEvaluationDeviationsList.length > 0;
setVisible("ccdDeviationSection", hasCcdDev);

var mainSections = [
    { key: "secNo_eccText",      visible: isEs },          // was true
    { key: "secNo_report",      visible: reportOnApplication },  
    { key: "secNo_purpose",      visible: true },
    { key: "secNo_borrower",     visible: true },
    { key: "secNo_employment",   visible: true },
    { key: "secNo_relationship", visible: true },
    { key: "secNo_facility",     visible: true },
    { key: "secNo_crib",         visible: true },
    { key: "secNo_financial",    visible: true },
    { key: "secNo_security",     visible: true },
           // number slot only, no heading in template  //{ key: "secNo_sec10",        visible: true },   
    { key: "secNo_deviations",   visible: true },
    { key: "secNo_risk",         visible: true },
    { key: "secNo_group",        visible: isPersonal },
    { key: "secNo_query",        visible: true },
    { key: "secNo_terms",        visible: true },
    { key: "secNo_limitHist",    visible: true },
    { key: "secNo_decision",     visible: true },
    { key: "secNo_ecc",          visible: eccCame }
];

var nums = {};          // plain numbers, no trailing dot
var mainNo = 0;
for (var m = 0; m < mainSections.length; m++) {
    if (mainSections[m].visible) {
        mainNo++;
        nums[mainSections[m].key] = mainNo;
        addPair(mainSections[m].key, mainNo + ".");
    }
}

// ===== Sub-heading numbers =====
var rel = nums["secNo_relationship"];
addPair("subNo_td",            rel + ".1");
addPair("subNo_savings",       rel + ".2");
addPair("subNo_prevLoans",     rel + ".3");
addPair("subNo_guarantorRecs", rel + ".4");

var dev = nums["secNo_deviations"];
addPair("subNo_crib",     dev + ".1");
addPair("subNo_intRate",  dev + ".2");
addPair("subNo_otherDev", dev + ".3");
addPair("subNo_ccdDev",   dev + ".4");

var risk = nums["secNo_risk"];
addPair("subNo_riskConcerns", risk + ".2");
addPair("subNo_riskOpinion",  risk + ".3");
addPair("subNo_riskRating",   risk + ".4");


var fin = nums["secNo_financial"];
addPair("subNo_salary", fin + ".1");
addPair("subNo_dsti",   fin + ".2");



// ===== Section 10.x numbering (uses the computed prefix) =====
var p10 = nums["secNo_security"];
var sec10Items = [
    { key: "guarantorSectionNo",   visible: guarantorCount > 0 },
    { key: "propertySectionNo",    visible: propertyCount > 0 },
    { key: "vehicleSectionNo",     visible: vehicleCount > 0 },
    { key: "timeDepositSectionNo", visible: timeDeposit || savingDeposit },
    { key: "goldPledgeSectionNo",  visible: goldPledgeDetailsCount > 0 },
    { key: "machinerySectionNo",   visible: machineryCount > 0 },
    { key: "insuranceSectionNo",   visible: insuranceCount > 0 },
    { key: "leaseSectionNo",       visible: leaseCount > 0 }
];

var secNo = 0;
for (var n = 0; n < sec10Items.length; n++) {
    if (sec10Items[n].visible) {
        secNo++;
        addPair(sec10Items[n].key, p10 + "." + secNo);
    }
}
addPair("overallSectionNo", p10 + "." + (secNo + 1));


addPair("referenceNumber", tw.local.referenceNo);