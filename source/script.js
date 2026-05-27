// References to field elements
var fromNumber = document.getElementById('fromNumber');
var toNumber = document.getElementById('toNumber');
var dialBtn = document.getElementById('dial');
var exotelResultsValue = document.getElementById('exotelResultsValue');

// References to values stored in the plug-in parameters
var apikey = getPluginParameter('apikey');  // API Key for Kaleyra
var accountSid = getPluginParameter('accountSid');  // SID for Kaleyra
var pfromNumber = getPluginParameter('fromNumber');  // Surveyor's Number
var ptoNumber = getPluginParameter('toNumber');  // Respondent's Number
var bridge = getPluginParameter('bridge');  // Bridge number if available
var retryCount = getPluginParameter('retryCount');  // Number of retries
var dlrurl = getPluginParameter('dlrurl');  // Optional DLR (Delivery Report) URL

fromNumber.innerHTML = pfromNumber;
toNumber.innerHTML = ptoNumber;

dialBtn.onclick = function () {
    initiateCall();
}

function makeHttpObject() {
    try { return new XMLHttpRequest(); }
    catch (error) { }
    try { return new ActiveXObject("Msxml2.XMLHTTP"); }
    catch (error) { }
    try { return new ActiveXObject("Microsoft.XMLHTTP"); }
    catch (error) { }
    throw new Error("Could not create HTTP request object.");
}

function initiateCall() {
    // Disable the button and change style to indicate processing
    dialBtn.disabled = true;
    dialBtn.style.backgroundColor = '#d3d3d3';  // Set gray color
    dialBtn.style.cursor = 'not-allowed';      // Change cursor to show it's unclickable

    var request = makeHttpObject();
    var sresponse;

    // Validate numbers
    if (!isValidNumber(pfromNumber)) {
        sresponse = "Error: FromNumber must be either 10 digits or 12 digits starting with '91'.";
        exotelResultsValue.value = sresponse;
        setAnswer(sresponse);
        resetButtonStyle();
        return;
    }

    if (!isValidNumber(ptoNumber)) {
        sresponse = "Error: ToNumber must be either 10 digits or 12 digits starting with '91'.";
        exotelResultsValue.value = sresponse;
        setAnswer(sresponse);
        resetButtonStyle();
        return;
    }

    // Normalize numbers based on the new logic
    let finalFromNumber = normalizeNumber(pfromNumber);
    let finalToNumber = normalizeNumber(ptoNumber);

    request.onreadystatechange = function () {
        if (request.readyState === 4) {
            sresponse = request.responseText;
            exotelResultsValue.value = sresponse;
            setAnswer(sresponse);
            resetButtonStyle();
        }
    };

    // Construct Kaleyra API URL and parameters
    var urlstring = "https://api.kaleyra.io/v1/" + accountSid + "/voice/click-to-call";
    var params = "from=" + finalFromNumber + "&to=" + finalToNumber + "&prefix=91";

    // Add optional parameters if provided
    if (bridge) params += "&bridge=" + bridge; //(check if bridge is mandatory)
    if (retryCount) params += "&retry=" + retryCount;
    if (dlrurl) params += "&dlrurl=" + encodeURIComponent(dlrurl);

    // Configure and send the POST request to Kaleyra's API
    request.open('POST', urlstring, true);
    request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    request.setRequestHeader("api-key", apikey);  // Set Kaleyra API Key in the request header
    request.withCredentials = true;
    request.send(params);  // Send the request with parameters
}

// Helper function to validate numbers
function isValidNumber(number) {
    if (number.length === 10) {
        return true;
    } else if (number.length === 12 && number.startsWith("91")) {
        return true;
    }
    return false;
}

// Helper function to normalize numbers
function normalizeNumber(number) {
    if (number.length === 12 && number.startsWith("91")) {
        return number.substring(2); // Remove '91' prefix
    }
    return number; // Return the number as is if it's 10 digits
}

// Helper function to reset button styles
function resetButtonStyle() {
    dialBtn.disabled = false;
    dialBtn.style.backgroundColor = '';  // Reset to default color
    dialBtn.style.cursor = '';           // Reset cursor style
}
