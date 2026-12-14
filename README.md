# proton-vpn-server-list
Another Proton VPN Server List

A list of servers with IPv6 support.

Available on: https://mikaeldui.github.io/proton-vpn-server-list/

Proton's own web client tags IPv6-capable servers itself, in the server list of its OpenVPN configuration downloads (Downloads → OpenVPN configuration files). The tag was added in [ProtonMail/WebClients@4e29d7a](https://github.com/ProtonMail/WebClients/commit/4e29d7ac3e078aecb899d3c676abbc7066765b8c) ("VPNUX-167: Add IPv6 icon to server list", August 2026) and is in Proton's `proton-account` releases from 5.0.427.0 (October 2026):

```tsx
export const isIPv6Enabled = isFeatureOn(SERVER_FEATURES.IPV6);
...
title={c('Info')
    .t`Allows IPv6 traffic to pass through the VPN tunnel. This improves compatibility with IPv6 websites and services.`}
...
<span className="rounded bg-strong p-1">IPv6</span>
...
{isIPv6Enabled(server.Features) && <IPv6Icon />}
```

The IPv6 values in `servers.json` are that flag, taken from the full server list the Proton VPN Linux app downloads (2026-12-14).
