<!-- https://github.com/namastedev/namaste-frontend-system-design -->

# <!-- Networking Module -->

## <!-- ---------------------------------- Networking Module: Episode 1 -->
# Here we will learn----
1. Different aspects of networking, related to frontend.
2. How frontend system communicate to backend systems.
3. how different systems communicate with each other.


# Popular interview questions--------
1. Networking fundamentals
2. how the internet works
3. Frontend-Backend interaction in depth.
4. rest Concepts
5. Difference b/w HTTP methods
6. HTTP header based questions?
7. CORS In-depth

# what is covered?
1. How the Internet works?
2. Network Protocols
3. REST APIs
4. GraphQL
5. gRPC
6. Hands-On
7. Much more

## <!--------------------- Networking Module: Episode 2nd - how the web works -->
- ***** Scenario - when we need to order pizza, so, first they want is pincode of your area, based on that only they will deliver pizza with near by pizza branch/frenchiese to ur home. 

- Similarly When we open flipkart.com on browser so, it is looking for IP address of the domain flipkart.com, 
- it opens using IP address where this site is all hosted.

- Internet is provided by ISP(internet service provider) like - airtel, jio, vi

<!-- how request process  -->
A. computer to router
B. Then Router to ISP
C. ISP to DNS
D. then DNS returns the IP address
E. Using that IP you can reach out to server in order to get response in form of json or ui.
F. Then render it to browser


<!-- ICANN -->

- ICANN, or the Internet Corporation for Assigned Names and Numbers, 
- It is a non-profit organization that coordinates the maintenance of the Internet's technical infrastructure, specifically the domain name system (DNS) and IP address allocation. 
- Its main role is to ensure the internet remains stable and secure by managing these critical resources so that every website and device has a unique address and can be reliably located.

<!-- WHOIS -->
WHOIS is a query and response protocol that is used for querying databases that store an Internet resource's registered users or assignees. These resources include domain names, IP address blocks and autonomous systems, but it is also used for a wider range of other information.

<!-- ICANN vs WHOIS -->
- ICANN is the organization that regulates the internet's domain name system, 
- while WHOIS is the public protocol and database it oversees for retrieving domain registration information. 
- Essentially, ICANN makes the rules for domain registration, 
- and WHOIS is the publicly accessible directory of that information, which is managed by ICANN-accredited domain registrars. 


## <!--------------------- Networking Module: Episode 3rd - Communication protocols -->
<!-- Communication protocols -->
1. TCP - Transmission Control Protocol
    - it is 3 way handshake request.
    - a. First one request send as an synchronization, I am sending some request , are you ready or not?
    - b. it will acknowledge and confirm yes i am available. and i am giving you the sequence number, in order to do next communication. 
    - c. I accept and acknowledge and the sequence number.
    
    - this sequence number is important bcs TCP says I am sending u the data in large packet if one of the packet is missing I will resend that packet.
    - TCP will ensure that missed packet or data not transferred.
    - *** TCP gaurrenties that any of the packet will not going to be lost while trasfer from one client to server.
    - like - email protocols, web browsing

2. UDP - User Datagram Protocol
    - In this, it works fast but it might lost some of the data packet. ex - use in video conferencing.
    - it directly send request and receive response without acknowledge.

*** one more example of TCP and UDP-------
- Example of TCP -- OTP based courrier delivery - in which they will verify the user and then give parcel and then update delivery successful.
- Example of UDP -- fastest courier service , just leave parcel on gate without verification but provide fastest delivery.


3. HTTP - Hypertext Transfer Protocol 
- using TCP 
- **used in web browsing

4. HTTP/3(QUIC) - faster bcs of - 
- using UDP 
- header compression.
- improved performance
- better network conjestion
- the third major version of the Hypertext Transfer Protocol (HTTP), designed for faster and more secure web communication.
- **This is used in IOT, virtual reality.

5. HTTPS - (HyperText Transfer Protocol Secure)
- **used in web browsing.
- it is also using TCP along with more security.
- using TCP + SSL(Secure Sockets Layer) + TLS (trasport layer security)

- it says i have created TCP connection but i am not sure if someone steal/read the packet. n says is there any better way to trasfer 
- *** Then there they are using public key to acknowledge and send encrypted data.

- 1st it will make TCP connection with server. 
- 2nd Then server will provide "public key" for acknowledgements between each other.
- 3rd session created based on above and then can transfer encrypted form of data.


6. WebSocket----
- using "HTTP Upgrade" - First connection making is HTTP and then it will convert into websocket(WS).
- Now, its work as Full duplex connection.
- used in live chat, real time communication/data transmission.

7. SMTP - Simple Mail Transfer Protocol
- sending and receiving mail using SMTP server.

8. FTP - file transfer protocol
- use to trasfer large file from one place to another. 

## <!---------- Networking Module: Episode 4thh - Rest APIs -->
<!-- Rest APIs -->
- [dummy](https://dummyjson.com/docs)
- npm init > create npm package
- npm i express --save

### Architecture
1-tier
2-
3-

### there are two ways two add modules in index.js file 
- require
- import (to import u need to add type ="module" in package.json file)

### Benefits of rest api-

### Building Blocks - 3-parts of a api request/response



### HTTP Request
- An HTTP request is sent by a client (browser) to a server to request a resource
such as a webpage, CSS file, or API data.
- It mainly contains three parts:
    - A. `Request Line` – Includes the HTTP method, URL, and HTTP version (e.g., GET
    /styles.css HTTP/1.1 ).
    - B. `Request Headers` – Provide metadata about the request like Host, 
        User-Agent, Accept, Accept-Language, Connection, etc.
    - C. `Request Body` – Optional data sent with the request (usually used in POST,
        PUT, PATCH requests). For GET requests, the body is typically empty.

### HTTP Response
- An HTTP response is sent by the server back to the client after processing an
HTTP request.
- It mainly contains three parts:
    - A. Status Line – Includes the HTTP version, status code, and status message
    (e.g., HTTP/1.1 200 OK ), which indicates whether the request was successful 
    or failed.
    - B. Response Headers – Provide metadata about the response such as Date,
        Content-Type, Content-Length, Accept-Ranges, etc.
    - C.Response Body – Contains the actual data returned by the server, such as
    HTML, CSS, JSON, or other resources (e.g., CSS code like nav.navbar { ... } ).


## URL parts


npm i nodemon --save
CRUD api write.

- for serialization of data need to install body-parser
npm i body-parser

- all request done.

### methods

### Headers
1. request headers
- Host
- Origin
- Referer
- User Agent
- Accept
- Accept-language
- Accept-Encoding
- connection
- Authorization
- Cookie
- cache-control

2. response headers
- Date
- Server
- Content Type
- Conetnt length
- Content-encoding
- Etag
- Expires
etc



### Status Code

{
  "100": "Continue Sending Data",
  "101": "Switching Protocols",
  "200": "OK",
  "201": "Created",
  "202": "Accepted",
  "203": "Non-Authoritative Information",
  "204": "No Content",
  "205": "Reset Content",
  "206": "Partial Content",
  "207": "Multi-Status",
  "208": "Already Reported",
  "226": "IM Used",
  "300": "Multiple Choices",
  "301": "Moved Permanently",
  "302": "Found",
  "303": "See Other",
  "304": "Not Modified",
  "305": "Use Proxy",
  "306": "(Unused)",
  "307": "Temporary Redirect",
  "308": "Permanent Redirect",
  "400": "Bad Request",
  "401": "Unauthorized",
  "402": "Payment Required",
  "403": "Forbidden",
  "404": "Not Found",
  "405": "Method Not Allowed",
  "406": "Not Acceptable",
  "407": "Proxy Authentication Required",
  "408": "Request Timeout",
  "409": "Conflict",
  "410": "Gone",
  "411": "Length Required",
  "412": "Precondition Failed",
  "413": "Payload Too Large",
  "414": "URI Too Long",
  "415": "Unsupported Media Type",
  "416": "Range Not Satisfiable",
  "417": "Expectation Failed",
  "418": "I'm a teapot",
  "421": "Misdirected Request",
  "422": "Unprocessable Entity",
  "423": "Locked",
  "424": "Failed Dependency",
  "425": "Unordered Collection",
  "426": "Upgrade Required",
  "428": "Precondition Required",
  "429": "Too Many Requests",
  "431": "Request Header Fields Too Large",
  "451": "Unavailable For Legal Reasons",
  "500": "Internal Server Error",
  "501": "Not Implemented",
  "502": "Bad Gateway",
  "503": "Service Unavailable",
  "504": "Gateway Timeout",
  "505": "HTTP Version Not Supported",
  "506": "Variant Also Negotiates",
  "507": "Insufficient Storage",
  "508": "Loop Detected",
  "509": "Bandwidth Limit Exceeded",
  "510": "Not Extended",
  "511": "Network Authentication Required"
}


=== 1xx — Informational ===
100 - Continue: Server received the request headers; client should proceed to send the body.
101 - Switching Protocols: Server agreed to switch protocols (e.g., from HTTP to WebSocket).
102 - Processing: Server received the request and is still working on it (no response yet).
    103 - Early Hints: Sends preliminary headers so the browser can preload assets while waiting.
    104 - Upload Resumption Supported: Temporary code indicating the server supports resuming interrupted uploads.

=== 2xx — Success ===
200 - OK: Standard response meaning the request succeeded.
201 - Created: Request succeeded and a new resource (like a user or post) was created.
202 - Accepted: Request received and queued, but processing isn't finished yet.
    203 - Non-Authoritative Information: Request succeeded, but returned info was modified by a proxy.
204 - No Content: Request succeeded, and there is no data to send back in the body.
    205 - Reset Content: Request succeeded; client should reset the document view (e.g., clear a form).
206 - Partial Content: Server is delivering only part of the resource (used for video streaming/downloads).
    207 - Multi-Status: Response carries status codes for multiple sub-requests (WebDAV).
    208 - Already Reported: Avoids repeating member statuses already listed in a previous response (WebDAV).
    226 - IM Used: Server fulfilled a GET request with one or more instance-manipulations applied.

=== 3xx — Redirection ===
    300 - Multiple Choices: Multiple options exist for the resource; client must choose one.
301 - Moved Permanently: Resource has permanently moved to a new URL; update bookmarks/SEO links.
302 - Found: Resource temporarily lives at a different URL (method may change to GET).
    303 - See Other: Redirects client to fetch the response at another URL using a GET request.
    304 - Not Modified: Resource hasn't changed since last fetch; client should use its cached copy.
    305 - Use Proxy: Deprecated; requested resource must be accessed via a proxy.
    306 - (Unused): Previously used as "Switch Proxy," now reserved and unused.
307 - Temporary Redirect: Temporarily moved to another URL; client must keep the same HTTP method.
308 - Permanent Redirect: Permanently moved to another URL; client must keep the same HTTP method.

=== 4xx — Client Error ===
400 - Bad Request: Server couldn't understand the request due to invalid syntax or malformed data.
401 - Unauthorized: Authentication is required (you need to log in or provide a valid token).
    402 - Payment Required: Reserved for future use; sometimes used by APIs to indicate unpaid billing.
403 - Forbidden: Server understands who you are, but you don't have permission to access this.
404 - Not Found: The requested resource or URL does not exist on the server.
405 - Method Not Allowed: The HTTP method used (like POST instead of GET) isn't supported for this URL.
406 - Not Acceptable: Server cannot produce a response matching the client's Accept headers.
    407 - Proxy Authentication Required: Client must first authenticate with a proxy server.
    408 - Request Timeout: Server waited too long for the client to finish sending the request.
    409 - Conflict: Request conflicts with the current state of the server (e.g., duplicate username).
    410 - Gone: Resource is permanently deleted and won't be coming back.
    411 - Length Required: Server requires a Content-Length header in the request.
    412 - Precondition Failed: One or more conditions set in the client's request headers evaluated to false.
    413 - Content Too Large: Request payload (like an uploaded file) exceeds the server's size limit.
    414 - URI Too Long: The requested URL is longer than the server is willing to process.
    415 - Unsupported Media Type: The format/media type of the request body isn't supported by the server.
    416 - Range Not Satisfiable: The byte range asked for in the Range header is out of bounds.
    417 - Expectation Failed: Server cannot meet the requirements of the Expect request header.
    418 - (Unused): Famous April Fools' joke ("I'm a teapot"); reserved and unused in production.
    421 - Misdirected Request: Request was sent to a server unable to produce a response for that domain.
    422 - Unprocessable Content: Syntax is valid, but the server can't process the data (e.g., validation errors).
    423 - Locked: The resource being accessed is currently locked (WebDAV).
    424 - Failed Dependency: Request failed because it depended on another request that failed (WebDAV).
    425 - Too Early: Server refuses to process a request that might be replayed for security reasons.
    426 - Upgrade Required: Client must switch to a newer or different protocol (e.g., TLS/1.2).
    428 - Precondition Required: Server requires the request to be conditional to prevent conflicting updates.
429 - Too Many Requests: Client has hit the rate limit by sending too many requests in a short time.
    431 - Request Header Fields Too Large: Server refused the request because its headers (or cookies) are too big.
    451 - Unavailable For Legal Reasons: Access is blocked due to legal demands (e.g., censorship or copyright takedowns).

=== 5xx — Server Error ===
500 - Internal Server Error: Generic catch-all error when something unexpected breaks on the server.
    501 - Not Implemented: Server doesn't recognize or support the functionality needed to fulfill the request.
502 - Bad Gateway: Server acting as a gateway/proxy got an invalid response from an upstream server.
503 - Service Unavailable: Server is temporarily down, overloaded, or undergoing maintenance.
504 - Gateway Timeout: Gateway/proxy didn't get a timely response from the upstream server.
    505 - HTTP Version Not Supported: Server does not support the HTTP protocol version used in the request.
    506 - Variant Also Negotiates: Server configuration error caused a circular reference in content negotiation.
507 - Insufficient Storage: Server doesn't have enough storage space left to complete the request (WebDAV).
    508 - Loop Detected: Server hit an infinite loop while processing the request (WebDAV).
    510 - Not Extended: Obsolete; further extensions to the request are required for the server to fulfill it.
    511 - Network Authentication Required: Client must authenticate to gain network access (common on public Wi-Fi portals).


## <!---------- Episode 5th - GraphQL -->

### GraphQl - Overview
found in 2012 n open source in 2025

- GraphQL is a query language for APIs and a runtime for executing those queries,
where the client can request `exactly the data it needs from a single endpoint`
instead of relying on multiple fixed REST endpoints; 
- it uses a strongly typed schema to define available data and relationships, 
- supports queries for fetching data 
- and mutations for changing data, 
- and helps reduce over-fetching 
- and underfetching by giving frontend developers more control over the response structure.


#### Here signup to run GraphQl like database queries, playaround Web ui
https://studio.apollographql.com/org/devkushal123s-team-mycpucpx8czlvq/graphs

https://graphql.org/learn/

#### REST API vs GraphQL

#### GraphQl fundamentals
- server/creator 
- client/consumer

#### Building blocks
- Schema/Types
- Query/Mutations
- Resolver

#### Build GraphQL App

- following for installation
https://www.apollographql.com/docs/apollo-server/getting-started

##### setup graphql server
- installation commands
    - create project folder
    - npm init --yes && npm pkg set type="module" 
    - npm install @apollo/server graphql 
- setup schema /typedefs and resolvers
- then run 
    - npm i nodemon --save
    npm start

##### setup graphql client
https://www.apollographql.com/docs/react/get-started

- mutations for update data from react/fe side= 
    - https://www.apollographql.com/docs/react/data/mutations

setup react project
https://vite.dev/guide/
    - npm create vite@latest
    - npm install @apollo/client graphql rxjs



## <!---------- Episode 6th - gRPC -->
### What is gRPC
    gRPC Google Remote Procedure Call) is a framework that lets a client call
    functions on a remote server as if they were local functions.

### Why use gRPC
    Faster than REST (binary instead of JSON
    Strongly typed (uses .proto contracts)
    Built for service-to-service communication


### app setup for grpc

https://grpc.io/docs/languages/node/quickstart/

-> one setup rest express server on 3000 as as client server to commu. with browser.
-> then setup proto file as we had setup tydefs/resolvers in graphQl.
 -> proto file contains schema and functions

 npm install @grpc/grpc-js @grpc/proto-loader


 # REST vs GraphQL vs gRPC

A quick comparison of three common API communication styles: **what you ask for** (a resource, a flexible query, or a remote function) and **how the data travels**.

## Side-by-Side Comparison

| Feature | REST | GraphQL | gRPC |
| :--- | :--- | :--- | :--- |
| **Mental Model** | **Resources** (URLs + HTTP verbs like `GET /users/123`) | **Queries** (single endpoint where client picks exact fields) | **Remote Procedure Calls** (calling a method on another server) |
| **Data Format** | Usually JSON (text) | Usually JSON (text) | **Protocol Buffers** (compact binary) |
| **Transport** | Commonly HTTP/1.1 or HTTP/2 | Commonly HTTP | **HTTP/2** |
| **Contract / Schema** | Optional (often OpenAPI / Swagger) | Typed schema (required) | Strictly typed `.proto` files |
| **Data Fetching** | Fixed response structure (can lead to over-fetching or under-fetching) | Client requests only the fields it needs | Fixed request/response message structures |
| **Streaming** | Request-response by default (needs SSE/WebSockets for streams) | Supports subscriptions (usually via WebSockets) | **Native streaming** (unary, client, server, bidirectional) |
| **Caching** | Built-in HTTP caching (`GET`, `ETag`, `Cache-Control`, CDNs) | Harder (typically uses `POST`, needs custom/client caching) | Application-level or intermediary caching |
| **Browser Support** | Native & seamless | Native & seamless | Requires extra setup (e.g., gRPC-Web + proxy or Connect) |

## When to Use Which

- **REST:** Best for public APIs, standard CRUD apps, browser-based clients, or when built-in HTTP caching and broad tooling matter most.
- **GraphQL:** Best when web/mobile frontends need different shapes of nested data and you want to avoid multiple round trips (under-fetching) or oversized payloads (over-fetching).
- **gRPC:** Best for high-performance, low-latency **internal microservice-to-microservice** communication, strongly typed cross-language contracts, or real-time streaming.

> **In practice:** Many large systems combine them—**REST or GraphQL** facing browsers/mobile apps, and **gRPC** between backend services.