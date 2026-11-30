# Getting Buoy on your iPhone

GitHub builds the iPhone app on a Mac in the cloud and sends it to TestFlight. You don't need a Mac. You do this setup once, which takes about 15 minutes.

## 1. Register the app with Apple

1. Go to [Identifiers](https://developer.apple.com/account/resources/identifiers/list), add an **App ID**, and set the Bundle ID to `app.buoy.companion` (explicit). Tick **Push Notifications** only if asked; Buoy's reminders are local, so they don't need it.
2. In [App Store Connect](https://appstoreconnect.apple.com/apps), choose **+ > New App**: platform iOS, name **Buoy** (if taken, try "Buoy: Drink Less"), bundle ID `app.buoy.companion`, SKU `buoy`.

## 2. Make an API key so GitHub can sign and upload

1. In App Store Connect go to **Users and Access > Integrations > App Store Connect API**, and create a key with the **App Manager** role.
2. Download the `.p8` file (Apple only lets you download it once). Note the **Key ID** and the **Issuer ID** at the top of the page.
3. Find your **Team ID** under [Membership](https://developer.apple.com/account#MembershipDetailsCard).

## 3. Add four secrets to the GitHub repo

In the repo, open **Settings > Secrets and variables > Actions > New repository secret** and add:

| Secret | Value |
| --- | --- |
| `APPLE_TEAM_ID` | your Team ID |
| `ASC_KEY_ID` | the Key ID |
| `ASC_ISSUER_ID` | the Issuer ID |
| `ASC_KEY_P8_BASE64` | the `.p8` file as base64: on a Mac run `base64 -i AuthKey_XXXX.p8 \| pbcopy`; on Windows PowerShell run `[Convert]::ToBase64String([IO.File]::ReadAllBytes("AuthKey_XXXX.p8")) \| Set-Clipboard` |

## 4. Build

Open the repo's **Actions** tab, choose **Build iPhone app (TestFlight)**, and click **Run workflow**. About 15 minutes later the build shows up in App Store Connect under **TestFlight**. Install the **TestFlight** app on your iPhone, add yourself as an internal tester, and install Buoy.

When Buoy is ready for everyone, submit that same build for App Store review from App Store Connect.
