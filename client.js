const resolveUser = async () => {
    const canvasFingerprint = await getCanvasFingerPrint();
    const fontFingerprint = getFontFingerprint();
    const browserFingerprint = getBrowserFingerprint();
    const screenFingerprint = getScreenFingerprint();
    const osFingerprint = getOsFingerprint();

    console.log(`Canvas Fingerprint: ${canvasFingerprint}`);
    console.log(`Font Fingerprint: ${fontFingerprint}`);
    console.log(`Browser Fingerprint: ${browserFingerprint}`);
    console.log(`Screen Fingerprint: ${screenFingerprint}`);
    console.log(`OS Fingerprint: ${osFingerprint}`);

    const message = canvasFingerprint + fontFingerprint + browserFingerprint + screenFingerprint + osFingerprint;

    const hash = await digestMessage(message);

    const res = await fetch(`http://localhost:3000/resolve-user?hash=${hash}`, {mode: 'cors'})
    .then(response => response.text())
    .catch(error => console.error('Error:', error));

    console.log(res);
    if (res === "true") {
        console.log("User exists in the database.")
        document.getElementById("feedback").innerText = "User exists in the database.";
    } else if (res=== "false") {
        console.log("New user.")
        document.getElementById("feedback").innerText = "New user.";
    } else {
        console.log("Unexpected response from server.")
        document.getElementById("feedback").innerText = "Unexpected response from server.";
    }
}

async function digestMessage(message) {
  const msgUint8 = new TextEncoder().encode(message); // encode as (utf-8) Uint8Array
  const hashBuffer = await window.crypto.subtle.digest("SHA-256", msgUint8); // hash the message
  // Convert ArrayBuffer to hex string.
  return new Uint8Array(hashBuffer).toString();
}

const getCanvasFingerPrint = async () => {
    var canvas = document.createElement('canvas');
    var ctx = canvas.getContext('2d');
    var txt = 'CANVAS_FINGERPRINT';
    ctx.textBaseline = "alphabetic";
    ctx.fillRect(125,1,62,20);
    ctx.fillStyle = "rgba(102, 204, 0, 0.7)";
    ctx.fillText(txt, 4, 17);
    return canvas.toDataURL();
}

const getFontFingerprint = () => {
    const fontsToTest = [
          'Arial',
          'Times New Roman',
          'Courier New',
          'Georgia',
          'Verdana',
          'Tahoma',
          'Trebuchet MS',
          'Comic Sans MS',
          'Impact',
          'Segoe UI',
          'Calibri',
          'Cambria',
          'Lucida Console',
          'Candara',
          'Geneva',
          'Optima',
          'Garamond',
          'Palatino',
          'Bookman'
        ];

    let fingerprint = "";

    for (const font of fontsToTest) {
      fingerprint += getTextDimensions(font);
    }

    return fingerprint;
}

const getTextDimensions = (font) => {
    const h = document.getElementsByTagName("body")[0];
    const d = document.createElement("div");
    const s = document.createElement("span");

    d.appendChild(s);
    d.style.fontFamily = font;
    s.style.fontFamily = font;
    s.style.fontSize = "72px";
    s.innerHTML = "font_detection";
    h.appendChild(d);

    const textWidth = s.offsetWidth;
    const textHeight = s.offsetHeight;
    h.removeChild(d);

    return [textWidth, textHeight];
}

const getBrowserFingerprint = () => {
    return navigator.product + navigator.appCodeName + navigator.appName  + navigator.vendor;
}

const getScreenFingerprint = () => {
    return screen.height + screen.width + screen.colorDepth + screen.pixelDepth;
}

const getOsFingerprint = () => {
    return navigator.platform || "unknown_os";
}

await resolveUser();