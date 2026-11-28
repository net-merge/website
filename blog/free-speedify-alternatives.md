---
title: "Free Speedify alternatives: open source ways to combine internet connections"
description: "Looking for a free or open source Speedify alternative for Windows, Mac, Linux or Android? Software that combines Wi-Fi, Ethernet and mobile data with no data cap, and what replaced Connectify Dispatch."
date: 2026-11-28
---

For years the answer to "how do I combine two internet connections on my PC" was Connectify Dispatch.
Connectify retired it in 2019 and pointed its users to Speedify, a bonding VPN with a 5 GB a month free
plan and paid plans after that.

If you want free software to combine internet connections, without a subscription or a data cap, here are
the options, starting with the easiest. I make the first one, net-merge, so I have tried to say plainly what
each of them is good and bad at.

## 1. net-merge: open source, on GitHub (Windows, macOS, Linux, Android)

[net-merge](/) does what Dispatch did: it spreads your connections over every working link, on your own
computer. Browsers, Steam, updates, cloud uploads, download managers and torrents get the speed of all
your links added up.

- **Free, open source (MIT), no account, no data limit.** The code is on [GitHub](https://github.com/net-merge/net-merge).
- **No server and no VPN.** Traffic goes straight out over your own links, so there is no extra ping.
- **Smart about links:** faster links get more connections, a link without internet gets none, and a
  phone hotspot is treated gently.
- **Lives in the tray or menu bar,** with each link's speed, per-link speed caps and a Game Mode.
- **Android app (beta)** to use Wi-Fi and mobile data together on the phone itself, no root needed. See
  [Wi-Fi and mobile data on Android](/blog/use-wifi-and-mobile-data-at-the-same-time-android).

Limit: one single connection stays on one link, so one big file from one server is not faster. Turning
on parallel downloads in your browser (`chrome://flags/#enable-parallel-downloading` in Chrome, Edge or
Brave) fixes that for most downloads.

Set it up: connect your second link, paste the install command from the [home page](/#install), and
start it. Step-by-step guides: [Ethernet and Wi-Fi on Windows 11](/blog/use-wifi-and-ethernet-at-the-same-time-windows-11),
[Wi-Fi and a phone hotspot together](/blog/use-wifi-and-mobile-hotspot-at-the-same-time),
[phone tethering on a Mac](/blog/use-wifi-and-ethernet-at-the-same-time-mac).

Best for: almost everyone who wants faster downloads and browsing from a second connection.

## 2. A multipath route on Linux

Linux can spread connections over two gateways with one command and no extra software:

```sh
sudo ip route replace default \
  nexthop via 192.168.1.1 dev wlan0 weight 1 \
  nexthop via 192.168.42.129 dev usb0 weight 1
```

It works, but nothing watches the links: when one loses internet, the connections sent to it fail until
you change the route back. The route also vanishes when NetworkManager reconnects, and IPv6 needs its own.

Best for: a quick test, or a Linux box you set up once and leave.

## 3. OpenMPTCProuter (real bonding, self-hosted)

OpenMPTCProuter is free, open source router software that bonds several internet connections through a
server you rent, a cheap VPS. It is the closest free thing to Speedify: even one connection uses every
link.

The catch is the work and the bill: you need a router or small PC to run it, a VPS for a few dollars a
month, and an afternoon to set it up. All your traffic leaves from the VPS's address.

Best for: a home or small office that needs bonding and has someone who enjoys networking.

## 4. A dual-WAN router

Many routers have two or more WAN ports and load balance between them for every device on the network,
for example the TP-Link ER605 or many MikroTik and Ubiquiti models. You pay once for the hardware, then
nothing.

You need two wired internet lines (or a USB modem the router supports). It does not help a laptop with
Wi-Fi and a phone.

Best for: a home or office with two broadband lines.

## 5. Choosing a connection per app

Sometimes you do not want to merge at all: you want Steam on both links, the browser on the cable, and a
work app on Wi-Fi only. [RoutEngine](https://routengine.net/?utm_source=net-merge&utm_medium=blog) does
that per app on Windows, macOS and Linux, with speed limits and data caps per app. It is by the same
developer as net-merge, free for personal use, with a paid Pro version for work.

## Quick comparison

| | Cost | Setup | One download faster | Many downloads faster | Middle server |
|---|---|---|---|---|---|
| net-merge | Free | 2 minutes | No (split it) | Yes | No |
| Linux multipath route | Free | 5 minutes | No | Yes | No |
| OpenMPTCProuter | VPS rent | An afternoon | Yes | Yes | Yes, yours |
| Dual-WAN router | Hardware | An hour | No | Yes | No |
| Speedify | Free 5 GB/month, then paid | 5 minutes | Yes | Yes | Yes, theirs |

Not sure whether you need load balancing or bonding? Read
[load balancing vs bonding](/blog/load-balancing-vs-bonding), or see
[Speedify vs net-merge](/blog/speedify-vs-net-merge) for a full comparison.
