<div align="center">

<img src="assets/logo.png" alt="Ledgerly" width="64" height="64"><br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/headline-dark.svg">
  <img src="assets/headline-light.svg" alt="Know where your money goes." width="780">
</picture>

Ledgerly turns bank statements and receipts into a clear picture of every month.<br>
Free for Windows, Linux and iPhone.

<a href="https://github.com/meetocode/ledgerly/releases/latest/download/Ledgerly-Setup.exe"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/download-windows-dark.svg"><img src="assets/download-windows-light.svg" alt="Download for Windows" width="264"></picture></a>
<a href="https://github.com/meetocode/ledgerly/releases/latest/download/Ledgerly-linux-x64.tar.gz"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/download-linux-dark.svg"><img src="assets/download-linux-light.svg" alt="Download for Linux" width="264"></picture></a>
<a href="https://github.com/meetocode/ledgerly/releases/latest/download/Ledgerly-unsigned.ipa"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/download-iphone-dark.svg"><img src="assets/download-iphone-light.svg" alt="Download for iPhone" width="264"></picture></a>

<a href="https://meetocode.github.io/ledgerly/"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/overview-dark.webp">
  <img src="assets/overview-light.webp" alt="The Overview in Ledgerly: what is left over this month, six months in bars, where the money went and the latest transactions. The figures are examples." width="880">
</picture></a>

</div>

<table>
<tr>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/statements-dark.webp"><img src="assets/statements-light.webp" alt="Three lines of a bank statement, named and sorted into categories"></picture>
<br><b>Statements, sorted</b><br>
Drop in a CSV from your bank. Shops are recognised and categories picked.
</td>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/budget-dark.webp"><img src="assets/budget-light.webp" alt="What is left of the month’s cap, and how much that is a day"></picture>
<br><b>Budgets that warn you</b><br>
A cap for the month, and what is left for each day.
</td>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/goal-dark.webp"><img src="assets/goal-light.webp" alt="What a holiday takes a month, and what is still left"></picture>
<br><b>Goals that add up</b><br>
What each one takes, from your real spending.
</td>
</tr>
</table>

Also: subscriptions, receipts read for you, transfers, a feed about your money, levels and badges, in light and dark. [See it all on the website](https://meetocode.github.io/ledgerly/) · [What's new](https://meetocode.github.io/ledgerly/releases.html)

<details>
<summary><b>See Transactions</b></summary><br>

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/transactions-dark.webp"><img src="assets/transactions-light.webp" alt="Transactions in Ledgerly. The figures are examples." width="880"></picture>

</details>

<details>
<summary><b>See Budgets</b></summary><br>

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/budgets-dark.webp"><img src="assets/budgets-light.webp" alt="Budgets in Ledgerly. The figures are examples." width="880"></picture>

</details>

<details>
<summary><b>See Goals</b></summary><br>

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/goals-dark.webp"><img src="assets/goals-light.webp" alt="Goals in Ledgerly. The figures are examples." width="880"></picture>

</details>

## Set up

1. **Download and run it.** No administrator rights needed. If Windows warns you, choose **More info**, then **Run anyway**: Ledgerly isn't code-signed yet.
2. **Make your account** with a username, a password and an authenticator app. No email needed. Save the 10 backup codes you're shown.
3. **Import a statement**, or add your first receipt.

<details>
<summary><b>Portable zip for Windows, updates and uninstalling</b></summary>

[Download the portable zip](https://github.com/meetocode/ledgerly/releases/latest/download/Ledgerly-windows-x64-portable.zip), unzip it and run `ledgerly.exe`. There is nothing to install.

The installed app keeps itself up to date: it checks once a day (you can turn this off in Profile › About), downloads the update, checks it is genuine, and installs it when you restart or close Ledgerly. The portable zip, Linux and iPhone builds tell you when an update is out and link here.

Uninstalling Ledgerly (Settings › Apps) removes the app and its settings from the computer. Your ledger stays in your account.

</details>

<details>
<summary><b>Linux commands</b></summary>

For 64-bit Debian, Ubuntu and similar.

```bash
sudo apt install libgtk-3-0 libssl3
mkdir ledgerly && tar -xzf Ledgerly-linux-x64.tar.gz -C ledgerly
./ledgerly/ledgerly
```

</details>

<details>
<summary><b>Putting it on an iPhone with Sideloadly</b></summary>

The iPhone build isn't on the App Store. You install it from a Windows or Mac computer with [Sideloadly](https://sideloadly.io/), which signs it with your own Apple ID.

1. Install Sideloadly and connect your iPhone with a USB cable.
2. Drag `Ledgerly-unsigned.ipa` into Sideloadly. Sign in with your Apple ID (an [app-specific password](https://support.apple.com/102654) is recommended) and click **Start**. If it complains about the bundle ID, enable Sideloadly's option to change it.
3. On the iPhone: **Settings › General › VPN & Device Management**, trust your Apple ID's developer profile. Then turn on **Settings › Privacy & Security › Developer Mode** and restart when asked.
4. With a free Apple ID the app stops opening after 7 days. Install it again the same way.

Deleting the app from the iPhone doesn't delete your ledger. Install it again and sign in.

</details>

## Your account and data

Your ledger is kept in your own Ledgerly Cloud account, so it is there on every device you sign in on. The app talks to Ledgerly Cloud over an encrypted connection, and the text in your ledger is encrypted where it is stored. Ledgerly Cloud reads it to work out your figures, so it isn't end-to-end encrypted. Ledgerly needs an internet connection.

<details>
<summary><b>Signing in, backup codes and receipts</b></summary>

- **Every sign-in asks for your password and a code** from your authenticator app (Google Authenticator, Microsoft Authenticator, 2FAS, 1Password and others work).
- **Each backup code works once.** It signs you in if you lose your phone, or resets a forgotten password. Accounts have no email, so the codes are the only way back in.
- **Receipts and screenshots are never stored.** Ledgerly Cloud reads the image in memory, fills in the amount, shop and date for you to check, and deletes it.
- **Coming from 0.1.6 or earlier?** Ledgers kept on your device by those releases aren't moved to Ledgerly Cloud. Export them as CSV before you update, then import them into your new account.

</details>

## Licence

Free to use. See [LICENSE](LICENSE). The source code isn't public.
