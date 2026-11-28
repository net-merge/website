---
title: "How to use Wi-Fi and Ethernet at the same time on Windows 11 and 10"
description: "Can you use Wi-Fi and Ethernet (LAN) at the same time on Windows 11? Yes. Keep both connected, see why the interface metric is not enough, and combine both for faster speed."
date: 2026-11-28
---

You have a wired connection and a Wi-Fi network, maybe from two different providers, or broadband on the
cable and a phone or a neighbour's Wi-Fi in the air. Windows 11 connects to both, then sends everything
over the cable. Here is how to make it use both.

**Can you use Wi-Fi and Ethernet at the same time?** Yes. Windows 11 and Windows 10 can stay connected to
both, and with the right app they use both at once. The steps are the same on Windows 10.

## Step 1: enable Wi-Fi and Ethernet at the same time

Windows can drop Wi-Fi as soon as Ethernet works. Two settings cause this.

**The Windows policy.** On Windows 11 Pro, open the Group Policy Editor (`gpedit.msc`), go to
*Computer Configuration > Administrative Templates > Network > Windows Connection Manager*, and set
**Minimize the number of simultaneous connections to the Internet or a Windows domain** to **Disabled**.

On Windows 11 Home there is no Group Policy Editor. Set the same policy in the registry from an admin
PowerShell, then restart:

```powershell
New-Item -Path "HKLM:\SOFTWARE\Policies\Microsoft\Windows\WcmSvc\GroupPolicy" -Force
Set-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Microsoft\Windows\WcmSvc\GroupPolicy" -Name fMinimizeConnections -Value 0 -Type DWord
```

**The Wi-Fi driver.** Some Wi-Fi cards (many Intel ones) switch themselves off when a cable is
connected. Open Device Manager, expand *Network adapters*, open your Wi-Fi adapter, go to the *Advanced*
tab and set **Disable Upon Wired Connect** to **Disabled**, if your card has it.

Now plug in the cable. *Settings > Network & internet* should list both Ethernet and Wi-Fi as connected.

## Step 2: understand what Windows does with two connections

Both are connected, but Windows still sends new connections over one route: the one with the lowest
*interface metric*. Windows sets the metric from the link speed, so Ethernet usually wins and Wi-Fi only
takes over when the cable stops working.

You can see the numbers in PowerShell:

```powershell
Get-NetIPInterface -AddressFamily IPv4 | Sort-Object InterfaceMetric | Format-Table InterfaceAlias, InterfaceMetric, ConnectionState
```

## Why changing the metric is not enough

A common tip is to give both adapters the same metric:

```powershell
Set-NetIPInterface -InterfaceAlias "Wi-Fi" -InterfaceMetric 20
Set-NetIPInterface -InterfaceAlias "Ethernet" -InterfaceMetric 20
```

This decides which connection Windows prefers. It does not make Windows add the two speeds together:
there is no built-in load balancing for internet traffic, and nothing that checks whether each link
still has internet. To undo it, set *Automatic metric* again in the adapter's IPv4 settings
(*Control Panel > Network Connections*, adapter *Properties*, *Internet Protocol Version 4*, *Advanced*).

NIC teaming, which you may find in old guides, does not help either. It is a Windows Server feature for
joining cables to the same network, and it does not combine two internet providers.

## Step 3: use both Wi-Fi and Ethernet at once with net-merge

[net-merge](/) is a free, open source tray app that sends each new connection over one of your working
links, faster links getting more. It runs on your PC only: no account, no server, no VPN.

1. Open PowerShell and paste the install command from the [home page](/#install). Windows asks for admin
   rights, because changing routes needs them.
2. Right-click the tray icon and tick *Start at Sign-In* if you want it running every time.
3. Look at the tray icon. It turns green, and the menu lists Ethernet and Wi-Fi with the speed of each and
   the total. Hover the icon to see the same at a glance.

That is all. Browsers, Steam, Windows Update, OneDrive and Google Drive, download managers and torrents
now use both links at once.

A few things worth knowing:

- **One connection stays on one link.** A single big file from one server will not get faster. Turn on
  `edge://flags/#enable-parallel-downloading` (or `chrome://` in Chrome) to split browser downloads into
  parts that use both links.
- **Different providers mean different IP addresses.** A few banking sites tie your login to one IP and
  may ask you to sign in again.
- **Gaming:** tick *Game Mode*. While a game or call is running on one link, new connections go to the
  other, so a download does not make your ping worse.
- **Limit one link:** click it in the menu and pick a cap, for example 10 Mbit/s, to save a metered
  connection.

## Troubleshooting

**The menu shows only one connection.** Run `net-merge list` in PowerShell. It shows each adapter and
why one is skipped, for example "no internet" or "looks like a VPN adapter".

**Wi-Fi keeps disconnecting.** Go back to step 1; one of the two settings is still switching it off.

**Windows says "Windows protected your PC".** The installer is not code-signed yet. Click *More info*,
then *Run anyway*. The code is on [GitHub](https://github.com/net-merge/net-merge).

More ways to combine connections, on every system: [how to use two internet connections at the same
time](/blog/combine-two-internet-connections).
