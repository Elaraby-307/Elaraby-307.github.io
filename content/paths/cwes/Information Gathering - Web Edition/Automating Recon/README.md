---
order: 16
---

# FinalRecon --- Quick Notes

## What is FinalRecon?

FinalRecon is a Python-based web reconnaissance tool that automates  
information gathering about a target website. Use it only on systems you  
own or are authorized to assess.

## Main Features

- **Headers (`--headers`):** Collects HTTP response headers and  
    server-related details.
- **SSL/TLS (`--sslinfo`):** Inspects certificate information.
- **WHOIS (`--whois`):** Retrieves domain registration details.
- **Crawling (`--crawl`):** Collects links and resources, including  
    internal/external links, JavaScript links, `robots.txt`, and sitemap  
    information.
- **DNS (`--dns`):** Enumerates DNS records.
- **Subdomains (`--sub`):** Searches multiple data sources for  
    subdomains.
- **Directories (`--dir`):** Searches for directories and files using  
    a wordlist.
- **Wayback (`--wayback`):** Retrieves historical URLs from the  
    Wayback Machine.
- **Port scan (`--ps`):** Runs a fast port scan.
- **Full recon (`--full`):** Runs a broader set of reconnaissance  
    checks.

## Installation

```
git clone https://github.com/thewhiteh4t/FinalRecon.git
cd FinalRecon
pip3 install -r requirements.txt
chmod +x ./finalrecon.py
./finalrecon.py --help
```

## Common Commands

Replace `https://example.com` with your authorized target.

```
# Inspect available options
./finalrecon.py --help

# Collect HTTP headers
./finalrecon.py --headers --url https://example.com

# Check SSL/TLS certificate information
./finalrecon.py --sslinfo --url https://example.com

# Perform a WHOIS lookup
./finalrecon.py --whois --url https://example.com

# Enumerate DNS records
./finalrecon.py --dns --url https://example.com

# Find subdomains
./finalrecon.py --sub --url https://example.com

# Crawl the website
./finalrecon.py --crawl --url https://example.com

# Search for directories and files
./finalrecon.py --dir --url https://example.com

# Retrieve historical URLs
./finalrecon.py --wayback --url https://example.com

# Run a fast port scan
./finalrecon.py --ps --url https://example.com

# Run broader reconnaissance
./finalrecon.py --full --url https://example.com

# Combine selected modules
./finalrecon.py --headers --whois --url https://example.com
```

## Useful Options

- `-w WORDLIST`: Custom directory wordlist.
- `-dt NUMBER`: Number of directory-enumeration threads (default shown  
    in the source: 30).
- `-pt NUMBER`: Number of port-scan threads (default shown in the  
    source: 50).
- `-T SECONDS`: Request timeout.
- `-e EXTENSIONS`: File extensions to check, such as `txt,xml,php`.
- `-o FORMAT`: Export format (default: `txt`).
- `-cd DIRECTORY`: Output directory for exported results.
- `-k KEY`: Add an API key for a supported service.

Check `./finalrecon.py --help` for the exact options supported by your  
installed version.

## Important Notes

- Start with focused modules, then run broader scans if needed.
- Review output manually; automated results can contain false  
    positives or outdated information.
- Directory enumeration and port scanning can generate significant  
    traffic.
- Only scan targets where you have explicit permission.