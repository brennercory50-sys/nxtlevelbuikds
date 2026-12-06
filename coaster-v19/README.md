# NXT Growth V19 — standalone coaster landing page

This folder is isolated from the existing Next.js production site. Node 22+, no npm dependencies. Run `npm start` from this directory, then open http://localhost:3000/coaster. For local configuration copy `.env.example` to `.env` and run `node --env-file=.env server.mjs`. Do not commit secrets.

## Before launch
- Confirm navigation and contact links on physical iPhone Safari. The iOS file preview is not a substitute for hosted testing.
- Configure OPENAI_API_KEY and a Responses API model supporting web_search; confirm live provider results and spending limits. Predefined industry results are local; arbitrary business research requires a configured server. No claims of guaranteed results.
- Keep text and email as public contact options. The optional backend webhook is not needed for those links.
- Route GET /coaster and POST /api/analyze to this service or adapt into the existing Next.js app, checking for route conflicts. Configure PUBLIC_ORIGIN. Set TRUST_PROXY=1 only if ingress normalizes forwarded headers and is the only public entry point.
- In-memory rate limits/cache are starter protections; add shared rate limits and abuse protection for production. Request caps reset on restart and are not billing guarantees. Review privacy notice and provider retention.
- Verify the permanent QR URL before printing: https://www.nxtlevelbuilds.com/coaster?utm_source=coaster&utm_medium=print&utm_campaign=restaurant. Existing QR links may need redirecting. No scan dashboard is implemented.
- Industry examples are possible solutions, not past client work. Review technical, integration and compliance requirements before promising delivery.

This import does not deploy the website or modify existing routes. The `/health` endpoint reports configuration presence, not upstream connectivity.
