var html = tw.local.htmlTemplate;
var fieldsMap = {};
var autoIdCounter = 1;

if (!tw.local.inputData) {
    tw.local.inputData = new tw.object.listOf.NameValuePair();
}

/* =========================
   BUILD inputData LOOKUP MAP
========================= */

var inputMap = {};

for (var i = 0; i < tw.local.inputData.listLength; i++) {
    inputMap[tw.local.inputData[i].name] = tw.local.inputData[i].value;
}

/* =========================
   AUTO-DISCOVER BLOCK TOKENS
   Scan all <!-- #blockName --> blocks in the HTML.
   Collect every {{token}} inside each block as dynamic
   (to be skipped in simple placeholder detection).
   Also read blockName_count from inputMap.
========================= */

var dynamicTokens = {};
var blockMeta     = {}; // blockName -> count

var blockScanRegex = /<!--\s*#(\w+)\s*-->([\s\S]*?)<!--\s*\/\1\s*-->/g;
var blockScanMatch = blockScanRegex.exec(html);

while (blockScanMatch !== null) {
    var blockName    = blockScanMatch[1];
    var blockContent = blockScanMatch[2];

    // Read count from inputMap: blockName_count
    var countKey = blockName + "_count";
    var countVal = parseInt(inputMap[countKey]) || 0;
    blockMeta[blockName] = countVal;

    // Collect all {{tokens}} inside this block as dynamic
    var innerRegex = /{{\s*([^}]+?)\s*}}/g;
    var innerMatch = innerRegex.exec(blockContent);
    while (innerMatch !== null) {
        dynamicTokens[innerMatch[1].trim()] = true;
        innerMatch = innerRegex.exec(blockContent);
    }

    blockScanMatch = blockScanRegex.exec(html);
}

/* =========================
   DETECT CHECKBOXES
========================= */

var checkboxRegex = /<input[^>]*type=["']checkbox["'][^>]*>/gi;
var match;
while ((match = checkboxRegex.exec(html)) !== null) {
    var inputTag   = match[0];
    var idMatch    = inputTag.match(/id\s*=\s*["']([^"']+)["']/i);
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
   DETECT {{placeholders}}
   Skip any token found inside a block (auto-discovered above)
========================= */

var placeholderRegex = /{{\s*([^}]+?)\s*}}/g;
var placeholderMatch = placeholderRegex.exec(html);

while (placeholderMatch !== null) {
    var fieldName = placeholderMatch[1].trim();

    if (!dynamicTokens[fieldName] && !fieldsMap[fieldName]) {

        var fieldValue = "";

        // Exact match in inputData
        for (var j = 0; j < tw.local.inputData.listLength; j++) {
            if (tw.local.inputData[j].name === fieldName) {
                fieldValue = String(tw.local.inputData[j].value);
                break;
            }
        }

        // Fallback: try fieldName + "_1" (first indexed entry)
        if (fieldValue === "") {
            for (var j = 0; j < tw.local.inputData.listLength; j++) {
                if (tw.local.inputData[j].name === fieldName + "_1") {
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
var fieldsIndex = 0;
for (var key in fieldsMap) {
    if (fieldsMap.hasOwnProperty(key)) {
        fieldsArray[fieldsIndex] = fieldsMap[key];
        fieldsIndex++;
    }
}

tw.local.jsonString = JSON.stringify({
    templateName: tw.local.templateName,
    fields:       fieldsArray,
    meta:         blockMeta
});

/* =========================
   DEBUG
========================= */

tw.local.debugString = "";
for (var i = 0; i < tw.local.inputData.listLength; i++) {
    tw.local.debugString += tw.local.inputData[i].name + "=" + tw.local.inputData[i].value + " | ";
}
tw.local.debugJson = tw.local.jsonString;