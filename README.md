<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <img src="assets/banner-light.svg" alt="Ledgerly. Every cent, accounted for. A personal finance tracker for Windows, Linux and iPhone." width="880">
</picture>

<a href="https://github.com/meetocode/ledgerly/releases/latest"><img src="https://img.shields.io/github/v/release/meetocode/ledgerly?style=flat-square&label=release&color=AD8526" alt="Latest release"></a>
<img src="https://img.shields.io/badge/platforms-Windows%20%C2%B7%20Linux%20%C2%B7%20iPhone-0F1B33?style=flat-square" alt="Platforms: Windows, Linux, iPhone">
<a href="LICENSE"><img src="https://img.shields.io/badge/licence-free%20to%20use-0F1B33?style=flat-square" alt="Licence: free to use"></a>
<a href="https://meetocode.github.io/ledgerly/"><img src="https://img.shields.io/badge/website-meetocode.github.io%2Fledgerly-0F1B33?style=flat-square" alt="Website: meetocode.github.io/ledgerly"></a>

</div>

## Download

[Release notes](https://github.com/meetocode/ledgerly/releases/latest) · [All releases](https://github.com/meetocode/ledgerly/releases)

<p>
  <a href="https://github.com/meetocode/ledgerly/releases/latest/download/Ledgerly-Setup.exe"><img src="assets/download-windows.svg" alt="Download for Windows" width="272"></a>
  <a href="https://github.com/meetocode/ledgerly/releases/latest/download/Ledgerly-linux-x64.tar.gz"><img src="assets/download-linux.svg" alt="Download for Linux" width="272"></a>
  <a href="https://github.com/meetocode/ledgerly/releases/latest/download/Ledgerly-unsigned.ipa"><img src="assets/download-iphone.svg" alt="Download for iPhone" width="272"></a>
</p>

| | Platform | File | What it is |
|:-:|---|---|---|
| <img src="assets/icon-windows.svg" width="20" alt=""> | **Windows** | [`Ledgerly-Setup.exe`](https://github.com/meetocode/ledgerly/releases/latest/download/Ledgerly-Setup.exe) | Installer. No administrator rights needed. |
| <img src="assets/icon-windows.svg" width="20" alt=""> | **Windows** | [`Ledgerly-windows-x64-portable.zip`](https://github.com/meetocode/ledgerly/releases/latest/download/Ledgerly-windows-x64-portable.zip) | Portable. Unzip and run, nothing to install. |
| <img src="assets/icon-linux.svg" width="20" alt=""> | **Linux** | [`Ledgerly-linux-x64.tar.gz`](https://github.com/meetocode/ledgerly/releases/latest/download/Ledgerly-linux-x64.tar.gz) | 64-bit build for Debian, Ubuntu and similar. |
| <img src="assets/icon-apple.svg" width="20" alt=""> | **iPhone** | [`Ledgerly-unsigned.ipa`](https://github.com/meetocode/ledgerly/releases/latest/download/Ledgerly-unsigned.ipa) | Unsigned app. Install it with Sideloadly. |

## What's inside

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/features-dark.svg">
  <img src="assets/features-light.svg" alt="Ledgerly features: see where you stand; every account in one place; import bank statements; categories, sorted for you; transfers between accounts; budgets and a monthly cap; insights from your own data; XP, levels and achievements; find anything; four themes, light or dark; the same ledger on every device, synced through Ledgerly Cloud" width="880">
</picture>

## Your account and data

Ledgerly keeps your ledger in your Ledgerly Cloud account, so you can sign in on your computer or iPhone and see the same accounts, transactions and budgets. Ledgerly Cloud also works out your Insights and XP.

- **You need an internet connection.** There's no offline mode. While you're offline, Ledgerly shows a notice with **Try again**.
- **Sign up with a username, a password and an authenticator app.** No email is needed. Every sign-in asks for your password and a code from the app (Google Authenticator, Microsoft Authenticator, 2FAS, 1Password and others work). Save the 10 backup codes you're shown: each one signs you in once if you lose your phone, and one resets a forgotten password.
- **How it's protected.** The app talks to Ledgerly Cloud over an encrypted connection, and the text in your ledger is encrypted where it's stored. Ledgerly Cloud reads your ledger to work out Insights and XP, so it isn't end-to-end encrypted.
- **Receipts and screenshots.** On Add transaction you can upload a receipt photo or a banking-app screenshot (or scan one with the camera on iPhone). Ledgerly Cloud reads the image in memory, fills in the amount, shop and date for you to check, and deletes it. Images are never stored.
- **Coming from 0.1.6 or earlier?** Ledgers kept on your device by earlier releases aren't moved to Ledgerly Cloud. Export them as CSV before you update, then import them into your new account.

## Install

<details>
<summary><b>Windows</b></summary>

1. Download and run `Ledgerly-Setup.exe`. No administrator rights are needed.
2. Ledgerly isn't code-signed yet, so Windows may show "Windows protected your PC". Click **More info**, then **Run anyway**.
3. Sign up, or sign in if you already have an account.
4. The installed app keeps itself up to date: it checks once a day (you can turn this off in Settings › About), downloads the update, checks it is genuine, and installs it when you restart or close Ledgerly. The portable zip, Linux and iPhone builds tell you when an update is out and link here.

Uninstalling Ledgerly (Settings › Apps) removes the app and its settings from the computer. Your ledger stays in your Ledgerly Cloud account.

The portable zip needs no install: unzip it and run `ledgerly.exe`.

</details>

<details>
<summary><b>Linux</b></summary>

```bash
sudo apt install libgtk-3-0 libssl3      # Debian / Ubuntu
mkdir ledgerly && tar -xzf Ledgerly-linux-x64.tar.gz -C ledgerly
./ledgerly/ledgerly
```

Then sign up, or sign in if you already have an account.

</details>

<details>
<summary><b>iPhone</b></summary>

The iPhone build isn't on the App Store. You install it from a Windows or Mac computer with [Sideloadly](https://sideloadly.io/), which signs it with your own Apple ID.

1. Install Sideloadly and connect your iPhone with a USB cable.
2. Drag `Ledgerly-unsigned.ipa` into Sideloadly. Sign in with your Apple ID (an [app-specific password](https://support.apple.com/102654) is recommended) and click **Start**. If it complains about the bundle ID, enable Sideloadly's option to change it.
3. On the iPhone: **Settings › General › VPN & Device Management**, trust your Apple ID's developer profile. Then turn on **Settings › Privacy & Security › Developer Mode** and restart when asked.
4. With a free Apple ID the app stops opening after 7 days. Install it again the same way.

Deleting the app from the iPhone doesn't delete your ledger. Install it again and sign in.

</details>

## Licence

Free to use. See [LICENSE](LICENSE). The source code isn't public.
