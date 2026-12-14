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

var map = {};
for (var i = 0; i < fields.length; i++) {
    map[fields[i].name] = fields[i].value;
}

var inputMap = {};
var disbursalCount = parseInt(meta.disbursalCount) || 0;

for (var i = 0; i < tw.local.inputData.listLength; i++) {
    inputMap[tw.local.inputData[i].name] = tw.local.inputData[i].value;

    if (tw.local.inputData[i].name === "disbursal_count") {
        disbursalCount = parseInt(tw.local.inputData[i].value) || disbursalCount;
    }
}

/* =========================
   FULL-PAGE BLOCK PROCESSOR
   Repeats the ENTIRE block content once per disbursal stage,
   with a page-break added before every repeat except the first.
========================= */

function processFullPageBlock(html, blockName, count, tokenMap) {
    var blockRegex = new RegExp(
        '<!--\\s*#' + escapeRegex(blockName) + '\\s*-->([\\s\\S]*?)<!--\\s*\\/' + escapeRegex(blockName) + '\\s*-->',
        'g'
    );

    return html.replace(blockRegex, function(fullMatch, blockContent) {
        if (count === 0) return "";

        var result = "";
        for (var g = 1; g <= count; g++) {
            var page = blockContent;

            for (var token in tokenMap) {
                if (tokenMap.hasOwnProperty(token)) {
                    var key = tokenMap[token] + "_" + g;
                    var val = inputMap[key] || "";
                    page = page.replace(new RegExp('{{\\s*' + escapeRegex(token) + '\\s*}}', 'g'), val);
                }
            }

            if (g > 1) {
                page = '<div style="page-break-before: always;"></div>' + page;
            }

            result += page;
        }
        return result;
    });
}

/* =========================
   DISBURSAL FULL-PAGE SECTION
   Repeats the receipt once per disbursal stage.
========================= */

html = processFullPageBlock(html, "disbursalSection", disbursalCount, {
    "disbursementAmount":        "disbursementAmount",
    "disbursementAmountInWords": "disbursementAmountInWords",
    "disbursalStageName":        "disbursalStageName",
    "disbursementDate":          "disbursementDate"
});

/* =========================
   PROCESS json.fields (simple, checkbox)
   Handles the constant fields: referenceNumber, branchName,
   ApprovedloanAmountInFigures, applicantsNameall, signatue
========================= */

for (var k = 0; k < fields.length; k++) {
    var field = fields[k];

    if (field.visibility === false) {
        html = html.replace(new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g'), '');
        continue;
    }

    if (!field.isList && field.TempType !== 'table' && field.TempType !== 'checkbox') {
        html = html.replace(new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g'), field.value);
    }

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

/* =========================
   FINAL FALLBACK
   Catches any remaining unsuffixed tokens (referenceNumber,
   branchName, etc.) that appear inside repeated pages too.
========================= */

html = html.replace(/{{\s*([^}]+?)\s*}}/g, function(match, key) {
    return map[key.trim()] !== undefined ? map[key.trim()] : "";
});

tw.local.htmlTemplate = html;