
Http_API'S_.net_Fast-Api_RestAPI_Back-end.md
.NET/ASP.NET Core APIs, REST APIs, FastAPI, HTTP protocols, caching, authentication, and cookies) is core backend engineering

# HTTP: Hypertext Transfer Protocol


• Backend Engineering: Building the server-side logic, REST APIs (.NET / ASP.NET Core, Python / FastAPI), databases, authentication (401/403, cookies, tokens), server caching, and HTTP response rules.
• Frontend Engineering: Building the user interface in the browser using HTML, CSS, JavaScript, and frameworks like React or Angular.
• Full-Stack Engineering: Working across both the frontend and the backend (which is why your study notes cover both MDN web technologies and .NET/APIs).

> **Core Concept:** HTTP is an extensible, stateless application-layer protocol for transmitting hypermedia documents (like HTML) and API data over a classical client-server model. State can be added on top of HTTP using cookies (`Set-Cookie` / `Cookie` headers).

---

## 1. Foundational Guides (Recommended Learning Order)

### Basics & Message Flow
* **Overview of HTTP:** Basic features, web architecture role, and protocol stack position.
* **Evolution of HTTP:** Progression from HTTP/0.9, HTTP/1.0, and HTTP/1.1 to HTTP/2 and HTTP/3.
* **A Typical HTTP Session:** Connection setup, request dispatch, and response handling.
* **HTTP Messages:** Structure and purpose of HTTP request and response messages.
* **URIs:** Uniform Resource Identifiers used to locate and describe resources in HTTP requests.
* **MIME Types:** Identifying content formats (`Content-Type` header) for non-HTML payloads.

### Performance & State
* **Compression in HTTP:** Compressing payloads before transmission to improve speed and bandwidth usage.
* **HTTP Caching:** Storing and reusing responses via cache-control headers.
* **Using HTTP Cookies:** Maintaining client-server state across requests via `Set-Cookie` and `Cookie`.
* **Redirections in HTTP:** Forwarding clients between URLs using HTTP redirect responses.
* **HTTP Conditional Requests:** Validating resources with request validators (used for cache validation, resuming downloads, and preventing lost upload updates).
* **HTTP Range Requests:** Fetching partial byte ranges of large files (used for media seeking and pausable downloads).
* **Content Negotiation:** Advertising client format, language, and encoding preferences via `Accept*` headers.

### Connections & Diagnostics
* **Connection Management in HTTP/1.x:** Persistent (`keep-alive`) connections vs. pipelining and their trade-offs.
* **Protocol Upgrade Mechanism:** Upgrading an HTTP/1.1 connection to HTTP/2 or WebSockets (`ws` / `wss`) via the `Upgrade` header.
* **Proxy Servers and Tunneling:** Routing traffic through local or network intermediary proxies.
* **HTTP Client Hints:** Server-initiated opt-in headers to inspect device, network, and user preferences.
* **Network Error Logging (NEL):** Experimental `NEL` response header for receiving browser network fetch error reports.
* **Browser Detection (User-Agent):** Best practices and caveats for rare edge cases requiring UA sniffing.

---

## 2. Security & Privacy Guides

| Mechanism | Purpose |
| :--- | :--- |
| **HTTP Authentication** | Verifying client identity to restrict access to protected resources. |
| **Cross-Origin Resource Sharing (CORS)** | Controlling how servers respond to cross-site HTTP requests from different domains. |
| **Content Security Policy (CSP)** | Restricting allowed resource origins via `Content-Security-Policy` to prevent XSS and data injection. |
| **Cross-Origin Resource Policy (CORP)** | Protecting resources (`<script>`, `<img>`) against cross-origin reads to mitigate speculative side-channel attacks. |
| **Permissions Policy** | Allowing or denying browser APIs and features in a document or embedded `<iframe>` via `Permissions-Policy`. |
| **Mozilla Web Security Guidelines** | Operational best practices for securing web applications. |

---

## 3. HTTP Reference Index

| Reference Section | What It Covers |
| :--- | :--- |
| **HTTP Headers** | Metadata fields controlling message behavior, caching, security, and content negotiation. |
| **HTTP Request Methods** | Action verbs (`GET`, `POST`, `PUT`, `DELETE`, etc.) defining request intent. |
| **HTTP Response Status Codes** | Five outcome classes: `1xx` (Informational), `2xx` (Successful), `3xx` (Redirection), `4xx` (Client Error), `5xx` (Server Error). |
| **CSP Directives** | Individual directives used inside `Content-Security-Policy` headers. |
| **Permissions-Policy Directives** | Individual feature directives used inside `Permissions-Policy` headers. |
| **HTTP Specifications** | Historical and modern IETF/W3C HTTP standards since the early 1990s. |

---

## 4. Developer Tools & Utilities

| Tool | Purpose |
| :--- | :--- |
| **Firefox DevTools (Network Monitor)** | Inspecting live HTTP requests, headers, timings, and payloads in the browser. |
| **`curl`** | Command-line tool for transferring data and testing HTTP, HTTPS, WS, and WSS endpoints. |
| **HTTP Observatory** | Security auditing tool for verifying site HTTP headers and TLS configurations. |
| **REDbot** | Diagnostic tool for checking HTTP cache-related headers and behavior. |
| **`nghttp2`** | C-based HTTP/2 client, server, proxy, load-testing tool, and HPACK encoder/decoder. |

# HTTP Guides Overview

> **Core Concept:** HTTP (HyperText Transfer Protocol) is the foundational, stateless client-server protocol for exchanging resources on the Web—where requests are initiated by the client (usually a browser) and answered by a server.

---

## 1. Core Fundamentals & Architecture

| Topic | Summary |
| :--- | :--- |
| **Overview of HTTP** | Foundational client-server protocol for fetching documents, scripts, stylesheets, and media across the Web. |
| **Evolution of HTTP** | History of HTTP from Tim Berners-Lee's 1989–1991 lab protocol to modern HTTP/2 and HTTP/3 carrying high-resolution multimedia. |
| **HTTP Messages** | Structure of data exchange: **Requests** (sent by clients to trigger actions) and **Responses** (returned by servers). |
| **A Typical HTTP Session** | The three phases of a client-server HTTP session (connection establishment, request/response exchange, connection closure). |
| **Media Types (MIME Types)** | Standardized format identifiers (IETF RFC 6838, e.g., `text/html`, `application/json`) describing the nature of transmitted files/bytes. |
| **Using HTTP Cookies** | Small pieces of server-sent data stored by the browser and sent back on subsequent requests to maintain state over stateless HTTP. |
| **Redirections in HTTP** | URL forwarding techniques using special HTTP redirect responses (`3xx` status codes) to point clients to new locations. |

---

## 2. Performance, Caching & Connection Management

| Topic | Summary |
| :--- | :--- |
| **HTTP Caching** | Storing and reusing previously fetched responses to reduce latency and server load. |
| **HTTP Conditional Requests** | Validating cached resources against server validators (e.g., `ETag`, `Last-Modified`) to avoid re-downloading unchanged files or prevent lost upload updates. |
| **Compression in HTTP** | Reducing payload sizes (up to ~70%) using modern compression algorithms (`gzip`, `Brotli`, `Zstd`) to save bandwidth. |
| **Compression Dictionary Transport** | Using a shared compression dictionary to dramatically shrink the transport size of similar HTTP responses. |
| **Connection Management in HTTP/1.x** | Managing TCP connections via short-lived connections, persistent (`keep-alive`) connections, and HTTP pipelining. |
| **HTTP Range Requests** | Requesting partial byte ranges of a resource—essential for media streaming seek bars and pausable/resumable downloads. |
| **Protocol Upgrade Mechanism** | Upgrading an already established HTTP/1.1 connection to another protocol (such as WebSockets) via the `Upgrade` header. |

---

## 3. Content Negotiation & Client Identification

| Topic | Summary |
| :--- | :--- |
| **Content Negotiation** | Serving different representations of the same URI (language, image format, encoding) based on client preferences (`Accept*` headers). |
| **HTTP Client Hints** | Request headers servers can opt into to learn about a client's device, network speed, and user preferences for adaptive delivery. |
| **User-Agent (UA) Sniffing** | Identifying browser, version, and OS via the `User-Agent` request header *(generally discouraged in favor of feature detection)*. |
| **User-Agent Reduction** | Browser privacy initiative limiting passive, fingerprinting-sensitive details exposed in default `User-Agent` strings. |

---

## 4. Security, Privacy & Access Control

| Topic | Summary |
| :--- | :--- |
| **Cross-Origin Resource Sharing (CORS)** | HTTP-header mechanism (including `OPTIONS` preflight requests) allowing servers to specify which external origins can load resources. |
| **Content Security Policy (CSP)** | Server-sent instructions restricting which scripts, styles, and resources a page is permitted to load/execute to mitigate XSS and injection attacks. |
| **Permissions Policy** | Explicitly allowing or restricting browser APIs and features (e.g., camera, microphone, geolocation) on a site and its embedded iframes. |
| **Fetch Metadata** | Request headers (`Sec-Fetch-*`) giving servers context about how and where a request originated to defend against CSRF and cross-origin leaks. |
| **HTTP Authentication** | Framework for access control using challenge-response schemes (such as the HTTP `Basic` authentication scheme). |
| **IFrame Credentialless** | Loading third-party `<iframe>` content in an ephemeral context without access to cookies or storage, relaxing `COEP` embedding restrictions. |

---

## 5. Networking & Diagnostics

| Topic | Summary |
| :--- | :--- |
| **Proxy Servers and Tunneling** | Routing HTTP traffic through intermediary proxies and HTTP tunnels across local or external networks. |
| **Network Error Logging (NEL)** | Experimental `NEL` response header allowing sites to receive automated browser reports on failed (or successful) network fetches. |
# Overview of HTTP

> **Summary:** HTTP (Hypertext Transfer Protocol) is an extensible, stateless, application-layer client-server protocol used to fetch hypermedia documents (HTML, CSS, JS, images, videos) and exchange API data across the Web.

---

## 1. Position in the Network Protocol Stack

HTTP sits at the **Application Layer**, relying on a reliable transport protocol (typically **TCP**, optionally encrypted with **TLS** for HTTPS, or **QUIC** over UDP in HTTP/3).

```mermaid
block-beta
  columns 1
  block:app["Application Layer: HTTP / HTTPS"]
  end
  block:sec["Security Layer (Optional): TLS"]
  end
  block:trans["Transport Layer: TCP (or QUIC over UDP)"]
  end
  block:net["Network Layer: IP"]
  end
  block:link["Link / Physical Layer: Wi-Fi, Ethernet, Fiber"]
  end
```

---

## 2. Components of HTTP-Based Systems

```mermaid
flowchart LR
    Client["Client (User-Agent)<br/>Browser / cURL / Crawler"]
    Proxy1["Proxy<br/>(Cache / Filter)"]
    Proxy2["Proxy<br/>(Load Balancer)"]
    Server["Web Server<br/>(App + DB + Cache)"]

    Client -- "1. HTTP Request" --> Proxy1
    Proxy1 --> Proxy2
    Proxy2 --> Server
    Server -- "2. HTTP Response" --> Proxy2
    Proxy2 --> Proxy1
    Proxy1 --> Client
```

* **Client (User-Agent):** Any tool initiating requests on behalf of a user (most commonly a web browser, developer tools, or search engine crawlers). The client **always** initiates communication. A browser fetches the initial HTML document, parses it, and sends follow-up requests for CSS, JS, images, and videos.
* **Web Server:** Handles incoming requests and returns responses. Virtually appears as one machine, though behind the scenes it may be a cluster behind a load balancer, or multiple virtual hosts sharing one IP address via the `Host` header.
* **Proxies:** Intermediary machines operating at the application layer between client and server. They can be **transparent** (forwarding unmodified messages) or **non-transparent** (modifying requests) and handle:
  * **Caching** (public CDN caches or private browser caches)
  * **Filtering** (antivirus scanning, parental controls)
  * **Load balancing** across multiple backend servers
  * **Authentication** and access control
  * **Logging** request history

---

## 3. Core Characteristics of HTTP

* **Simple & Human-Readable:** HTTP/1.x messages are plain text. HTTP/2 encapsulates messages into binary frames for efficiency, while preserving the exact same semantics.
* **Extensible:** Custom and standardized **HTTP headers** allow clients and servers to negotiate new features without breaking existing infrastructure.
* **Stateless, Not Sessionless:** HTTP treats every request independently with no memory of prior requests. **HTTP Cookies** (`Set-Cookie` / `Cookie` headers) attach state on top of HTTP to power shopping carts and authenticated sessions.
* **Connection Evolution:**
  * **HTTP/1.0:** Opened a brand-new TCP connection for every single request/response pair.
  * **HTTP/1.1:** Introduced **persistent connections** (`Connection: keep-alive`) and pipelining.
  * **HTTP/2:** Introduced **multiplexing** multiple requests/responses concurrently over a single TCP connection.
  * **HTTP/3:** Uses **QUIC** (built on UDP) for faster, more resilient transport.

---

## 4. What HTTP Headers Can Control

| Capability | How HTTP Controls It |
| :--- | :--- |
| **Caching** | Servers instruct browsers and proxies what to cache and for how long (`Cache-Control`, `ETag`); clients can request fresh copies. |
| **Origin Constraints (CORS)** | Browsers enforce Same-Origin Policy by default; servers send CORS headers to safely permit cross-domain resource sharing. |
| **Authentication** | Restricts access to protected endpoints via `WWW-Authenticate` / `Authorization` headers or cookie-based sessions. |
| **Proxy & Tunneling** | Routes intranet or restricted traffic across network boundaries via HTTP or lower-level SOCKS proxies. |
| **Sessions** | Links stateless requests together using HTTP cookies (`Set-Cookie`). |

---

## 5. Step-by-Step HTTP Session Flow

```mermaid
sequenceDiagram
    participant C as Client (Browser)
    participant S as Server (developer.mozilla.org)

    C->>S: 1. Open TCP (and TLS) Connection
    C->>S: 2. Send HTTP Request (GET / HTTP/1.1)
    S-->>C: 3. Return HTTP Response (200 OK + HTML body)
    Note over C,S: 4. Reuse connection for CSS/JS/images or close TCP connection
```

---

## 6. Anatomy of HTTP Messages

### HTTP Request Structure
```http
GET / HTTP/1.1
Host: developer.mozilla.org
Accept-Language: fr
```

| Part | Description |
| :--- | :--- |
| **HTTP Method** | Action verb or noun defining the operation (`GET`, `POST`, `PUT`, `DELETE`, `HEAD`, `OPTIONS`). |
| **Resource Path** | Target URL path relative to the host (e.g., `/`, `/api/users`). |
| **Protocol Version** | HTTP version used (e.g., `HTTP/1.1`, `HTTP/2`). |
| **Headers** | Key-value metadata conveying client capabilities, host, language, or auth tokens. |
| **Body *(Optional)*** | Payload sent to the server (used with methods like `POST` or `PUT`). |

### HTTP Response Structure
```http
HTTP/1.1 200 OK
Date: Sat, 09 Oct 2010 14:28:02 GMT
Server: Apache
Last-Modified: Tue, 01 Dec 2009 20:18:22 GMT
ETag: "51142bc1-7449-479b075b2891b"
Accept-Ranges: bytes
Content-Length: 29769
Content-Type: text/html

<!doctype html>… (29769 bytes of HTML content)
```

| Part | Description |
| :--- | :--- |
| **Protocol Version** | HTTP version used by the server (e.g., `HTTP/1.1`). |
| **Status Code** | 3-digit numeric outcome code (`200`, `301`, `404`, `500`, etc.). |
| **Status Message** | Human-readable short description of the status code (`OK`, `Not Found`). |
| **Headers** | Key-value metadata describing content type, length, caching rules, and server info. |
| **Body *(Optional)*** | Requested resource payload (HTML, JSON, image bytes, etc.). |

---

## 7. Browser APIs Built on HTTP
* **Fetch API (`fetch()`):** Modern Promise-based JavaScript API for making asynchronous HTTP requests (supersedes legacy `XMLHttpRequest`).
* **Server-Sent Events (`EventSource`):** One-way HTTP streaming API allowing servers to push real-time events to the browser over a persistent HTTP connection.
# Evolution of HTTP

> **Summary:** Created by Tim Berners-Lee and his team at CERN between 1989 and 1991, HTTP evolved from a single-line plain-text protocol into an encrypted, multiplexed binary and UDP-based transport powering modern web applications.

---

## 1. Timeline & Version Comparison

```mermaid
timeline
    title Evolution of HTTP
    1991 : HTTP/0.9 (One-line GET protocol, HTML only)
    1996 : HTTP/1.0 (RFC 1945 — Headers, status codes, Content-Type)
    1997 : HTTP/1.1 (RFC 2068 — Keep-Alive, Host header, caching, pipelining)
    2015 : HTTP/2 (RFC 7540 — Binary framing, multiplexing, HPACK header compression)
    2022 : HTTP/3 (RFC 9114 — Runs over QUIC/UDP, eliminates TCP head-of-line blocking)
```

| Version | Year / RFC | Transport | Format | Key Capabilities & Limitations |
| :--- | :--- | :--- | :--- | :--- |
| **HTTP/0.9** | 1991 | TCP (new per request) | Plain text | Only `GET /path`; no headers, no status codes, HTML responses only. |
| **HTTP/1.0** | 1996 (RFC 1945) | TCP (new per request) | Plain text | Added version numbers, status codes (`200 OK`), HTTP headers, and `Content-Type` (images, CSS, etc.). |
| **HTTP/1.1** | 1997 (RFC 2068 / STD 97) | Persistent TCP (`keep-alive`) | Plain text | Reused TCP connections, added `Host` header (virtual hosting), content negotiation, chunked responses, and cache controls. Suffered from **HTTP Head-of-Line (HoL) blocking** (browsers opened up to 6 parallel TCP connections per origin as a workaround). |
| **HTTP/2** | 2015 (RFC 7540 / 9113) | Single TCP connection | Binary frames | Inspired by Google's **SPDY**; introduced true **multiplexing** over one connection and header compression (**HPACK**). Still susceptible to **TCP-level HoL blocking** on packet loss. |
| **HTTP/3** | 2022 (RFC 9114) | **QUIC** (over UDP) | Binary frames | Preserves HTTP/2 semantics while moving multiplexing onto QUIC/UDP; lost packets only block the affected stream, not all concurrent streams. |

---

## 2. Origins: The Four Building Blocks of the Web (1989–1991)
Originally proposed as *The Mesh* at CERN in 1989 and launched publicly on August 6, 1991, the World Wide Web rested on four core components built over TCP/IP:
1. **HTML:** Textual markup format for hypertext documents.
2. **HTTP:** Protocol for exchanging documents.
3. **WorldWideWeb:** The first client browser/editor.
4. **`httpd`:** Early web server daemon.

---

## 3. Protocol Progression & Message Examples

### HTTP/0.9 — The One-Line Protocol
* **Request:** `GET /my-page.html` (no protocol version, no headers).
* **Response:** Raw HTML file only (no status codes; errors were returned as human-readable HTML pages).

### HTTP/1.0 — Building Extensibility
Added protocol versioning, status lines (`200 OK`), and headers (`User-Agent`, `Content-Type`) so non-HTML assets (like GIFs) could be transmitted—though each asset still required opening a separate TCP connection:

```http
GET /my-page.html HTTP/1.0
User-Agent: NCSA_Mosaic/2.0 (Windows 3.1)

HTTP/1.0 200 OK
Date: Tue, 15 Nov 1994 08:12:31 GMT
Server: CERN/3.0 libwww/2.17
Content-Type: text/html

<HTML>A page with an image <IMG SRC="/my-image.gif"></HTML>
```

### HTTP/1.1 — The Standardized Protocol
* **Persistent Connections (`Connection: keep-alive`):** Reuses an open TCP connection across multiple requests, avoiding repeated TCP handshake and slow-start penalties.
* **`Host` Header:** Allowed multiple domain names to share a single server IP address.
* **Standardized Specifications (2022 Update — STD 97):** HTTP semantics were split cleanly across **RFC 9110** (Semantics), **RFC 9111** (Caching), **RFC 9112** (HTTP/1.1), **RFC 9113** (HTTP/2), and **RFC 9114** (HTTP/3).

---

## 4. Connection Architecture: HTTP/1.1 vs. HTTP/2 vs. HTTP/3

```mermaid
flowchart TB
    subgraph H1["HTTP/1.1 (Sequential over Persistent TCP)"]
        direction LR
        R1["Req 1"] --> S1["Resp 1"] --> R2["Req 2 (Blocked until Resp 1 finishes)"] --> S2["Resp 2"]
    end

    subgraph H2["HTTP/2 (Multiplexed Streams over Single TCP)"]
        direction LR
        M1["Stream 1: HTML<br/>Stream 2: CSS<br/>Stream 3: JS"] <--> TCP["Single TCP Connection<br/>(Packet loss stalls all streams)"]
    end

    subgraph H3["HTTP/3 (Independent Streams over QUIC / UDP)"]
        direction LR
        Q1["Stream 1: HTML"] <--> UDP["QUIC over UDP<br/>(Packet loss only affects its own stream)"]
        Q2["Stream 2: CSS"] <--> UDP
        Q3["Stream 3: JS"] <--> UDP
    end
```

---

## 5. Major Extensions Built on Top of HTTP

| Era | Extension / Standard | Purpose |
| :--- | :--- | :--- |
| **1994+** | **SSL $\rightarrow$ TLS (HTTPS)** | Netscape introduced SSL (later standardized as **TLS**) to encrypt traffic and authenticate servers for e-commerce and private user data. |
| **1996** | **WebDAV / CardDAV / CalDAV** | Extended HTTP for remote file authoring, contacts, and calendars (required explicit server-side extensions). |
| **2000+** | **REST Architecture** | Architectural style using standard HTTP/1.1 methods (`GET`, `POST`, `PUT`, `DELETE`) and URIs to build interoperable web APIs without changing browsers or protocols. |
| **2005+** | **SSE & WebSockets** | **Server-Sent Events** enable server-to-client push over HTTP; **WebSockets** upgrade an HTTP connection to full-duplex communication. |
| **2010s** | **CORS & CSP** | Headers (`Access-Control-Allow-*`, `Content-Security-Policy`) that safely relax or tighten the browser's **Same-Origin Policy**. |
| **2016+** | **Alt-Svc, Client Hints, Cookie Prefixes** | Improved CDN routing (`Alt-Svc`), proactive device/network adaptation (`Client Hints`), and tamper-resistant cookies (`__Secure-`, `__Host-`). |
# A Typical HTTP Session

> **Summary:** Every client-server HTTP session follows three core phases: establishing a transport connection, sending a structured client request, and receiving a structured server response. Since HTTP/1.1, connections stay open so requests and responses can repeat without reconnecting.

---

## 1. The Three Phases of an HTTP Session

```mermaid
sequenceDiagram
    autonumber
    participant Client as Client (User-Agent)
    participant Server as Web Server (Port 80 / 443)

    Client->>Server: Phase 1: Establish TCP Connection
    loop Persistent Connection (HTTP/1.1+)
        Client->>Server: Phase 2: Send HTTP Request (Method + Path + Headers + Body)
        Server-->>Client: Phase 3: Return HTTP Response (Status + Headers + Body)
    end
```

1. **Establish a Connection:** The client initiates an underlying transport connection (usually **TCP**). Default port for HTTP is **80** (omitted in URLs); custom ports like `8000` or `8080` are specified explicitly.
2. **Send a Request:** The client transmits an HTTP request message and waits for a reply.
3. **Receive a Response:** The server processes the request and returns a status code, metadata headers, and optional resource payload.

*(Note: In standard HTTP, the server never pushes data without an explicit client request. Server-initiated updates require APIs like **WebSockets**, **Server-Sent Events**, or the **Push API**.)*

---

## 2. Anatomy of a Client Request

A client request consists of plain-text lines separated by **CRLF** (`\r\n`), organized into **three blocks** separated by a blank line:

```text
┌──────────────────────────────────────────────────────────┐
│ 1. Request Line:  METHOD /path HTTP/1.1                  │
├──────────────────────────────────────────────────────────┤
│ 2. Headers:       Host: developer.mozilla.org            │
│                   Accept-Language: fr                    │
├──────────────────────────────────────────────────────────┤
│                   <Empty Line (CRLF)>                    │
├──────────────────────────────────────────────────────────┤
│ 3. Optional Body: name=Joe%20User&request=...            │
└──────────────────────────────────────────────────────────┘
```

### Example 1: `GET` Request (No Body)
Fetches the root page and signals a preference for French (`Accept-Language: fr`). The trailing blank line tells the server the headers are complete so it can immediately process the request:

```http
GET / HTTP/1.1
Host: developer.mozilla.org
Accept-Language: fr

```

### Example 2: `POST` Request (With Form Payload)
Submits URL-encoded form data to change server state:

```http
POST /contact_form.php HTTP/1.1
Host: developer.mozilla.org
Content-Length: 64
Content-Type: application/x-www-form-urlencoded

name=Joe%20User&request=Send%20me%20one%20of%20your%20catalogue
```

### Core Request Methods (HTTP Verbs)
* **`GET`:** Retrieves a representation of a resource without modifying server state.
* **`POST`:** Submits data to a server to create a resource or alter state (commonly used by HTML forms).

---

## 3. Anatomy of a Server Response

A server response mirrors the three-block structure, replacing the request line with a **status line**:

```text
┌──────────────────────────────────────────────────────────┐
│ 1. Status Line:   HTTP/1.1 200 OK                        │
├──────────────────────────────────────────────────────────┤
│ 2. Headers:       Content-Type: text/html; charset=utf-8 │
│                   Content-Length: 55743                  │
├──────────────────────────────────────────────────────────┤
│                   <Empty Line (CRLF)>                    │
├──────────────────────────────────────────────────────────┤
│ 3. Optional Body: <!doctype html>...                     │
└──────────────────────────────────────────────────────────┘
```

### Example Responses by Outcome

#### `200 OK` (Successful Fetch)
```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Content-Length: 55743
Connection: keep-alive
Cache-Control: s-maxage=300, public, max-age=0
ETag: "2e77ad1dc6ab0b53a2996dfd4653c1c3"

<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>A basic webpage</title></head>
  <body><h1>Basic HTML webpage</h1><p>Hello, world!</p></body>
</html>
```

#### `301 Moved Permanently` (Redirection)
Includes a `Location` header instructing the browser where to fetch the resource next:
```http
HTTP/1.1 301 Moved Permanently
Content-Type: text/html; charset=utf-8
Location: https://developer.mozilla.org/
Content-Length: 325

<!doctype html>… (fallback redirect page)
```

#### `404 Not Found` (Client Error)
Indicates the requested URI does not exist on the server:
```http
HTTP/1.1 404 Not Found
Content-Type: text/html; charset=utf-8
Cache-Control: no-cache, no-store, must-revalidate, max-age=0
Content-Length: 38217

<!doctype html>… (custom 404 error page)
```

---

## 4. Response Status Code Classes

| Code Range | Class | Common Example |
| :--- | :--- | :--- |
| **`1xx`** | Informational | `101 Switching Protocols` |
| **`2xx`** | Successful | `200 OK` — Request succeeded |
| **`3xx`** | Redirection | `301 Moved Permanently` — Resource URI changed permanently |
| **`4xx`** | Client Error | `404 Not Found` — Server cannot locate the requested resource |
| **`5xx`** | Server Error | `500 Internal Server Error` |
# HTTP Messages

> **Summary:** HTTP messages are how clients and servers exchange data—**requests** trigger actions on the server, and **responses** return the outcome. While HTTP/1.x messages are human-readable plain text and HTTP/2+ encapsulates messages into binary frames, the core message semantics remain identical across HTTP/1.1, HTTP/2, and HTTP/3. *(Tip: Inspect live HTTP messages in browser DevTools → **Network** tab or via CLI tools like `curl` and `nghttp`.)*

---

## 1. Anatomy of an HTTP Message (HTTP/1.1)

Both requests and responses consist of a **head** (`start-line` + `headers`), a mandatory **blank line**, and an optional **body**:

```text
┌──────────────────────────────────────────────────────────────────────┐
│  HEAD                                                                │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ 1. Start-Line:  METHOD /target HTTP/1.1  (or HTTP/1.1 200 OK)  │  │
│  ├────────────────────────────────────────────────────────────────┤  │
│  │ 2. Headers:     Key: Value                                     │  │
│  │                 Content-Type: application/json                 │  │
│  └────────────────────────────────────────────────────────────────┘  │
├──────────────────────────────────────────────────────────────────────┤
│  3. Empty Line (CRLF — signals end of metadata/headers)              │
├──────────────────────────────────────────────────────────────────────┤
│  BODY (Optional)                                                     │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ 4. Payload:     JSON, form data, HTML, file bytes, etc.        │  │
│  └────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 2. HTTP Requests

### Request-Line Format
```http
<method> <request-target> <protocol>
```
* **`<method>` (HTTP Verb):** Defines the desired action (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`, `CONNECT`).
* **`<request-target>`:** Identifies the target resource (format varies by method/context).
* **`<protocol>`:** HTTP version (e.g., `HTTP/1.1`; omitted in HTTP/2+ since version is negotiated during connection setup).

### Four Request Target Forms

| Form | Syntax Example | When It Is Used |
| :--- | :--- | :--- |
| **Origin Form** *(Most common)* | `GET /en-US/docs/Web/HTTP/Guides/Messages HTTP/1.1` | Standard requests (`GET`, `POST`, `HEAD`, `OPTIONS`); combined with the `Host` header and optional `?key=value` query string. |
| **Absolute Form** | `GET https://developer.mozilla.org/en-US/docs HTTP/1.1` | Full URL including scheme and authority; used with `GET` when routing through an HTTP proxy. |
| **Authority Form** | `CONNECT developer.mozilla.org:443 HTTP/1.1` | Host and port separated by `:`; used exclusively with `CONNECT` to establish an HTTP tunnel. |
| **Asterisk Form** | `OPTIONS * HTTP/1.1` | Represents the entire server (`*`) rather than a specific resource; used exclusively with `OPTIONS`. |

### Request Headers & Body
* **Headers:** Case-insensitive `Name: Value` pairs on single lines. Split into **Request headers** (context/logic like `Host`, `Cookie`, conditional headers) and **Representation headers** (describe body format/encoding like `Content-Type`, `Content-Length`).
* **Body:** Carries payload data to the server (used only with `POST`, `PUT`, and `PATCH`). Common formats include:
  * **URL-encoded form data:** `name=FirstName+LastName&email=bsmth%40example.com`
  * **JSON payload:** `{"firstName": "Brian", "email": "bsmth@example.com"}`
  * **Multipart form data:** Boundary-delimited sections (`--delimiter123`) for file uploads

```http
POST /users HTTP/1.1
Host: example.com
Content-Type: application/x-www-form-urlencoded
Content-Length: 49

name=FirstName+LastName&email=bsmth%40example.com
```

---

## 3. HTTP Responses

### Status-Line Format
```http
<protocol> <status-code> <reason-phrase>
```
* **`<protocol>`:** HTTP version (`HTTP/1.1`).
* **`<status-code>`:** 3-digit numeric outcome code (`200`, `201`, `302`, `404`, `500`).
* **`<reason-phrase>` *(Optional)*:** Short human-readable summary (`Created`, `OK`, `Not Found`).

### Response Headers & Body
* **Headers:** **Response headers** add message context (`Server`, `Date`, `Location`, `Cache-Control`), while **Representation headers** describe payload format/compression (`Content-Type`, `Content-Encoding`).
* **Body:**
  * **Single-resource body:** Known size (`Content-Type` + `Content-Length`) or streamed in chunks (`Transfer-Encoding: chunked`).
  * **Multiple-resource body:** Multipart payloads (e.g., multi-range responses).
  * **No body:** Statuses like `204 No Content` (or certain `201 Created` responses) omit a body.

```http
HTTP/1.1 201 Created
Content-Type: application/json
Location: http://example.com/users/123

{
  "message": "New user created",
  "user": { "id": 123, "firstName": "Example", "lastName": "Person" }
}
```

---

## 4. HTTP/1.x vs. HTTP/2 Framing & Multiplexing

HTTP/1.1 suffers from **application-level Head-of-Line (HoL) blocking** (each connection waits for a response before sending the next request, forcing browsers to open up to 6 parallel TCP connections per origin) and repeats uncompressed text headers on every request.

HTTP/2 solves this by splitting messages into binary **HEADERS** and **DATA** frames interleaved across numbered **streams** over a single TCP connection, compressing headers with **HPACK**:

```mermaid
flowchart LR
    subgraph HTTP1["HTTP/1.1: Multiple Connections Needed"]
        direction TB
        C1["Client"] -- "TCP Conn 1: GET /index.html" --> S1["Server"]
        C1 -- "TCP Conn 2: GET /style.css" --> S1
    end

    subgraph HTTP2["HTTP/2: Multiplexed Streams on 1 Connection"]
        direction TB
        C2["Client"] <-- "Single TCP Connection<br/>Stream 7 (HEADERS + DATA)<br/>Stream 9 (HEADERS + DATA)" --> S2["Server"]
    end
```

*(Note: HTTP/2 still experiences **transport-level TCP HoL blocking** if a TCP packet is dropped; **HTTP/3** eliminates this by running multiplexed streams over **QUIC / UDP**.)*

### HTTP/2 Pseudo-Headers
HTTP/2 replaces the HTTP/1.x start-line with colon-prefixed (`:`) pseudo-headers:

| Message Type | Pseudo-Header | Replaces / Represents |
| :--- | :--- | :--- |
| **Request** | `:method` | HTTP method (`GET`, `POST`, etc.) |
| **Request** | `:scheme` | Target URI scheme (`http`, `https`) |
| **Request** | `:authority` | Target URI host & port (`www.example.com`) |
| **Request** | `:path` | Target URI path & query string (`/`) |
| **Response** | `:status` | Numeric HTTP response status code (`200`) |

#### Inspecting HTTP/2 Frames with `nghttp`
```bash
nghttp -nv https://www.example.com
```
```http
# Decoded Request HEADERS frame
:method: GET
:path: /
:scheme: https
:authority: www.example.com
accept: */*

# Decoded Response HEADERS frame (stream_id=13)
:status: 200
content-encoding: gzip
cache-control: max-age=604800
content-type: text/html; charset=UTF-8
```
# Media Types (MIME Types)

> **Summary:** A media type (formerly MIME type, standardized in IETF **RFC 6838** and maintained by **IANA**) tells browsers how to process a document, file, or byte stream. Browsers rely on the HTTP `Content-Type` header—**not** the URL's file extension—to interpret resources.

---

## 1. Structure & Classification of a MIME Type

A MIME type requires both a **type** and a **subtype** separated by `/` with no spaces, plus optional `key=value` parameters:

```text
type/subtype;parameter=value
  │     │         │
  │     │         └── Optional modifier (e.g., charset=UTF-8, codecs=..., boundary=...)
  │     └──────────── Specific format (e.g., plain, html, json, png)
  └────────────────── General category (e.g., text, image, application, multipart)
```

* **Case Sensitivity:** Types and subtypes are case-insensitive (conventionally lowercase); parameter values can be case-sensitive.
* **Default Charset:** For `text/*` types without an explicit `charset` parameter, the default is `US-ASCII` unless overridden by the user agent.

```mermaid
flowchart TD
    MIME["MIME Types (IANA Registry)"]
    MIME --> Discrete["Discrete Types<br/>(Single file or medium)"]
    MIME --> Multipart["Multipart Types<br/>(Composite / multi-part payloads)"]

    Discrete --> D1["text (text/plain, text/html, text/css, text/javascript)"]
    Discrete --> D2["image (image/png, image/jpeg, image/webp, image/avif, image/svg+xml)"]
    Discrete --> D3["application (application/json, application/octet-stream, application/wasm, application/pdf)"]
    Discrete --> D4["audio & video (audio/mpeg, video/mp4)"]
    Discrete --> D5["font & model (font/woff2, font/ttf, model/3mf)"]
    Discrete --> D6["example (placeholder only in docs)"]

    Multipart --> M1["multipart (multipart/form-data, multipart/byteranges)"]
    Multipart --> M2["message (message/rfc822, message/partial)"]
```

---

## 2. Essential MIME Types for Web Developers

| MIME Type | Purpose & Browser Behavior |
| :--- | :--- |
| **`text/plain`** | Default for unknown text files; browsers render it directly as plain text. *(Warning: `<link rel="stylesheet">` will ignore CSS served as `text/plain`.)* |
| **`text/html`** | Standard type for all HTML documents. *(Use `application/xml` or `application/xhtml+xml` only if strict XML parsing or `<![CDATA[...]]>` is required.)* |
| **`text/css`** | Mandatory for external CSS stylesheets; misconfigured servers sending `text/plain` or `application/octet-stream` cause browsers to ignore the CSS. |
| **`text/javascript`** | Official standard (RFC 9239) for JavaScript. Legacy types (`application/javascript`, `text/x-javascript`, etc.) exist for backward compatibility only—always serve `text/javascript`. In HTML `<script>`, omit `type` (defaults to JS) or use `type="module"` / `type="importmap"` without parameters. |
| **`application/json`** | Standard structured data format for REST APIs and web apps. |
| **`application/octet-stream`** | Default for unknown binary files; browsers do not execute it and instead trigger a **"Save As"** download prompt. |
| **Safe Web Images** | `image/avif`, `image/webp`, `image/png`, `image/jpeg`, `image/gif`, `image/apng`, `image/svg+xml`. |
| **Audio & Video** | Specify container format (`video/mp4`, `audio/mpeg`) plus optional `codecs` parameter; `<audio>` and `<video>` refuse to play media with invalid MIME types. |

---

## 3. Multipart MIME Types in HTTP

Multipart types bundle multiple distinct parts inside a single HTTP message, separated by a `--<boundary>` delimiter and terminated by `--<boundary>--`.

### A. `multipart/form-data` (HTML Form & File Uploads)
Used when submitting `<form method="post" enctype="multipart/form-data">` or the `FormData` API:

```http
POST / HTTP/1.1
Host: localhost:8000
Content-Type: multipart/form-data; boundary=---------------------------8721656041911415653955004498
Content-Length: 465

-----------------------------8721656041911415653955004498
Content-Disposition: form-data; name="myTextField"

Test
-----------------------------8721656041911415653955004498
Content-Disposition: form-data; name="myFile"; filename="test.txt"
Content-Type: text/plain

Simple file.
-----------------------------8721656041911415653955004498--
```

### B. `multipart/byteranges` (HTTP `206 Partial Content`)
Returned when a client requests multiple byte ranges via the `Range` header:

```http
HTTP/1.1 206 Partial Content
Accept-Ranges: bytes
Content-Type: multipart/byteranges; boundary=3d6b6a416f9b5
Content-Length: 385

--3d6b6a416f9b5
Content-Type: text/html
Content-Range: bytes 100-200/1270

eta http-equiv="Content-type" content="text/html; charset=utf-8" />
--3d6b6a416f9b5
Content-Type: text/html
Content-Range: bytes 300-400/1270

-color: #f0f0f2; margin: 0;
--3d6b6a416f9b5--
```

---

## 4. Server Configuration, MIME Sniffing & Security

* **Why Correct Server Configuration Matters:**
  * Web servers optimize compression and caching based on MIME types.
  * Unrecognized extensions default to `application/octet-stream`, breaking `<video>`/`<audio>` playback, blocking CSS/JS execution, or preventing desktop apps from auto-opening proprietary files (e.g., `application/vnd.mspowerpoint`).
* **MIME Sniffing & Security Risks:**
  * When `Content-Type` is missing or ambiguous, browsers inspect raw bytes to guess the file type (*MIME sniffing*).
  * Attackers can exploit sniffing by uploading malicious HTML/JS disguised as an image or text file.
  * **Mitigation:** Always configure accurate `Content-Type` headers and send `X-Content-Type-Options: nosniff` to disable browser MIME sniffing.
* **Alternative File-Type Indicators (Less Reliable):**
  * **Filename Extensions:** OS-dependent (used on Windows, often ignored on Linux/macOS) and easily spoofed.
  * **Magic Numbers:** Leading signature bytes inside binary files (e.g., `47 49 46 38 39` = `GIF89`, `89 50 4E 47` = `.PNG`), though not all formats define magic numbers.
# Compression in HTTP

> **Summary:** HTTP compression reduces payload sizes by up to **70%**, lowering bandwidth usage and speeding up page loads. Compression operates at three distinct levels: **file format compression**, **end-to-end HTTP compression**, and **hop-by-hop connection compression**.

---

## 1. The Three Levels of Compression

```mermaid
flowchart TB
    L1["1. File Format Compression<br/>(Built into media formats: JPEG, WebP, PNG, MP4, WOFF2)"]
    L2["2. End-to-End HTTP Compression<br/>(Server compresses body via Brotli/Gzip; untouched until Client)"]
    L3["3. Hop-by-Hop Compression<br/>(Compressed/decompressed between intermediate network nodes)"]

    L1 --> L2 --> L3
```

---

## 2. File Format Compression
Media formats already eliminate data redundancy using specialized algorithms:
* **Lossless Compression:** Restores the exact original file byte-for-byte after decompression (e.g., **PNG**, **GIF**).
* **Lossy Compression:** Discards imperceptible visual/audio detail to achieve much smaller file sizes (e.g., **JPEG**, web video codecs).
* **Hybrid Formats:** Formats like **WebP** support both lossless and lossy modes.

> **Important Rule — Never Double-Compress:** Do **not** apply HTTP compression (`gzip` / `br`) to already-compressed binary files (images, audio, video, `.zip`). Re-compressing adds dictionary overhead and CPU cost while often producing a *larger* file.

---

## 3. End-to-End Compression (Primary Web Optimization)
In **end-to-end compression**, the origin server compresses the HTTP message body once, and intermediate proxies/caches pass the compressed payload untouched all the way to the browser.

### Proactive Content Negotiation Flow
1. **Client Request:** Browser advertises supported algorithms in priority order via `Accept-Encoding`.
2. **Server Response:** Server compresses the response body (typically using **Brotli (`br`)** or **Gzip (`gzip`)**), declares the chosen algorithm in `Content-Encoding`, and includes `Vary: Accept-Encoding` so shared caches store separate versions per encoding.

```mermaid
sequenceDiagram
    participant Client as Browser (Client)
    participant Cache as Intermediate Proxy / CDN
    participant Server as Origin Web Server

    Client->>Cache: GET /app.js HTTP/1.1<br/>Accept-Encoding: br, gzip
    Cache->>Server: Forward Request (Accept-Encoding: br, gzip)
    Server-->>Cache: HTTP/1.1 200 OK<br/>Content-Encoding: br<br/>Vary: Accept-Encoding<br/>[Brotli-Compressed Body]
    Cache-->>Client: Forward Compressed Body Untouched
    Note over Client: Browser decompresses body using Brotli
```

### Example HTTP Exchange
```http
# Client Request
GET /index.html HTTP/1.1
Host: example.com
Accept-Encoding: br, gzip

# Server Response
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Content-Encoding: br
Vary: Accept-Encoding
Content-Length: 4120

[Brotli-compressed payload]
```

### Common Algorithms & Server Modules
* **Algorithms:** **`br`** (Brotli — modern standard with superior compression ratios for text/HTML/CSS/JS) and **`gzip`** (universal fallback).
* **Server Configuration:**
  * **Apache:** `mod_deflate`
  * **Nginx:** `ngx_http_gzip_module` (and `ngx_brotli`)
  * **IIS:** `<httpCompression>` element

---

## 4. Compression Dictionary Transport
Modern formats like **Brotli** and **Zstandard (`zstd`)** normally rely on a built-in static dictionary of common web tokens. **Compression Dictionary Transport** allows developers to designate a custom dictionary file—or a previously downloaded version of a resource—for future requests:
* **Delta Updates:** When downloading `app.v2.js`, the browser uses the already-cached `app.v1.js` as a dictionary so the server only transmits the *diff/delta* between versions, dramatically cutting download size and load time.

---

## 5. Hop-by-Hop Compression
Unlike end-to-end compression, **hop-by-hop compression** compresses and decompresses the message body dynamically between individual pairs of adjacent network nodes (proxies) along the route, without altering the underlying resource representation.

```mermaid
sequenceDiagram
    participant Client as Browser
    participant Proxy as Intermediate Proxy
    participant Server as Origin Server

    Client->>Proxy: GET /data (TE: gzip)
    Proxy->>Server: GET /data (No compression headers)
    Server-->>Proxy: 200 OK [Uncompressed Body]
    Note over Proxy: Proxy compresses body on the fly
    Proxy-->>Client: 200 OK (Transfer-Encoding: gzip, chunked)<br/>[Compressed Body]
```

* **Headers Used:** `TE` (sent by receiving node to advertise accepted transfer encodings) and `Transfer-Encoding` (applied per hop).
* **Practical Usage:** Hop-by-hop compression is rarely configured in web servers (Apache, Nginx, IIS). In practice, `Transfer-Encoding` is almost exclusively used for **`Transfer-Encoding: chunked`** to stream responses before the total `Content-Length` is known.

---

## 6. End-to-End vs. Hop-by-Hop Summary

| Feature | End-to-End Compression | Hop-by-Hop Compression |
| :--- | :--- | :--- |
| **Scope** | Origin server $\rightarrow$ Final client (unchanged across proxies) | Node-to-node across individual network hops |
| **Negotiation Headers** | `Accept-Encoding` / `Content-Encoding` + `Vary` | `TE` / `Transfer-Encoding` |
| **Best For** | Text assets (HTML, CSS, JS, JSON, SVG, XML) | Rarely used for compression (`Transfer-Encoding` mainly used for `chunked` streaming) |
# HTTP Caching

> **Summary:** HTTP caching stores responses associated with requests and reuses them for subsequent identical requests—dramatically cutting network latency and offloading database, session, and rendering work from the origin server.

---

## 1. Types of HTTP Caches

```mermaid
flowchart LR
    Client["Client Browser<br/>(Private Cache)"]
    Proxy["ISP / Corporate Proxy<br/>(Shared Proxy Cache)"]
    CDN["CDN / Reverse Proxy<br/>(Shared Managed Cache)"]
    Origin["Origin Server<br/>(App + DB)"]

    Client <--> Proxy <--> CDN <--> Origin
```

| Cache Type | Scope & Location | Key Control Directives & Notes |
| :--- | :--- | :--- |
| **Private Cache** | Tied to a single user (browser cache). Safe for personalized data. | Use `Cache-Control: private` so personalized responses are never stored in shared caches. *(Note: Having a `Cookie` header does not automatically make a response private.)* |
| **Shared Proxy Cache** | Intermediary network proxy shared by multiple users (not controlled by site devs). | Controlled strictly via standard `Cache-Control` headers. Under HTTPS, proxies only tunnel encrypted traffic unless a corporate TLS-bridge proxy is installed. |
| **Shared Managed Cache** | Explicitly deployed by developers to offload origin traffic (CDNs, reverse proxies like Varnish, Service Workers). | Controlled via `Cache-Control`, vendor headers (`CDN-Cache-Control`, `Surrogate-Control`), or dashboard/API invalidation. |

---

## 2. Freshness, Age & Heuristic Caching

* **Fresh vs. Stale:** A cached response is **fresh** while its `Age` (time elapsed since generation) is less than its lifetime (`max-age`), and **stale** once expired.
* **Remaining TTL Calculation:** If a shared cache holds a resource with `max-age=604800` (1 week) for `Age: 86400` (1 day), the receiving browser treats it as fresh for the remaining `518400` seconds (6 days).
* **`Cache-Control: max-age` vs. `Expires`:** HTTP/1.1 `max-age=<seconds>` measures relative elapsed time and supersedes HTTP/1.0 `Expires: <HTTP-date>` (which suffered from clock-skew and date-parsing bugs).
* **Heuristic Caching:** If no `Cache-Control` header is returned, browsers may still cache responses that include `Last-Modified`—typically reusing them for ~10% of the time elapsed since `Last-Modified`. Always set an explicit `Cache-Control` header to avoid unintended heuristic caching.

---

## 3. Cache Keys & the `Vary` Header

By default, caches key responses solely by **URL**. When content negotiation returns different representations for the same URL (e.g., by language or compression), include `Vary` so caches store separate entries per request header value:

```http
Vary: Accept-Language, Accept-Encoding
```

| URL | `Accept-Language` | Cached Representation |
| :--- | :--- | :--- |
| `https://example.com/index.html` | `en-US` | English HTML |
| `https://example.com/index.html` | `ja-JP` | Japanese HTML |

> **Anti-Patterns:** Never put `User-Agent` or `Cookie` in `Vary` (high cardinality destroys cache hit rates). Use feature detection for responsive behavior and `Cache-Control: private` for personalized responses.

---

## 4. Cache Revalidation (Conditional Requests)

Stale responses are not immediately deleted. Instead, the client sends a **conditional request** with validators (`ETag` and/or `Last-Modified`). If unchanged, the server returns **`304 Not Modified`** (with no body), refreshing the cached entry at minimal bandwidth cost:

```mermaid
sequenceDiagram
    participant Client as Browser Cache
    participant Server as Origin Server

    Client->>Server: GET /index.html HTTP/1.1<br/>If-None-Match: "33a64df5"<br/>If-Modified-Since: Tue, 22 Feb 2022 22:00:00 GMT
    alt Resource Unchanged
        Server-->>Client: HTTP/1.1 304 Not Modified (No Body)<br/>Cache-Control: max-age=3600
        Note over Client: Marks cached response fresh again
    else Resource Modified
        Server-->>Client: HTTP/1.1 200 OK<br/>ETag: "99b81ef2"<br/>[Updated Body]
    end
```

* **`ETag` / `If-None-Match` (Preferred):** Server-generated content hash or version token (e.g., `ETag: "33a64df5"`). Takes precedence over `If-Modified-Since`.
* **`Last-Modified` / `If-Modified-Since`:** Timestamp-based validator. RFC 9110 recommends sending **both** `ETag` and `Last-Modified` on `200 OK` responses because crawlers and CMS tools also inspect `Last-Modified`.

---

## 5. `no-cache` vs. `no-store` vs. `private`

| Directive | Meaning & Behavior |
| :--- | :--- |
| **`Cache-Control: no-cache`** | **Can be stored**, but **must revalidate** with the origin server (`304` or `200`) before every reuse. *(Preferred over legacy `max-age=0, must-revalidate`.)* |
| **`Cache-Control: no-store`** | **Must not be stored** in any cache (private or shared). Note: Does *not* delete previously cached copies and disables the browser's instant Back/Forward Cache (`bfcache`). |
| **`Cache-Control: private`** | **Only stored in the client's private browser cache**; forbidden in shared CDNs or proxies. |
| **`Cache-Control: public`** | Explicitly allows shared caches to store responses **even when an HTTP `Authorization` header is present**. |

---

## 6. Browser Reloads, Cache Deletion & Request Collapse

* **Normal Reload (`F5` / Refresh):** Browser sends `Cache-Control: max-age=0` with `If-None-Match` / `If-Modified-Since` to revalidate cached assets (`fetch("/", { cache: "no-cache" })`).
* **Force Reload (`Ctrl+Shift+R`):** Browser sends `Cache-Control: no-cache` and `Pragma: no-cache` without validators, forcing a fresh `200 OK` download (`fetch("/", { cache: "reload" })`).
* **`immutable` Directive:** `Cache-Control: max-age=31536000, immutable` tells browsers never to send revalidation requests on reload for versioned static assets.
* **Deleting Stored Responses:** Once cached in shared intermediaries with a long `max-age`, origin servers cannot remotely purge them via standard HTTP headers (`Clear-Site-Data: "cache"` only clears the user's local browser cache). Use `no-cache` on URLs you must control immediately.
* **Request Collapse:** When multiple identical requests hit a shared cache simultaneously, the cache collapses them into **one** origin request and fans the single response out to all waiting clients. *(Add `Cache-Control: private` to prevent personalized responses from collapsing across users.)*

---

## 7. Production Caching Patterns

### Pattern A: Safe Default for HTML & Dynamic/Personalized Pages
Always serve fresh HTML while still benefiting from `304 Not Modified` revalidation and `bfcache`:
```http
# Public dynamic HTML
Cache-Control: no-cache

# Personalized / authenticated HTML
Cache-Control: no-cache, private
```

### Pattern B: Cache Busting for Static Assets (JS, CSS, Images)
Embed a content hash or version in the asset filename (`bundle.YsAIAAAA.js`, `build.v123.css`) so the URL changes whenever content updates, then cache aggressively with validators and QPACK-friendly `max-age` values (`604800` = 1 week, `2592000` = 1 month, `31536000` = 1 year):

```http
Cache-Control: public, max-age=31536000, immutable
ETag: "YsAIAAAA-QG4G6kCMAMBAAAAAAAoK"
Last-Modified: Tue, 22 Feb 2022 20:20:20 GMT
```
# HTTP Authentication

> **Summary:** Defined in **RFC 7235**, HTTP provides a standardized challenge-response framework for access control—where a server challenges unauthenticated requests (`401` or `407`) and clients reply with credentials in an `Authorization` header.

---

## 1. Challenge-Response Authentication Flow

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser / Client
    participant Server as Web Server

    Client->>Server: GET /protected HTTP/1.1
    Server-->>Client: HTTP/1.1 401 Unauthorized<br/>WWW-Authenticate: Basic realm="Access to the staging site"
    Note over Client: Prompts user for credentials & encodes (UTF-8 -> Base64)
    Client->>Server: GET /protected HTTP/1.1<br/>Authorization: Basic YWxhZGRpbjpvcGVuc2VzYW1l
    alt Valid Credentials & Authorized
        Server-->>Client: HTTP/1.1 200 OK [Protected Content]
    else Invalid Credentials
        Server-->>Client: HTTP/1.1 401 Unauthorized (Retry allowed)
    else Valid Credentials, Insufficient Permissions
        Server-->>Client: HTTP/1.1 403 Forbidden (No retry prompt)
    end
```

### Status Codes & Headers Reference

| Context | Challenge Status | Server Challenge Header | Client Credential Header |
| :--- | :--- | :--- | :--- |
| **Origin Server** | `401 Unauthorized` | `WWW-Authenticate: <scheme> realm="<scope>"` | `Authorization: <scheme> <credentials>` |
| **Proxy Server** | `407 Proxy Authentication Required` | `Proxy-Authenticate: <scheme> realm="<scope>"` | `Proxy-Authorization: <scheme> <credentials>` |

* **`401` vs. `403` vs. `404`:**
  * **`401 Unauthorized` / `407`:** Missing or invalid credentials; the user can retry with different credentials.
  * **`403 Forbidden`:** Credentials are valid, but the user lacks permission to access the resource; browsers will not re-prompt.
  * **`404 Not Found`:** Often returned instead of `401`/`403` when a server wants to hide the existence of a restricted page.
* **Encoding & Browser Rules:** Browsers encode credentials in **UTF-8**, block cross-origin `<img>` requests from triggering auth prompts (preventing credential phishing), and strip legacy `https://example.com` URL credentials.

---

## 2. Common HTTP Authentication Schemes

| Scheme | RFC / Spec | Mechanism & Use Case |
| :--- | :--- | :--- |
| **`Basic`** | RFC 7617 | Sends `username:password` encoded in reversible Base64. Simple and widely supported, **must only be used over HTTPS/TLS**. |
| **`Bearer`** | RFC 6750 | Transmits opaque or JWT bearer tokens to access **OAuth 2.0**-protected APIs and resources. |
| **`Digest`** | RFC 7616 | Hashes credentials with a server nonce (modern browsers support **SHA-256**; legacy MD5 is insecure). |
| **`HOBA`** | RFC 7486 | HTTP Origin-Bound Authentication using digital signatures instead of passwords. |
| **`Mutual`** | RFC 8120 | Mutual authentication between client and server. |
| **`Negotiate` / `NTLM`** | RFC 4599 | Microsoft/Kerberos enterprise network authentication. |
| **`SCRAM`** | RFC 7804 | Salted Challenge Response Authentication Mechanism. |
| **`VAPID`** | RFC 8292 | Voluntary Application Server Identification (used in Web Push). |
| **`AWS4-HMAC-SHA256`** | AWS Docs | Cryptographic request signing for Amazon Web Services APIs. |

---

## 3. Basic Authentication Setup & Security

### Security Caveats
* **Always Require HTTPS/TLS:** Base64 is encoding, *not* encryption—plaintext credentials can be trivially decoded if intercepted over HTTP.
* **CSRF Vulnerability:** Browsers automatically attach `Authorization` headers on every request to that origin (including cross-site requests). Always use `POST` for state-changing actions and validate **CSRF tokens**.

### Server Configuration Examples

#### Apache (`.htaccess` + `.htpasswd`)
```apacheconf
# .htaccess
AuthType Basic
AuthName "Access to the staging site"
AuthUserFile /path/to/.htpasswd
Require valid-user
```
```text
# .htpasswd (keep outside public web root)
aladdin:\$apr1ZjTqBB3fIF9gdYAGlMrs2fuINjHsz.
user2:\$apr1O04r.y2H/vEkesPhVInBByJUkXitA/
```

#### Nginx (`nginx.conf`)
```nginx
location /status {
    auth_basic           "Access to the staging site";
    auth_basic_user_file /etc/nginx/.htpasswd;
}
```
# HTTP Authentication

> **Summary:** Defined in **RFC 7235**, HTTP provides a standardized challenge-response framework for access control—where a server challenges unauthenticated requests (`401` or `407`) and clients reply with credentials in an `Authorization` header.

---

## 1. Challenge-Response Authentication Flow

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser / Client
    participant Server as Web Server

    Client->>Server: GET /protected HTTP/1.1
    Server-->>Client: HTTP/1.1 401 Unauthorized<br/>WWW-Authenticate: Basic realm="Access to the staging site"
    Note over Client: Prompts user for credentials & encodes (UTF-8 -> Base64)
    Client->>Server: GET /protected HTTP/1.1<br/>Authorization: Basic YWxhZGRpbjpvcGVuc2VzYW1l
    alt Valid Credentials & Authorized
        Server-->>Client: HTTP/1.1 200 OK [Protected Content]
    else Invalid Credentials
        Server-->>Client: HTTP/1.1 401 Unauthorized (Retry allowed)
    else Valid Credentials, Insufficient Permissions
        Server-->>Client: HTTP/1.1 403 Forbidden (No retry prompt)
    end
```

### Status Codes & Headers Reference

| Context | Challenge Status | Server Challenge Header | Client Credential Header |
| :--- | :--- | :--- | :--- |
| **Origin Server** | `401 Unauthorized` | `WWW-Authenticate: <scheme> realm="<scope>"` | `Authorization: <scheme> <credentials>` |
| **Proxy Server** | `407 Proxy Authentication Required` | `Proxy-Authenticate: <scheme> realm="<scope>"` | `Proxy-Authorization: <scheme> <credentials>` |

* **`401` vs. `403` vs. `404`:**
  * **`401 Unauthorized` / `407`:** Missing or invalid credentials; the user can retry with different credentials.
  * **`403 Forbidden`:** Credentials are valid, but the user lacks permission to access the resource; browsers will not re-prompt.
  * **`404 Not Found`:** Often returned instead of `401`/`403` when a server wants to hide the existence of a restricted page.
* **Encoding & Browser Rules:** Browsers encode credentials in **UTF-8**, block cross-origin `<img>` requests from triggering auth prompts (preventing credential phishing), and strip legacy `https://example.com` URL credentials.

---

## 2. Common HTTP Authentication Schemes

| Scheme | RFC / Spec | Mechanism & Use Case |
| :--- | :--- | :--- |
| **`Basic`** | RFC 7617 | Sends `username:password` encoded in reversible Base64. Simple and widely supported, **must only be used over HTTPS/TLS**. |
| **`Bearer`** | RFC 6750 | Transmits opaque or JWT bearer tokens to access **OAuth 2.0**-protected APIs and resources. |
| **`Digest`** | RFC 7616 | Hashes credentials with a server nonce (modern browsers support **SHA-256**; legacy MD5 is insecure). |
| **`HOBA`** | RFC 7486 | HTTP Origin-Bound Authentication using digital signatures instead of passwords. |
| **`Mutual`** | RFC 8120 | Mutual authentication between client and server. |
| **`Negotiate` / `NTLM`** | RFC 4599 | Microsoft/Kerberos enterprise network authentication. |
| **`SCRAM`** | RFC 7804 | Salted Challenge Response Authentication Mechanism. |
| **`VAPID`** | RFC 8292 | Voluntary Application Server Identification (used in Web Push). |
| **`AWS4-HMAC-SHA256`** | AWS Docs | Cryptographic request signing for Amazon Web Services APIs. |

---

## 3. Basic Authentication Setup & Security

### Security Caveats
* **Always Require HTTPS/TLS:** Base64 is encoding, *not* encryption—plaintext credentials can be trivially decoded if intercepted over HTTP.
* **CSRF Vulnerability:** Browsers automatically attach `Authorization` headers on every request to that origin (including cross-site requests). Always use `POST` for state-changing actions and validate **CSRF tokens**.

### Server Configuration Examples

#### Apache (`.htaccess` + `.htpasswd`)
```apacheconf
# .htaccess
AuthType Basic
AuthName "Access to the staging site"
AuthUserFile /path/to/.htpasswd
Require valid-user
```
```text
# .htpasswd (keep outside public web root)
aladdin:\$apr1ZjTqBB3fIF9gdYAGlMrs2fuINjHsz.
user2:\$apr1O04r.y2H/vEkesPhVInBByJUkXitA/
```

#### Nginx (`nginx.conf`)
```nginx
location /status {
    auth_basic           "Access to the staging site";
    auth_basic_user_file /etc/nginx/.htpasswd;
}
```
# Redirections in HTTP

> **Summary:** URL redirection (URL forwarding) maps multiple URLs to a resource by returning an HTTP `3xx` status code alongside a `Location` header. Because each redirect adds an extra network round-trip, redirects should be used judiciously.

---

## 1. How HTTP Redirection Works

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser / Crawler
    participant Server as Web Server

    Client->>Server: GET /old-page HTTP/1.1
    Server-->>Client: HTTP/1.1 301 Moved Permanently<br/>Location: https://example.com
    Client->>Server: GET /new-page HTTP/1.1
    Server-->>Client: HTTP/1.1 200 OK [Resource Content]
```

---

## 2. Categories of HTTP Redirects (`3xx` Status Codes)

### Permanent Redirections (Search Engines & Clients Update Stored URLs)

| Code | Text | Method & Body Handling | Typical Use Case |
| :--- | :--- | :--- | :--- |
| **`301`** | Moved Permanently | `GET` unchanged; non-`GET` methods (`POST`) may be converted to `GET` by some clients. | Permanent site reorganization or domain migration (`GET` links). |
| **`308`** | Permanent Redirect | **Method and body strictly unchanged.** | Permanent site/API migration involving non-`GET` (`POST`/`PUT`) requests. |

### Temporary Redirections (Crawlers Do Not Update Canonical URL)

| Code | Text | Method & Body Handling | Typical Use Case |
| :--- | :--- | :--- | :--- |
| **`302`** | Found | `GET` unchanged; non-`GET` methods may be converted to `GET` by some clients. | Resource temporarily moved or undergoing maintenance. |
| **`303`** | See Other | **Always changes method to `GET` (drops request body).** | **Post/Redirect/Get (PRG) pattern:** redirecting after `POST`/`PUT`/`DELETE` so refreshing the confirmation page does not re-submit the unsafe action. |
| **`307`** | Temporary Redirect | **Method and body strictly unchanged.** | Temporary redirect where non-`GET` methods/payloads must be preserved. |

### Special Redirections

| Code | Text | Typical Use Case |
| :--- | :--- | :--- |
| **`300`** | Multiple Choices | Manual selection page listing multiple resource representations (machine-readable choices use `Link` headers with `rel=alternate`). |
| **`304`** | Not Modified | Conditional request response directing the client to reuse its locally cached copy. |

---

## 3. Alternative Redirection Methods & Precedence

When server-level HTTP headers cannot be configured, redirects can be triggered via HTML or JavaScript—though **HTTP redirects are always preferred**:

1. **HTTP Header (`Location` + `3xx`) — Executes 1st:** Handled before any page body is parsed.
2. **JavaScript (`window.location = "https://example.com/";`) — Executes 2nd:** Runs during script execution before full page load completes (or later on user events). Requires JS enabled.
3. **HTML `<meta>` Refresh — Executes 3rd:** Placed inside `<head>`; always set delay to `0` seconds for accessibility compliance:
   ```html
   <head>
     <meta http-equiv="Refresh" content="0; URL=https://example.com/" />
   </head>
   ```

> **Warning:** Never mix HTTP redirects and `<meta>` redirects on the same page—mismatched targets can trigger infinite redirect loops.

---

## 4. Common Use Cases
* **Domain Aliasing:** Forwarding `example.com` $\rightarrow$ `www.example.com` or common domain typos.
* **Forcing HTTPS:** Redirecting insecure `http://` requests to `https://`.
* **Preserving External Links:** Mapping old URLs to new URLs after site restructuring so external backlinks and bookmarks do not break *(fix internal links directly instead of relying on internal redirects)*.
* **Safe Post-Submission & Async Progress Pages (`303 See Other`):** Redirecting after `POST`/`PUT`/`DELETE` operations to prevent duplicate form submissions on page reload, or pointing to a background job status page.

---

## 5. Server Configuration Examples

### Apache (`mod_alias`)
```apacheconf
# Redirect entire domain (302 by default; use 'permanent' or '301' for permanent)
<VirtualHost *:443>
  ServerName example.com
  Redirect permanent / https://www.example.com/
</VirtualHost>

# Regex-based path redirect
RedirectMatch ^/images/(.*)\$ https://example.com
```

### Nginx
```nginx
# Permanent domain-wide HTTPS/www redirect
server {
  listen 80;
  server_name example.com;
  return 301 scheme://www.example.comrequest_uri;
}

# Regex rewrite (use 'redirect' for 302 or 'permanent' for 301)
rewrite ^/images/(.*)\$ https://example.com permanent;
```

### IIS
Configured via the `<httpRedirect>` element in `web.config`.

---

## 6. Redirection Loops
A **redirection loop** occurs when URL A redirects to URL B, which redirects back to URL A (or through a multi-server chain) indefinitely:
* **Server-Detected Loop:** Single server catches the recursion and returns **`500 Internal Server Error`**.
* **Client-Detected Loop:** Multi-server or misconfigured cache/cookie loops are halted by the browser with an *"infinite redirect loop"* error page.
# HTTP Conditional Requests

> **Summary:** Conditional requests execute differently based on preconditions defined by **validators** (`ETag` or `Last-Modified`). They are used for **safe methods (`GET`)** to save bandwidth via cache validation or resumable downloads, and for **unsafe methods (`PUT`, `PATCH`, `DELETE`)** to prevent lost updates through optimistic locking.

---

## 1. Validators & Validation Types

Instead of comparing full files byte-by-byte, servers attach lightweight version metadata (**validators**) to responses:
1. **`ETag` (Entity Tag):** An opaque server-generated version token or content hash (e.g., `"33a64df5"`).
2. **`Last-Modified`:** The timestamp when the resource was last altered.

### Strong vs. Weak Validation
* **Strong Validation (Default):** Guarantees **byte-for-byte identity** (mandatory for resuming partial downloads and strict write locks). Usually implemented via content hashes in `ETag`. *(Note: Reverse proxies/servers like Apache may append `-gzip` to ETags when compressing responses.)*
* **Weak Validation (`W/"..."`):** Treats two versions as equivalent if their **semantic content is unchanged**, even if minor non-essential details (like an ad banner or footer timestamp) differ.

---

## 2. Conditional Request Headers

| Header | Validator Used | Validation Type | Condition to Succeed |
| :--- | :--- | :--- | :--- |
| **`If-Match`** | `ETag` | Strong | Server's current `ETag` matches one listed in the header (or `*` if any version exists). |
| **`If-None-Match`** | `ETag` | Weak | Server's current `ETag` does **not** match any listed in the header (or `*` if resource does not exist yet). |
| **`If-Modified-Since`** | `Last-Modified` | Strong/Weak | Resource was modified **after** the specified date. |
| **`If-Unmodified-Since`** | `Last-Modified` | Strong | Resource has **not** been modified after the specified date. |
| **`If-Range`** | Single `ETag` or Date | Strong | If unchanged, returns `206 Partial Content` for the requested `Range`; if modified, skips `412` error and immediately returns `200 OK` with the full updated resource. |

---

## 3. Use Case 1: Cache Revalidation (`GET`)

When a cached response becomes stale (`Cache-Control` expired), the browser sends `If-None-Match` and `If-Modified-Since`:

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser Cache
    participant Server as Origin Server

    Client->>Server: GET /doc.html (Initial fetch - empty cache)
    Server-->>Client: 200 OK<br/>ETag: "v1" | Last-Modified: Mon, 01 Jan 2026 10:00:00 GMT
    Note over Client: Cache becomes stale after max-age expires
    Client->>Server: GET /doc.html<br/>If-None-Match: "v1"<br/>If-Modified-Since: Mon, 01 Jan 2026 10:00:00 GMT
    alt Resource Unchanged
        Server-->>Client: 304 Not Modified (No Body — saves bandwidth)
        Note over Client: Marks cached copy fresh again
    else Resource Changed
        Server-->>Client: 200 OK + ETag: "v2" + [New Resource Body]
    end
```

---

## 4. Use Case 2: Resuming Partial Downloads (`Range` + `If-Range`)

When a large download is interrupted, the client resumes using `Range` + a validator so parts from different file versions are never stitched together:

```mermaid
sequenceDiagram
    autonumber
    participant Client as Download Client
    participant Server as File Server (Accept-Ranges: bytes)

    Client->>Server: GET /archive.zip<br/>Range: bytes=5000-<br/>If-Range: "etag-v1"
    alt File Unchanged ("etag-v1" still matches)
        Server-->>Client: 206 Partial Content<br/>Content-Range: bytes 5000-9999/10000<br/>[Remaining Bytes]
    else File Modified on Server
        Server-->>Client: 200 OK + ETag: "etag-v2"<br/>[Full Updated File — avoids 412 round-trip]
    end
```

*(Using `If-Match` / `If-Unmodified-Since` instead of `If-Range` returns `412 Precondition Failed` if the file changed, requiring an extra request to restart from byte `0`.)*

---

## 5. Use Case 3: Preventing Lost Updates (Optimistic Locking)

Without conditional headers, concurrent edits cause a **race condition** where the last `PUT` silently overwrites earlier changes. Using `If-Match` enforces **optimistic locking** (first writer wins; stale writers receive `412 Precondition Failed`):

```mermaid
sequenceDiagram
    autonumber
    participant A as Client A
    participant S as Server (Wiki / CMS)
    participant B as Client B

    A->>S: GET /page.md
    S-->>A: 200 OK (ETag: "v1")
    B->>S: GET /page.md
    S-->>B: 200 OK (ETag: "v1")

    Note over A,B: Both clients edit locally at the same time

    A->>S: PUT /page.md (If-Match: "v1") + [Edits A]
    S-->>A: 200 OK (ETag updated to "v2")

    B->>S: PUT /page.md (If-Match: "v1") + [Edits B]
    S-->>B: 412 Precondition Failed ("v1" != "v2")
    Note over B: Client B fetches "v2" and resolves conflict safely
```

---

## 6. Use Case 4: Safe First-Time Resource Upload (`If-None-Match: *`)

To prevent two clients from accidentally overwriting each other when creating a brand-new resource at the same URI, include `If-None-Match: *` (succeeds **only** if no version of the resource currently exists):

```mermaid
sequenceDiagram
    autonumber
    participant A as Client A
    participant S as Server
    participant B as Client B

    A->>S: PUT /new-report.pdf (If-None-Match: *)
    S-->>A: 201 Created (ETag: "v1")

    B->>S: PUT /new-report.pdf (If-None-Match: *)
    S-->>B: 412 Precondition Failed (Resource already exists)
```
# HTTP Conditional Requests

> **Summary:** Conditional requests execute differently depending on preconditions defined by **validators** (`ETag` or `Last-Modified`). They are used with **safe methods (`GET`)** to save bandwidth via cache revalidation or resumable downloads, and with **unsafe methods (`PUT`, `PATCH`, `DELETE`)** to prevent lost updates via optimistic locking.

---

## 1. Validators & Validation Types

Because comparing full files byte-by-byte over the network is impractical, servers attach lightweight version metadata (**validators**) to responses:
1. **`ETag` (Entity Tag):** An opaque server-generated version identifier or content hash (e.g., `"33a64df5"`).
2. **`Last-Modified`:** The date and time the resource was last altered.

### Strong vs. Weak Validation
* **Strong Validation (Default):** Guarantees **byte-for-byte identity** (mandatory for resuming partial downloads and strict write locks). Typically implemented using an MD5/SHA hash in `ETag`. *(Note: Reverse proxies/servers such as Apache's `mod_deflate` may append `-gzip` to ETags when compressing responses.)*
* **Weak Validation (`W/"..."`):** Treats two versions as equivalent if their **semantic content is unchanged**, even if minor non-essential details (like rotating ads or a footer timestamp) differ.

---

## 2. Conditional Request Headers

| Header | Validator Used | Validation Type | Condition to Succeed |
| :--- | :--- | :--- | :--- |
| **`If-Match`** | `ETag` | Strong | Server's current `ETag` equals one listed in the header (or `*` if any version exists). |
| **`If-None-Match`** | `ETag` | Weak | Server's current `ETag` differs from all listed in the header (or `*` if no version exists yet). |
| **`If-Modified-Since`** | `Last-Modified` | Strong/Weak | Resource was modified **more recently** than the specified timestamp. |
| **`If-Unmodified-Since`** | `Last-Modified` | Strong | Resource has **not** been modified since the specified timestamp. |
| **`If-Range`** | Single `ETag` or Date | Strong | If unchanged, returns `206 Partial Content` for the requested `Range`; if modified, skips a `412` error and immediately returns `200 OK` with the full updated resource. |

---

## 3. Use Case 1: Cache Revalidation (`GET`)

When a cached response becomes stale (`Cache-Control` expired), the browser sends `If-None-Match` and `If-Modified-Since`. If unchanged, the server returns **`304 Not Modified`** with no body, refreshing the cache at minimal bandwidth cost:

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser Cache
    participant Server as Origin Server

    Client->>Server: GET /doc.html (Initial fetch — empty cache)
    Server-->>Client: 200 OK<br/>ETag: "v1" | Last-Modified: Mon, 01 Jan 2026 10:00:00 GMT
    Note over Client: Cache becomes stale after max-age expires
    Client->>Server: GET /doc.html<br/>If-None-Match: "v1"<br/>If-Modified-Since: Mon, 01 Jan 2026 10:00:00 GMT
    alt Resource Unchanged
        Server-->>Client: 304 Not Modified (No Body — saves bandwidth)
        Note over Client: Marks cached copy fresh again
    else Resource Changed
        Server-->>Client: 200 OK + ETag: "v2" + [New Resource Body]
    end
```

---

## 4. Use Case 2: Resuming Partial Downloads (`Range` + `If-Range`)

When a large download stops partway through (on a server advertising `Accept-Ranges: bytes`), the client resumes using `Range` paired with a validator so chunks from different file versions are never stitched together into a corrupted file:

```mermaid
sequenceDiagram
    autonumber
    participant Client as Download Client
    participant Server as File Server (Accept-Ranges: bytes)

    Client->>Server: GET /archive.zip<br/>Range: bytes=5000-<br/>If-Range: "etag-v1"
    alt File Unchanged ("etag-v1" still matches)
        Server-->>Client: 206 Partial Content<br/>Content-Range: bytes 5000-9999/10000<br/>[Remaining Bytes]
    else File Modified on Server
        Server-->>Client: 200 OK + ETag: "etag-v2"<br/>[Full Updated File — avoids 412 round-trip]
    end
```

*(Note: Using `If-Match` / `If-Unmodified-Since` instead of `If-Range` returns `412 Precondition Failed` if the file changed, requiring an extra round-trip to restart from byte `0`.)*

---

## 5. Use Case 3: Preventing Lost Updates (Optimistic Locking)

Without conditional headers, concurrent `PUT` edits cause a **race condition** where the slower client silently overwrites the faster client's work. Attaching `If-Match` enforces **optimistic locking** (first writer wins; stale writers receive `412 Precondition Failed`):

```mermaid
sequenceDiagram
    autonumber
    participant A as Client A
    participant S as Server (Wiki / CMS)
    participant B as Client B

    A->>S: GET /page.md
    S-->>A: 200 OK (ETag: "v1")
    B->>S: GET /page.md
    S-->>B: 200 OK (ETag: "v1")

    Note over A,B: Both clients edit locally in parallel

    A->>S: PUT /page.md (If-Match: "v1") + [Edits A]
    S-->>A: 200 OK (ETag updated to "v2")

    B->>S: PUT /page.md (If-Match: "v1") + [Edits B]
    S-->>B: 412 Precondition Failed ("v1" != "v2")
    Note over B: Client B fetches "v2" and resolves conflict safely
```

---

## 6. Use Case 4: Safe First-Time Resource Upload (`If-None-Match: *`)

To prevent two clients from overwriting each other when creating a brand-new resource at the same URI, include `If-None-Match: *` (succeeds **only** if no version of the resource exists yet on an HTTP/1.1+ server):

```mermaid
sequenceDiagram
    autonumber
    participant A as Client A
    participant S as Server
    participant B as Client B

    A->>S: PUT /new-report.pdf (If-None-Match: *)
    S-->>A: 201 Created (ETag: "v1")

    B->>S: PUT /new-report.pdf (If-None-Match: *)
    S-->>B: 412 Precondition Failed (Resource already exists)
```

---

## 7. Server vs. Client Responsibilities

| Scenario | Server / Webmaster Responsibility | Client / Developer Responsibility |
| :--- | :--- | :--- |
| **Caching & Resuming Downloads** | Configure accurate `ETag` and `Last-Modified` headers on responses. | Handled automatically by browsers and download managers. |
| **Optimistic Locking & First Uploads** | Validate incoming preconditions (`If-Match`, `If-None-Match`) and return `412 Precondition Failed` on mismatch. | Explicitly send `If-Match` / `If-None-Match` headers on `PUT`/`PATCH`/`DELETE` requests and handle `412` conflicts in UI/logic. |
# HTTP Range Requests

> **Summary:** An HTTP Range request asks the server to return only specific byte portions of a resource rather than the entire file—powering media player scrubbing/seeking, partial data inspection, and pausable/resumable downloads.

---

## 1. End-to-End Range Request Flow

```mermaid
sequenceDiagram
    autonumber
    participant Client as Client (Player / Downloader)
    participant Server as Web Server

    Client->>Server: HEAD /video.mp4 HTTP/2
    Server-->>Client: 200 OK<br/>Accept-Ranges: bytes<br/>Content-Length: 146515
    Note over Client: Server supports byte ranges; total size = 146,515 bytes

    Client->>Server: GET /video.mp4 HTTP/2<br/>Range: bytes=0-1023
    alt Valid Range & Supported
        Server-->>Client: 206 Partial Content<br/>Content-Range: bytes 0-1023/146515<br/>Content-Length: 1024<br/>[First 1024 bytes]
    else Range Out of Bounds
        Server-->>Client: 416 Range Not Satisfiable
    else Range Requests Unsupported
        Server-->>Client: 200 OK [Full Resource Body]
    end
```

---

## 2. Checking Server Support (`HEAD` + `Accept-Ranges`)

Send a `HEAD` request (`curl -I`) to inspect headers without downloading the payload:

```bash
curl -I https://i.imgur.com/z4d4kWk.jpg
```

```http
HTTP/2 200
content-type: image/jpeg
last-modified: Thu, 02 Feb 2017 11:15:53 GMT
accept-ranges: bytes
content-length: 146515
```

* **`Accept-Ranges: bytes`:** Confirms the server supports range requests (currently `bytes` is the only valid unit).
* **Unsupported Signal:** If `Accept-Ranges` is omitted or set to `Accept-Ranges: none`, partial requests are unsupported (e.g., download managers disable pause/resume).

---

## 3. Requesting Single & Multipart Byte Ranges

### A. Single-Part Range Request
Specify a single inclusive byte interval (`start-end`, zero-indexed) via the `Range` header:

```bash
curl https://i.imgur.com/z4d4kWk.jpg -i -H "Range: bytes=0-1023" --output -
```

```http
HTTP/2 206
content-type: image/jpeg
content-length: 1024
content-range: bytes 0-1023/146515

[1024 bytes of binary image data]
```
* **`Content-Length`:** Size of the **returned slice** (`1024`), not the full file.
* **`Content-Range`:** Position of the slice within the total file (`bytes <start>-<end>/<total-size>`).

### B. Multipart Range Request
Request multiple non-contiguous byte ranges separated by commas:

```bash
curl http://www.example.com -i -H "Range: bytes=0-50, 100-150"
```

The server responds with `Content-Type: multipart/byteranges; boundary=<string>`, wrapping each chunk with its own `Content-Type` and `Content-Range`:

```http
HTTP/1.1 206 Partial Content
Content-Type: multipart/byteranges; boundary=3d6b6a416f9b5
Content-Length: 282

--3d6b6a416f9b5
Content-Type: text/html
Content-Range: bytes 0-50/1270

<!doctype html>
<html lang="en-US">
<head>
    <title>Example Do
--3d6b6a416f9b5
Content-Type: text/html
Content-Range: bytes 100-150/1270

eta http-equiv="Content-type" content="text/html; c
--3d6b6a416f9b5--
```

---

## 4. Conditional Range Requests (`If-Range`)

When resuming an interrupted download, pair `Range` with `If-Range` (accepts **either** a single `ETag` **or** a `Last-Modified` date, never both) to prevent mixing chunks from different file versions:

```http
GET /file.zip HTTP/1.1
Host: example.com
Range: bytes=1024-
If-Range: Wed, 21 Oct 2015 07:28:00 GMT
```
* **If Unchanged:** Server returns **`206 Partial Content`** with the requested remaining bytes.
* **If Modified:** Server ignores `Range` and immediately returns **`200 OK`** with the complete updated file.

---

## 5. Status Codes & Comparison with Chunked Encoding

### Partial Request Status Codes

| Status Code | Meaning |
| :--- | :--- |
| **`206 Partial Content`** | Server fulfilled the `Range` request and returned the requested byte slice(s). |
| **`416 Range Not Satisfiable`** | Requested range is out of bounds (e.g., `first-byte-pos` exceeds the resource's total `Content-Length`). |
| **`200 OK`** | Server does not support range requests (or `If-Range` failed) and transmitted the entire resource instead. |

### Range Requests vs. `Transfer-Encoding: chunked`

| Feature | HTTP Range Requests (`Range`) | Chunked Transfer (`Transfer-Encoding: chunked`) |
| :--- | :--- | :--- |
| **Initiated By** | **Client** (requests specific byte offsets of a known-size file). | **Server** (streams dynamically generated data before total size is known). |
| **Primary Goal** | Random access (video seeking) and pausing/resuming downloads. | Lower latency by sending data immediately without buffering to calculate `Content-Length`. |
| **Compatibility** | Both mechanisms are compatible and can be used independently or together. | Both mechanisms are compatible and can be used independently or together. |

# HTTP Client Hints

> **Summary:** Client Hints are HTTP request headers that allow a server to proactively ask the browser for specific device, network, user-preference, and user-agent details—replacing legacy, fingerprinting-heavy `User-Agent` string parsing with a privacy-preserving opt-in model.

---

## 1. How Client Hints Work (`Accept-CH` & `Critical-CH`)

### Standard Negotiation Flow (`Accept-CH`)
1. **Initial Request:** The browser sends only **low-entropy hints** by default (`Sec-CH-UA`, `Sec-CH-UA-Platform`, `Sec-CH-UA-Mobile`, `Save-Data`).
2. **Server Opt-In:** The server responds with `Accept-CH` listing additional high-entropy hints it wants.
3. **Subsequent Requests:** If permitted by browser privacy/permissions policy, the client attaches those requested headers on all subsequent requests to that origin until the browser session ends (or until cleared via `Accept-CH:` empty header or `Clear-Site-Data: "clientHints"`).

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser
    participant Server as Web Server

    Client->>Server: GET / HTTP/1.1<br/>Sec-CH-UA: "Google Chrome";v="143"<br/>Sec-CH-UA-Platform: "Android"<br/>Sec-CH-UA-Mobile: ?1
    Server-->>Client: 200 OK<br/>Accept-CH: Sec-CH-UA-Model, Sec-CH-UA-Form-Factors<br/>Vary: Sec-CH-UA-Model
    Note over Client: Stores hint preferences for browsing session
    Client->>Server: GET /page2 HTTP/1.1<br/>Sec-CH-UA-Model: "Pixel 9"<br/>Sec-CH-UA-Form-Factors: "Mobile"
    Server-->>Client: 200 OK [Tailored Response]
```

*(Note: Hints can also be requested in HTML via `<meta http-equiv="Accept-CH" content="Width, Downlink, Sec-CH-UA" />`.)*

### Critical Client Hints Flow (`Critical-CH`)
When a hint significantly affects initial page rendering (e.g., `Sec-CH-Prefers-Reduced-Motion`), the server lists it in **both** `Accept-CH`, `Critical-CH`, and `Vary`. If the initial request omitted that header, the browser automatically retries the request before rendering:

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser
    participant Server as Web Server

    Client->>Server: GET / HTTP/1.1 (Missing critical hint)
    Server-->>Client: 200 OK<br/>Accept-CH: Sec-CH-Prefers-Reduced-Motion<br/>Critical-CH: Sec-CH-Prefers-Reduced-Motion<br/>Vary: Sec-CH-Prefers-Reduced-Motion
    Note over Client: Sees missing Critical-CH header; aborts render & retries
    Client->>Server: GET / HTTP/1.1<br/>Sec-CH-Prefers-Reduced-Motion: "reduce"
    Server-->>Client: 200 OK [Reduced-Motion Response]
```

---

## 2. Low-Entropy vs. High-Entropy Hints

| Classification | Privacy / Fingerprinting Risk | Delivery Behavior | Headers Included |
| :--- | :--- | :--- | :--- |
| **Low-Entropy Hints** | Minimal fingerprinting risk. | Sent by default on every request (without needing `Accept-CH`). | `Sec-CH-UA`, `Sec-CH-UA-Mobile` (`?1` phone / `?0` tablet or desktop), `Sec-CH-UA-Platform`, `Save-Data` |
| **High-Entropy Hints** | Higher fingerprinting potential. | Only sent if explicitly requested via `Accept-CH` **and** allowed by user settings/permissions policy. | All other `Sec-CH-*` headers (e.g., `Sec-CH-UA-Model`, `Sec-CH-Device-Memory`, `Downlink`, `RTT`) |

---

## 3. Categories of Client Hint Headers

| Category | Example Headers | What They Communicate |
| :--- | :--- | :--- |
| **User-Agent (UA)** | `Sec-CH-UA`, `Sec-CH-UA-Platform`, `Sec-CH-UA-Mobile`, `Sec-CH-UA-Model`, `Sec-CH-UA-Form-Factors` | Browser brand/major version, OS, mobile flag, device model, and interaction form factor *(also accessible in JS via `navigator.userAgentData`; unavailable in fenced frames)*. |
| **User Preferences** | `Sec-CH-Prefers-Color-Scheme`, `Sec-CH-Prefers-Reduced-Motion`, `Sec-CH-Prefers-Reduced-Transparency` | Mirrors CSS `@media` accessibility/theme preferences so servers can tailor initial HTML/CSS payloads. |
| **Device Characteristics** | `Sec-CH-Device-Memory`, `Sec-CH-DPR`, `Sec-CH-Viewport-Width`, `Sec-CH-Viewport-Height` | Available RAM, device pixel ratio, and viewport dimensions for server-side responsive optimization. |
| **Network Conditions** | `Save-Data`, `Downlink`, `ECT` (Effective Connection Type), `RTT` (Round-Trip Time) | Data-saver preference, bandwidth speed, and network latency. |

---

## 4. Caching Caveats with Client Hints
* **Include Stable Hints in `Vary`:** When a hint alters the returned asset (e.g., `Vary: Accept, Width`), include it in `Vary` so caches store separate versions per variant.
* **Avoid Putting Volatile Network Hints in `Vary`:** Headers like `Downlink` and `RTT` fluctuate constantly—listing them in `Vary` creates near-infinite cache keys and destroys cache hit rates.

# User-Agent Reduction

> **Summary:** User-Agent (UA) reduction is a browser privacy initiative that freezes sensitive details in the legacy `User-Agent` HTTP header and `navigator.userAgent` / `navigator.platform` / `navigator.appVersion` properties—replacing passive fingerprinting with opt-in **User-Agent Client Hints (`Sec-CH-UA-*`)**.

---

## 1. Why User-Agent Reduction Exists
* **Combats Passive Fingerprinting:** Historically, `User-Agent` strings broadcasted granular OS versions, device models, and exact browser build numbers on every request, enabling covert cross-site user tracking.
* **Discourages Fragile Browser Sniffing:** Parsing unstructured UA strings breaks easily when browsers update or spoof tokens. Prefer **feature detection** (e.g., `@supports`, `"geolocation" in navigator`) and **progressive enhancement** over UA parsing.

---

## 2. What Changes After UA Reduction

UA reduction removes **three** high-entropy values from the `User-Agent` string while keeping the overall legacy string format intact:
1. **Exact OS / Platform Version** → Frozen to a fixed constant per OS.
2. **Device Model** → Frozen (e.g., replaced with generic `"K"` on Android).
3. **Minor / Patch Browser Version** → Zeroed out to `0.0.0` (only the **major** version remains accurate).

### Before vs. After Example (Chrome on Android)
```text
Before: Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.12.45 Mobile Safari/537.36
After:  Mozilla/5.0 (Linux; Android 10; K)       AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0  Mobile Safari/537.36
```

### Frozen Platform Templates by OS

| Operating System | Frozen Platform Token in Reduced `User-Agent` |
| :--- | :--- |
| **Android** | `Linux; Android 10; K` |
| **macOS** | `Macintosh; Intel Mac OS X 10_15_7` |
| **Windows** | `Windows NT 10.0; Win64; x64` |
| **ChromeOS** | `X11; CrOS x86_64 14541.0.0` |
| **Linux** | `X11; Linux x86_64` |

---

## 3. Accessing Granular Data When Legitimately Needed

When valid use cases (such as fraud detection, analytics, or serving OS-specific software installers) require exact OS versions, CPU architecture, or device models, use **User-Agent Client Hints** (`Sec-CH-UA-*`) over **HTTPS**:

```mermaid
flowchart LR
    Need["Need Device / Browser Info?"] --> Q1{"Can Feature Detection or<br/>Responsive CSS solve it?"}
    Q1 -- "Yes (Preferred)" --> FD["Use @supports, matchMedia(),<br/>or JS API feature checks"]
    Q1 -- "No (Analytics, Installers, Security)" --> Q2{"Server-Side or<br/>Client-Side JS?"}
    Q2 -- "Server-Side HTTP" --> HTTP["Request via Accept-CH:<br/>Sec-CH-UA-Model, Sec-CH-UA-Platform-Version"]
    Q2 -- "Client-Side JS" --> JS["Use navigator.userAgentData<br/>& getHighEntropyValues()"]
```

### A. Server-Side via HTTP Headers (`Accept-CH`)
1. The server opts in by sending `Accept-CH` in an HTTPS response:
   ```http
   HTTP/1.1 200 OK
   Accept-CH: Sec-CH-UA-Full-Version-List, Sec-CH-UA-Platform-Version, Sec-CH-UA-Model
   ```
2. On subsequent requests (or cross-origin requests explicitly delegated via `Permissions-Policy`), the browser sends the requested high-entropy headers:
   ```http
   Sec-CH-UA: "Chromium";v="143", "Google Chrome";v="143", "Not A(Brand";v="24"
   Sec-CH-UA-Mobile: ?1
   Sec-CH-UA-Platform: "Android"
   Sec-CH-UA-Platform-Version: "16.0.0"
   Sec-CH-UA-Model: "Pixel 9"
   ```

### B. Client-Side via JavaScript (`navigator.userAgentData`)
```js
// 1. Low-entropy properties (synchronous, available immediately)
console.log(navigator.userAgentData.brands);   // [{ brand: 'Google Chrome', version: '143' }, ...]
console.log(navigator.userAgentData.mobile);   // true / false
console.log(navigator.userAgentData.platform); // "Android"

// 2. High-entropy values (asynchronous Promise; browser may gate or omit values)
const ua = await navigator.userAgentData.getHighEntropyValues([
  "architecture",
  "bitness",
  "model",
  "platformVersion",
  "fullVersionList",
]);
console.log(ua.model, ua.platformVersion);
```
# Compression Dictionary Transport

> **Summary:** Compression Dictionary Transport (**RFC 9842**) allows browsers and servers to use a previously downloaded resource or dedicated dictionary file as a shared compression dictionary—enabling **delta compression** (`dcb` for Brotli, `dcz` for Zstandard) so updates like `app.v2.js` only transmit the changed bytes relative to `app.v1.js`. *(Supersedes legacy SDCH.)*

---

## 1. How Delta Compression Flow Works

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser
    participant Server as Web Server

    Client->>Server: GET /js/app.v1.js
    Server-->>Client: 200 OK<br/>Cache-Control: max-age=31536000<br/>Use-As-Dictionary: match="/js/app.*.js", id="dict-v1"
    Note over Client: Stores app.v1.js and registers it as a compression dictionary

    Client->>Server: GET /js/app.v2.js<br/>Accept-Encoding: gzip, br, zstd, dcb, dcz<br/>Available-Dictionary: :pZGm1Av0IEBKARczz7exkNYsZb8LzaMrV7J32a2fFG4=:<br/>Dictionary-ID: "dict-v1"
    Server-->>Client: 200 OK<br/>Content-Encoding: dcb<br/>Vary: accept-encoding, available-dictionary<br/>[Delta-Compressed Payload (only diff bytes)]
    Note over Client: Reconstructs app.v2.js using app.v1.js dictionary
```

---

## 2. Two Ways to Provide a Dictionary

Dictionaries have no special file format or MIME type—they can be existing application files (JS, CSS, WASM) or custom-trained text files (`dictionary.txt`).

### Option A: Use an Existing Resource (`Use-As-Dictionary`)
Attach the `Use-As-Dictionary` response header to an asset the page already loads:
```http
HTTP/1.1 200 OK
Content-Type: text/javascript
Cache-Control: public, max-age=31536000
Use-As-Dictionary: match="/js/app.*.js", id="dictionary-12345"
```
* **`match`:** URL pattern defining which future requests can use this file as a dictionary.
* **`id` *(Optional)*:** Server-friendly identifier echoed back by the client in `Dictionary-ID` alongside the mandatory SHA-256 `Available-Dictionary` hash.

### Option B: Load a Dedicated Dictionary File (`rel="compression-dictionary"`)
For shared templates or standalone dictionaries not already loaded by `<script>` / `<link rel="stylesheet">`, instruct the browser to fetch the dictionary during idle time via HTML or an HTTP `Link` header:
```html
<!-- HTML <link> -->
<link rel="compression-dictionary" href="/dictionary.dat" />
```
```http
# Or HTTP Link response header
Link: </dictionary.dat>; rel="compression-dictionary"
```
*(The dictionary response itself must still return `Use-As-Dictionary: match="..."` and a fresh `Cache-Control` lifetime.)*

---

## 3. Caching & Freshness Rules (Critical Gotcha)

A browser **only** uses a stored dictionary while its `Cache-Control` response is **fresh** (or within a valid `stale-while-revalidate` window):

| `Cache-Control` on Dictionary Response | Browser Dictionary Behavior |
| :--- | :--- |
| **`max-age=31536000`** | **Stored & active** for 1 year. |
| **`max-age=0, stale-while-revalidate=86400`** | **Stored & active** for the 24-hour `stale-while-revalidate` window. |
| **`no-store`** or **`no-cache`** | **Silently dropped**—never used as a dictionary. |
| **`max-age=0, must-revalidate`** | **Silently dropped** (`must-revalidate` cancels `stale-while-revalidate`). |

* **HTML Document Caveat:** Because HTML pages are typically served with `no-cache` or `max-age=0, must-revalidate`, an HTML page usually cannot act as a dictionary for itself.
* **Cache `Vary` Header:** Always include `Vary: accept-encoding, available-dictionary` on dictionary-compressed responses so CDNs and shared caches never serve delta payloads to clients lacking the matching dictionary.

---

## 4. Pre-Compressing Static Assets at Build Time

Dictionary-compressed responses require a specific **magic header** + **32-byte binary SHA-256 hash of the dictionary** prepended to the compressed stream (`openssl` + `brotli` / `zstd`):

### Dictionary-Compressed Brotli (`.dcb`)
```bash
echo -en '\xffDCB' > data.txt.dcb && \
openssl dgst -sha256 -binary dictionary.txt >> data.txt.dcb && \
brotli --stdout -D dictionary.txt data.txt >> data.txt.dcb
```

### Dictionary-Compressed Zstandard (`.dcz`)
```bash
echo -en '\x5e\x2a\x4d\x18\x20\x00\x00\x00' > data.txt.dcz && \
openssl dgst -sha256 -binary dictionary.txt >> data.txt.dcz && \
zstd -D dictionary.txt -f -o tmp.zstd data.txt && \
cat tmp.zstd >> data.txt.dcz
```

---

## 5. Security Restrictions & Browser Support
* **Same-Origin & CORS:** Dictionaries must be same-origin with the resource they compress. Cross-origin dictionary-compressed resources require `crossorigin` attributes and `Access-Control-Allow-Origin` headers.
* **Cache Partitioning & Privacy:** Dictionaries are partitioned per top-level origin (never shared across sites) and may be disabled when cookies are blocked.
* **Content Security Policy (CSP):** Separate dictionaries fetched via `<link rel="compression-dictionary">` must be permitted by `connect-src` (or `default-src`).
* **Browser Support (Limited Availability):** Supported in Chromium-based browsers (Chrome 130+, Edge 130+, Opera 115+, Samsung Internet 28+) and Firefox 161+; not yet supported in Safari.
# Network Error Logging (NEL)

> **Summary:** Network Error Logging (**NEL**) is an experimental HTTP response header (`NEL`) paired with the Reporting API (`Report-To`) that instructs supporting browsers over **HTTPS** to collect and asynchronously send telemetry reports when network fetches fail (or optionally succeed)—capturing client-side DNS, TCP, and HTTP errors that server logs alone never see.

---

## 1. How Network Error Logging Works

```mermaid
sequenceDiagram
    autonumber
    participant Browser as Supporting Browser
    participant Origin as Origin Server (HTTPS)
    participant Collector as Reporting Endpoint

    Browser->>Origin: GET / HTTP/1.1
    Origin-->>Browser: 200 OK<br/>Report-To: {"group":"nel","max_age":31556952,"endpoints":[{"url":"https://example.com"}]}<br/>NEL: {"report_to":"nel","max_age":31556952}
    Note over Browser: Caches NEL policy & reporting group for max_age seconds

    Browser-xOrigin: POST /api/checkout (Fails: DNS / TCP / 4xx / 5xx)
    Note over Browser: Queues network-error JSON report (sampled by failure_fraction)
    Browser->>Collector: POST /reports (Content-Type: application/reports+json)<br/>[{"type":"network-error","body":{...}}]
```

---

## 2. Configuration Headers (`NEL` & `Report-To`)

Requires a **secure origin (`https://`)**. The server defines a reporting group via `Report-To` and binds the NEL policy to it via `NEL`:

```http
Report-To: {
  "group": "nel",
  "max_age": 31556952,
  "endpoints": [
    { "url": "https://example.com/csp-reports" }
  ]
}
NEL: {
  "report_to": "nel",
  "max_age": 31556952,
  "include_subdomains": true,
  "success_fraction": 0.0,
  "failure_fraction": 1.0
}
```

### `NEL` JSON Policy Keys

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **`report_to`** *(Required)* | `string` | — | Name of the reporting group defined in the `Report-To` header. |
| **`max_age`** *(Required)* | `number` | — | Policy lifetime in seconds (e.g., `31556952` = 1 year). The `Report-To` group's `max_age` should be at least as long. |
| **`include_subdomains`** | `boolean` | `false` | If `true` (and enabled on the `Report-To` group), applies NEL to subdomains **only for DNS resolution errors**. |
| **`success_fraction`** | `float` (`0.0`–`1.0`) | `0` | Sampling rate for **successful** fetches (`0` = none reported, `1` = 100% reported). |
| **`failure_fraction`** | `float` (`0.0`–`1.0`) | `1` | Sampling rate for **failed** fetches (`1` = 100% of errors reported). |

---

## 3. Sample Error Report Payloads

Reports are delivered as JSON objects with `"type": "network-error"` and detailed diagnostics inside `"body"`:

### Example A: Application-Phase HTTP Error (`400 Bad Request`)
```json
{
  "age": 20,
  "type": "network-error",
  "url": "https://example.com/previous-page",
  "body": {
    "elapsed_time": 338,
    "method": "POST",
    "phase": "application",
    "protocol": "http/1.1",
    "referrer": "https://example.com/previous-page",
    "sampling_fraction": 1,
    "server_ip": "192.0.2.172",
    "status_code": 400,
    "type": "http.error",
    "url": "https://example.com/bad-request"
  }
}
```

### Example B: DNS-Phase Error (`dns.name_not_resolved`)
*(Note: Because DNS resolution failed, `phase` is `"dns"`, `server_ip` is empty, and `status_code` is `0`.)*
```json
{
  "age": 20,
  "type": "network-error",
  "url": "https://example.com/previous-page",
  "body": {
    "elapsed_time": 18,
    "method": "POST",
    "phase": "dns",
    "protocol": "http/1.1",
    "referrer": "https://example.com/previous-page",
    "sampling_fraction": 1,
    "server_ip": "",
    "status_code": 0,
    "type": "dns.name_not_resolved",
    "url": "https://example-host.com/"
  }
}
```

---

## 4. Predefined NEL Error Types by Phase

### DNS Phase (`phase: "dns"`)
* **`dns.unreachable`:** User's DNS server is unreachable.
* **`dns.name_not_resolved`:** DNS server responded but could not resolve an IP address for the domain.
* **`dns.failed`:** Generic DNS resolution failure (e.g., `SERVFAIL`).
* **`dns.address_changed`:** Server IP changed between policy delivery and error occurrence (report details are downgraded for security).

### Connection / TCP Phase (`phase: "connection"`)
* **`tcp.timed_out`:** TCP connection attempt timed out.
* **`tcp.closed` / `tcp.reset` / `tcp.refused` / `tcp.aborted`:** Connection closed, reset, refused, or aborted at the transport layer.
* **`tcp.address_invalid` / `tcp.address_unreachable`:** Target IP address is invalid or unreachable.
* **`tcp.failed`:** Other unclassified TCP connection failure.

### Application / HTTP Phase (`phase: "application"`)
* **`http.error`:** Server returned an HTTP `4xx` or `5xx` error status code.
* **`http.protocol.error`:** Connection aborted due to an HTTP protocol violation.
* **`http.response.invalid`:** Empty response, `Content-Length` mismatch, or invalid encoding preventing parsing.
* **`http.response.redirect_loop`:** Request aborted after exceeding browser redirect loop limits.
* **`http.failed`:** Other unclassified HTTP-layer failure.

---

## 5. Browser Compatibility Note
* **Experimental Status:** Supported in Chromium-based browsers (**Chrome 71+**, **Edge 79+**, **Opera 58+**, **Samsung Internet 10.2+**); **not supported** in **Firefox** or **Safari**.
# Browser Detection Using the User Agent String (UA Sniffing)

> **Summary:** Parsing the HTTP `User-Agent` header or `navigator.userAgent` ("UA sniffing") to determine browser capabilities is fragile, easily spoofed, and prone to false positives. Always prefer **feature detection**, **progressive enhancement**, and **responsive CSS**—reserving UA parsing strictly as a last resort.

---

## 1. Decision Tree: What to Use Instead of UA Sniffing

```mermaid
flowchart TD
    Start["Need to Adapt Behavior or Layout?"] --> Q1{"Checking API or CSS Support?"}
    Q1 -- "Yes (Most Cases)" --> FD["Use Feature Detection<br/>(@supports, 'api' in navigator)"]
    Q1 -- "No" --> Q2{"Adapting Layout or Touch Input?"}
    Q2 -- "Yes" --> RD["Use Responsive CSS & Media Queries<br/>(Flexbox, Grid, navigator.maxTouchPoints)"]
    Q2 -- "No (Analytics, Security, Downloads)" --> Q3{"Blink / Chromium Client Hints Available?"}
    Q3 -- "Yes" --> CH["Use User-Agent Client Hints<br/>(Accept-CH / navigator.userAgentData)"]
    Q3 -- "No (Last Resort)" --> UA["Careful UA String Parsing<br/>(Check positive & negative tokens)"]
```

---

## 2. Why UA Sniffing Fails
* **Spoofed & Overlapping Tokens:** Browsers routinely embed other browsers' tokens for historical compatibility (e.g., Chrome includes `AppleWebKit`, `like Gecko`, `Chrome`, and `Safari`).
* **Version Drift:** Hardcoding `navigator.userAgent.includes("Chrome")` wrongly assumes every past and future Chrome version supports a feature—and permanently locks out other browsers (Firefox, Safari) that later add support.

---

## 3. Recommended Alternatives

### A. Feature Detection (CSS & JavaScript)
Test directly for the capability you need rather than guessing the browser:
```css
/* CSS Feature Query */
@supports (display: grid) {
  .box {
    display: grid;
    gap: 2rem;
  }
}
```
```js
// JavaScript API Feature Checks
if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(showMap);
}

if (navigator.maxTouchPoints > 1) {
  // Enable multi-touch UI enhancements
}
```

### B. Progressive Enhancement vs. Graceful Degradation
* **Progressive Enhancement (Preferred):** Build a universally functional baseline layer first, then layer advanced capabilities on top for supporting browsers.
* **Graceful Degradation:** Build for modern browsers first, then add fallbacks for older browsers.

### C. User-Agent Client Hints (`Accept-CH`)
For Chromium/Blink browsers, request structured hints explicitly instead of parsing unstructured UA strings:
```http
# Server Response
Accept-CH: Sec-CH-UA-Mobile, Sec-CH-UA-Platform, Sec-CH-UA

# Subsequent Client Request
Sec-CH-UA: "Not A;Brand";v="99", "Chromium";v="96", "Google Chrome";v="96"
Sec-CH-UA-Mobile: ?1
Sec-CH-UA-Platform: "Android"
```

---

## 4. Last-Resort UA String Parsing Reference

If UA parsing is unavoidable (e.g., legacy logs or OS-specific installer links), verify both **required tokens** and **exclusion tokens** to prevent false matches:

### Rendering Engine Detection

| Engine | Must Contain | Notes & False-Positive Traps |
| :--- | :--- | :--- |
| **Blink** | `Chrome/xyz` | Used by Chrome, Edge (79+), Opera (15+), Brave, Vivaldi. |
| **Gecko** | `Gecko/xyz` | Version is stored in `rv:xyz` (e.g., `rv:138.0`), not after `Gecko/`. |
| **WebKit** | `AppleWebKit/xyz` | **Trap:** WebKit/Blink strings contain `like Gecko`—do not match `Gecko` loosely. |
| **Presto / EdgeHTML** | `Opera/xyz` / `Edge/xyz` | Obsolete legacy engines (Opera $\le 12$, Edge $\le 18$). |

### Browser Name Detection

| Browser | Must Contain | Must **Not** Contain |
| :--- | :--- | :--- |
| **Firefox** | `Firefox/xyz` | `Seamonkey/xyz` |
| **SeaMonkey** | `Seamonkey/xyz` | — |
| **Chrome** | `Chrome/xyz` | `Chromium/xyz` or `Edg.*/xyz` |
| **Chromium** | `Chromium/xyz` | — |
| **Safari** | `Safari/xyz` *(user version in `Version/xyz`)* | `Chrome/xyz` or `Chromium/xyz` |
| **Opera (15+)** | `OPR/xyz` | — |

### Device Form Factor (Mobile vs. Desktop)
* **Rule of Thumb:** Check for the substring **`Mobi`** anywhere in the `User-Agent` string (covers Mozilla `Mobile`, WebKit/Blink `Mobile Safari`, and Edge `Mobile/`).
* **Never rely on OS alone:** Android and Windows run on phones, tablets, and desktops alike.
# Browser Detection Using the User Agent String (UA Sniffing)

> **Summary:** Parsing the HTTP `User-Agent` header or `navigator.userAgent` ("UA sniffing") to infer browser capabilities is fragile, easily spoofed, and prone to false positives. Always prefer **feature detection**, **progressive enhancement**, and **responsive CSS**—reserving UA parsing strictly as a last resort.

---

## 1. Decision Tree: What to Use Instead of UA Sniffing

```mermaid
flowchart TD
    Start["Need to Adapt Behavior or Layout?"] --> Q1{"Checking API or CSS Support?"}
    Q1 -- "Yes (Most Cases)" --> FD["Use Feature Detection<br/>(@supports, 'api' in navigator)"]
    Q1 -- "No" --> Q2{"Adapting Layout or Touch Input?"}
    Q2 -- "Yes" --> RD["Use Responsive CSS & Media Queries<br/>(Flexbox, Grid, navigator.maxTouchPoints)"]
    Q2 -- "No (Analytics, Security, Downloads)" --> Q3{"Blink / Chromium Client Hints Available?"}
    Q3 -- "Yes" --> CH["Use User-Agent Client Hints<br/>(Accept-CH / navigator.userAgentData)"]
    Q3 -- "No (Last Resort)" --> UA["Careful UA String Parsing<br/>(Check positive & negative tokens)"]
```

---

## 2. Why UA Sniffing Fails
* **Spoofed & Overlapping Tokens:** Browsers routinely embed other browsers' tokens for historical compatibility (e.g., Chrome includes `AppleWebKit`, `like Gecko`, `Chrome`, and `Safari`).
* **Version Drift:** Hardcoding `navigator.userAgent.includes("Chrome")` wrongly assumes every past and future Chrome version supports a feature—and permanently locks out other browsers (Firefox, Safari) that later add support.

---

## 3. Recommended Alternatives

### A. Feature Detection (CSS & JavaScript)
Test directly for the capability you need rather than guessing the browser:
```css
/* CSS Feature Query */
@supports (display: grid) {
  .box {
    display: grid;
    gap: 2rem;
  }
}
```
```js
// JavaScript API Feature Checks
if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(showMap);
}

if (navigator.maxTouchPoints > 1) {
  // Enable multi-touch UI enhancements
}
```

### B. Progressive Enhancement vs. Graceful Degradation
* **Progressive Enhancement (Preferred):** Build a universally functional baseline layer first, then layer advanced capabilities on top for supporting browsers.
* **Graceful Degradation:** Build for modern browsers first, then add fallbacks for older browsers.

### C. User-Agent Client Hints (`Accept-CH`)
For Chromium/Blink browsers, request structured hints explicitly instead of parsing unstructured UA strings:
```http
# Server Response
Accept-CH: Sec-CH-UA-Mobile, Sec-CH-UA-Platform, Sec-CH-UA

# Subsequent Client Request
Sec-CH-UA: " Not A;Brand";v="99", "Chromium";v="96", "Google Chrome";v="96"
Sec-CH-UA-Mobile: ?1
Sec-CH-UA-Platform: "Android"
```

---

## 4. Last-Resort UA String Parsing Reference

If UA parsing is unavoidable (e.g., legacy logs or OS-specific installer links), verify both **required tokens** and **exclusion tokens** to prevent false matches:

### Rendering Engine Detection

| Engine | Must Contain | Notes & False-Positive Traps |
| :--- | :--- | :--- |
| **Blink** | `Chrome/xyz` | Used by Chrome, Edge (79+), Opera (15+), Brave, Vivaldi. |
| **Gecko** | `Gecko/xyz` | Version is stored in `rv:xyz` (e.g., `rv:138.0`), not after `Gecko/`. |
| **WebKit** | `AppleWebKit/xyz` | **Trap:** WebKit/Blink strings contain `like Gecko`—do not match `Gecko` loosely. |
| **Presto / EdgeHTML** | `Opera/xyz` / `Edge/xyz` | Obsolete legacy engines (Opera $\le 12$, Edge $\le 18$). |

### Browser Name Detection

| Browser | Must Contain | Must **Not** Contain |
| :--- | :--- | :--- |
| **Firefox** | `Firefox/xyz` | `Seamonkey/xyz` |
| **SeaMonkey** | `Seamonkey/xyz` | — |
| **Chrome** | `Chrome/xyz` | `Chromium/xyz` or `Edg.*/xyz` |
| **Chromium** | `Chromium/xyz` | — |
| **Safari** | `Safari/xyz` *(user version in `Version/xyz`)* | `Chrome/xyz` or `Chromium/xyz` |
| **Opera (15+)** | `OPR/xyz` | — |

### Device Form Factor (Mobile vs. Desktop)
* **Rule of Thumb:** Check for the substring **`Mobi`** anywhere in the `User-Agent` string (covers Mozilla `Mobile`, WebKit/Blink `Mobile Safari`, and Edge `Mobile/`).
* **Never rely on OS alone:** Android and Windows run on phones, tablets, and desktops alike.
# Connection Management in HTTP/1.x

> **Summary:** Opening and maintaining TCP connections heavily impacts web performance. HTTP/1.x defines three connection models—**short-lived connections**, **persistent (`keep-alive`) connections**, and **HTTP pipelining**—all operating **hop-by-hop** between consecutive network nodes (`Connection` and `Keep-Alive` headers can be altered by proxies).

---

## 1. Visual Comparison of HTTP/1.x Connection Models

```mermaid
sequenceDiagram
    autonumber
    participant C as Client
    participant S as Server

    rect rgb(245, 245, 245)
    Note over C,S: 1. Short-Lived Connections (HTTP/1.0 Default)
    C->>S: TCP Handshake (Cold Connection)
    C->>S: Request 1
    S-->>C: Response 1 + Close TCP
    C->>S: New TCP Handshake (Cold Connection)
    C->>S: Request 2
    S-->>C: Response 2 + Close TCP
    end

    rect rgb(235, 245, 255)
    Note over C,S: 2. Persistent Connections (HTTP/1.1 Default)
    C->>S: Single TCP Handshake (Warm Connection)
    C->>S: Request 1
    S-->>C: Response 1
    C->>S: Request 2 (Reuses open TCP socket)
    S-->>C: Response 2
    end

    rect rgb(235, 255, 240)
    Note over C,S: 3. HTTP Pipelining (Deprecated / Disabled in Modern Browsers)
    C->>S: Single TCP Handshake
    C->>S: Request 1
    C->>S: Request 2 (Sent before Response 1 arrives)
    S-->>C: Response 1
    S-->>C: Response 2 (Blocked if Response 1 is slow — HoL Blocking)
    end
```

---

## 2. Detailed Breakdown of the Three Models

| Model | Default In | How It Works | Pros & Cons |
| :--- | :--- | :--- | :--- |
| **Short-Lived Connections** | **HTTP/1.0** *(or `Connection: close` in HTTP/1.1)* | Opens a new TCP connection for every single HTTP request and closes it once the response finishes. | **Cons:** High latency from repeated TCP handshakes and inability to benefit from **TCP slow-start** warmup. Only useful for legacy systems or mitigating DoS socket exhaustion. |
| **Persistent (`Keep-Alive`) Connections** | **HTTP/1.1** *(opt-in via `Connection: keep-alive` in HTTP/1.0)* | Keeps the TCP socket open across multiple sequential requests until an idle timeout expires (tunable via `Keep-Alive`). | **Pros:** Eliminates extra TCP handshakes and uses warm TCP congestion windows.<br>**Cons:** Idle sockets consume server memory/file descriptors under heavy load. |
| **HTTP Pipelining** | **Disabled by default** *(superseded by HTTP/2)* | Sends multiple **idempotent** requests (`GET`, `HEAD`, `PUT`, `DELETE`, `OPTIONS`, `TRACE`) back-to-back on one persistent socket without waiting for responses. | **Cons:** Broken by buggy proxies, complex resource prioritization, and suffers from **Head-of-Line (HoL) blocking** (a slow first response delays everything behind it). |

---

## 3. Parallel Connections & Domain Sharding (Legacy Workaround)

Because HTTP/1.1 serializes responses over a single connection, browsers open up to **6 parallel TCP connections per origin/domain** to download assets concurrently.

* **Domain Sharding (Deprecated):** Historically, developers split assets across subdomains (`www1.example.com`, `www2.example.com`, `www3.example.com`) pointing to the same server so browsers would open $6 \times 3 = 18$ parallel connections.
* **Why You Must Avoid It Today:** Under **HTTP/2** and **HTTP/3**, a single multiplexed connection handles parallel prioritized streams efficiently. Domain sharding actually *hurts* HTTP/2 performance by forcing extra TLS handshakes and breaking header compression (modern browsers actively undo it via **connection coalescing**).

```mermaid
flowchart LR
    subgraph Legacy["HTTP/1.1 Domain Sharding (Deprecated)"]
        B1["Browser"] -- "6 TCP Conns" --> D1["www1.example.com"]
        B1 -- "6 TCP Conns" --> D2["www2.example.com"]
    end

    subgraph Modern["HTTP/2+ Connection Coalescing (Standard)"]
        B2["Browser"] <-- "1 Multiplexed Connection" --> D3["example.com"]
    end
```
# Protocol Upgrade Mechanism

> **Summary:** HTTP/1.1 allows a client to upgrade an already established connection to another protocol (most commonly **WebSockets**) using the hop-by-hop `Connection: upgrade` and `Upgrade` headers. The server accepts by returning **`101 Switching Protocols`**, turning the TCP socket into a persistent two-way pipe. *(Note: Explicitly disallowed in HTTP/2 and HTTP/3.)*

---

## 1. How an HTTP/1.1 Protocol Upgrade Works

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser / Client
    participant Server as Web Server

    Client->>Server: GET /chat HTTP/1.1<br/>Connection: upgrade<br/>Upgrade: websocket<br/>Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==<br/>Sec-WebSocket-Version: 13
    alt Server Supports & Accepts Upgrade
        Server-->>Client: HTTP/1.1 101 Switching Protocols<br/>Connection: upgrade<br/>Upgrade: websocket<br/>Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
        Note over Client,Server: Connection becomes a full-duplex two-way WebSocket pipe
    else Server Does Not Upgrade
        Server-->>Client: HTTP/1.1 200 OK (Ignores Upgrade) or 426 Upgrade Required
    end
```

### Key Rules
* **Hop-by-Hop Mechanism:** Because `Upgrade` only applies to the immediate connection between two nodes, it **must** also be listed inside the `Connection: upgrade` header so intermediate proxies know not to forward it blindly.
* **Optional Handshake:** A client invites the server with preferred protocols in descending order (`Upgrade: example/1, foo/2`); the server can accept (`101 Switching Protocols`) or ignore it and reply with a normal `200 OK`.
* **HTTP/1.1 Only:** HTTP/2 and HTTP/3 forbid the `Upgrade` header mechanism (they use native stream multiplexing or RFC 8441 Extended CONNECT instead).

---

## 2. Primary Use Case: Upgrading to WebSockets

In JavaScript, instantiating `WebSocket` automatically performs the HTTP/1.1 upgrade handshake over `ws://` (unencrypted) or `wss://` (TLS-encrypted):

```js
const socket = new WebSocket("wss://destination.server.ext", "optionalSubprotocol");
```

### Wire-Level WebSocket Handshake Example
```http
# Client Request
GET /chat HTTP/1.1
Host: https://example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Protocol: chat, superchat
Sec-WebSocket-Version: 13

# Server Response
HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
Sec-WebSocket-Protocol: chat
```

---

## 3. WebSocket Upgrade Headers Reference

| Header | Direction | Purpose & Format |
| :--- | :--- | :--- |
| **`Sec-WebSocket-Key`** | Request | Auto-generated random base64 nonce confirming a genuine WebSocket handshake (cannot be spoofed via `fetch()` or `XMLHttpRequest`). |
| **`Sec-WebSocket-Accept`** | Response | Server proves handshake validity by concatenating `Sec-WebSocket-Key` + `"258EAFA5-E914-47DA-95CA-C5AB0DC85B11"`, taking the **SHA-1** hash, and **Base64-encoding** it. |
| **`Sec-WebSocket-Version`** | Request / Response | Client sends desired version (latest standard is `13`). If unsupported, server responds with `426 Upgrade Required` and lists supported versions in `Sec-WebSocket-Version`. |
| **`Sec-WebSocket-Protocol`** | Request / Response | Comma-separated list of subprotocols in preference order; server echoes back the single chosen subprotocol. |
| **`Sec-WebSocket-Extensions`** | Request / Response | Comma-separated list of protocol-level extensions with optional semicolon parameters (e.g., `superspeed, colormode; depth=16`). |
# Proxy Servers and Tunneling

> **Summary:** Proxy servers act as intermediaries between clients and servers—either on the client side (**forward proxies**) or in front of backend infrastructure (**reverse proxies**)—while **HTTP tunneling (`CONNECT`)** encapsulates lower-level TCP/TLS traffic through an HTTP proxy.

---

## 1. Forward Proxy vs. Reverse Proxy

```mermaid
flowchart LR
    subgraph Forward["Forward Proxy (Acts on behalf of Clients)"]
        direction LR
        C1["Client A"] --> FP["Forward Proxy<br/>(Gateway / Cache / Anonymity)"]
        C2["Client B"] --> FP
        FP -- "Hides Client IPs" --> Internet["Origin Servers"]
    end

    subgraph Reverse["Reverse Proxy (Acts on behalf of Servers)"]
        direction LR
        Users["Internet Clients"] --> RP["Reverse Proxy<br/>(Load Balancer / TLS / Cache)"]
        RP -- "Hides Server Topology" --> S1["Backend Server 1"]
        RP --> S2["Backend Server 2"]
    end
```

| Type | Who It Protects / Represents | Primary Use Cases |
| :--- | :--- | :--- |
| **Forward Proxy** *(Gateway / Tunnel)* | Represents **clients** (e.g., corporate network gateway, VPN/Tor node). | Bandwidth caching, outbound content filtering/access control, hiding client IP addresses. |
| **Reverse Proxy** | Represents **origin servers** (e.g., Nginx, Cloudflare, AWS ALB). | **Load balancing** across multiple servers, **caching** static assets, **TLS termination** (decryption), **compression**, and hiding backend server IPs. |

---

## 2. Proxy Forwarding Headers

Because proxies replace the client's network connection with their own, origin servers lose the original client's IP, host, and protocol unless the proxy attaches forwarding headers:

| Header | Standard Status | Purpose |
| :--- | :--- | :--- |
| **`Forwarded`** | **Official Standard** (RFC 7239) | Standardized single header carrying original client IP, proxy IP, host, and protocol (`Forwarded: for=192.0.2.60;proto=https;by=203.0.113.43`). |
| **`X-Forwarded-For`** | De-facto standard | Comma-separated list of originating client and intermediate proxy IP addresses. |
| **`X-Forwarded-Host`** | De-facto standard | Original `Host` header requested by the client before hitting the proxy/load balancer. |
| **`X-Forwarded-Proto`** | De-facto standard | Original protocol scheme (`http` or `https`) used by the client to connect to the proxy. |
| **`Via`** | Official Standard | Added by both forward and reverse proxies in requests and responses to identify the proxy chain itself. |

---

## 3. HTTP Tunneling (`CONNECT` Method)

HTTP tunneling encapsulates a lower-level protocol (**TCP / TLS**) inside an **HTTP** connection so a client behind an HTTP proxy can establish an end-to-end encrypted **HTTPS (port 443)** session without the proxy decrypting the traffic:

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser (Behind Proxy)
    participant Proxy as HTTP Forward Proxy
    participant Origin as HTTPS Server (Port 443)

    Client->>Proxy: CONNECT example.com:443 HTTP/1.1<br/>Host: example.com:443
    Proxy->>Origin: Opens raw TCP connection to example.com:443
    Proxy-->>Client: HTTP/1.1 200 Connection Established
    Note over Client,Origin: Proxy blindly relays raw TCP bytes (Encrypted TLS Handshake + HTTPS Traffic)
```

*(Note: Many proxies restrict `CONNECT` strictly to port `443` or disable it entirely for security.)*

---

## 4. Proxy Auto-Configuration (`proxy.pac`)

A **PAC file** (`proxy.pac`, served with MIME type `application/x-ns-proxy-autoconfig`) contains a JavaScript `FindProxyForURL(url, host)` function that tells browsers whether to connect directly or route requests through a proxy:

```js
function FindProxyForURL(url, host) {
  // Connect directly if internal DNS resolves the host; otherwise route via proxy
  if (isResolvable(host)) {
    return "DIRECT";
  }
  return "PROXY proxy.example.com:8080";
}
```
# Practical Security Implementation Guides

> **Summary:** A prioritized web security implementation roadmap aligned with **MDN HTTP Observatory** audits and Mozilla internal security standards—ordered from highest impact and lowest implementation effort to advanced defenses.

---

## 1. Prioritized Security Rollout Roadmap

```mermaid
flowchart LR
    P1["Phase 1: Transport & HTTPS<br/>(TLS Config, HTTPS Assets,<br/>HTTP→HTTPS Redirect, HSTS)"]
    P2["Phase 2: Request & Session Defense<br/>(Clickjacking, CSRF,<br/>Secure Cookies, CORP)"]
    P3["Phase 3: Content & Origin Control<br/>(MIME Sniffing, CSP,<br/>CORS, Referrer Policy)"]
    P4["Phase 4: Hardening & Hygiene<br/>(SRI for CDNs, robots.txt,<br/>Form Autocomplete)"]

    P1 --> P2 --> P3 --> P4
```

---

## 2. HTTP Security Fundamentals (Ordered by Priority)

| # | Security Control | Impact | Difficulty | Required | Summary & Implementation Goal |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **TLS Configuration** | Medium | Medium | **Yes** | Configure the strongest modern **Transport Layer Security (TLS)** protocols and cipher suites supported by your user base. |
| **2** | **TLS: Resource Loading** | **Maximum** | Low | **Yes** | Load all active (`<script>`, `<iframe>`, CSS) and passive (`<img>`, `<video>`) subresources over **HTTPS** to prevent mixed-content vulnerabilities. |
| **3** | **TLS: HTTP Redirection** | **Maximum** | Low | **Yes** | Permanently redirect `http://` website traffic to `https://`; disable plain HTTP completely on API endpoints. |
| **4** | **TLS: HSTS Implementation** | High | Low | **Yes** | Send `Strict-Transport-Security` (**HSTS**) headers instructing browsers to connect strictly over HTTPS even if a user enters `http://`. |
| **5** | **Clickjacking Prevention** | High | Low | **Yes** | Restrict whether and where your site can be embedded in an `<iframe>` using `Content-Security-Policy: frame-ancestors` (and legacy `X-Frame-Options`). |
| **6** | **CSRF Prevention** | High | Varies | Varies | Defend state-changing requests against **Cross-Site Request Forgery** using anti-CSRF tokens, `SameSite` cookies, and Fetch Metadata checks. |
| **7** | **Secure Cookie Configuration** | High | Medium | **Yes** | Lock down cookies with `Secure`, `HttpOnly`, `SameSite`, tight `Path`/`Domain` scopes, and `__Host-` / `__Secure-` prefixes. |
| **8** | **CORP Implementation** | High | Medium | **Yes** | Send `Cross-Origin-Resource-Policy` (**CORP**) to block unauthorized cross-origin reads and mitigate speculative side-channel attacks (e.g., Spectre). |
| **9** | **MIME Type Verification** | Low | Low | No | Serve accurate `Content-Type` headers and set `X-Content-Type-Options: nosniff` to prevent browser MIME sniffing. |
| **10** | **CSP Implementation** | High | High | **Yes** | Enforce a strict **Content Security Policy (CSP)** controlling allowed script, style, and fetch origins to mitigate **Cross-Site Scripting (XSS)** and data injection. |
| **11** | **CORS Configuration** | High | Low | **Yes** | Configure **Cross-Origin Resource Sharing (CORS)** (`Access-Control-Allow-Origin`) to explicitly whitelist trusted external origins allowed to read API/page responses. |
| **12** | **Referrer Policy Configuration** | Low | Low | **Yes** | Set `Referrer-Policy` (e.g., `strict-origin-when-cross-origin`) to protect user privacy and prevent leaking sensitive internal URL paths/tokens via `Referer`. |
| **13** | **`robots.txt` Configuration** | Low | Low | No | Instruct search engine crawlers which site paths should not be indexed or crawled *(note: not an access-control security boundary)*. |
| **14** | **SRI Implementation** | Low | Low | No | Add **Subresource Integrity (`integrity="sha384-..."`)** attributes to third-party CDN `<script>` and `<link>` tags to detect tampered files. |

---

## 3. User Information Security & Auditing Resources

* **Form Autocompletion Control:** Configure `autocomplete="off"` or semantic autofill tokens (`autocomplete="new-password"`, `autocomplete="one-time-code"`) on sensitive form inputs to prevent browsers from storing or auto-filling confidential user data improperly.
* **Security Auditing & Standards:**
  * **MDN HTTP Observatory:** Automated scanner that grades a site's HTTP security headers and links directly to remediation steps.
  * **OWASP Cheatsheet Series & Attack Guides:** Industry-standard defensive checklists for authentication, session management, XSS, and CSRF prevention.
# Content Security Policy (CSP) Implementation

> **Summary:** The `Content-Security-Policy` (**CSP**) HTTP response header restricts which scripts, styles, and resources a page can load and execute—primarily mitigating **Cross-Site Scripting (XSS)** alongside output encoding and sanitization, while also defending against **clickjacking** (`frame-ancestors`) and **MiTM downgrades** (`upgrade-insecure-requests`).

---

## 1. Strict CSP vs. Allowlist CSP

A **Strict CSP** (using cryptographic **nonces** or **hashes** plus `'strict-dynamic'`) is strongly preferred over domain-based allowlists, which grow unwieldy and often whitelist compromised or open-redirect third-party domains:

```mermaid
flowchart TD
    Start["Choose CSP Strategy"] --> Q1{"Can Server Generate<br/>Per-Request Nonces?"}
    Q1 -- "Yes (Dynamic SSR / API)" --> Nonce["Nonce-Based Strict CSP<br/>script-src 'nonce-{RANDOM}' 'strict-dynamic'"]
    Q1 -- "No (Static HTML / CDN)" --> Hash["Hash-Based Strict CSP<br/>script-src 'sha256-{HASH}' 'strict-dynamic'"]
    Nonce --> Harden["Add Mandatory Hardening:<br/>object-src 'none'; base-uri 'none';"]
    Hash --> Harden
    Harden --> Report["Test First via<br/>Content-Security-Policy-Report-Only"]
    Report --> Enforce["Switch to Enforced<br/>Content-Security-Policy"]
```

### What a Strict CSP Automatically Blocks
* **Injected `<script>` tags** lacking the valid server-generated nonce or matching content hash.
* **Inline event handlers** (`onclick="..."`, `onload="..."`) and `javascript:` URLs.
* **Dynamic code evaluation** (`eval()`, `new Function()`, string-based `setTimeout()`).
* **Legacy plugin embeds** (`object-src 'none'`).
* **Base URL hijacking** (`base-uri 'none'`).

---

## 2. Step-by-Step Implementation Workflow

### Step 1: Test Safely in Report-Only Mode
Deploy `Content-Security-Policy-Report-Only` first with both `report-to` (modern standard paired with `Reporting-Endpoints`) and `report-uri` (legacy fallback for full cross-browser coverage) so violations are logged without breaking live users:

```http
Reporting-Endpoints: csp-endpoint="https://example.com"
Content-Security-Policy-Report-Only:
  default-src 'self';
  script-src 'nonce-rAnd0m123' 'strict-dynamic';
  object-src 'none';
  base-uri 'none';
  report-uri https://example.com;
  report-to csp-endpoint;
```

### Step 2: Attach Nonces or Hashes to Trusted Scripts
* **Dynamic Content (Nonces):** Server generates a fresh, cryptographically random nonce per HTTP response and injects it into both the CSP header and `<script nonce="rAnd0m123">`.
* **Static Content (Hashes):** Compute the SHA-256/384/512 hash of inline scripts (and add `integrity="sha384-..."` for external scripts).
* **Transitive Third-Party Scripts (`'strict-dynamic'`):** Allows a trusted nonce/hash-verified script to dynamically load secondary third-party scripts without needing individual nonces on every downstream script.

### Step 3: Refactor Disallowed Patterns
* Replace inline HTML handlers (`<button onclick="save()">`) with `element.addEventListener("click", save)` inside external/nonced scripts.
* Eliminate `eval()` calls.
* *(Only if refactoring is temporarily impossible)*: `'unsafe-hashes'` allows specific hashed inline event handlers, and `'unsafe-eval'` permits `eval()`—both weaken security and should be temporary.

### Step 4: Fallback Policy (If Strict CSP Is Not Feasible)
If a strict nonce/hash CSP cannot be adopted immediately, enforce an HTTPS-only baseline allowlist rather than having no policy:
```http
Content-Security-Policy: default-src https:; object-src 'none'; base-uri 'none';
```

*(Note: If HTTP response headers cannot be configured, place `<meta http-equiv="Content-Security-Policy" content="...">` as the **first** `<meta>` tag inside `<head>`, though `frame-ancestors` and reporting directives are ignored in `<meta>` tags.)*

---

## 3. Dangerous Directives to Avoid

| Anti-Pattern | Why It Is Dangerous |
| :--- | :--- |
| **`'unsafe-inline'`** | Allows any injected `<script>` or `onclick` payload to execute, completely defeating XSS protection. |
| **`data:` URIs** (in `script-src`, `object-src`, `default-src`) | Allows attackers to execute arbitrary base64-encoded JavaScript payloads (`data:text/javascript,...`). |
| **Overly broad wildcards** (`*`, `http:`, `https://*.googleapis.com`) | Permits attackers to load malicious scripts hosted on shared CDNs or user-controlled subdomains. |
# Cross-Origin Resource Policy (CORP) Implementation

> **Summary:** `Cross-Origin-Resource-Policy` (**CORP**) is an HTTP response header that defends resources against unauthorized `no-cors` cross-origin embedding (such as via `<script>` or `<img>` tags), mitigating speculative side-channel attacks (**Spectre**) and **Cross-Site Script Inclusion (XSSI)** by turning disallowed responses into network errors before they enter the embedder's process memory.

---

## 1. How CORP & Cross-Origin Isolation Work

```mermaid
sequenceDiagram
    autonumber
    participant Embedder as Cross-Origin Page (evil.example)
    participant Browser as Browser Security Boundary
    participant Provider as Resource Server (bank.example)

    Embedder->>Browser: <img src="https://bank.example"> (no-cors)
    Browser->>Provider: GET /secret-chart.png
    Provider-->>Browser: 200 OK<br/>Cross-Origin-Resource-Policy: same-origin
    Note over Browser: Origin mismatch (evil.example != bank.example)
    Browser--xEmbedder: Blocks response as Network Error (never enters renderer memory)
```

### Why Same-Origin Policy (SOP) Alone Is Not Enough
* **Spectre & Side-Channel Leaks:** Even if SOP blocks JavaScript from directly reading an `<img>` or `<script>`, loading cross-origin bytes into the browser's renderer process memory allows speculative-execution attacks (like Spectre) to read sensitive data.
* **Cross-Site Script Inclusion (XSSI):** Classic `<script>` tags bypass CORS by default, potentially leaking data from legacy endpoints.
* **How CORP Mitigates It:** The request still reaches the server, but if the response's `Cross-Origin-Resource-Policy` forbids the requesting origin, the browser discards the response as a network error.

---

## 2. CORP Header Values Comparison

Set the most restrictive value possible on your resource responses:

| Directive Value | Allowed Requesters | Recommended Use Case |
| :--- | :--- | :--- |
| **`same-origin`** *(Most Restrictive)* | **Exact same origin only** (same scheme, host, and port). | Sensitive user data, private APIs, internal assets, and standard pages. |
| **`same-site`** | Any origin sharing the **same registrable domain** (e.g., `https://example.com` and `https://example.com`). | Internal company CDNs or Single Sign-On (SSO) servers shared across subdomains. *(More permissive than `same-origin`.)* |
| **`cross-origin`** | **Any origin** (also the implicit default when omitted, except under `COEP`). | Public CDNs, public images, and third-party widgets meant to be embedded anywhere. |

---

## 3. Implementation Examples

### A. Protecting Private Resources (Resource Provider)
Prevent external sites from embedding sensitive images, scripts, or endpoints in `no-cors` mode:
```http
HTTP/1.1 200 OK
Content-Type: image/png
Cross-Origin-Resource-Policy: same-origin
```

### B. Enabling Cross-Origin Isolation (Embedder Document)
To unlock high-precision timers (`Performance.now()`) and `SharedArrayBuffer`, a document must enable **cross-origin isolation** via `COOP` + `COEP`:
```http
HTTP/1.1 200 OK
Content-Type: text/html
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```
When `Cross-Origin-Embedder-Policy: require-corp` is active, **every** cross-origin subresource loaded by that page must explicitly opt in via either:
* **CORP header** (for `no-cors` assets like `<img>` or `<script>`):
  ```http
  Cross-Origin-Resource-Policy: cross-origin
  ```
* **CORS header** (for `cors`-mode requests using `crossorigin` attribute or `fetch()`):
  ```http
  Access-Control-Allow-Origin: https://example.com
  ```
# Cross-Origin Resource Sharing (CORS) Configuration

> **Summary:** By default, the browser's **Same-Origin Policy (SOP)** blocks scripts (`fetch()`, `XMLHttpRequest`) from reading cross-origin responses. **CORS** uses the `Access-Control-Allow-Origin` and related response headers to explicitly whitelist trusted external origins—and must be scoped strictly to the minimum required endpoints and origins.

---

## 1. CORS Decision Flow & Security Rules

```mermaid
flowchart TD
    Start["Does Endpoint Need Cross-Origin Script Access?"]
    Start -- "No (Default)" --> Omit["Omit Access-Control-Allow-Origin<br/>& Access-Control-Allow-Credentials"]
    Start -- "Yes" --> Creds{"Are Credentials Required?<br/>(Cookies, Auth Headers, TLS Certs)"}

    Creds -- "No (Public CDN / Open Read API)" --> Wildcard["Set Access-Control-Allow-Origin: *<br/>Omit Access-Control-Allow-Credentials"]
    Creds -- "Yes (Authenticated API)" --> Allowlist["Validate Against Strict Origin Allowlist<br/>Set Access-Control-Allow-Origin: https://trusted.example<br/>Set Access-Control-Allow-Credentials: true<br/>Set Vary: Origin"]
```

### Core Security Principles
* **Scope to Specific Endpoints:** If a server hosts both HTML web pages and a public/partner API, return CORS headers **only** on the API endpoints—never globally across all HTML pages.
* **Never Blindly Reflect `Origin`:** Reflecting any incoming `Origin` header into `Access-Control-Allow-Origin` alongside `Access-Control-Allow-Credentials: true` lets malicious sites read authenticated user data. Always check against an explicit allowlist.
* **Browser Enforcement Rule:** Browsers forbid combining `Access-Control-Allow-Origin: *` with `Access-Control-Allow-Credentials: true`.

---

## 2. Configuration Examples

### Example A: Public CDN or Unauthenticated Open Library
Allows any website to load and read a public asset (also required for **Subresource Integrity (SRI)** verification on cross-origin scripts/stylesheets):
```http
HTTP/1.1 200 OK
Content-Type: text/javascript
Access-Control-Allow-Origin: *
```

### Example B: Restricted Partner / Dashboard API Access
Allows only `https://random-dashboard.example.org` to read API responses (add `Vary: Origin` if the header value varies dynamically by origin):
```http
HTTP/1.1 200 OK
Content-Type: application/json
Access-Control-Allow-Origin: https://random-dashboard.example.org
Vary: Origin
```

### Example C: Credentialed Cross-Origin API Request
When the frontend sends cookies or `Authorization` headers (`fetch(url, { credentials: "include" })`), both `Access-Control-Allow-Origin` (exact origin, never `*`) and `Access-Control-Allow-Credentials: true` are required:
```http
HTTP/1.1 200 OK
Content-Type: application/json
Access-Control-Allow-Origin: https://example.org
Access-Control-Allow-Credentials: true
Vary: Origin
```

---

## 3. Related CORS Headers Quick Reference

| Header | Direction | Purpose |
| :--- | :--- | :--- |
| **`Origin`** | Request | Automatically sent by the browser indicating the scheme, host, and port of the requesting page. |
| **`Access-Control-Allow-Origin`** | Response | Specifies a single allowed origin (`https://example.org`) or `*` for public non-credentialed resources. |
| **`Access-Control-Allow-Credentials`** | Response | Set to `true` to allow browsers to expose responses to credentialed requests (`cookies`, `Authorization`). |
| **`Access-Control-Allow-Methods`** | Response *(Preflight)* | Lists HTTP methods (`GET, POST, PUT, DELETE`) permitted for cross-origin requests. |
| **`Access-Control-Allow-Headers`** | Response *(Preflight)* | Lists custom request headers (`Content-Type, Authorization`) permitted in actual requests. |
| **`Access-Control-Expose-Headers`** | Response | Whitelists non-safelisted response headers that browser JavaScript is allowed to read. |
| **`Access-Control-Max-Age`** | Response *(Preflight)* | Caches preflight (`OPTIONS`) response permissions for the specified number of seconds. |
| **`Access-Control-Request-Method` / `-Headers`** | Request *(Preflight)* | Sent by the browser in `OPTIONS` preflight checks to ask permission for the upcoming method/headers. |
# How to Turn Off Form Autocompletion

> **Summary:** Browsers automatically remember form inputs to provide **autocompletion** (dropdown suggestions while typing) and **autofill** (pre-populating fields on load). For sensitive or single-use data (one-time PINs, government IDs, card security codes), use `autocomplete="off"` or `autocomplete="new-password"` to prevent browsers from saving or caching values.

---

## 1. Decision Flow: Controlling Form Autocomplete & Autofill

```mermaid
flowchart TD
    Start["What Kind of Form Field Are You Securing?"]
    Start --> Q1{"Login / Password Field?"}
    Q1 -- "Yes (Standard Sign-In)" --> Login["Modern Browsers Ignore autocomplete='off'<br/>(Password managers still prompt to save)"]
    Q1 -- "Yes (Admin Creating User / Password Reset)" --> NewPass["Use autocomplete='new-password'<br/>(Hints browser not to autofill saved password)"]
    Q1 -- "No (OTP, Government ID, CVV, Private Data)" --> Off["Set autocomplete='off' on <form> or <input>"]
    Off --> Q2{"Browser Still Showing Suggestions?"}
    Q2 -- "Yes" --> Rename["Change the <input> name attribute<br/>(e.g., randomized or non-standard name)"]
    Q2 -- "No" --> Done["Input Not Saved & Excluded from Session History"]
```

---

## 2. Disabling Autocompletion (`autocomplete="off"`)

You can apply `autocomplete="off"` to an entire `<form>` or selectively to individual `<input>` elements:

```html
<!-- Disable for an entire form -->
<form method="post" action="/form" autocomplete="off">
  ...
</form>

<!-- Disable for a specific sensitive field -->
<form method="post" action="/form">
  <div>
    <label for="cc">Credit card:</label>
    <input type="text" id="cc" name="cc" autocomplete="off" />
  </div>
</form>
```

### Two Key Effects of `autocomplete="off"`
1. **Prevents Future Suggestions:** Instructs the browser not to store entered values for autocompletion on similar forms *(excluding built-in password managers)*.
2. **Clears Session History Cache:** Prevents the browser from caching form values in session history—so clicking the **Back** button after submitting a form will not reveal previously entered sensitive data.

> **Workaround for Stubborn Suggestions:** If a browser continues suggesting past values despite `autocomplete="off"`, change the `<input>` element's `name` attribute so it no longer matches historical form entries.

---

## 3. Managing Autofill on Login & Password Fields

Modern browsers intentionally **ignore `autocomplete="off"`** on username and password fields because integrated password managers encourage users to adopt strong, unique passwords:

| Scenario | Browser Behavior & Recommended Attribute |
| :--- | :--- |
| **Standard Login Form** (`autocomplete="off"` on `<form>` or `<input>`) | Browser still prompts to save credentials and autofills them on future visits. |
| **Password Creation / Admin User Setup** | Use **`autocomplete="new-password"`** on the password `<input>` to hint that the browser should not autofill an existing saved password *(treated as a hint; compliance varies by browser)*. |

---

## 4. Accessibility Note (WCAG 2.1 SC 1.3.5)
* **WCAG 2.1 Success Criterion 1.3.5 (*Identify Input Purpose*):** Requires personal user information inputs to be programmatically identifiable via standard `autocomplete` tokens, **not** that browser autofill must remain enabled. You can satisfy WCAG 1.3.5 on individual fields while still disabling autocompletion at the form level where appropriate.
# MIME Type Verification

> **Summary:** Without strict MIME type verification, browsers may perform **MIME sniffing**—guessing the file type from raw bytes and executing disguised non-script or non-stylesheet files (such as user-uploaded text or images) via `<script>` or `<link>` tags, leading to **Cross-Site Scripting (XSS)** attacks.

---

## 1. How `X-Content-Type-Options: nosniff` Protects Pages

```mermaid
sequenceDiagram
    autonumber
    participant Page as Web Page (<script> / <link>)
    participant Browser as Browser Security Check
    participant Server as Web Server

    Page->>Browser: Requests /uploads/avatar.txt as <script>
    Browser->>Server: GET /uploads/avatar.txt
    Server-->>Browser: 200 OK<br/>Content-Type: text/plain<br/>X-Content-Type-Options: nosniff
    Note over Browser: Destination = script, but MIME type != text/javascript
    Browser--xPage: Blocks execution (refuses to MIME-sniff or load file)
```

---

## 2. Solution & Enforcement Rules

Every web server response should include both an accurate **`Content-Type`** header and **`X-Content-Type-Options: nosniff`**:

```http
HTTP/1.1 200 OK
Content-Type: text/css; charset=utf-8
X-Content-Type-Options: nosniff
```

### What `nosniff` Strictly Blocks

| Request Destination | Required `Content-Type` | Browser Behavior if Mismatched |
| :--- | :--- | :--- |
| **`style`** (`<link rel="stylesheet">`) | Must be **`text/css`** | Request is blocked; stylesheet is ignored. |
| **`script`** (`<script>`) | Must be a valid JavaScript MIME type (e.g., **`text/javascript`**) | Request is blocked; script is not executed. |
# Referrer Policy Configuration

> **Summary:** By default, browsers send the HTTP `Referer` header when navigating links or loading external assets—potentially leaking internal URL paths or sensitive query parameters (like password-reset tokens) to third parties. The `Referrer-Policy` header controls how much referrer information is shared.

---

## 1. How `Referrer-Policy` Trims Leaked URL Data

```mermaid
flowchart LR
    Source["Source Page:<br/>https://example.com"]
    Source --> P1["no-referrer"] --> R1["Referer: (Omitted)"]
    Source --> P2["same-origin"] --> R2["Same-Origin: Full URL<br/>Cross-Origin: (Omitted)"]
    Source --> P3["strict-origin"] --> R3["HTTPS→HTTPS: https://example.com/<br/>HTTPS→HTTP: (Omitted)"]
    Source --> P4["strict-origin-when-cross-origin<br/>(Browser Default)"] --> R4["Same-Origin: Full URL<br/>Cross-Origin (HTTPS): https://example.com/"]
```

---

## 2. Recommended `Referrer-Policy` Directives (Strictest to Least Strict)

Choose the strictest directive that still allows your analytics and cross-site workflows to function:

| Directive | Same-Origin Request | Cross-Origin Request (HTTPS $\rightarrow$ HTTPS) | Protocol Downgrade (HTTPS $\rightarrow$ HTTP) |
| :--- | :--- | :--- | :--- |
| **`no-referrer`** *(Strictest)* | Omitted | Omitted | Omitted |
| **`same-origin`** | Full URL (`https://example.com`) | Omitted | Omitted |
| **`strict-origin`** | Origin only (`https://example.com/`) | Origin only (`https://example.com/`) | Omitted |
| **`strict-origin-when-cross-origin`** *(Default)* | Full URL (`https://example.com`) | Origin only (`https://example.com/`) | Omitted |

*(Note: Unsafe legacy directives such as `unsafe-url`, `origin-when-cross-origin`, and `no-referrer-when-downgrade` leak full paths across origins; modern Firefox and Safari automatically clamp them to `strict-origin-when-cross-origin`.)*

---

## 3. Configuration Methods & Examples

### A. HTTP Response Header (Preferred)
```http
# Send Referer only within the exact same origin
Referrer-Policy: same-origin

# Full URL on same-origin; origin-only on cross-origin
Referrer-Policy: strict-origin-when-cross-origin

# Fallback list: older browsers fall back to 'no-referrer' if the rightmost value isn't supported
Referrer-Policy: no-referrer, strict-origin-when-cross-origin
```

### B. Document `<meta>` Tag (When Server Headers Are Unavailable)
Place as the **first** `<meta>` element inside `<head>`:
```html
<head>
  <meta
    http-equiv="Referrer-Policy"
    content="no-referrer, strict-origin-when-cross-origin" />
</head>
```

### C. Element-Level Attribute & Fetch API
*(Note: The HTML `referrerpolicy` attribute accepts only a single value, not a comma-separated fallback list.)*
```html
<a href="https://example.org/" referrerpolicy="no-referrer">External Link</a>
<img src="https://example.org" referrerpolicy="strict-origin" />
```
```js
// Per-request override in JavaScript Fetch API
fetch("https://example.org", {
  referrerPolicy: "no-referrer",
});
```
# `robots.txt` Configuration

> **Summary:** Placed at the root of a website (`https://example.com`) and standardized in **RFC 9309** (*Robots Exclusion Protocol*), `robots.txt` is an optional plain-text file that instructs compliant web crawlers (search engine indexers) which URL paths they should or should not crawl—helping reduce server load and prevent low-value pages from polluting search results.

---

## 1. How `robots.txt` Works (Compliant Crawlers vs. Attackers)

```mermaid
flowchart LR
    File["https://example.com<br/>(Publicly Readable File)"]
    File --> Good["Compliant Search Crawlers<br/>(Googlebot, Bingbot)"]
    File --> Bad["Malicious Bots / Attackers<br/>(Scrapers, Recon Scanners)"]

    Good -- "Obeys Disallow rules" --> Skip["Skips crawling disallowed paths<br/>(Saves server bandwidth & SEO noise)"]
    Bad -- "Ignores Disallow rules" --> Recon["Reads Disallow paths as a roadmap<br/>to hidden admin/sensitive URLs"]
```

---

## 2. Critical Security Caveats
* **Not a Security Mechanism:** `robots.txt` only provides advisory instructions to well-behaved crawlers; it does **not** enforce access control or authentication.
* **Never List Secret Paths:** Because `/robots.txt` is publicly accessible to anyone, adding entries like `Disallow: /secret/admin-interface` advertises private endpoints directly to attackers. Protect sensitive routes with proper authentication and authorization (`401` / `403` / `404`), not `robots.txt`.
* **Malicious Bots Ignore It:** Malware crawlers, spammers, and email harvesters routinely ignore `robots.txt` rules.

---

## 3. Configuration Examples

### Example A: Block All Search Engines from Crawling an Entire Site
Useful for staging, testing, or internal environments (still pair with authentication if private):
```text
User-agent: *
Disallow: /
```

### Example B: Hiding Specific Directories *(Anti-Pattern for Sensitive Routes)*
```text
User-agent: *
Disallow: /secret/admin-interface
```
*(Avoid putting sensitive URLs here—only use `Disallow` for non-sensitive, high-volume paths like `/search` or `/tmp/` that waste crawl budget.)*

---

## 4. Related Indexing Controls
* **`X-Robots-Tag` HTTP Header:** Controls indexing (`noindex`, `nofollow`) at the HTTP response level—useful for non-HTML files like PDFs and images.
* **`<meta name="robots">` HTML Element:** Controls page-level indexing and link-following directly inside an HTML document's `<head>`.
# Secure Cookie Configuration

> **Summary:** Because cookies frequently carry session identifiers and sensitive state, unauthorized access or cross-site transmission can enable session hijacking, **CSRF**, **XSS**, and clickjacking attacks. Lock down every `Set-Cookie` header using the strictest possible name prefixes, transport flags, lifetimes, scopes, and `SameSite` policies.

---

## 1. Cookie Hardening Decision Flow

```mermaid
flowchart TD
    Start["Configure Set-Cookie Header"] --> Scope{"Needed Across Subdomains?"}
    Scope -- "No (Exact Host Only)" --> Host["Prefix: __Host-<br/>Omit Domain | Set Path=/"]
    Scope -- "Yes (Shared Subdomains)" --> SecureP["Prefix: __Secure-<br/>Set Minimal Domain=example.org"]

    Host --> Flags["Mandatory Flags:<br/>Secure + HttpOnly (unless JS needs it)"]
    SecureP --> Flags

    Flags --> Life{"Cookie Lifetime?"}
    Life -- "Browser Session Only" --> Sess["Omit Max-Age & Expires"]
    Life -- "Persistent" --> MaxAge["Set Short Max-Age=<seconds><br/>(Preferred over Expires)"]

    Sess --> SameSite{"Cross-Site Navigation Needed?"}
    MaxAge --> SameSite
    SameSite -- "No (High-Security Auth / Cart)" --> Strict["SameSite=Strict"]
    SameSite -- "Yes (Top-Level Links Allowed)" --> Lax["SameSite=Lax"]
```

---

## 2. Hardening Attributes Checklist

| Attribute / Rule | Configuration Best Practice | Security Threat Mitigated |
| :--- | :--- | :--- |
| **Cookie Name Prefix** | Use **`__Host-`** when locked to the exact host (`Path=/`, no `Domain` attribute); use **`__Secure-`** for all other HTTPS cookies. | Prevents insecure `http://` origins or sibling subdomains from overwriting cookies (session fixation). |
| **`Secure`** | **Always include `Secure`.** | Ensures cookies are transmitted strictly over encrypted **HTTPS**, preventing MiTM interception. |
| **`HttpOnly`** | **Always include `HttpOnly`** unless client-side JavaScript (`Document.cookie`) explicitly requires access. | Blocks JavaScript from reading session IDs, mitigating **Cross-Site Scripting (XSS)** session theft. |
| **`Max-Age` / `Expires`** | Use **`Max-Age=<seconds>`** (takes precedence over `Expires` and avoids client clock skew) with the shortest practical lifetime; omit both for browser-session cookies. | Limits the window of exposure if a cookie or device is compromised. |
| **`Domain` & `Path`** | Omit `Domain` unless subdomain sharing is mandatory; set the tightest possible `Path`. | Minimizes attack surface across unrelated apps or subdomains. |
| **`SameSite`** | Set **`SameSite=Strict`** (never sent on cross-site requests) or **`SameSite=Lax`** (sent only on safe top-level cross-site navigations). | Defends against **Cross-Site Request Forgery (CSRF)**, clickjacking, and cross-site leaks. |

---

## 3. Production `Set-Cookie` Examples

### A. Ephemeral Browser-Session Cookie (Current Host Only)
Cleared when the browser closes; inaccessible to JS and unencrypted HTTP:
```http
Set-Cookie: MOZSESSIONID=980e5da39d4b472b9f504cac9; Path=/; Secure; HttpOnly
```

### B. Subdomain-Shared Session Cookie (`__Secure-` + `SameSite=Lax`)
Valid across `example.org` subdomains for 30 days (`2592000` seconds); included when users follow external links to your site, but blocked on cross-site subrequests:
```http
Set-Cookie: __Secure-MOZSESSIONID=7307d70a86bd4ab5a00499762; Max-Age=2592000; Domain=example.org; Path=/; Secure; HttpOnly; SameSite=Lax
```

### C. Long-Lived Preference Cookie Accessible to JavaScript (`__Host-` without `HttpOnly`)
Locked strictly to the exact host (`Path=/`, no `Domain`) so client-side scripts can check Terms of Service consent:
```http
Set-Cookie: __Host-ACCEPTEDTOS=true; Expires=Fri, 31 Dec 9999 23:59:59 GMT; Path=/; Secure; SameSite=Lax
```

### D. Maximum-Security Session Cookie (`__Host-` + `SameSite=Strict`)
Locked strictly to the exact host (`Path=/`, no `Domain`), hidden from JavaScript, and never transmitted on any cross-site request or external link navigation:
```http
Set-Cookie: __Host-BMOSESSIONID=YnVnemlsbGE=; Max-Age=2592000; Path=/; Secure; HttpOnly; SameSite=Strict
```
# Subresource Integrity (SRI) Implementation

> **Summary:** Subresource Integrity (**SRI**) allows browsers to verify that external scripts (`<script>`) and stylesheets (`<link>`) fetched from third-party servers or CDNs have not been tampered with—comparing the downloaded file against a base64-encoded cryptographic hash (`integrity="sha384-..."`) before executing or applying it.

---

## 1. How SRI Verification Works (HTTPS vs. SRI)

While **HTTPS/TLS** secures the network pipe in transit, an attacker who compromises a third-party CDN can still inject malicious code served over valid HTTPS. **SRI** locks the asset to its exact known contents:

```mermaid
sequenceDiagram
    autonumber
    participant Page as Web Page (example.org)
    participant Browser as Browser Security Check
    participant CDN as Third-Party CDN (code.jquery.com)

    Page->>Browser: <script src="https://cdn.example"<br/>integrity="sha384-ABC..." crossorigin="anonymous">
    Browser->>CDN: GET /lib.js (Origin: https://example.org)
    CDN-->>Browser: 200 OK<br/>Access-Control-Allow-Origin: *<br/>[File Bytes]
    Browser->>Browser: Computes SHA-384 hash of received bytes
    alt Hash Matches integrity Attribute
        Browser-->>Page: Executes script / applies stylesheet
    else Hash Mismatch (CDN Tampered)
        Browser--xPage: Blocks resource & throws security error
    end
```

---

## 2. Mandatory Requirements for SRI
1. **Load Over HTTPS:** Always serve SRI-protected assets over encrypted `https://` URLs.
2. **Include `crossorigin="anonymous"`:** For cross-origin resources, `crossorigin="anonymous"` is required so the browser performs a CORS check without sending credentials. *(Without `crossorigin`, browsers fail open and ignore the `integrity` attribute.)*
3. **CDN Must Support CORS:** The third-party host must return an `Access-Control-Allow-Origin` header (e.g., `Access-Control-Allow-Origin: *`), or the browser will block the resource.
4. **Supported Hash Algorithms:** `sha256-`, `sha384-` *(recommended)*, and `sha512-`.

---

## 3. HTML & CLI Usage Examples

### A. Loading External Scripts with SRI
```html
<!-- jQuery 2.1.4 -->
<script
  src="https://code.jquery.com/jquery-2.1.4.min.js"
  integrity="sha384-R4/ztc4ZlRqWjqIuvf6RX5yb/v90qNGx6fS48N0tRxiGkqveZETq72KgDVJCp2TC"
  crossorigin="anonymous"></script>

<!-- AngularJS 1.4.8 -->
<script
  src="https://ajax.googleapis.com/ajax/libs/angularjs/1.4.8/angular.min.js"
  integrity="sha384-r1y8TJcloKTvouxnYsi4PJAx+nHNr90ibsEn3zznzDzWBN9X3o3kbHLSgcIPtzAp"
  crossorigin="anonymous"></script>
```

### B. Generating SRI Hashes via OpenSSL CLI
Compute the Base64-encoded SHA-384 digest directly from a remote URL or local file:
```bash
# From a remote URL
curl -s https://ajax.googleapis.com/ajax/libs/angularjs/1.4.8/angular.min.js | \
  openssl dgst -sha384 -binary | \
  openssl base64 -A

# Output: r1y8TJcloKTvouxnYsi4PJAx+nHNr90ibsEn3zznzDzWBN9X3o3kbHLSgcIPtzAp
```
*(You can also generate `<script>`/`<link>` tags and verify CDN CORS support using **[SRI Hash Generator](https://srihash.org)**.)*
# Transport Layer Security (TLS) & HSTS Configuration

> **Summary:** **TLS (HTTPS)** guarantees confidentiality, authenticity, and integrity for all inbound and outbound traffic—preventing **Manipulator-in-the-Middle (MiTM)** eavesdropping and tampering. A complete HTTPS deployment combines strong TLS settings, HTTPS-only subresources, same-host `301` redirects, and **HTTP Strict Transport Security (HSTS)**.

---

## 1. End-to-End HTTPS & HSTS Defense Flow

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser
    participant HTTP as Server (Port 80 / HTTP)
    participant HTTPS as Server (Port 443 / HTTPS)

    Client->>HTTP: 1. Initial Visit: GET http://example.com/
    HTTP-->>Client: 301 Moved Permanently<br/>Location: https://example.com/ (Same Host!)
    Client->>HTTPS: 2. GET https://example.com/
    HTTPS-->>Client: 200 OK<br/>Strict-Transport-Security: max-age=63072000; includeSubDomains; preload<br/>Content-Security-Policy: upgrade-insecure-requests;
    Note over Client: Browser caches HSTS policy for 2 years & disables cert error bypass
    Client->>HTTPS: 3. Future http://example.com/ attempts auto-upgrade locally to HTTPS before sending
```

---

## 2. Four Pillars of TLS & HTTPS Deployment

### Pillar 1: Strong TLS Server Configuration
* Encrypt all traffic using modern TLS versions and cipher suites.
* Generate hardened server configs for Nginx, Apache, Caddy, or HAProxy using the **Mozilla SSL Configuration Generator**.

### Pillar 2: HTTPS-Only Resource Loading (No Mixed Content)
* Load **all** active resources (`<script>`, `<iframe>`, stylesheets) and passive resources (`<img>`, `<audio>`, `<video>`) over `https://`—browsers block active HTTP mixed content and flag passive HTTP assets as insecure:
  ```html
  <!-- Bad: Blocked by browsers on HTTPS pages -->
  <script src="http://code.jquery.com/jquery-1.12.0.min.js"></script>

  <!-- Good: Loaded securely over HTTPS -->
  <script src="https://code.jquery.com/jquery-1.12.0.min.js"></script>
  ```

### Pillar 3: Same-Host HTTP $\rightarrow$ HTTPS Redirection
* **Public Websites:** Listen on port `80` only to issue a **`301` permanent redirect** to the **exact same host and URI** on `https://` *(never redirect `http://old.com` straight to `https://new.com` in one hop, or the browser will never receive the `Strict-Transport-Security` header for `old.com`)*.
* **Private Websites & APIs:** Disable plain HTTP (port `80`) completely.

#### Nginx Port 80 Redirect
```nginx
server {
  listen 80;
  return 301 https://hostrequest_uri;
}
```

#### Apache Port 80 Redirect
```apacheconf
<VirtualHost *:80>
  ServerName site.example.org
  Redirect permanent / https://site.example.org/
</VirtualHost>
```

---

## 3. HTTP Strict Transport Security (HSTS) Implementation

`Strict-Transport-Security` instructs browsers to connect strictly over HTTPS for a specified duration and prevents users from clicking through TLS certificate warnings.

### HSTS Directives

| Directive | Required | Purpose & Recommended Value |
| :--- | :--- | :--- |
| **`max-age=<seconds>`** | **Yes** | Duration browsers enforce HTTPS-only connections. Set at least **6 months (`15768000`)**, or **2 years (`63072000`)** recommended. |
| **`includeSubDomains`** | Optional | Enforces HTTPS across all subdomains (`*.example.com`). Verify every subdomain supports HTTPS before enabling. |
| **`preload`** | Optional | Signals eligibility for browser-hardcoded **HSTS Preload Lists** ([hstspreload.org](https://hstspreload.org/)), protecting even the very first visit. Requires `max-age >= 31536000` (1 year) and `includeSubDomains`. |

### Production HSTS & CSP Headers
```http
# Standard 2-year HSTS policy
Strict-Transport-Security: max-age=63072000

# Full 2-year HSTS policy with subdomains and preload eligibility
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload

# Automatically rewrite legacy http:// subresource URLs to https://
Content-Security-Policy: upgrade-insecure-requests;
```
# Example Threat Model: Blog Website

> **Summary:** A reusable, four-question threat model template based on MDN's Web Security Threat Modeling framework—mapping system components, sensitive assets, data flows, trust boundaries, identified threats, and concrete mitigations.

## Metadata
* **Project:** Blog website
* **Description:** Public-facing blog serving static pages with interactive user comments, a contact form, analytics scripts, and an embedded map.
* **Version:** `1.0`
* **Last Updated:** `2026-04-13`

---

## Architecture, Data Flows & Trust Boundaries

```mermaid
flowchart LR
    subgraph Browser["User Browser (Untrusted Client Zone)"]
        User["User / Visitor"]
        ThirdPartyUI["C5: Third-Party Scripts<br/>(Analytics & Map Embed)"]
    end

    subgraph ServerZone["First-Party Server Infrastructure"]
        C1["C1: Blog Web Server<br/>(A5: Draft Content)"]
        C2["C2: Auth System<br/>(A1: Credentials, A2: Sessions)"]
        C3["C3: Comment System<br/>(A4: User Comments)"]
        C4["C4: Contact Form<br/>(A3: Personal Data / PII)"]
    end

    External["E3: External Analytics & Map Providers"]

    User <-- "F1: Auth Flow | F3: Page Rendering" --> C1
    C1 <--> C2
    User -- "F2: Comment Submission" --> C3
    User -- "F4: Contact Form" --> C4
    ThirdPartyUI <-- "F5: Analytics | F6: Map Embed" --> External
```

---

## 1. What Are We Working On?

### Assumptions & Scope
* **In Scope:** The blog web application, user interactions, first-party backend services, and third-party script integrations.
* **Out of Scope (Assumed Baseline Protections):** Underlying web browser/platform internals, host operating system security, and hosting provider infrastructure.

### Trust Boundaries
Threats are most likely to occur where data crosses these two boundaries:
1. **User's Browser $\leftrightarrow$ First-Party Server**
2. **First-Party Server Components $\leftrightarrow$ Third-Party Scripts**

### Components (`C1`–`C5`)

| ID | Component | Description |
| :--- | :--- | :--- |
| **C1** | Server with blog software | Receives and processes HTTP requests, returning static pages. |
| **C2** | Authentication system | Handles user login and session management. |
| **C3** | Comment system | Stores and displays user-submitted comments. |
| **C4** | Contact form | Allows visitors to send email messages to administrators. |
| **C5** | Third-party scripts | External analytics tracking and interactive map embed. |

### Assets (`A1`–`A5`)

| ID | Asset | Description |
| :--- | :--- | :--- |
| **A1** | User credentials | Passkeys and passwords. |
| **A2** | Session information | Authentication cookies. |
| **A3** | Personal data | Email addresses, usernames, and personally identifiable information (PII). |
| **A4** | User-generated content | Public blog comments. |
| **A5** | Draft content | Unpublished blog posts. |

### Data Flows (`F1`–`F6`)

| ID | Flow | Description |
| :--- | :--- | :--- |
| **F1** | Authentication flow | User login and session establishment. |
| **F2** | Comment submission | User submits comment payload to the server. |
| **F3** | Page rendering | Server delivers HTML/assets to the browser. |
| **F4** | Contact form | Message submission routed to site administrators. |
| **F5** | Analytics flow | Telemetry tracking page views. |
| **F6** | Map embed | Page loads external map data for interactive display. |

### External Dependencies (`E1`–`E3`)

| ID | Dependency | Assumptions & Notes |
| :--- | :--- | :--- |
| **E1** | Web browser | Assumed to enforce standard security controls (Same-Origin Policy) with no malicious extensions installed. |
| **E2** | Hosting provider | Assumed to provide baseline infrastructure safeguards (such as DDoS mitigation). |
| **E3** | Third-party scripts | Loaded from external origins outside first-party control. |

### Stakeholders (`S1`–`S6`)

| ID | Stakeholder | Primary Interests / Potential Harm |
| :--- | :--- | :--- |
| **S1** | Anonymous users | Privacy, browsing security, and content integrity. |
| **S2** | Registered users | Account safety and personal data protection. |
| **S3** | Disabled users | Equal accessibility across features. |
| **S4** | Blog administrators | System integrity and availability. |
| **S5** | Blog developer | Identifying and fixing design flaws early. |
| **S6** | Business owner | Protecting brand reputation and user trust. |

---

## 2. What Can Go Wrong? (Identified Threats)

| ID | Threat | Affected Elements | Description |
| :--- | :--- | :--- | :--- |
| **T1** | **Cross-site scripting (XSS)** | `C3`, `A4`, `S1` | Malicious comments inject JavaScript that executes inside other visitors' browsers. |
| **T2** | **Account takeover** | `C2`, `A1`, `A2`, `A3`, `S2` | Attackers steal user credentials or hijack active sessions. |
| **T3** | **Spam and abuse** | `C3`, `C4`, `S4` | Automated bots flood comments or contact forms with spam. |
| **T4** | **Data leakage** | `A3`, `A5`, `S2` | PII or unpublished draft posts are exposed via server/access misconfiguration. |
| **T5** | **Denial of service (DoS)** | `C1`, `S4`, `S5` | Excessive traffic or abusive requests overwhelm server resources. |

---

## 3. What Are We Going to Do About It? (Threat Responses)

| Threat | Response ID | Strategy | Mitigation Description |
| :--- | :--- | :--- | :--- |
| **T1** *(XSS)* | **R1** | Reduce | Sanitize all user-generated content on input/storage. |
| **T1** *(XSS)* | **R2** | Reduce | Enforce a strict **Content Security Policy (CSP)**. |
| **T1** *(XSS)* | **R3** | Reduce | Ensure the template engine automatically context-encodes all output. |
| **T2** *(Account Takeover)* | **R4** | Reduce | Implement Cross-Site Request Forgery (**CSRF**) defenses. |
| **T2** *(Account Takeover)* | **R5** | Reduce | Configure session cookies with `Secure`, `HttpOnly`, and `SameSite=Strict`. |
| **T2** *(Account Takeover)* | **R6** | Reduce | Expire user sessions automatically after a 30-day idle timeout. |
| **T3** *(Spam & Abuse)* | **R7** | Reduce | Apply request rate limiting and automated spam filtering. |
| **T3** *(Spam & Abuse)* | **R8** | Accept | Handle residual spam via manual administrator moderation. |
| **T4** *(Data Leakage)* | **R9** | Reduce | Restrict data exposure via access controls and regularly audit application logs. |
| **T5** *(Denial of Service)* | **R10** | Reduce | Enforce HTTP request limits and connection/read timeouts. |

---

## 4. Did We Do a Good Enough Job?

### Review Status
* All identified threats (`T1`–`T5`) map to at least one concrete response (`R1`–`R10`).
* No high-impact threats remain unaddressed.
* Residual low-severity risks (such as occasional spam) are explicitly accepted with ongoing moderation.

### Maintenance & Review Triggers
Threat models are living documents—revisit and update this model:
* **At least once per year**
* After **major feature changes**
* When adding **new third-party dependencies**
* Following any **security incident**
# PWA Example Threat Model: Local-Only CycleTracker

> **Summary:** Even a local-only Progressive Web Application (PWA) with zero cloud sync or third-party scripts processes sensitive personal data (such as reproductive health timelines). This threat model demonstrates how to evaluate local storage, Service Workers, device access, and hosting integrity for client-side web apps.

## Metadata
* **Project:** Local-only Menstrual Cycle Tracking PWA (*CycleTracker*)
* **Description:** A Progressive Web App for tracking menstrual cycles locally in the browser (`localStorage`), storing only start and end dates with zero third-party or external scripts.
* **Version:** `1.0`
* **Last Updated:** `2026-04-23`

---

## Architecture, Data Flows & Trust Boundaries

```mermaid
flowchart LR
    subgraph Device["User Device & Browser Sandbox (E1, E2)"]
        User["S1: Primary User / S3: Physical User"]
        UI["C1: PWA Frontend (HTML/CSS/JS)<br/>C4: Manifest + Icons"]
        SW["C3: Service Worker<br/>(Offline Static Cache)"]
        Storage[("C2: localStorage<br/>A1: Start Dates | A2: End Dates<br/>A3: Derived Patterns")]
    end

    Hosting["E3: Static HTTPS Hosting"]

    User -- "F1: Enters cycle dates" --> UI
    UI <--> Storage
    Hosting -- "F2: Initial HTTPS asset load" --> SW
    SW -- "F2: Offline / cached asset load" --> UI
```

---

## 1. What Are We Working On?

### Assumptions & Scope
* **In Scope:** CycleTracker PWA frontend, `localStorage` data persistence, Service Worker caching, manifest/icons, and official HTTPS static hosting.
* **Out of Scope / Baseline Assumptions:** Default browser sandboxing and storage isolation, host OS security, and hosting provider infrastructure protections.

### Components (`C1`–`C4`)

| ID | Component | Description |
| :--- | :--- | :--- |
| **C1** | PWA frontend | Client-side HTML, CSS, and JavaScript application. |
| **C2** | Local storage | Browser `localStorage` storing cycle entries locally. |
| **C3** | Service worker | Caches static assets for offline functionality. |
| **C4** | PWA manifest + icons | Web app manifest and installable icons. |

### Assets (`A1`–`A3`)

| ID | Asset | Description |
| :--- | :--- | :--- |
| **A1** | Cycle start dates | User-entered period start dates. |
| **A2** | Cycle end dates | User-entered period end dates. |
| **A3** | Derived cycle patterns | Sensitive health/reproductive patterns inferred from `A1` and `A2`. |

### Data Flows (`F1`–`F2`)

| ID | Flow | Description |
| :--- | :--- | :--- |
| **F1** | Data submission | User enters cycle dates, which are written directly to `localStorage`. |
| **F2** | App load | Browser loads PWA assets over HTTPS or from the local Service Worker cache. |

### External Dependencies (`E1`–`E3`)

| ID | Dependency | Assumptions & Notes |
| :--- | :--- | :--- |
| **E1** | Web browser | Assumed to enforce standard sandboxing and origin-based storage isolation. |
| **E2** | Device | Assumed to have an updated OS, lock screen, and malware protection. |
| **E3** | Hosting | Assumed to provide baseline safeguards such as HTTPS and DDoS protection. |

### Stakeholders (`S1`–`S3`)

| ID | Stakeholder | Interests / Potential Harm |
| :--- | :--- | :--- |
| **S1** | Cycle tracking user | Privacy, data confidentiality, and protection from unauthorized disclosure. |
| **S2** | Developer | Maintainer of the codebase and official deployment integrity. |
| **S3** | Physical device users | Anyone gaining physical or shared access to the unlocked device. |

---

## 2. What Can Go Wrong? (Identified Threats)

| ID | Threat | Affected Elements | Description |
| :--- | :--- | :--- | :--- |
| **T1** | **Local device access** | `C2`, `A1`–`A3`, `F2`, `S3` | Someone with physical access to an unlocked device opens the PWA and views cycle data. |
| **T2** | **Shared browser profile exposure** | `C2`, `A1`–`A3`, `E1`, `S1` | Another person using the same OS/browser profile sees stored `localStorage` data. |
| **T3** | **Browser/OS sync leakage** | `C2`, `A1`–`A3`, `E2` | Browser or OS cloud backup/sync silently uploads local app data to cloud accounts. |
| **T4** | **Malicious browser extensions** | `C2`, `A1`–`A3`, `E1` | Extensions with broad host permissions read or modify `localStorage`. |
| **T5** | **Cross-site scripting (XSS)** | `C1`, `C2`, `A1`–`A3`, `S1` | Injection vulnerability allows attacker JavaScript to read `localStorage`. |
| **T6** | **Compromised service worker** | `C3`, `F2` | Malicious or tampered Service Worker exfiltrates data or alters app behavior. |
| **T7** | **Hosting compromise** | `C1`, `C3`, `A1`–`A3`, `E3` | Attacker modifies hosted JavaScript to steal `localStorage` data on load. |
| **T8** | **Device malware** | `C2`, `A1`–`A3`, `E2` | Malware on the user's device reads browser storage files directly. |
| **T9** | **Data corruption** | `C2`, `A1`–`A3`, `F1` | `localStorage` becomes corrupted or cleared, causing permanent loss of cycle history. |
| **T10** | **Inference attacks** | `A1`–`A3` | Even minimal start/end dates reveal missed periods or pregnancy likelihood. |
| **T11** | **Service worker DoS** | `C3`, `F2` | A broken or malicious Service Worker prevents the PWA from loading offline. |
| **T12** | **Legal or forensic seizure** | `A1`–`A3`, `S3` | Authorities seizing or inspecting the device can extract stored cycle data. |
| **T13** | **Lookalike malicious forks** | `C1`, `C3`, `S1` | A clone/fork mimics the PWA UI to harvest user data. |

---

## 3. What Are We Going to Do About It? (Threat Responses)

| Threat ID | Threat | Strategy | Mitigation Description |
| :--- | :--- | :--- | :--- |
| **T1** | Local device access | **Reduce** | Encourage securing devices with passcodes/biometrics; offer an optional app-level PIN/passphrase. |
| **T2** | Shared browser profile exposure | **Reduce** | Advise using separate browser profiles or private windows; provide a one-click **"Delete all data"** button. |
| **T3** | Browser/OS sync leakage | **Reduce** | Clearly document that OS/browser cloud sync or backups may upload local storage data. |
| **T4** | Malicious browser extensions | **Accept** | Outside app control; warn users about risks of granting broad permissions to extensions. |
| **T5** | XSS | **Reduce** | Enforce a strict **Content Security Policy (CSP)**, avoid inline scripts, and keep code small and auditable. |
| **T6** | Compromised service worker | **Reduce** | Keep Service Worker logic minimal, use versioning/integrity checks, and avoid dynamic script loading. |
| **T7** | Hosting compromise | **Reduce** | Enforce HTTPS-only hosting, monitor repository/deployment integrity, and encourage self-hosting or verifying official URLs. |
| **T8** | Device malware | **Accept** | Outside app control; recommend keeping OS and antivirus protections up to date. |
| **T9** | Data corruption | **Reduce** | Validate all `localStorage` writes and provide JSON/CSV **export and import** backup functionality. |
| **T10** | Inference attacks | **Accept** | Inherent to menstrual data; mitigated as much as possible via strict data minimization (dates only). |
| **T11** | Service worker DoS | **Reduce** | Keep Service Worker simple and include fallback recovery logic if registration/caching fails. |
| **T12** | Legal or forensic seizure | **Accept** | Outside app control; warn users in documentation, provide instant data wipe, and offer optional local encryption. |
| **T13** | Lookalike malicious forks | **Reduce** | Clearly document official deployment URLs and encourage code signing / integrity verification. |

---

## 4. Did We Do a Good Enough Job?

### Review Status
* Every identified threat (`T1`–`T13`) has at least one documented response (`Reduce` or `Accept`).
* No high-impact technical vulnerabilities remain unaddressed within the application's control.
* External/device-level residual risks (`T4`, `T8`, `T10`, `T12`) are transparently documented for users.

### Maintenance & Review Triggers
Revisit and update this threat model:
* **At least once per year**
* After **major feature changes**
* If adding **any third-party dependencies**
* Following any **security incident**
# Threat Modeling Frameworks and Tools

> **Summary:** Threat modeling frameworks give teams structured threat categories to systematically answer the core question *"What can go wrong?"* from the Threat Modeling Manifesto—using **STRIDE** for security threats and **LINDDUN** for data privacy threats.

---

## 1. Threat Modeling Frameworks Overview

```mermaid
flowchart TB
    Q["Key Question: 'What Can Go Wrong?'"]
    Q --> STRIDE["STRIDE (Security Focus — Microsoft)"]
    Q --> LINDDUN["LINDDUN (Privacy Focus)"]

    STRIDE --> S1["S — Spoofing"]
    STRIDE --> S2["T — Tampering"]
    STRIDE --> S3["R — Repudiation"]
    STRIDE --> S4["I — Information Disclosure"]
    STRIDE --> S5["D — Denial of Service (DoS)"]
    STRIDE --> S6["E — Elevation of Privilege"]

    LINDDUN --> L1["L — Linking"]
    LINDDUN --> L2["I — Identifying"]
    LINDDUN --> L3["N — Non-repudiation"]
    LINDDUN --> L4["D — Detecting"]
    LINDDUN --> L5["D — Data Disclosure"]
    LINDDUN --> L6["U — Unawareness"]
    LINDDUN --> L7["N — Non-compliance"]
```

---

## 2. STRIDE Framework (Security Threats)

Developed by Microsoft, **STRIDE** categorizes six core security threats. Reference categories directly in your threat models (e.g., `"STRIDE: Tampering"`):

| Letter | Category | Definition & Example | Diagnostic Questions to Ask |
| :--- | :--- | :--- | :--- |
| **S** | **Spoofing** | Impersonating another user or system (e.g., faking a login UI to steal credentials). | • Are cookies protected from theft or reuse?<br>• Could an attacker reuse old credentials or sessions? |
| **T** | **Tampering** | Unauthorized modification of data or code (e.g., altering hidden form inputs or API payloads). | • Is everything encrypted with HTTPS?<br>• Can users modify request parameters, headers, or API payloads? |
| **R** | **Repudiation** | Denying having performed an action due to missing audit trails (e.g., deleting records without logs). | • Do we log security-relevant events (e.g., login failures)?<br>• Can actions be traced back to a specific user? |
| **I** | **Information Disclosure** | Unauthorized exposure of confidential data (e.g., leaking secrets or PII in production). | • Is personal data exposed in URL query strings?<br>• Are secret credentials exposed to the client?<br>• Is private production data exposed in test environments? |
| **D** | **Denial of Service (DoS)** | Disrupting availability (e.g., flooding endpoints or triggering infinite browser loops). | • Can users trigger heavy database queries or huge uploads?<br>• Can API endpoints be called repeatedly without rate limits? |
| **E** | **Elevation of Privilege** | Gaining higher permissions than authorized (e.g., a standard user accessing admin routes). | • Can users guess admin endpoint URLs?<br>• When and where are privilege checks enforced? |

---

## 3. LINDDUN Framework (Privacy Threats)

Inspired by STRIDE, **LINDDUN** provides seven categories focused specifically on user data privacy:

| Letter | Category | Definition | Diagnostic Questions to Ask |
| :--- | :--- | :--- | :--- |
| **L** | **Linking** | Associating separate data points or actions to the same individual or group. | • Can third parties track user behaviors across sites? |
| **I** | **Identifying** | Learning the real-world identity of an individual. | • Are pseudonyms or user IDs truly non-identifying?<br>• Could identities be revealed by combining public datasets? |
| **N** | **Non-repudiation** | Ability to prove/attribute a sensitive claim or action permanently to an individual. | • Can users act without creating permanent records?<br>• Are logs retained longer than necessary? |
| **D** | **Detecting** | Deducing whether an individual or record exists merely through observation. | • Does the login flow reveal whether an account exists?<br>• Does the system leak when an admin is online? |
| **D** | **Data Disclosure** | Collecting, storing, processing, or sharing excessive personal data. | • Are backups, logs, and exports properly protected?<br>• Do analytics or third-party embeds receive personal data? |
| **U** | **Unawareness** | Failing to inform or empower users about how their personal data is processed. | • Do users understand opt-in and opt-out dialogs?<br>• Do users know what data is collected and why? |
| **N** | **Non-compliance** | Violating privacy laws, security standards, or internal data governance policies. | • Can users request export or deletion of their data?<br>• Do third-party services comply with your privacy policies? |

---

## 4. Threat Modeling Tools & Standards References

> **Best Practice:** Expensive tooling is unnecessary—a methodical team discussion and clear, simple diagrams outperform overly complex charts.

### Open-Source & Free Diagramming Tools
* **OWASP Threat Dragon:** Open-source threat modeling tool supporting data-flow diagrams and STRIDE/LINDDUN rule generation.
* **Microsoft Threat Modeling Tool:** Free Windows-based diagramming and STRIDE analysis tool.

### Key Standards & Specifications
* **W3C:** *Ethical Web Principles*, *Self-Review Questionnaire: Security and Privacy*, and *Threat Model for the Web Platform*
* **IETF RFCs:** **RFC 9620** (*Human Rights Considerations*), **RFC 6973** (*Privacy Considerations for Internet Protocols*), and **RFC 3552** (*Security Considerations Guidelines*)
* **OWASP:** *Threat Modeling Playbook* and *Threat Modeling Cheat Sheet*
# Backend Engineering: HTTP, REST APIs, ASP.NET Core & FastAPI

> **Summary:** Modern backend services expose **REST APIs** over **HTTP/HTTPS**, translating client JSON requests into validated business logic and database operations. Both **ASP.NET Core Minimal APIs (C# / .NET)** and **FastAPI (Python)** provide high-performance routing, automatic JSON serialization/validation, dependency injection, and built-in **OpenAPI / Swagger UI** documentation.

---

## 1. End-to-End Backend Request Lifecycle Architecture

```mermaid
flowchart LR
    Client["Client App<br/>(Browser / Mobile / cURL)"]
    Proxy["Reverse Proxy / Load Balancer<br/>(Nginx / Cloudflare / Azure)<br/>TLS Termination & Rate Limiting"]

    subgraph AppServer["Backend Application Server (ASP.NET Core Kestrel / FastAPI Uvicorn)"]
        direction TB
        MW1["1. CORS & Security Headers<br/>(Access-Control-Allow-Origin, HSTS)"]
        MW2["2. Authentication & Authorization<br/>(JWT Bearer / Secure Cookies -> 401/403)"]
        MW3["3. Caching & Compression<br/>(Cache-Control, ETag, Brotli/Gzip)"]
        Router["4. Router & Model Validation<br/>(JSON Deserialization -> 400 Bad Request)"]
        Handler["5. Endpoint / Controller Handler<br/>(Business Logic)"]
        MW1 --> MW2 --> MW3 --> Router --> Handler
    end

    DB[("Database & Cache<br/>(PostgreSQL / SQL Server / Redis)")]

    Client -- "HTTPS Request<br/>(JSON + Headers)" --> Proxy
    Proxy -- "Forwarded HTTP" --> MW1
    Handler <-- "ORM / SQL Queries<br/>(EF Core / SQLAlchemy)" --> DB
    Handler -- "HTTP Response<br/>(Status Code + JSON)" --> Proxy
    Proxy -- "Encrypted Response" --> Client
```

---

## 2. REST API HTTP Methods & Status Codes Mapping

| Operation | HTTP Method | Endpoint Example | Request Body | Success Status | Error Status Codes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Read All** | `GET` | `/api/tasks` | None | `200 OK` | `401 Unauthorized`, `500 Internal Server Error` |
| **Read One** | `GET` | `/api/tasks/1` | None | `200 OK` | `404 Not Found` |
| **Create** | `POST` | `/api/tasks` | JSON payload | `201 Created` *(+ `Location` header)* | `400 Bad Request` *(Validation failed)* |
| **Update** | `PUT` | `/api/tasks/1` | Full JSON payload | `200 OK` or `204 No Content` | `400 Bad Request`, `404 Not Found` |
| **Delete** | `DELETE` | `/api/tasks/1` | None | `204 No Content` | `404 Not Found` |

---

## 3. Side-by-Side CRUD REST API Implementation

Both examples below implement the exact same **Task Management REST API** with:
* Automatic JSON parsing and input validation (`400 Bad Request` on invalid input)
* Proper REST HTTP status codes (`200 OK`, `201 Created`, `204 No Content`, `404 Not Found`)
* Built-in interactive **Swagger / OpenAPI** documentation

### A. ASP.NET Core Minimal API (C# / .NET)

**Setup & Run:**
```bash
dotnet new web -n TaskApi
cd TaskApi
dotnet add package Swashbuckle.AspNetCore
dotnet run
# Swagger UI available at: http://localhost:5000/swagger
```

**`Program.cs`:**
```csharp
using System.ComponentModel.DataAnnotations;

var builder = WebApplication.CreateBuilder(args);

// 1. Register OpenAPI / Swagger services
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// 2. Enable Swagger UI middleware
app.UseSwagger();
app.UseSwaggerUI();

// In-memory store (replace with EF Core DbContext in production)
var tasks = new List<TaskItem>
{
    new(1, "Learn HTTP & REST", false),
    new(2, "Build ASP.NET Core API", true)
};

// GET /api/tasks -> 200 OK
app.MapGet("/api/tasks", () => Results.Ok(tasks));

// GET /api/tasks/{id} -> 200 OK or 404 Not Found
app.MapGet("/api/tasks/{id:int}", (int id) =>
{
    var task = tasks.FirstOrDefault(t => t.Id == id);
    return task is not null ? Results.Ok(task) : Results.NotFound(new { error = "Task not found" });
});

// POST /api/tasks -> 201 Created or 400 Bad Request
app.MapPost("/api/tasks", (TaskCreateDto input) =>
{
    if (string.IsNullOrWhiteSpace(input.Title) || input.Title.Length < 3)
        return Results.BadRequest(new { error = "Title must be at least 3 characters." });

    var nextId = tasks.Count > 0 ? tasks.Max(t => t.Id) + 1 : 1;
    var created = new TaskItem(nextId, input.Title, input.IsCompleted);
    tasks.Add(created);

    return Results.Created($"/api/tasks/{created.Id}", created);
});

// PUT /api/tasks/{id} -> 200 OK, 400 Bad Request, or 404 Not Found
app.MapPut("/api/tasks/{id:int}", (int id, TaskCreateDto input) =>
{
    if (string.IsNullOrWhiteSpace(input.Title) || input.Title.Length < 3)
        return Results.BadRequest(new { error = "Title must be at least 3 characters." });

    var index = tasks.FindIndex(t => t.Id == id);
    if (index == -1) return Results.NotFound(new { error = "Task not found" });

    var updated = new TaskItem(id, input.Title, input.IsCompleted);
    tasks[index] = updated;
    return Results.Ok(updated);
});

// DELETE /api/tasks/{id} -> 204 No Content or 404 Not Found
app.MapDelete("/api/tasks/{id:int}", (int id) =>
{
    var task = tasks.FirstOrDefault(t => t.Id == id);
    if (task is null) return Results.NotFound(new { error = "Task not found" });

    tasks.Remove(task);
    return Results.NoContent();
});

app.Run();

// Data Models (DTOs)
record TaskItem(int Id, string Title, bool IsCompleted);
record TaskCreateDto([Required, MinLength(3)] string Title, bool IsCompleted = false);
```

---

### B. FastAPI (Python)

**Setup & Run:**
```bash
pip install "fastapi[standard]"
fastapi dev main.py
# Swagger UI available at: http://127.0.0
```

**`main.py`:**
```python
from fastapi import FastAPI, HTTPException, Response, status
from pydantic import BaseModel, Field

# Initialize FastAPI app (OpenAPI / Swagger UI enabled automatically at /docs)
app = FastAPI(title="Task API")


# Pydantic Models (Automatic JSON parsing & 422/400 validation)
class TaskCreateDto(BaseModel):
    title: str = Field(..., min_length=3, description="Task title (min 3 chars)")
    is_completed: bool = False


class TaskItem(TaskCreateDto):
    id: int


# In-memory store (replace with SQLAlchemy / Tortoise ORM in production)
tasks: list[TaskItem] = [
    TaskItem(id=1, title="Learn HTTP & REST", is_completed=False),
    TaskItem(id=2, title="Build FastAPI Service", is_completed=True),
]


# GET /api/tasks -> 200 OK
@app.get("/api/tasks", response_model=list[TaskItem], status_code=status.HTTP_200_OK)
def get_all_tasks():
    return tasks


# GET /api/tasks/{task_id} -> 200 OK or 404 Not Found
@app.get("/api/tasks/{task_id}", response_model=TaskItem, status_code=status.HTTP_200_OK)
def get_task(task_id: int):
    for task in tasks:
        if task.id == task_id:
            return task
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")


# POST /api/tasks -> 201 Created (with Location header)
@app.post("/api/tasks", response_model=TaskItem, status_code=status.HTTP_201_CREATED)
def create_task(payload: TaskCreateDto, response: Response):
    next_id = max((t.id for t in tasks), default=0) + 1
    created = TaskItem(id=next_id, **payload.model_dump())
    tasks.append(created)
    response.headers["Location"] = f"/api/tasks/{created.id}"
    return created


# PUT /api/tasks/{task_id} -> 200 OK or 404 Not Found
@app.put("/api/tasks/{task_id}", response_model=TaskItem, status_code=status.HTTP_200_OK)
def update_task(task_id: int, payload: TaskCreateDto):
    for index, task in enumerate(tasks):
        if task.id == task_id:
            updated = TaskItem(id=task_id, **payload.model_dump())
            tasks[index] = updated
            return updated
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")


# DELETE /api/tasks/{task_id} -> 204 No Content or 404 Not Found
@app.delete("/api/tasks/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(task_id: int):
    for task in tasks:
        if task.id == task_id:
            tasks.remove(task)
            return Response(status_code=status.HTTP_204_NO_CONTENT)
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
```

---

## 4. Key Architectural Comparison

| Feature | ASP.NET Core Minimal APIs (C#) | FastAPI (Python) |
| :--- | :--- | :--- |
| **Execution & Typing** | Compiled C# with compile-time static type checking. | Interpreted Python with runtime type validation via **Pydantic**. |
| **Web Server** | Built-in **Kestrel** web server. | ASGI server (**Uvicorn** / Hypercorn). |
| **Input Validation** | Route constraints (`{id:int}`), C# nullable types, `DataAnnotations` / FluentValidation. | Automatic schema validation via **Pydantic `BaseModel`** (returns HTTP `422` on schema errors). |
| **Auto API Docs** | OpenAPI + Swagger UI (`Swashbuckle` / `Microsoft.AspNetCore.OpenApi`). | Built-in Swagger UI (`/docs`) and ReDoc (`/redoc`) out of the box. |
| **Text-Based Learning Docs** | [Microsoft Learn: Minimal APIs Tutorial](https://microsoft.com "Minimal APIs tutorial Microsoft Learn") | [FastAPI Official Tutorial](https://tiangolo.com "FastAPI official tutorial") |


# Backend Engineering Diagrams (ASCII): Database, JWT Auth & Middleware

> **Summary:** Plain-text ASCII architecture and sequence diagrams for modern backend systems—covering **ORM database integration** (EF Core / SQLAlchemy), **JWT bearer authentication**, **HTTP middleware pipelines**, and **RESTful CRUD request lifecycles**.

---

## 1. Full Backend System & Database Architecture

```text
+-------------------------------------------------------------------+

|                        CLIENT APPLICATION                         |
|                 (React / Angular / Mobile / cURL)                 |
+---------------------------------+---------------------------------+
                                  |
                                  |  HTTPS Request (JSON + Bearer JWT)
                                  v
+-------------------------------------------------------------------+

|                  API GATEWAY / REVERSE PROXY                      |
|                    (Nginx / Cloudflare / Azure)                   |
|           TLS Termination  |  Rate Limiting  |  Routing           |
+---------------------------------+---------------------------------+
                                  |
                                  |  Forwarded HTTP
                                  v
+-------------------------------------------------------------------+

|        BACKEND APPLICATION (ASP.NET Core / FastAPI)               |
|                                                                   |
|  +-------------------------------------------------------------+  |
|  | 1. MIDDLEWARE PIPELINE                                      |  |
|  |    [Exception Handler] -> [CORS / HSTS] -> [JWT Auth / RBAC] |  |
|  +------------------------------+------------------------------+  |
|                                 |                                 |
|                                 v                                 |
|  +-------------------------------------------------------------+  |
|  | 2. CONTROLLER / MINIMAL API ENDPOINT                        |  |
|  |    DTO Deserialization & Validation (400 / 422 on error)    |  |
|  +------------------------------+------------------------------+  |
|                                 |                                 |
|                                 v                                 |
|  +-------------------------------------------------------------+  |
|  | 3. SERVICE / BUSINESS LOGIC LAYER                           |  |
|  |    Domain Rules, Transactions & Cache Lookups               |  |
|  +---------------+------------------------------+--------------+  |
|                  |                              |                 |
|                  v                              v                 |
|  +-------------------------------+  +--------------------------+  |
|  | 4A. CACHE CLIENT              |  | 4B. ORM / DATA ACCESS    |  |
|  |     (Redis / IDistributed)    |  | (EF Core / SQLAlchemy)   |  |
|  +---------------+---------------+  +------------+-------------+  |
+------------------|-------------------------------|----------------+

                   |                               |
                   v                               v
       +-----------------------+       +-----------------------+

       |     REDIS CACHE       |       |  RELATIONAL DATABASE  |
       |  (Sessions / Hot Data)|       | (PostgreSQL / MSSQL)  |
       +-----------------------+       +-----------------------+
```

---

## 2. JWT Bearer Authentication & Protected Route Flow

```text
  CLIENT                     BACKEND API                    DATABASE

    |                             |                             |
    |=== PHASE 1: LOGIN & TOKEN ISSUANCE =======================|
    |                             |                             |
    |-- POST /api/auth/login ---->|                             |
    |   {email, password}         |-- SELECT User by Email ---->|
    |                             |<-- User + Password Hash ----|
    |                             |-- Verify Hash (Argon2/BCrypt)|
    |<-- 200 OK ------------------|                             |
    |    {access_token: "eyJ..."} |                             |
    |    Set-Cookie: __Host-refresh=...; HttpOnly; Secure       |
    |                             |                             |
    |=== PHASE 2: ACCESSING A PROTECTED ENDPOINT ===============|
    |                             |                             |
    |-- GET /api/tasks ---------->|                             |
    |   Authorization: Bearer eyJ..|-- Validate JWT Signature   |
    |                             |    & Expiration             |
    |                             |                             |
    |   [If Valid & Authorized]   |-- SELECT * FROM Tasks ----->|
    |                             |<-- Task Rows ---------------|
    |<-- 200 OK [JSON Tasks] -----|                             |
    |                             |                             |
    |   [If Expired / Invalid]    |                             |
    |<-- 401 Unauthorized --------|                             |
    |    WWW-Authenticate: Bearer |                             |
    |                             |                             |
    |   [If Valid Token, No Role] |                             |
    |<-- 403 Forbidden -----------|                             |
    +-----------------------------+-----------------------------+
```

---

## 3. Database ORM Lifecycle & Schema Migrations

```text
+------------------------+      +-------------------------+

| 1. Entity / Model      |      | 2. Generate Migration   |
|    C# Class or Python  | ---> |    dotnet ef migrations |
|    SQLAlchemy Model    |      |    alembic revision     |
+------------------------+      +------------+------------+
                                             |
                                             v
+------------------------+      +-------------------------+

| 4. Runtime CRUD        |      | 3. Apply Schema to DB   |
|    LINQ / SQLAlchemy   | <--- |    dotnet ef database   |
|    -> Parameterized SQL|      |    alembic upgrade head |
+------------------------+      +-------------------------+
```

---

## 4. REST API CRUD Execution Flow (`POST /api/tasks`)

```text
  CLIENT                 VALIDATOR               HANDLER               DATABASE

    |                        |                      |                     |
    |-- POST /api/tasks ---->|                      |                     |
    |   {"title": "Hi"}      |                      |                     |
    |                        |-- Check minLength(3) |                     |
    |<-- 400 / 422 Error ----|   [Fails Validation] |                     |
    |                        |                      |                     |
    |-- POST /api/tasks ---->|                      |                     |
    |   {"title": "Learn API"}-- [Passes] --------->|                     |
    |                        |                      |-- INSERT INTO Tasks>|
    |                        |                      |<-- New ID = 42 -----|
    |<-- 201 Created --------|----------------------|                     |
    |    Location: /api/tasks/42                    |                     |
    |    {"id": 42, "title": "Learn API"}           |                     |
    +------------------------+----------------------+---------------------+
```
