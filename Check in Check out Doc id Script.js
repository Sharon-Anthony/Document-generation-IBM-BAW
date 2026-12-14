log.info("Doc List check");

tw.local.oldDocId = "";

for (var i = 0; i < tw.local.documents.listLength; i++) {
    if (tw.local.documents[i].name == tw.local.templateName + ".pdf") {
        tw.local.oldDocId = tw.local.documents[i].objectId;
        break;
    }
}

log.info("Old doc id: " + tw.local.oldDocId);