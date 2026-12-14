var html = tw.local.htmlTemplate;
var fieldsMap = {};
var autoIdCounter = 1;

// =========================
// Checkbox detection
// =========================
var checkboxRegex = /<input[^>]*type=["']checkbox["'][^>]*>/gi;
var match;
while ((match = checkboxRegex.exec(html)) !== null) {
    var inputTag = match[0];
    var idMatch = inputTag.match(/id\s*=\s*["']([^"']+)["']/i);
    var checkboxId = idMatch ? idMatch[1] : "checkbox_" + autoIdCounter++;
    var isChecked = /checked(\s*=\s*["']?checked["']?)?/i.test(inputTag);
    if (!fieldsMap[checkboxId]) {
        fieldsMap[checkboxId] = {
            name: checkboxId,
            value: isChecked,
            isSelect: true,
            TempType: "checkbox",
            isList: false,
            visibility: true
        };
    }
}

// =========================
// Build inputMap from NameValuePair list
// =========================
var inputMap = {};
for (var i = 0; i < tw.local.inputData.listLength; i++) {
    inputMap[tw.local.inputData[i].name] = tw.local.inputData[i].value;
}

// =========================
// PRE-PROCESS: Row/Section visibility toggles
// Wrap conditional <tr> rows or whole sections with:
//   <!--#row_KEY--> ... <!--/row_KEY-->
// Controlled via inputMap["KEY_visible"] = "true" | "false"
// Default: visible if flag not supplied
// =========================
var rowVisibilityRegex = /<!--\s*#row_([\w-]+)\s*-->([\s\S]*?)<!--\s*\/row_\1\s*-->/g;
html = html.replace(rowVisibilityRegex, function (match, key, content) {
    var flag = inputMap[key + "_visible"];
    var isVisible = (flag === undefined || flag === null || flag === "" || flag === "true");
    return isVisible ? content : "";
});

// =========================
// PRE-PROCESS: applicants section (Section 1)
// Builds dynamic co-applicant columns for personal details table
// =========================
var coApplicantCount = parseInt(inputMap["coApplicant_count"] || "0");

var applicantsRegex = /<!--\s*#applicants\s*-->([\s\S]*?)<!--\s*\/applicants\s*-->/;
var applicantsMatch = applicantsRegex.exec(html);

if (applicantsMatch) {
    var appBlock = applicantsMatch[1];

    // Header row
    var appHeaderCells = "";
    for (var i = 1; i <= coApplicantCount; i++) {
        appHeaderCells += "<th>Co Applicant " + i + "</th>";
    }
    appBlock = appBlock.replace(
        /<!--\s*#coApplicantHeader\s*-->[\s\S]*?<!--\s*\/coApplicantHeader\s*-->/,
        appHeaderCells
    );

    // Data rows
    var appFieldBlocks = [
        { block: "coApplicantFullName",              key: "coApplicantFullName" },
        { block: "coApplicantAddress",               key: "coApplicantAddress" },
        { block: "coApplicantNIC",                   key: "coApplicantNIC" },
        { block: "coApplicantDOB",                   key: "coApplicantDOB" },
        { block: "coApplicantAge",                   key: "coApplicantAge" },
        { block: "coApplicantMaritalStatus",         key: "coApplicantMaritalStatus" },
        { block: "coApplicantDependents",            key: "coApplicantDependents" }, 
        { block: "corelationshipwithapplicant",      key: "corelationshipwithapplicant" },
        { block: "coApplicantSDBRelationship",       key: "coApplicantSDBRelationship" },
        { block: "coApplicantPrimaryOccupation",     key: "coApplicantPrimaryOccupation" },
        { block: "coApplicantPrimaryOccupationSub",  key: "coApplicantPrimaryOccupationSub" },
        { block: "coApplicantSecondaryOccupation",   key: "coApplicantSecondaryOccupation" },
        { block: "coApplicantSecondaryOccupationSub",key: "coApplicantSecondaryOccupationSub" },
        { block: "coApplicantSpouseName",            key: "coApplicantSpouseName" },
        { block: "coApplicantSpouseNIC",             key: "coApplicantSpouseNIC" },
        { block: "coApplicantSpouseOccupation",      key: "coApplicantSpouseOccupation" }
    ];

    for (var f = 0; f < appFieldBlocks.length; f++) {
        var afb = appFieldBlocks[f];
        var aCells = "";
        for (var i = 1; i <= coApplicantCount; i++) {
            aCells += "<td>" + (inputMap[afb.key + "_" + i] || "") + "</td>";
        }
        var aBlockRegex = new RegExp("<!--\\s*#" + afb.block + "\\s*-->[\\s\\S]*?<!--\\s*\\/" + afb.block + "\\s*-->");
        appBlock = appBlock.replace(aBlockRegex, aCells);
    }

    html = html.replace(applicantsMatch[0], appBlock);
}

// =========================
// PRE-PROCESS: employment section (Section 2)
// Builds dynamic co-applicant columns for employment details table
// =========================
var employmentRegex = /<!--\s*#employment\s*-->([\s\S]*?)<!--\s*\/employment\s*-->/;
var employmentMatch = employmentRegex.exec(html);

if (employmentMatch) {
    var empBlock = employmentMatch[1];

    // Header row
    var empHeaderCells = "";
    for (var i = 1; i <= coApplicantCount; i++) {
        empHeaderCells += "<th>Co Applicant " + i + "</th>";
    }
    empBlock = empBlock.replace(
        /<!--\s*#coApplicantEmpHeader\s*-->[\s\S]*?<!--\s*\/coApplicantEmpHeader\s*-->/,
        empHeaderCells
    );

    // Data rows
var empFieldBlocks = [
  { block: "coApplicantEmployer", key: "coApplicantEmployer" },
  { block: "coApplicantEmployerAddress", key: "coApplicantEmployerAddress" },
  { block: "coApplicantDesignation", key: "coApplicantDesignation" },
  { block: "coApplicantEmploymentStatus", key: "coApplicantEmploymentStatus" },
  { block: "coApplicantPermanentDate", key: "coApplicantPermanentDate" },
  { block: "coApplicantServicePeriod", key: "coApplicantServicePeriod" },
  { block: "coApplicantRetirementDate", key: "coApplicantRetirementDate" },
  { block: "coApplicantRetirementAge", key: "coApplicantRetirementAge" },
  { block: "coApplicantResidualPeriod", key: "coApplicantResidualPeriod" },
  { block: "coApplicantBusinessName", key: "coApplicantBusinessName" },
  { block: "coApplicantBusinessAddress", key: "coApplicantBusinessAddress" },
  { block: "coApplicantBusinessRegNo", key: "coApplicantBusinessRegNo" },
  { block: "coApplicantYearsInBusiness", key: "coApplicantYearsInBusiness" },
  { block: "coApplicantGrossIncome", key: "coApplicantGrossIncome" },
  { block: "coApplicantNetIncome", key: "coApplicantNetIncome" },
  { block: "coApplicantNetOtherIncome", key: "coApplicantNetOtherIncome" }

];

    for (var f = 0; f < empFieldBlocks.length; f++) {
        var efb = empFieldBlocks[f];
        var eCells = "";
        for (var i = 1; i <= coApplicantCount; i++) {
            eCells += "<td>" + (inputMap[efb.key + "_" + i] || "") + "</td>";
        }
        var eBlockRegex = new RegExp("<!--\\s*#" + efb.block + "\\s*-->[\\s\\S]*?<!--\\s*\\/" + efb.block + "\\s*-->");
        empBlock = empBlock.replace(eBlockRegex, eCells);
    }

    html = html.replace(employmentMatch[0], empBlock);
}

// =========================
// PRE-PROCESS: cribTable (Section 7)
// Builds dynamic co-applicant columns for CRIB details table
// =========================
var cribCoApplicantCount = parseInt(inputMap["cribCoApplicant_count"] || "0");

var cribTableRegex = /<!--\s*#cribTable\s*-->([\s\S]*?)<!--\s*\/cribTable\s*-->/;
var cribTableMatch = cribTableRegex.exec(html);

if (cribTableMatch) {
    var cribBlock = cribTableMatch[1];

    // Header row
    var cribHeaderCells = "";
    for (var i = 1; i <= cribCoApplicantCount; i++) {
        cribHeaderCells += "<th>Co-Applicant " + i + "</th>";
    }
    cribBlock = cribBlock.replace(
        /<!--\s*#cribCoApplicantHeader\s*-->[\s\S]*?<!--\s*\/cribCoApplicantHeader\s*-->/,
        cribHeaderCells
    );

    // Data rows
    var cribFieldBlocks = [
        { block: "cribDirectFacilitiesCol",    key: "cribCoDirectFacilities" },
        { block: "cribDirectBalanceCol",       key: "cribCoDirectBalance" },
        { block: "cribMonthlyInstallmentCol",  key: "cribCoMonthlyInstallment" },
        { block: "cribRecentStatusCol",        key: "cribCoRecentStatus" },
        { block: "cribIndirectObligationsCol", key: "cribCoIndirectObligations" },
        { block: "cribIndirectStatusCol",      key: "cribCoIndirectStatus" },
        { block: "cribScoreCol",               key: "cribCoScore" },
        { block: "cribRemarksCol",             key: "cribCoRemarks" }
    ];

    for (var f = 0; f < cribFieldBlocks.length; f++) {
        var cfb = cribFieldBlocks[f];
        var cCells = "";
        for (var i = 1; i <= cribCoApplicantCount; i++) {
            cCells += "<td>" + (inputMap[cfb.key + "_" + i] || "") + "</td>";
        }
        var cBlockRegex = new RegExp("<!--\\s*#" + cfb.block + "\\s*-->[\\s\\S]*?<!--\\s*\\/" + cfb.block + "\\s*-->");
        cribBlock = cribBlock.replace(cBlockRegex, cCells);
    }

    html = html.replace(cribTableMatch[0], cribBlock);
}

// =========================
// PRE-PROCESS: guarantorTable (Section 10.1)
// Builds dynamic guarantor columns
// =========================
var guarantorCount = parseInt(inputMap["guarantor_count"] || "0");

var guarantorTableRegex = /<!--\s*#guarantorTable\s*-->([\s\S]*?)<!--\s*\/guarantorTable\s*-->/;
var guarantorTableMatch = guarantorTableRegex.exec(html);

if (guarantorTableMatch) {
    var gTableBlock = guarantorTableMatch[1];

    // Header row
    var gHeaderCells = "";
    for (var i = 1; i <= guarantorCount; i++) {
        gHeaderCells += "<th>Guarantor " + i + "</th>";
    }
    gTableBlock = gTableBlock.replace(
        /<!--\s*#guarantorHeader\s*-->[\s\S]*?<!--\s*\/guarantorHeader\s*-->/,
        gHeaderCells
    );

    // Data rows
    var gFieldBlocks = [
        { block: "guarantorFullName",          key: "guarantorFullName" },
        { block: "guarantorAge",               key: "guarantorAge" },
        { block: "guarantorAddress",           key: "guarantorAddress" },
        { block: "guarantorNIC",               key: "guarantorNIC" },
        { block: "guarantorOccupation",        key: "guarantorOccupation" },
        { block: "guarantorEmployerName",      key: "guarantorEmployerName" },
        { block: "guarantorEmployerAddress",   key: "guarantorEmployerAddress" },
        { block: "guarantorPermanentDate",     key: "guarantorPermanentDate" },
        { block: "guarantorRetirementDate",    key: "guarantorRetirementDate" },
        { block: "guarantorResidualPeriod",    key: "guarantorResidualPeriod" },
        { block: "guarantorGrossSalary",       key: "guarantorGrossSalary" },
        { block: "guarantorNetSalary",         key: "guarantorNetSalary" },
        { block: "guarantorBusinessOccupation",key: "guarantorBusinessOccupation" },
        { block: "guarantorBusinessName",      key: "guarantorBusinessName" },
        { block: "guarantorBusinessAddress",   key: "guarantorBusinessAddress" },
        { block: "guarantorBusinessRegNo",     key: "guarantorBusinessRegNo" },
        { block: "guarantorYearsInBusiness",   key: "guarantorYearsInBusiness" },
        { block: "guarantorGrossIncome",       key: "guarantorGrossIncome" },
        { block: "guarantorNetIncome",         key: "guarantorNetIncome" },
        { block: "guarantorDescription",       key: "guarantorDescription" }
    ];

    for (var f = 0; f < gFieldBlocks.length; f++) {
        var gfb = gFieldBlocks[f];
        var gCells = "";
        for (var i = 1; i <= guarantorCount; i++) {
            gCells += "<td>" + (inputMap[gfb.key + "_" + i] || "") + "</td>";
        }
        var gBlockRegex = new RegExp("<!--\\s*#" + gfb.block + "\\s*-->[\\s\\S]*?<!--\\s*\\/" + gfb.block + "\\s*-->");
        gTableBlock = gTableBlock.replace(gBlockRegex, gCells);
    }

    html = html.replace(guarantorTableMatch[0], gTableBlock);
}

// =========================
// PRE-PROCESS: propertyTable (Section 10.2)
// Builds dynamic property columns
// =========================
var propertyCount = parseInt(inputMap["property_count"] || "0");

var propertyTableRegex = /<!--\s*#propertyTable\s*-->([\s\S]*?)<!--\s*\/propertyTable\s*-->/;
var propertyTableMatch = propertyTableRegex.exec(html);

if (propertyTableMatch) {
    var propBlock = propertyTableMatch[1];

    // Header row
    var propHeaderCells = "";
    for (var i = 1; i <= propertyCount; i++) {
        propHeaderCells += "<th>" + (inputMap["propertyHeaderLabel_" + i] || ("Property " + i)) + "</th>";
    }
    propBlock = propBlock.replace(
        /<!--\s*#propertyHeader\s*-->[\s\S]*?<!--\s*\/propertyHeader\s*-->/,
        propHeaderCells
    );

    // Data rows
    var propFieldBlocks = [
        { block: "propType",            key: "propType" },
        { block: "propDeedNo",          key: "propDeedNo" },
        { block: "propDeedRegDate",     key: "propDeedRegDate" },
        { block: "propLotNo",           key: "propLotNo" },
        { block: "propExtentOfLand",    key: "propExtentOfLand" },
        { block: "propSurveyPlanNo",    key: "propSurveyPlanNo" },
        { block: "propSurveyPlanDate",  key: "propSurveyPlanDate" },
        { block: "propSecurityDesc",    key: "propSecurityDesc" },
        { block: "propMarketValue",     key: "propMarketValue" },
        { block: "propForcedSaleValue", key: "propForcedSaleValue" },
        { block: "propStandardLTV",     key: "propStandardLTV" },
        { block: "propCollateralValue", key: "propCollateralValue" },
        { block: "propProposedLTV",     key: "propProposedLTV" }
    ];

    for (var f = 0; f < propFieldBlocks.length; f++) {
        var pfb = propFieldBlocks[f];
        var pCells = "";
        for (var i = 1; i <= propertyCount; i++) {
            pCells += "<td>" + (inputMap[pfb.key + "_" + i] || "") + "</td>";
        }
        var pBlockRegex = new RegExp("<!--\\s*#" + pfb.block + "\\s*-->[\\s\\S]*?<!--\\s*\\/" + pfb.block + "\\s*-->");
        propBlock = propBlock.replace(pBlockRegex, pCells);
    }

    html = html.replace(propertyTableMatch[0], propBlock);
}

// =========================
// PRE-PROCESS: vehicleTable (Section 10.3)
// Builds dynamic vehicle columns
// =========================
var vehicleCount = parseInt(inputMap["vehicle_count"] || "0");

var vehicleTableRegex = /<!--\s*#vehicleTable\s*-->([\s\S]*?)<!--\s*\/vehicleTable\s*-->/;
var vehicleTableMatch = vehicleTableRegex.exec(html);

if (vehicleTableMatch) {
    var vehBlock = vehicleTableMatch[1];

    // Header row
    var vehHeaderCells = "";
    for (var i = 1; i <= vehicleCount; i++) {
        vehHeaderCells += "<th>" + (inputMap["vehicleHeaderLabel_" + i] || ("Vehicle " + i)) + "</th>";
    }
    vehBlock = vehBlock.replace(
        /<!--\s*#vehicleHeader\s*-->[\s\S]*?<!--\s*\/vehicleHeader\s*-->/,
        vehHeaderCells
    );

    // Data rows
    var vehFieldBlocks = [
        { block: "vehType",             key: "vehType" },
        { block: "vehManufacture",      key: "vehManufacture" },
        { block: "vehModel",            key: "vehModel" },
        { block: "vehFuelType",         key: "vehFuelType" },
        { block: "vehYearOfManufacture",key: "vehYearOfManufacture" },
        { block: "vehCountryOfOrigin",  key: "vehCountryOfOrigin" },
        { block: "vehChassisNo",        key: "vehChassisNo" },
        { block: "vehEngineNo",         key: "vehEngineNo" },
        { block: "vehRegStatus",        key: "vehRegStatus" },
        { block: "vehRegNo",            key: "vehRegNo" },
        { block: "vehSerialNo",         key: "vehSerialNo" },
        { block: "vehMarketValue",      key: "vehMarketValue" },
        { block: "vehForcedSaleValue",  key: "vehForcedSaleValue" },
        { block: "vehStandardLTV",      key: "vehStandardLTV" },
        { block: "vehProposedLTV",      key: "vehProposedLTV" },
        { block: "vehPurchaseValue",    key: "vehPurchaseValue" },
        { block: "vehValuerName",       key: "vehValuerName" },
        { block: "vehValuationDate",    key: "vehValuationDate" }
    ];

    for (var f = 0; f < vehFieldBlocks.length; f++) {
        var vfb = vehFieldBlocks[f];
        var vCells = "";
        for (var i = 1; i <= vehicleCount; i++) {
            vCells += "<td>" + (inputMap[vfb.key + "_" + i] || "") + "</td>";
        }
        var vBlockRegex = new RegExp("<!--\\s*#" + vfb.block + "\\s*-->[\\s\\S]*?<!--\\s*\\/" + vfb.block + "\\s*-->");
        vehBlock = vehBlock.replace(vBlockRegex, vCells);
    }

    html = html.replace(vehicleTableMatch[0], vehBlock);
}

// =========================
// PRE-PROCESS: machineryTable (Section 10.6)
// Builds dynamic machinery columns
// =========================
var machineryCount = parseInt(inputMap["machinery_count"] || "0");

var machineryTableRegex = /<!--\s*#machineryTable\s*-->([\s\S]*?)<!--\s*\/machineryTable\s*-->/;
var machineryTableMatch = machineryTableRegex.exec(html);

if (machineryTableMatch) {
    var machBlock = machineryTableMatch[1];

    // Header row
    var machHeaderCells = "";
    for (var i = 1; i <= machineryCount; i++) {
        machHeaderCells += "<th>" + (inputMap["machineryHeaderLabel_" + i] || ("Machinery " + i)) + "</th>";
    }
    machBlock = machBlock.replace(
        /<!--\s*#machineryHeader\s*-->[\s\S]*?<!--\s*\/machineryHeader\s*-->/,
        machHeaderCells
    );

    // Data rows
    var machFieldBlocks = [
        { block: "machType",             key: "machType" },
        { block: "machModelNo",          key: "machModelNo" },
        { block: "machYearOfManufacture",key: "machYearOfManufacture" },
        { block: "machCountryOfOrigin",  key: "machCountryOfOrigin" },
        { block: "machSerialNo",         key: "machSerialNo" },
        { block: "machMachineValue",     key: "machMachineValue" },
        { block: "machMarketValue",      key: "machMarketValue" },
        { block: "machForcedSaleValue",  key: "machForcedSaleValue" },
        { block: "machStandardLTV",      key: "machStandardLTV" },
        { block: "machProposedLTV",      key: "machProposedLTV" },
        { block: "machValuerName",       key: "machValuerName" },
        { block: "machValuationDate",    key: "machValuationDate" }
    ];

    for (var f = 0; f < machFieldBlocks.length; f++) {
        var mfb = machFieldBlocks[f];
        var mCells = "";
        for (var i = 1; i <= machineryCount; i++) {
            mCells += "<td>" + (inputMap[mfb.key + "_" + i] || "") + "</td>";
        }
        var mBlockRegex = new RegExp("<!--\\s*#" + mfb.block + "\\s*-->[\\s\\S]*?<!--\\s*\\/" + mfb.block + "\\s*-->");
        machBlock = machBlock.replace(mBlockRegex, mCells);
    }

    html = html.replace(machineryTableMatch[0], machBlock);
}

// =========================
// PRE-PROCESS: insuranceTable (Section 10.7)
// Builds dynamic insurance columns
// =========================
var insuranceCount = parseInt(inputMap["insurance_count"] || "0");

var insuranceTableRegex = /<!--\s*#insuranceTable\s*-->([\s\S]*?)<!--\s*\/insuranceTable\s*-->/;
var insuranceTableMatch = insuranceTableRegex.exec(html);

if (insuranceTableMatch) {
    var insBlock = insuranceTableMatch[1];

    // Header row
    var insHeaderCells = "";
    for (var i = 1; i <= insuranceCount; i++) {
        insHeaderCells += "<th>" + (inputMap["insuranceHeaderLabel_" + i] || ("Policy " + i)) + "</th>";
    }
    insBlock = insBlock.replace(
        /<!--\s*#insuranceHeader\s*-->[\s\S]*?<!--\s*\/insuranceHeader\s*-->/,
        insHeaderCells
    );

    // Data rows
    var insFieldBlocks = [
        { block: "insPolicyHolder",      key: "insPolicyHolder" },
        { block: "insCompanyName",       key: "insCompanyName" },
        { block: "insPolicyNo",          key: "insPolicyNo" },
        { block: "insPolicyDate",        key: "insPolicyDate" },
        { block: "insPolicyExpireDate",  key: "insPolicyExpireDate" },
        { block: "insPremiumValue",      key: "insPremiumValue" },
        { block: "insRemainingPremium",  key: "insRemainingPremium" },
        { block: "insArrearsPremium",    key: "insArrearsPremium" },
        { block: "insPremiumFreq",       key: "insPremiumFreq" },
        { block: "insSurrenderValue",    key: "insSurrenderValue" }
    ];

    for (var f = 0; f < insFieldBlocks.length; f++) {
        var ifb = insFieldBlocks[f];
        var iCells = "";
        for (var i = 1; i <= insuranceCount; i++) {
            iCells += "<td>" + (inputMap[ifb.key + "_" + i] || "") + "</td>";
        }
        var iBlockRegex = new RegExp("<!--\\s*#" + ifb.block + "\\s*-->[\\s\\S]*?<!--\\s*\\/" + ifb.block + "\\s*-->");
        insBlock = insBlock.replace(iBlockRegex, iCells);
    }

    html = html.replace(insuranceTableMatch[0], insBlock);
}

// =========================
// PRE-PROCESS: leaseTable (Section 10.8)
// Builds dynamic lease columns
// =========================
var leaseCount = parseInt(inputMap["lease_count"] || "0");

var leaseTableRegex = /<!--\s*#leaseTable\s*-->([\s\S]*?)<!--\s*\/leaseTable\s*-->/;
var leaseTableMatch = leaseTableRegex.exec(html);

if (leaseTableMatch) {
    var leaseBlock = leaseTableMatch[1];

    // Header row
    var leaseHeaderCells = "";
    for (var i = 1; i <= leaseCount; i++) {
        leaseHeaderCells += "<th>" + (inputMap["leaseHeaderLabel_" + i] || ("Lease " + i)) + "</th>";
    }
    leaseBlock = leaseBlock.replace(
        /<!--\s*#leaseHeader\s*-->[\s\S]*?<!--\s*\/leaseHeader\s*-->/,
        leaseHeaderCells
    );

    // Data rows
    var leaseFieldBlocks = [
        { block: "leaseType",           key: "leaseType" },
        { block: "leaseAgreementNo",    key: "leaseAgreementNo" },
        { block: "leaseAgreementDate",  key: "leaseAgreementDate" },
        { block: "leaseAgreementValue", key: "leaseAgreementValue" },
        { block: "leaseName",           key: "leaseName" },
        { block: "leaseLessorName",     key: "leaseLessorName" },
        { block: "leasePeriodFrom",     key: "leasePeriodFrom" },
        { block: "leasePeriodTo",       key: "leasePeriodTo" },
        { block: "leaseRentalAmount",   key: "leaseRentalAmount" }
    ];

    for (var f = 0; f < leaseFieldBlocks.length; f++) {
        var lfb = leaseFieldBlocks[f];
        var lCells = "";
        for (var i = 1; i <= leaseCount; i++) {
            lCells += "<td>" + (inputMap[lfb.key + "_" + i] || "") + "</td>";
        }
        var lBlockRegex = new RegExp("<!--\\s*#" + lfb.block + "\\s*-->[\\s\\S]*?<!--\\s*\\/" + lfb.block + "\\s*-->");
        leaseBlock = leaseBlock.replace(lBlockRegex, lCells);
    }

    html = html.replace(leaseTableMatch[0], leaseBlock);
}

// =========================
// Generic repeating row blocks
// Skips all column-expanding tables already handled above
// =========================
var skipBlocks = [
    "applicants", "employment", "cribTable",
    "guarantorTable", "propertyTable", "vehicleTable",
    "machineryTable", "insuranceTable", "leaseTable"
];

var tableBlockRegex = /<!--\s*#(\w+)\s*-->([\s\S]*?)<!--\s*\/\1\s*-->/g;
var tableMatch;
while ((tableMatch = tableBlockRegex.exec(html)) !== null) {
    var tableName = tableMatch[1];

    // Skip already-processed column-expanding blocks
    var skip = false;
    for (var s = 0; s < skipBlocks.length; s++) {
        if (skipBlocks[s] === tableName) { skip = true; break; }
    }
    if (skip) continue;

    var rowTemplate = tableMatch[2];

    var rowCount = 0;
    for (var t = 0; t < tw.local.inputData.listLength; t++) {
        if (tw.local.inputData[t].name === tableName + "_count") {
            rowCount = parseInt(tw.local.inputData[t].value);
            break;
        }
    }

    var colRegex = /{{\s*([^}]+?)\s*}}/g;
    var colMatch;
    var columns = [];
    while ((colMatch = colRegex.exec(rowTemplate)) !== null) {
        columns.push(colMatch[1].trim());
    }

    var generatedRows = "";
    for (var r = 1; r <= rowCount; r++) {
        var row = rowTemplate;
        for (var c = 0; c < columns.length; c++) {
            var colName = columns[c];
            var colValue = "";
            for (var j = 0; j < tw.local.inputData.listLength; j++) {
                if (tw.local.inputData[j].name === colName + "_" + r) {
                    colValue = String(tw.local.inputData[j].value);
                    break;
                }
            }
            row = row.replace("{{" + colName + "}}", colValue);
        }
        generatedRows += row;
    }

    html = html.replace(tableMatch[0], generatedRows);
    tableBlockRegex.lastIndex = 0;
}

// Update html after all block processing
tw.local.htmlTemplate = html;

// =========================
// Scan remaining {{placeholders}} and build fieldsMap
// =========================
var placeholderRegex = /{{\s*([^}]+?)\s*}}/g;
var placeholderMatch = placeholderRegex.exec(html);
while (placeholderMatch !== null) {
    var fieldName = placeholderMatch[1].trim();
    if (!fieldsMap[fieldName]) {
        var fieldValue = "";

        for (var i = 0; i < tw.local.inputData.listLength; i++) {
            if (tw.local.inputData[i].name === fieldName) {
                fieldValue = String(tw.local.inputData[i].value);
                break;
            }
        }
        if (fieldValue === "") {
            for (var i = 0; i < tw.local.inputData.listLength; i++) {
                if (tw.local.inputData[i].name === fieldName + "_1") {
                    fieldValue = String(tw.local.inputData[i].value);
                    break;
                }
            }
        }

        fieldsMap[fieldName] = {
            name: fieldName,
            value: fieldValue,
            TempType: "string",
            isList: false,
            visibility: true
        };
    }
    placeholderMatch = placeholderRegex.exec(html);
}

var fieldsArray = [];
for (var key in fieldsMap) {
    if (fieldsMap.hasOwnProperty(key)) fieldsArray.push(fieldsMap[key]);
}

tw.local.jsonString = JSON.stringify({
    templateName: tw.local.templateName,
    fields: fieldsArray
});