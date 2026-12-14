var html   = tw.local.htmlTemplate;
var json   = JSON.parse(tw.local.jsonString);
var fields = json.fields;
var meta   = json.meta || {};

/* =========================
   HELPERS
========================= */

function escapeRegex(str) {
    str = (typeof str === 'string') ? str : JSON.stringify(str);
    return str.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
}

/* =========================
   BUILD MAPS
========================= */

// fields map from jsonString
var map = {};
for (var i = 0; i < fields.length; i++) {
    map[fields[i].name] = fields[i].value;
}

// inputData map
var inputMap        = {};
var coApplicantCount = parseInt(meta.coApplicantCount) || 0;
var guarantorCount   = parseInt(meta.guarantorCount)   || 0;
var signatureCount   = parseInt(meta.signatureCount)   || 0;

for (var i = 0; i < tw.local.inputData.listLength; i++) {
    inputMap[tw.local.inputData[i].name] = tw.local.inputData[i].value;

    if (tw.local.inputData[i].name === "coApplicant_count") {
        coApplicantCount = parseInt(tw.local.inputData[i].value) || coApplicantCount;
    }
    if (tw.local.inputData[i].name === "guarantor_count") {
        guarantorCount = parseInt(tw.local.inputData[i].value) || guarantorCount;
    }
    if (tw.local.inputData[i].name === "applicantSignature_count") {
        signatureCount = parseInt(tw.local.inputData[i].value) || signatureCount;
    }
}

/* =========================
   GENERIC BLOCK PROCESSOR
   Handles any <!-- #blockName --> ... <!-- /blockName --> block.
   For each co-applicant index (2..coApplicantCount+1),
   replaces indexToken and all valueTokens, then concatenates.
========================= */

function processCoApplicantBlock(html, blockName, indexToken, tokenMap) {
    var blockRegex = new RegExp(
        '<!--\\s*#' + escapeRegex(blockName) + '\\s*-->([\\s\\S]*?)<!--\\s*\\/' + escapeRegex(blockName) + '\\s*-->',
        'g'
    );

    return html.replace(blockRegex, function(fullMatch, blockContent) {
        var result = "";
        for (var j = 2; j <= coApplicantCount + 1; j++) {
            var line = blockContent;
            // Replace index token
            line = line.replace(new RegExp('{{\\s*' + escapeRegex(indexToken) + '\\s*}}', 'g'), String(j));
            // Replace each value token
            for (var token in tokenMap) {
                if (tokenMap.hasOwnProperty(token)) {
                    var key = tokenMap[token] + "_" + j; // e.g. fullNameX_2
                    var val = inputMap[key] || "";
                    line = line.replace(new RegExp('{{\\s*' + escapeRegex(token) + '\\s*}}', 'g'), val);
                }
            }
            result += line;
        }
        return result;
    });
}

/* =========================
   NEW: FULL-PAGE BLOCK PROCESSOR (for FC template)
   Handles a block like <!-- #guarantorSection --> ... <!-- /guarantorSection -->
   where the ENTIRE block content repeats once per guarantor (full page each),
   with a page-break added before every repeat except the first.
========================= */

function processGuarantorPageBlock(html, blockName, count, tokenMap) {
    var blockRegex = new RegExp(
        '<!--\\s*#' + escapeRegex(blockName) + '\\s*-->([\\s\\S]*?)<!--\\s*\\/' + escapeRegex(blockName) + '\\s*-->',
        'g'
    );

    return html.replace(blockRegex, function(fullMatch, blockContent) {
        if (count === 0) return ""; // no guarantors — remove block

        var result = "";
        for (var g = 1; g <= count; g++) {
            var page = blockContent;

            // Replace each value token with its _g suffixed value
            for (var token in tokenMap) {
                if (tokenMap.hasOwnProperty(token)) {
                    var key = tokenMap[token] + "_" + g;
                    var val = inputMap[key] || "";
                    page = page.replace(new RegExp('{{\\s*' + escapeRegex(token) + '\\s*}}', 'g'), val);
                }
            }

            // Add page-break before every page except the first
            if (g > 1) {
                page = '<div style="page-break-before: always;"></div>' + page;
            }

            result += page;
        }
        return result;
    });
}

/* =========================
   CO-APPLICANT BLOCKS
   Each field group has its own comment block in this template
========================= */

// Full Name block
html = processCoApplicantBlock(html, "coApplicant", "coApplicantIndex", {
    "fullNameX": "fullNameX"
});

// Address block
html = processCoApplicantBlock(html, "coApplicantAddress", "coApplicantAddressIndex", {
    "addressX": "addressX"
});

// NIC block
html = processCoApplicantBlock(html, "coApplicantNIC", "coApplicantNICIndex", {
    "NICX": "NICX"
});

// Age block
html = processCoApplicantBlock(html, "coApplicantAge", "coApplicantAgeIndex", {
    "ageX": "ageX"
});

// Occupation block
html = processCoApplicantBlock(html, "coApplicantOccupation", "coApplicantOccupationIndex", {
    "occupationX": "occupationX"
});

// Income block
html = processCoApplicantBlock(html, "coApplicantIncome", "coApplicantIncomeIndex", {
    "incomeX": "incomeX"
});

/* =========================
   GUARANTOR BLOCK (small snippet - used by other templates like the
   Individual/Joint Loan Application template's "Security Offered" row)
========================= */

var guarantorBlockRegex = /<!--\s*#guarantor\s*-->([\s\S]*?)<!--\s*\/guarantor\s*-->/g;

html = html.replace(guarantorBlockRegex, function(fullMatch, blockContent) {
    if (guarantorCount === 0) return ""; // no guarantors — remove block

    var result = "";
    for (var g = 1; g <= guarantorCount; g++) {
        var line = blockContent;
        line = line.replace(/{{\s*guarantorIndex\s*}}/g,   String(g));
        line = line.replace(/{{\s*guarantorNameX\s*}}/g,   inputMap["guarantorNameX_" + g] || "");
        line = line.replace(/{{\s*guarantorNICX\s*}}/g,    inputMap["guarantorNICX_"  + g] || "");
        result += line;
    }
    return result;
});

/* =========================
   NEW: GUARANTOR FULL-PAGE SECTION (FC template)
   Repeats the ENTIRE page content once per guarantor.
========================= */

html = processGuarantorPageBlock(html, "guarantorSection", guarantorCount, {
    "nameOfTheGuarantor":            "nameOfTheGuarantor",
    "addressOfTheGuarantor":         "addressOfTheGuarantor",
    "nameOfTheGuarantorEmployer":    "nameOfTheGuarantorEmployer",
    "addressOfTheGuarantorEmployer": "addressOfTheGuarantorEmployer",
    "borrowerName":                  "borrowerName",
    "guarantorName":                 "guarantorName",
    "guarantorNIC":                  "guarantorNIC",
    "branchName":                    "branchName"
});

/* =========================
   APPLICANT SIGNATURE BLOCK
========================= */

var signatureBlockRegex = /<!--\s*#applicantSignature\s*-->([\s\S]*?)<!--\s*\/applicantSignature\s*-->/g;

html = html.replace(signatureBlockRegex, function(fullMatch, blockContent) {
    var result = "";
    for (var s = 1; s <= signatureCount; s++) {
        var line = blockContent;
        line = line.replace(/{{\s*signatureIndex\s*}}/g, String(s));
        result += line;
    }
    return result;
});

/* =========================
   PROCESS json.fields (simple, list, table, checkbox)
========================= */

function removeDivContainingValue(html, value) {
    if (!value) return html;
    var valStr = (typeof value === 'string') ? value : JSON.stringify(value);
    var regex  = new RegExp('<div[^>]*>[\\s\\S]*?' + escapeRegex(valStr) + '[\\s\\S]*?<\\/div>', 'gi');
    return html.replace(regex, '');
}

function removeTableContaining(html, name, value) {
    var regexPlaceholder = new RegExp('<table[\\s\\S]*?{{\\s*' + escapeRegex(name) + '\\s*}}[\\s\\S]*?<\\/table>', 'gi');
    html = html.replace(regexPlaceholder, '');
    if (value) {
        var valStr   = (typeof value === 'string') ? value : JSON.stringify(value);
        var regexVal = new RegExp('<table[\\s\\S]*?' + escapeRegex(valStr) + '[\\s\\S]*?<\\/table>', 'gi');
        html = html.replace(regexVal, '');
    }
    return html;
}

function buildTableFromTemplate(obj, tableTemplate) {
    var tableStart = tableTemplate.match(/<table[^>]*>/);
    var out = tableStart ? tableStart[0] : '<table>';
    out += '<thead><tr>';
    obj.headers.forEach(function(h) {
        out += '<th';
        if (h.rowspan) out += ' rowspan="' + h.rowspan + '"';
        if (h.colspan) out += ' colspan="' + h.colspan + '"';
        out += '>' + h.label + '</th>';
    });
    out += '</tr>';
    if (obj.subHeaders && obj.subHeaders.length > 0) {
        out += '<tr>';
        obj.subHeaders.forEach(function(sh) {
            var label = typeof sh === 'object' ? sh.label : sh;
            out += '<th>' + label + '</th>';
        });
        out += '</tr>';
    }
    out += '</thead><tbody>';
    obj.rows.forEach(function(row) {
        out += '<tr>';
        row.forEach(function(cell) { out += '<td>' + cell + '</td>'; });
        out += '</tr>';
    });
    out += '</tbody></table>';
    return out;
}

for (var k = 0; k < fields.length; k++) {
    var field = fields[k];

    if (field.visibility === false) {
        if (field.TempType === 'table' && field.isList) {
            html = removeTableContaining(html, field.name, field.value);
        } else {
            html = html.replace(new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g'), '');
        }
        continue;
    }

    // simple string
    if (!field.isList && field.TempType !== 'table' && field.TempType !== 'checkbox') {
        html = html.replace(new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g'), field.value);
    }

    // list
    if (field.isList && field.TempType === 'string') {
        var listHtml = '';
        for (var a = 0; a < field.value.length; a++) listHtml += '<li>' + field.value[a] + '</li>';
        html = html.replace(new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g'), listHtml);
    }

    // table
    if (field.isList && field.TempType === 'table') {
        var tableRegex = new RegExp('(<table[^>]*>\\s*){{\\s*' + escapeRegex(field.name) + '\\s*}}(\\s*<\\/table>)', 'i');
        var tableMatch = html.match(tableRegex);
        var tableHtml  = buildTableFromTemplate(field.value, tableMatch ? tableMatch[1] + tableMatch[2] : '<table>');
        html = html.replace(new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g'), tableHtml);
    }

    // checkbox
    if (field.TempType === 'checkbox') {
        var cbRegex = new RegExp('(<input[^>]*id=["\']' + escapeRegex(field.name) + '["\'][^>]*type=["\']checkbox["\'][^>]*)(>)', 'i');
        if (field.isSelect === true) {
            html = html.replace(cbRegex, function(match, p1, p2) {
                if (/checked/i.test(match)) return match;
                return p1 + ' checked="checked"' + p2;
            });
        } else {
            html = html.replace(
                new RegExp('(<input[^>]*id=["\']' + escapeRegex(field.name) + '["\'][^>]*?)\\s*checked(=["\']?checked["\']?)?', 'i'),
                '$1'
            );
        }
    }
}


 
var applicantsNameCount = parseInt(inputMap["applicantsName_count"]) || 1;
var applicantsNICCount  = parseInt(inputMap["applicantsNIC_count"])  || 1;
 
// Also read from meta if passed via jsonString
if (meta.applicantsNameCount) applicantsNameCount = parseInt(meta.applicantsNameCount) || applicantsNameCount;
if (meta.applicantsNICCount)  applicantsNICCount  = parseInt(meta.applicantsNICCount)  || applicantsNICCount;
 
// Applicants Name block
var applicantsNameBlockRegex = /<!--\s*#applicantsName\s*-->([\s\S]*?)<!--\s*\/applicantsName\s*-->/g;
 
html = html.replace(applicantsNameBlockRegex, function(fullMatch, blockContent) {
    var result = "";
    for (var n = 1; n <= applicantsNameCount; n++) {
        var line = blockContent;
        line = line.replace(/{{\s*applicantsNameIndex\s*}}/g, String(n));
        line = line.replace(/{{\s*applicantsNameX\s*}}/g,     inputMap["applicantsNameX_" + n] || "");
        result += line;
    }
    return result;
});
 
// Applicants NIC block
var applicantsNICBlockRegex = /<!--\s*#applicantsNIC\s*-->([\s\S]*?)<!--\s*\/applicantsNIC\s*-->/g;
 
html = html.replace(applicantsNICBlockRegex, function(fullMatch, blockContent) {
    var result = "";
    for (var n = 1; n <= applicantsNICCount; n++) {
        var line = blockContent;
        line = line.replace(/{{\s*applicantsNICIndex\s*}}/g, String(n));
        line = line.replace(/{{\s*applicantsNICX\s*}}/g,     inputMap["applicantsNICX_" + n] || "");
        result += line;
    }
    return result;
});

/* =========================
   FINAL FALLBACK
========================= */

html = html.replace(/{{\s*([^}]+?)\s*}}/g, function(match, key) {
    return map[key.trim()] !== undefined ? map[key.trim()] : "";
});

tw.local.htmlTemplate = html;