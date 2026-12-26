---
order: 11
---

# Web Reconnaissance: Crawling & Discovery

## 1. Web Crawling (Spidering)

Crawling is the automated process of browsing a website, following links, and collecting information for indexing or reconnaissance.

### How it works

1. Start with a Seed URL.
    
2. Fetch the page and extract its links.
    
3. Add discovered links to a queue.
    
4. Repeat until the crawl reaches its configured limits.
    

Crawling vs. Fuzzing

- Crawling: Follows links that already exist on discovered pages.
    
- Fuzzing: Tests guessed paths, filenames, or parameters to discover resources that may not be linked.
    

### Crawling strategies

|Strategy|Purpose|
|---|---|
|Breadth-First Search (BFS)|Explores pages at the current level before going deeper. Useful for broad website mapping.|
|Depth-First Search (DFS)|Follows one path deeply before returning to explore other paths. Useful for reaching deeply nested pages.|

## 2. What Information Can Crawlers Discover?

|Data|Purpose in Recon|
|---|---|
|Internal links|Map the website's structure and discover pages.|
|External links|Identify third-party services and related domains.|
|Comments|Find potentially useful development hints or accidentally exposed information.|
|Metadata|Learn about page titles, descriptions, authors, and technologies.|
|Sensitive files|Identify exposed backups, logs, or configuration files that may contain sensitive data.|
|JavaScript files|Discover frontend functionality and references to API endpoints.|
|Forms|Identify input fields and potential areas for authorized security testing.|
|Images and documents|Find additional content, public documents, and useful metadata.|

Important: A finding is not automatically a vulnerability. Evaluate its context and verify any security impact.

## 3. `robots.txt`

Located at `/robots.txt`, this file provides crawling instructions for automated bots.

Example:

```
User-agent: *
Disallow: /admin/
Disallow: /private/
Allow: /public/

Sitemap: https://example.com/sitemap.xml
```

|Directive|Purpose|
|---|---|
|`User-agent`|Specifies which crawler the rules target. `*` means all crawlers.|
|`Disallow`|Requests that crawlers avoid specified paths.|
|`Allow`|Permits crawling of specified paths, subject to crawler-specific rules.|
|`Crawl-delay`|Requests a delay between requests for crawlers that support it.|
|`Sitemap`|Points crawlers to a sitemap containing URLs.|

Recon purpose: Identify potentially interesting paths and discover a sitemap.

Security note: `robots.txt` is not access control. Disallowed paths may still be publicly accessible, and the file itself can reveal path names.

## 4. Well-Known URIs

The `/.well-known/` directory provides standardized locations for service metadata and configuration.

|URI|Purpose|
|---|---|
|`/.well-known/security.txt`|Contact details for reporting security vulnerabilities.|
|`/.well-known/change-password`|Standard location for directing users to change their passwords.|
|`/.well-known/openid-configuration`|OpenID Connect provider metadata and authentication endpoints.|
|`/.well-known/assetlinks.json`|Associates Android applications with websites or digital assets.|
|`/.well-known/mta-sts.txt`|Publishes an email transport security policy.|

Recon purpose: Discover authentication endpoints, security contacts, and service configurations.

For example, OpenID Connect metadata may expose:

- `authorization_endpoint`: Where authorization requests are sent.
    
- `token_endpoint`: Where tokens are issued.
    
- `userinfo_endpoint`: Where user information can be requested.
    
- `jwks_uri`: Where public keys used to verify tokens can be retrieved.
    

Not every website implements every URI.

## 5. Web Crawling Tools

### Burp Suite

![Getting started with the site map - PortSwigger](https://images.openai.com/static-rsc-4/IeCG9VefjZxZ8fkavBtpf0EetNBLwGxnZWts4xlusm4P-J2qG-KO5sLLWDqS6EpOqSLApGLd5b5egpyjJxLlBChQ7-milAJ1h-j5NUqRJnSlnnwmEPD8w-szZXMcCmmHwYFF4W6D-tr8Vf5sfOOszbXYAAUNNYSirFaP6rVrePg?purpose=inline)

Crawls and maps web applications to help identify pages, endpoints, and application functionality.

Best for: Web application penetration testing.


### OWASP ZAP

![DevSecOpsを加速、OWASP ZAP×DVWAで学ぶ動的アプリケーションセキュリティテスト（DAST）実践｜BEMA Lab｜エンジニアの成長を支援する技術メディア](https://images.openai.com/static-rsc-4/u3TYxS4tlsUdo3c-ni3Uzt-vIYROgvp8t_VGfJFBHJR4kOILOJa0Vn_rf7wh9a55xPSMvuT4-B-n__cRcqSs_sP3VMUiZ-LekVGcZsALYv4Bt6EY6t6BSbFKmQ0B9c9jRH6W8ATDFIbJGYR1Jdizj83sWWdqd2-hyBZRl53QD8I?purpose=inline)


Provides automated and manual web testing, including spidering and vulnerability scanning.

Best for: Free, open-source web security testing.

### Scrapy

![How to run a standalone spider file in Scrapy](https://images.openai.com/static-rsc-4/_vkU-10WFhp1_0hnG4P0Ep6opxfDQ9Gs7d_fdKr6Yhr6EPFFoxG5lE--OTz1OexLFloD1PwSpUKp97JSCtzulDe6fmzukI7Mos-hRvGsdi-7xYVUjG6MpWkpzS2Vh4Egtazr5d6i9i5c0Twp7KIIKFLuFlqjy5OSQbBb8dR5IeM?purpose=inline)


A Python framework for building custom crawlers that extract structured data from websites.

Best for: Custom reconnaissance automation.


### Apache Nutch

!['nutch' tag wiki - Stack Overflow](https://images.openai.com/static-rsc-4/rLQ1IyMKiM28uKiOvmaI2Z8M7Eedajjozodvkemx0NSQQ2CC8dALTepqlHdgWLPSh_NvYkfG7KMIXhIZIKfGg3oVwZSqbClypFrI3ZaRbb39hmaOZKvn_eBWpyv-n7vUVZgzeIj8jyyjwHsV09yVs--nOCW0Gohe6oR19keTVGI?purpose=inline)


A configurable crawler designed for large-scale web crawling.

Best for: Large-scale crawling and indexing.


## 6. ReconSpider Practical Workflow

ReconSpider is a custom crawler built with Scrapy. It collects information from pages it crawls and saves the results to `results.json`.

### Installation and execution

```
# Create and activate an isolated Python environment
python3 -m venv .venv
source .venv/bin/activate

# Install Scrapy
python -m pip install scrapy

# Run the crawler against an authorized target
python3 ReconSpider.py https://example.com
```

The commands above assume you already have the compatible ReconSpider script and are in its directory.

### Understanding `results.json`

|JSON key|What it contains|
|---|---|
|`emails`|Email addresses discovered in crawled content.|
|`links`|Discovered URLs and links.|
|`external_files`|Links to documents and other files.|
|`js_files`|JavaScript file URLs.|
|`form_fields`|Discovered form fields.|
|`images`|Image URLs.|
|`videos`|Video URLs.|
|`audio`|Audio URLs.|
|`comments`|HTML comments found in page source.|

### Suggested analysis order

1. `links` — map the website and identify interesting paths.
    
2. `js_files` — inspect JavaScript for references to API endpoints.
    
3. `emails` — collect publicly exposed contact information.
    
4. `external_files` — review publicly accessible documents and their metadata.
    
5. `form_fields` — identify input points for authorized testing.
    
6. `comments` — inspect for development hints or accidental disclosures.
    

Remember: Crawling only discovers what the crawler can reach under its configuration. It does not guarantee complete website coverage or automatically detect vulnerabilities. Use these techniques only on systems you own or have permission to assess.