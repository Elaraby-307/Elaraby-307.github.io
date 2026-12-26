---
order: 4
---


## <span style="color: blue;">Digging DNS – Web Reconnaissance </span>

### 1. DNS Reconnaissance

DNS reconnaissance is the process of querying DNS information to discover domain records, subdomains, name servers, mail servers, and other details about a target's infrastructure.

### Common DNS Tools

|Tool|Main Use|
|---|---|
|`dig`|Detailed DNS queries for different record types; can also attempt zone transfers|
|`nslookup`|Basic DNS lookups|
|`host`|Quick, concise DNS lookups|
|`dnsenum`|DNS enumeration, subdomain brute-forcing, and zone-transfer attempts|
|`fierce`|DNS reconnaissance and subdomain discovery|
|`dnsrecon`|Multiple DNS enumeration techniques|
|`theHarvester`|OSINT gathering, such as emails and information from public sources|
|`amass`|Broad subdomain discovery|
|`assetfinder`|Lightweight subdomain discovery|
|`puredns`|DNS brute-forcing and resolution filtering|
|`crt.sh`|Search public Certificate Transparency logs|
|`Censys`|Search internet-facing hosts and certificate information|

### dig – Domain Information Groper

`dig` queries DNS servers and displays detailed DNS responses.

### Common Commands

|Command|Purpose|
|---|---|
|`dig example.com`|Default DNS lookup, usually an A record|
|`dig example.com A`|Find IPv4 address|
|`dig example.com AAAA`|Find IPv6 address|
|`dig example.com MX`|Find mail servers|
|`dig example.com NS`|Find authoritative name servers|
|`dig example.com TXT`|Retrieve TXT records|
|`dig example.com CNAME`|Query the canonical-name record|
|`dig example.com SOA`|Retrieve Start of Authority information|
|`dig @1.1.1.1 example.com`|Query a specific DNS server|
|`dig +trace example.com`|Follow DNS resolution from the root downward|
|`dig -x 192.0.2.10`|Reverse DNS lookup for an IP|
|`dig +short example.com`|Show concise results|
|`dig +noall +answer example.com`|Show only the answer section|
|`dig example.com ANY`|Request ANY information; servers may limit or refuse this query|

### Reading `dig` Output

- **`status: NOERROR`**: The DNS query completed without a DNS error. It does not necessarily mean the requested record exists.
- **`ANSWER SECTION`**: The records returned for the question.
- **`A` / `AAAA`**: IPv4 / IPv6 address records.
- **`TTL`**: How long a DNS response may be cached, in seconds.
- **`SERVER`**: The DNS resolver that answered the query.
- **`QUERY`, `ANSWER`, `AUTHORITY`, `ADDITIONAL`**: Counts of records in the corresponding DNS message sections.
- **`qr`**: The message is a response.
- **`rd`**: Recursion was requested.
- **`ad`**: The resolver marks the data as authentic according to DNSSEC validation.
- **`WARNING: recursion requested but not available`**: The queried server did not provide recursion for this request.

Example:

```
dig +short example.com
dig example.com MX
dig @1.1.1.1 example.com NS
```

## <span style="color: blue;">2. Subdomain Brute-Forcing</span>

Subdomain brute-forcing tests candidate names from a wordlist to discover subdomains that resolve in DNS.

### Basic Workflow

1. Choose a wordlist (general, targeted, or custom).
2. Test candidates such as `dev.example.com`, `staging.example.com`, and `mail.example.com`.
3. Query DNS records, commonly A or AAAA.
4. Review and validate discovered names.

### `dnsenum` Example

```
dnsenum --enum example.com \
  -f /usr/share/seclists/Discovery/DNS/subdomains-top1million-20000.txt
```

- `--enum`: Enables the tool's enumeration options.
- `-f`: Specifies the wordlist.
- `-r`: Enables recursive subdomain brute-forcing, where discovered subdomains may be enumerated further.

**Use case:** Find common or predictable subdomains that are not immediately obvious.

**Limitations:** Results depend on the wordlist, DNS behavior, wildcard DNS, and rate limits. A resolved name should be validated before assuming it hosts a distinct application.

## <span style="color: blue;">3. DNS Zone Transfers (AXFR)</span>

A **DNS zone transfer** copies DNS records for a zone from one DNS server to another, commonly to keep authoritative servers synchronized. If improperly restricted, it may expose many records to an unauthorized requester.

### Why It Matters

A successful transfer may reveal:

- Subdomains and hostnames
- IP addresses
- Mail and name-server records
- Other records configured in the zone

### Command

```
dig axfr @<name-server> <domain>
```

Example using the training domain from the lesson:

```
dig axfr @nsztm1.digi.ninja zonetransfer.me
```

- `axfr`: Requests a full zone transfer.
- `@<name-server>`: Specifies the DNS server to query.
- `<domain>`: Specifies the zone requested.

If the server refuses the transfer, it may be correctly restricting AXFR to authorized secondary DNS servers.

**Security note:** Only attempt zone transfers against systems you own or are explicitly authorized to test.

## <span style="color: blue;">4. Certificate Transparency (CT) Logs</span>

CT logs are public, append-only records of issued TLS certificates. Certificates can contain domain names in their Subject Alternative Name (SAN) entries, making CT logs useful for discovering subdomains.

### Why Use CT Logs?

- Discover names that may not appear in a wordlist.
- Find subdomains associated with older or expired certificates.
- Review certificate issuance history.

### Common Services

- **crt.sh**: Simple web search and JSON output.
- **Censys**: More advanced certificate and internet-host search capabilities; some features require an account.

### Example: Search `crt.sh` with `curl` and `jq`

```
curl -s 'https://crt.sh/?q=example.com&output=json' |
  jq -r '.[].name_value' |
  sort -u
```

Filter names containing `dev`:

```
curl -s 'https://crt.sh/?q=example.com&output=json' |
  jq -r '.[] | select(.name_value | contains("dev")) | .name_value' |
  sort -u
```

- `curl -s`: Fetches the response quietly.
- `output=json`: Requests JSON output.
- `jq -r`: Extracts raw text from JSON.
- `select(...)`: Filters entries matching the condition.
- `sort -u`: Sorts results and removes duplicates.

**Important:** CT logs show names present in certificates, not proof that each hostname is currently active or resolves in DNS. Validate findings with DNS and HTTP(S) checks.

## <span style="color: blue;">5. Quick Comparison</span>

|Technique|What It Finds|Main Limitation|
|---|---|---|
|Manual `dig` queries|Known domain's DNS records|Usually requires knowing the name to query|
|Subdomain brute-forcing|Guessable subdomains in a wordlist|Misses names absent from the wordlist|
|Zone transfer (`AXFR`)|Potentially the zone's full DNS record set|Usually restricted by DNS administrators|
|CT log search|Names included in issued certificates|Certificates may be old; names may no longer be active|

## <span style="color: blue;">6. Practical Recon Workflow</span>

For an authorized target:

1. Query common DNS records with `dig`.
2. Identify authoritative name servers using the NS records.
3. Check for subdomains using CT logs and a suitable wordlist.
4. Attempt AXFR only when authorized.
5. Validate discovered hostnames with DNS lookups and HTTP(S) requests.
6. Record findings and avoid excessive queries.

**Reminder:** DNS enumeration is reconnaissance, not proof of a vulnerability. Keep testing within the target's authorized scope and respect rate limits.