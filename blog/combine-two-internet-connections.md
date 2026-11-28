---
title: "How to combine two internet connections for faster speed (Windows, Mac, Linux)"
description: "Use two internet connections at the same time on one PC: Wi-Fi, Ethernet and a mobile hotspot together. Why Windows uses only one, and how to merge them for faster speed."
date: 2026-11-28
---

Plug an Ethernet cable into a laptop that is already on Wi-Fi and both show as connected. Turn on your
phone's hotspot and that shows up too. But open a speed test and you get the speed of one connection,
not the total.

This guide shows how to use two internet connections at the same time on one PC, how to combine them for
faster speed, and what merging two connections can and cannot do, on Windows 10 and 11, macOS and Linux.

## Why your computer uses only one connection

Every operating system keeps a list of routes. When an app opens a connection, the system looks for the
best route to the internet and sends everything that way. With two connections you have two default
routes, and the system ranks them:

- **Windows** gives each adapter a number called the *interface metric*. The lowest number wins. Ethernet
  usually beats Wi-Fi, so Wi-Fi sits idle as a backup.
- **macOS** uses the *service order* in System Settings > Network. The service at the top carries the
  traffic.
- **Linux** uses the default route with the lowest metric, which NetworkManager sets the same way: wired
  first, then Wi-Fi, then mobile.

The second connection is only a fallback. It takes over when the first one disappears, and not before.

## Can you merge two internet connections into one?

There are two very different ideas hiding behind "combine my internet connections". It is worth knowing
which one you need before you pick a tool.

**Load balancing** spreads your connections over your links. Connection one goes over Wi-Fi, connection
two over Ethernet, connection three over the phone, and so on. Each connection still uses one link, but
apps that open many connections at once (browsers, Steam, download managers, torrents, cloud uploads)
get the speed of all of them added up. Nothing leaves your computer except normal traffic.

**Bonding** splits a single connection into packets and sends them over every link. The packets must be
put back together somewhere, so bonding needs a server on the internet that all your traffic goes
through, usually a paid VPN. In return, even one download from one server gets faster.

We go deeper on this in [load balancing vs bonding](/blog/load-balancing-vs-bonding).

## What you need

- **Two or more working connections.** Wi-Fi plus one of: an Ethernet cable, a phone with USB tethering,
  a phone hotspot, or a second Wi-Fi network.
- **A way to connect them at the same time.** Most laptops have one Wi-Fi card, and one card joins one
  network. So Wi-Fi plus a phone hotspot over Wi-Fi does not work on its own. Use USB tethering for the
  phone instead, or add a cheap USB Wi-Fi adapter. See
  [Wi-Fi and a phone hotspot together](/blog/use-wifi-and-mobile-hotspot-at-the-same-time).
- **Software that spreads the traffic**, because the operating system will not do it for you.

## Option 1: net-merge, free software to combine internet connections

[net-merge](/) is a free, open source app I make that load balances every new connection over all your
working links. It runs on your computer only: no account, no server, no VPN.

1. Install it: copy the one-line install command for your system from the [home page](/#install) and
   paste it into PowerShell (Windows) or a terminal (macOS, Linux).
2. Connect your second link: plug in the Ethernet cable, or plug in your phone and turn on USB tethering
   (Android) or Personal Hotspot (iPhone).
3. Start net-merge. The tray icon (menu bar on a Mac) turns green and the menu shows the speed of each
   connection.

A real test with Wi-Fi, an Android USB tether and an iPhone hotspot, nine downloads at once, reached
232 to 303 Mbit/s. The fastest connection alone gave about 121 Mbit/s.

What it does not do: one single connection always stays on one link. A single large file from one
server is no faster. Chrome, Edge and Brave can split a download into parts: turn on
`chrome://flags/#enable-parallel-downloading` (use `edge://` or `brave://` in those browsers) and that
download uses every link too.

## Option 2: two internet connections on one router (dual-WAN)

Routers with two or more WAN ports (for example the TP-Link ER605, or many MikroTik and Ubiquiti
models) load balance the same way as net-merge, but for every device on your network. They cost money,
need two wired internet lines (or a USB modem the router supports), and take some setup. A good choice
for a home or office with two broadband lines; overkill for a laptop and a phone.

## Option 3: Speedify and other bonding VPNs

Speedify sends all your traffic through its servers and bonds your links, so even one download gets
faster. It has a free plan with a monthly data limit, and paid plans after that. Read
[Speedify vs net-merge](/blog/speedify-vs-net-merge) for the full comparison.

## Option 4: combine two internet connections on Linux by hand

Linux can spread connections over two links without extra software, using a multipath default route:

```sh
sudo ip route replace default \
  nexthop via 192.168.1.1 dev wlan0 weight 1 \
  nexthop via 192.168.42.129 dev usb0 weight 1
```

Replace the gateways and device names with yours (`ip route` shows them). This works, but there are
catches: nothing checks whether each link really has internet, so when one goes down, the connections
sent its way fail; the route disappears when NetworkManager reconnects; and IPv6 needs the same again.

## Which one should you pick?

- **A laptop with Wi-Fi and a phone, or Wi-Fi and Ethernet:** net-merge. Free, two minutes to set up.
- **One big download from one server must be faster:** a bonding VPN like Speedify, or turn on parallel
  downloading in your browser first and see if that is enough.
- **A whole office on two broadband lines:** a dual-WAN router.
- **You enjoy routing tables:** the Linux multipath route.

## Common questions

**Can I use two internet connections at the same time on Windows 10 and 11?** Yes. Windows connects to
both but sends everything over one; see [Wi-Fi and Ethernet on Windows 11 and 10](/blog/use-wifi-and-ethernet-at-the-same-time-windows-11).
net-merge works on both versions.

**Can my phone use Wi-Fi and mobile data at the same time?** Yes, on Android. See
[Wi-Fi and mobile data at the same time on Android](/blog/use-wifi-and-mobile-data-at-the-same-time-android).

**Does using two connections double my speed?** For apps that open many connections, close to it: you
get roughly the sum of both links. For one single connection, no, unless you use bonding.

**Will it use up my phone's data?** Yes, part of your traffic goes over the phone. Quit net-merge (or
unplug the phone) when you do not want that.

**Does it help games?** Downloads, yes. Ping in a match, no: a game talks to its server over one
connection. With net-merge's Game Mode on, new connections go to your other links while a game is
playing, so a download does not crowd its link.

**Is it safe?** net-merge is open source on [GitHub](https://github.com/net-merge/net-merge). If it
crashes, your normal internet keeps working.
