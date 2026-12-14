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
for (var i = 0; i < tw.local.inputData.listLength; i++) {
    inputMap[tw.local.inputData[i].name] = tw.local.inputData[i].value;
}

/* =========================
   UNIVERSAL BLOCK PROCESSOR

   For each <!-- #blockName --> block found in html:
   1. Read count from meta (blockName_count)
   2. Detect all {{tokens}} inside the block
   3. For each iteration (1..count):
      - Replace {{tokenName}} with inputMap["tokenName_N"]
   4. Replace the entire block with the concatenated result

   Convention:
   - Tokens ending in "Index" are treated as the loop counter
   - All other tokens resolve from inputMap["token_N"]
========================= */

function processAllBlocks(html) {
    var blockRegex = /<!--\s*#(\w+)\s*-->([\s\S]*?)<!--\s*\/\1\s*-->/g;

    return html.replace(blockRegex, function(fullMatch, blockName, blockContent) {

        var count = parseInt(meta[blockName]) || 0;

        // If count is 0 remove the block entirely
        if (count === 0) return "";

        // Collect all {{tokens}} inside this block
        var tokens = [];
        var tokenSet = {};
        var innerRegex = /{{\s*([^}]+?)\s*}}/g;
        var innerMatch = innerRegex.exec(blockContent);
        while (innerMatch !== null) {
            var token = innerMatch[1].trim();
            if (!tokenSet[token]) {
                tokenSet[token] = true;
                tokens[tokens.length] = token;
            }
            innerMatch = innerRegex.exec(blockContent);
        }

        // Determine start index:
        // co-applicant blocks start at 2, all others start at 1
        var startIndex = (blockName === "coApplicant" ||
                          blockName.indexOf("coApplicant") === 0) ? 2 : 1;

        var result = "";
        for (var n = startIndex; n < startIndex + count; n++) {
            var line = blockContent;

            for (var t = 0; t < tokens.length; t++) {
                var token = tokens[t];
                var val   = "";

                // Tokens ending in "Index" = loop counter
                if (token.length >= 5 &&
                    token.substring(token.length - 5) === "Index") {
                    val = String(n);
                } else {
                    // Resolve from inputMap as token_N
                    val = inputMap[token + "_" + n] || "";
                }

                line = line.replace(
                    new RegExp('{{\\s*' + escapeRegex(token) + '\\s*}}', 'g'),
                    val
                );
            }

            result += line;
        }

        return result;
    });
}

html = processAllBlocks(html);

/* =========================
   PROCESS json.fields
   (simple string, list, table, checkbox)
========================= */

function removeTableContaining(html, name, value) {
    var regexPlaceholder = new RegExp(
        '<table[\\s\\S]*?{{\\s*' + escapeRegex(name) + '\\s*}}[\\s\\S]*?<\\/table>', 'gi');
    html = html.replace(regexPlaceholder, '');
    if (value) {
        var valStr   = (typeof value === 'string') ? value : JSON.stringify(value);
        var regexVal = new RegExp(
            '<table[\\s\\S]*?' + escapeRegex(valStr) + '[\\s\\S]*?<\\/table>', 'gi');
        html = html.replace(regexVal, '');
    }
    return html;
}

function buildTableFromTemplate(obj, tableTemplate) {
    var tableStart = tableTemplate.match(/<table[^>]*>/);
    var out = tableStart ? tableStart[0] : '<table>';
    out += '<thead><tr>';
    for (var h = 0; h < obj.headers.length; h++) {
        var hd = obj.headers[h];
        out += '<th';
        if (hd.rowspan) out += ' rowspan="' + hd.rowspan + '"';
        if (hd.colspan) out += ' colspan="' + hd.colspan + '"';
        out += '>' + hd.label + '</th>';
    }
    out += '</tr>';
    if (obj.subHeaders && obj.subHeaders.length > 0) {
        out += '<tr>';
        for (var s = 0; s < obj.subHeaders.length; s++) {
            var label = typeof obj.subHeaders[s] === 'object'
                ? obj.subHeaders[s].label : obj.subHeaders[s];
            out += '<th>' + label + '</th>';
        }
        out += '</tr>';
    }
    out += '</thead><tbody>';
    for (var r = 0; r < obj.rows.length; r++) {
        out += '<tr>';
        for (var c = 0; c < obj.rows[r].length; c++) {
            out += '<td>' + obj.rows[r][c] + '</td>';
        }
        out += '</tr>';
    }
    out += '</tbody></table>';
    return out;
}

for (var k = 0; k < fields.length; k++) {
    var field = fields[k];

    if (field.visibility === false) {
        if (field.TempType === 'table' && field.isList) {
            html = removeTableContaining(html, field.name, field.value);
        } else {
            html = html.replace(
                new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g'), '');
        }
        continue;
    }

    // simple string
    if (!field.isList && field.TempType !== 'table' && field.TempType !== 'checkbox') {
        html = html.replace(
            new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g'),
            field.value);
    }

    // list
    if (field.isList && field.TempType === 'string') {
        var listHtml = '';
        for (var a = 0; a < field.value.length; a++) {
            listHtml += '<li>' + field.value[a] + '</li>';
        }
        html = html.replace(
            new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g'), listHtml);
    }

    // table
    if (field.isList && field.TempType === 'table') {
        var tblRegex = new RegExp(
            '(<table[^>]*>\\s*){{\\s*' + escapeRegex(field.name) + '\\s*}}(\\s*<\\/table>)', 'i');
        var tblMatch = html.match(tblRegex);
        var tblHtml  = buildTableFromTemplate(
            field.value, tblMatch ? tblMatch[1] + tblMatch[2] : '<table>');
        html = html.replace(
            new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g'), tblHtml);
    }

    // checkbox
    if (field.TempType === 'checkbox') {
        var cbRegex = new RegExp(
            '(<input[^>]*id=["\']' + escapeRegex(field.name) +
            '["\'][^>]*type=["\']checkbox["\'][^>]*)(>)', 'i');
        if (field.isSelect === true) {
            html = html.replace(cbRegex, function(match, p1, p2) {
                if (/checked/i.test(match)) return match;
                return p1 + ' checked="checked"' + p2;
            });
        } else {
            html = html.replace(
                new RegExp('(<input[^>]*id=["\']' + escapeRegex(field.name) +
                '["\'][^>]*?)\\s*checked(=["\']?checked["\']?)?', 'i'), '$1');
        }
    }
}

/* =========================
   FINAL FALLBACK
   Clear any remaining unreplaced {{tokens}}
========================= */

html = html.replace(/{{\s*([^}]+?)\s*}}/g, function(match, key) {
    return map[key.trim()] !== undefined ? map[key.trim()] : "";
});

tw.local.htmlTemplate = html;