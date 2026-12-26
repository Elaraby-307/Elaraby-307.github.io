---
order: 13
---
# Search Engine Discovery (OSINT)

## 1. What is Search Engine Discovery?

Search Engine Discovery is an OSINT technique that uses search engines (e.g., Google) to collect publicly indexed information about websites, organizations, and individuals.

It helps security professionals discover information that may not be easily accessible through normal website navigation.

### Why Is It Important?
- **Security Assessment:** Discover exposed information and potential vulnerabilities.
- **Information Gathering:** Collect publicly available data about targets.
- **Threat Intelligence:** Identify potential security threats.
- **Competitive Intelligence:** Gather information about organizations and competitors.

> **Note:** Search engines do not index the entire internet, and some information may be hidden or protected.

---

## 2. Search Operators

Search operators help refine search queries and find specific information.

| Operator | Description | Example |
|---|---|---|
| `site:` | Search within a specific domain. | `site:example.com` |
| `inurl:` | Find a term in the URL. | `inurl:login` |
| `filetype:` | Search for specific file types. | `filetype:pdf` |
| `intitle:` | Find a term in the page title. | `intitle:confidential` |
| `intext:` | Search within page content. | `intext:password reset` |
| `allintext:` | Find all specified words in page content. | `allintext:admin password` |
| `allinurl:` | Find all specified words in URLs. | `allinurl:admin panel` |
| `allintitle:` | Find all specified words in titles. | `allintitle:confidential report` |
| `OR` | Match either search term. | `linux OR ubuntu` |
| `AND` | Require both search terms. | `admin AND login` |
| `-` | Exclude a term. | `site:example.com -login` |
| `" "` | Search for an exact phrase. | `"information security"` |
| `*` | Wildcard for unknown words. | `"user * manual"` |
| `..` | Search within a numerical range. | `price 100..500` |

---

## 3. Google Dorking (Google Hacking)

Google Dorking uses advanced search operators to discover publicly indexed information that may expose sensitive data or reveal potential security weaknesses.

### Common Google Dorks

**1. Finding Login Pages**
```text
site:example.com inurl:login
site:example.com (inurl:login OR inurl:admin)
```

**2. Identifying Exposed Documents**
```text
site:example.com filetype:pdf
site:example.com (filetype:xls OR filetype:docx)
```

**3. Finding Configuration Files**
```text
site:example.com inurl:config.php
site:example.com (ext:conf OR ext:cnf)
```

**4. Locating Database Backups**
```text
site:example.com inurl:backup
site:example.com filetype:sql
```

---

## 4. Important Notes

- Google Dorking relies on information already indexed by search engines.
- Search results do not necessarily mean a vulnerability exists.
- Use these techniques only on systems you own or have explicit authorization to assess.
- Avoid accessing, downloading, or disclosing sensitive information.

## 5. Useful Resources

- [Google Advanced Search](https://www.google.com/advanced_search)
- [Google Hacking Database (GHDB)](https://www.exploit-db.com/google-hacking-database)
- [Google Search Operators](https://developers.google.com/search/docs/monitor-debug/search-operators)

---

**Key Takeaway:** Search Engine Discovery is an essential passive reconnaissance technique that helps security researchers gather publicly available information before conducting deeper security assessments.
