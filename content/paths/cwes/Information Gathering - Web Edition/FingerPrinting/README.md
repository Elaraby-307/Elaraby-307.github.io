---
order: 9
---

# Fingerprinting

**Fingerprinting** is a web reconnaissance technique used to identify the technologies behind a website, such as its web server, operating system, CMS, frameworks, and WAF. It helps security professionals discover outdated software, misconfigurations, and potential vulnerabilities.

## Common Fingerprinting Tools

|Tool|Use Case|
|---|---|
|`Wappalyzer`|Identifies website technologies through a browser extension.|
|`BuiltWith`|Provides detailed information about a website's technology stack.|
|`WhatWeb`|Fingerprints web technologies using command-line signatures.|
|`Nmap`|Detects services, versions, and operating systems; supports specialized NSE scripts.|
|`curl`|Manually inspects HTTP headers for server banners and technology clues.|
|`Wafw00f`|Detects and identifies Web Application Firewalls (WAFs).|
|`Nikto`|Scans web servers for software versions, insecure configurations, and potentially risky files.|
|`Netcraft`|Provides information about website technologies, hosting, and security.|

## Common Fingerprinting Techniques

- **Banner Grabbing:** Extracts service and software information from server banners.
    
- **HTTP Header Analysis:** Examines headers such as `Server` and `X-Powered-By`.
    
- **Response Probing:** Sends specific requests to identify technologies through their responses.
    
- **Page Content Analysis:** Examines HTML, scripts, and paths for technology indicators.
    

**Key takeaway:** Fingerprinting helps build a technical profile of a target before conducting further security assessments. Findings are indicators, not proof of vulnerabilities, and should be verified.