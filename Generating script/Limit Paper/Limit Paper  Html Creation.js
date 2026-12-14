var html = tw.local.htmlTemplate;
var json = JSON.parse(tw.local.jsonString);
var fields = json.fields;

function escapeRegex(str) {
    str = (typeof str === 'string') ? str : JSON.stringify(str);
    return str.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
}

var map = {};
for (var i = 0; i < fields.length; i++) {
    map[fields[i].name] = fields[i].value;
}

for (var k = 0; k < fields.length; k++) {
    var field = fields[k];

    if (field.visibility === false) {
        var regexHide = new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g');
        html = html.replace(regexHide, '');
        continue;
    }

    if (!field.isList && field.TempType !== 'table' && field.TempType !== 'checkbox') {
        var regexSimple = new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g');
        html = html.replace(regexSimple, field.value);
    }

    if (field.isList && field.TempType === 'string') {
        var listHtml = '';
        for (var a = 0; a < field.value.length; a++) {
            listHtml += '<li>' + field.value[a] + '</li>';
        }
        var regexList = new RegExp('{{\\s*' + escapeRegex(field.name) + '\\s*}}', 'g');
        html = html.replace(regexList, listHtml);
    }

    if (field.TempType === 'checkbox') {
        var cbRegex = new RegExp('(<input[^>]*id=["\']' + escapeRegex(field.name) + '["\'][^>]*type=["\']checkbox["\'][^>]*)(>)', 'i');
        if (field.isSelect === true) {
            html = html.replace(cbRegex, function(m, p1, p2) {
                if (/checked/i.test(m)) return m;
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

// Final fallback
html = html.replace(/{{\s*([^}]+?)\s*}}/g, function(match, key) {
    return map[key.trim()] !== undefined ? map[key.trim()] : "";
});

tw.local.htmlTemplate = html;