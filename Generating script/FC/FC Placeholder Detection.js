var html = tw.local.htmlTemplate;
var fieldsMap = {};
var autoIdCounter = 1;
if (!tw.local.inputData) {
    tw.local.inputData = new tw.object.listOf.NameValuePair();
}

/* =========================
   DETECT CHECKBOXES
========================= */

var checkboxRegex = /<input[^>]*type=["']checkbox["'][^>]*>/gi;
var match;
while ((match = checkboxRegex.exec(html)) !== null) {
    var inputTag  = match[0];
    var idMatch   = inputTag.match(/id\s*=\s*["']([^"']+)["']/i);
    var checkboxId = idMatch ? idMatch[1] : "checkbox_" + autoIdCounter++;
    var isChecked  = /checked(\s*=\s*["']?checked["']?)?/i.test(inputTag);
    if (!fieldsMap[checkboxId]) {
        fieldsMap[checkboxId] = {
            name: checkboxId, value: isChecked,
            isSelect: true, TempType: "checkbox", isList: false, visibility: true
        };
    }
}

/* =========================
   BUILD inputData LOOKUP MAP
========================= */

var inputMap = {};
var coApplicantCount    = 0;
var guarantorCount      = 0;
var signatureCount      = 0;

for (var i = 0; i < tw.local.inputData.listLength; i++) {
    inputMap[tw.local.inputData[i].name] = tw.local.inputData[i].value;

    if (tw.local.inputData[i].name === "coApplicant_count") {
        coApplicantCount = parseInt(tw.local.inputData[i].value) || 0;
    }
    if (tw.local.inputData[i].name === "guarantor_count") {
        guarantorCount = parseInt(tw.local.inputData[i].value) || 0;
    }
    if (tw.local.inputData[i].name === "applicantSignature_count") {
        signatureCount = parseInt(tw.local.inputData[i].value) || 0;
    }
}

/* =========================
   DETECT {{placeholders}}
   Skip block-internal tokens that are handled dynamically:
   coApplicantIndex, fullNameX, addressX, NICX, ageX,
   occupationX, incomeX, guarantorIndex, guarantorNameX,
   guarantorNICX, signatureIndex
========================= */

var dynamicTokens = {
    "coApplicantIndex":         true,
    "fullNameX":                true,
    "addressX":                 true,
    "NICX":                     true,
    "ageX":                     true,
    "occupationX":              true,
    "incomeX":                  true,
    "coApplicantAddressIndex":  true,
    "coApplicantNICIndex":      true,
    "coApplicantAgeIndex":      true,
    "coApplicantOccupationIndex": true,
    "coApplicantIncomeIndex":   true,
    "guarantorIndex":           true,
    "guarantorNameX":           true,
    "guarantorNICX":            true,
    "signatureIndex":           true
};

var placeholderRegex = /{{\s*([^}]+?)\s*}}/g;
var placeholderMatch = placeholderRegex.exec(html);

while (placeholderMatch !== null) {
    var fieldName = placeholderMatch[1].trim();

    // Skip dynamic block tokens
    if (!dynamicTokens[fieldName] && !fieldsMap[fieldName]) {

        var fieldValue = "";

        // Exact match in inputData
        for (var j = 0; j < tw.local.inputData.listLength; j++) {
            if (tw.local.inputData[j].name === fieldName) {
                fieldValue = String(tw.local.inputData[j].value);
                break;
            }
        }

        // Fallback: try fieldName + "_2" (first co-applicant)
        if (fieldValue === "") {
            for (var j = 0; j < tw.local.inputData.listLength; j++) {
                if (tw.local.inputData[j].name === fieldName + "_2") {
                    fieldValue = String(tw.local.inputData[j].value);
                    break;
                }
            }
        }

        fieldsMap[fieldName] = {
            name: fieldName, value: fieldValue,
            TempType: "string", isList: false, visibility: true
        };
    }

    placeholderMatch = placeholderRegex.exec(html);
}

/* =========================
   BUILD ARRAY & JSON
========================= */

var fieldsArray = [];
for (var key in fieldsMap) {
    if (fieldsMap.hasOwnProperty(key)) fieldsArray.push(fieldsMap[key]);
}

tw.local.jsonString = JSON.stringify({
    templateName: tw.local.templateName,
    fields:       fieldsArray,
    meta: {
        coApplicantCount: coApplicantCount,
        guarantorCount:   guarantorCount,
        signatureCount:   signatureCount
    }
});

/* =========================
   DEBUG
========================= */

tw.local.debugString = "";
for (var i = 0; i < tw.local.inputData.listLength; i++) {
    tw.local.debugString += tw.local.inputData[i].name + "=" + tw.local.inputData[i].value + " | ";
}
tw.local.debugJson = tw.local.jsonString;