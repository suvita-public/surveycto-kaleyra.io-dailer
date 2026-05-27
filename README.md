# Kaleyra.io Dialer

> A SurveyCTO field plug-in that initiates Kaleyra.io click-to-call from within a SurveyCTO form, connecting the surveyor and respondent through a masked bridge call.

[![Download now](extras/download-button.png)](https://github.com/suvita-public/surveycto-kaleyra.io-dailer/raw/master/kaleyra.io-dailer.fieldplugin.zip)

![Kaleyra.io Dialer plug-in UI showing surveyor and respondent numbers with a Dial button](extras/Kaleyra.io-Call.png)

---

> **Wrong platform?** This plug-in is for [Kaleyra.io](https://kaleyra.io) accounts — the self-serve platform at `kaleyra.io`. If your Kaleyra account is managed through **Tata Communications** (dashboard at `voice.kaleyra.com`), this plug-in will not work for you. Use the [Tata Kaleyra Voice Dialer](https://github.com/suvita-public/tata-kaleyra-voice-dialer) instead.

---

## Description

This plug-in allows enumerators to place masked click-to-call calls directly from within a SurveyCTO form using [Kaleyra.io](https://kaleyra.io). When the enumerator taps **Dial**, Kaleyra calls the surveyor's number first and then bridges the call to the respondent — keeping both numbers private.

The plug-in supports the `text` field type and stores the raw API response in the field value for downstream use.

---

## Features

- Initiates click-to-call via Kaleyra.io's API directly from SurveyCTO Collect
- Calls the surveyor first, then bridges to the respondent — masks both numbers
- Validates Indian phone numbers (10-digit or 12-digit starting with 91)
- Supports optional bridge number, retry count, and DLR (delivery report) URL
- Disables the Dial button while the call is being initiated to prevent duplicate requests
- Stores the raw API response in the SurveyCTO field for auditing or debugging
- Works on SurveyCTO Collect (Mobile). **Does not work on web forms** due to browser CORS restrictions on direct API calls.

---

## How to use

Download [kaleyra.io-dailer.fieldplugin.zip](https://github.com/suvita-public/surveycto-kaleyra.io-dailer/raw/master/kaleyra.io-dailer.fieldplugin.zip) from this repository and attach it to your SurveyCTO form. Supply the correct parameters in the `appearance` column (see below).

Refer to the test form in [extras/test-form](https://github.com/suvita-public/surveycto-kaleyra.io-dailer/tree/master/extras/test-form) for a ready-to-upload example.

---

## Required Parameters

| Parameter | Description |
|---|---|
| `apikey` | Your Kaleyra.io API key. Found in your Kaleyra.io account settings. |
| `accountSid` | Your Kaleyra.io Account SID. Found alongside the API key. |
| `fromNumber` | The surveyor's phone number. Should be 10 digits or 12 digits starting with 91. Pull this from a preloaded field or a previous input. |
| `toNumber` | The respondent's phone number. Same format as `fromNumber`. |

---

## Optional Parameters

| Parameter | Description |
|---|---|
| `bridge` | A bridge number to route the call through, if required by your Kaleyra account setup. |
| `retryCount` | Number of times Kaleyra should retry the call if the first attempt fails. |
| `dlrurl` | A delivery report URL. Kaleyra will send a POST request to this URL with call status updates. |

---

## Example

```
custom-kaleyra-dialer(
  apikey='your-api-key',
  accountSid='your-account-sid',
  fromNumber=${surveyor_number},
  toNumber=${respondent_number}
)
```

---

## Kaleyra.io API Credentials

Log in to your [Kaleyra.io](https://kaleyra.io) account and go to **Settings -> API**. You need your **API Key** and **Account SID**.

> These credentials are passed as appearance parameters in the XLSForm. For production use, consider SurveyCTO server-managed parameters to avoid credentials appearing in the form file itself.

---

## Project Structure

```
kaleyra.io-dailer.fieldplugin.zip
|-- manifest.json       # Plug-in metadata: name, author, version, supported field types
|-- template.html       # UI layout: surveyor/respondent numbers and Dial button
|-- script.js           # Core logic: validates numbers, calls Kaleyra API, saves response
`-- style.css           # Styling for the plug-in container, button, and response textarea
```

To edit the plug-in, unzip the file, make your changes, and re-zip all four files (not the folder — the four files directly) into a new `.fieldplugin.zip`.

---

## Limitations

- **Mobile only.** Web forms block direct API calls due to browser CORS policy.
- **Indian phone numbers only.** The plug-in validates for 10-digit or 12-digit numbers starting with 91. Numbers in other formats will return a validation error.
- **Kaleyra.io only.** This plug-in uses the `api.kaleyra.io` endpoint. It will not work with Tata Communications Kaleyra (`voice.kaleyra.com`). See the [Tata Kaleyra Voice Dialer](https://github.com/suvita-public/tata-kaleyra-voice-dialer) for that platform.
- **No automatic dial.** The enumerator must tap the Dial button manually.
- **Requires SurveyCTO Collect 2.70.2+.** Older versions do not support custom field plug-ins.

---

## Contributing

Pull requests are welcome. To contribute:

1. Fork this repository
2. Create a branch: `git checkout -b your-feature-name`
3. Edit the source files inside the zip (unzip, edit, re-zip)
4. Test on a real SurveyCTO form on Android before submitting
5. Open a pull request with a clear description of what changed and why

For bugs or feature requests, open an issue on GitHub.

---

## More Resources

- **SurveyCTO field plug-in developer documentation**
  [https://github.com/surveycto/Field-plug-in-resources](https://github.com/surveycto/Field-plug-in-resources)

- **Using field plug-ins in SurveyCTO forms**
  [https://docs.surveycto.com/02-designing-forms/03-advanced-topics/06.using-field-plug-ins.html](https://docs.surveycto.com/02-designing-forms/03-advanced-topics/06.using-field-plug-ins.html)

- **Kaleyra.io API documentation**
  [https://developers.kaleyra.io/docs](https://developers.kaleyra.io/docs)

- **Tata Kaleyra Voice Dialer** (for Tata Communications Kaleyra users)
  [https://github.com/suvita-public/tata-kaleyra-voice-dialer](https://github.com/suvita-public/tata-kaleyra-voice-dialer)

---

## License

MIT License. See [LICENSE](LICENSE) for details.
