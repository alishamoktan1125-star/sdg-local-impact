
# Network Analysis – Koteshwor Health Connect

## 1. Website URL

The website was tested using Visual Studio Code Live Server.

Website URL: [Insert your actual Live Server URL]

## 2. HTTP Request and Response

The browser sends HTTP requests to access the website files.

| Resource | HTTP Method | Status Code |
|---|---|---|
| index.html | GET | [Enter observed status] |
| data.json | GET | [Enter observed status] |
| script.js | GET | [Enter observed status] |
| style.css | GET | [Enter observed status] |

## 3. HTTP Response Headers

The following response headers were inspected using Chrome Developer Tools.

| Header | Meaning |
|---|---|
| Content-Type | Identifies the type of content returned by the server. |
| Cache-Control | Gives instructions about caching resources. |
| Last-Modified | Indicates when a resource was last modified. |

## 4. Browser Caching

The website was loaded more than once to observe browser caching.

First load: [Write your observation]

Second load: [Write your observation]

HTTP 304 Not Modified means the browser can use its cached copy because the resource has not changed.

## 5. URL Structure

Example URL: http://127.0.0.1:5500/index.html

- Protocol: HTTP
- Host: 127.0.0.1
- Port: 5500
- Path: /index.html

## 6. DNS Lookup

Command used:

nslookup google.com

Result: [Insert your actual DNS lookup result]

DNS translates domain names into IP addresses.

## 7. Static and Dynamic Content

Static content:
- HTML structure
- CSS styling
- Images and text

Dynamic content:
- Pharmacy cards loaded from data.json.
- Search and category filtering.
- Sorting by opening hours.
- Favourite facilities saved using localStorage.
- New facility submissions.

## 8. Conclusion

The project demonstrates how a browser requests website resources, receives HTTP responses, uses caching, and displays data using HTML, CSS and JavaScript.
