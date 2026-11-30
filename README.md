# ToolboxNG

A static utility-tools site built with Next.js. Every tool runs in the browser, no sign-up, no database, no tracking unless you opt in. Designed to scale to hundreds of tools where each new one is added with three file touchpoints.

Live: **[toolboxng.site](https://www.toolboxng.site)**

![ToolboxNG home page](docs/screenshots/home-desktop.png)

## Screenshots

| Category page | Tool page (JSON formatter) |
| --- | --- |
| ![Business tools](docs/screenshots/cat-business-desktop.png) | ![JSON formatter](docs/screenshots/json-desktop.png) |

| Home (mobile) | WhatsApp link generator | JSON formatter |
| --- | --- | --- |
| <img src="docs/screenshots/home-mobile.png" width="220" alt="Home on mobile"> | <img src="docs/screenshots/wa-mobile.png" width="220" alt="WhatsApp link generator on mobile"> | <img src="docs/screenshots/json-mobile.png" width="220" alt="JSON formatter on mobile"> |

## Stack

- **Next.js 16** (App Router) - SSG-first, dynamic OG images
- **React 19** with the React Compiler
- **TypeScript** (strict, `noUncheckedIndexedAccess`, no `any`)
- **Tailwind CSS v4** with an Apple-Support-inspired design system on emerald + deep navy
- **t3-env + Zod** for env validation
- **Arcjet** for bot protection · **Sentry** for errors · **GA4 + Microsoft Clarity + AdSense** - all optional and env-gated
- **Ultracite + Oxlint** for linting · **Knip** for unused-deps detection

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Node.js 24+ required.

## Documentation

| Topic | Read |
|---|---|
| Install, dev, build, deploy | [docs/getting-started.md](./docs/getting-started.md) |
| Environment variables - full reference | [docs/environment-variables.md](./docs/environment-variables.md) |
| Adding a new tool - 3-step workflow | [docs/adding-a-tool.md](./docs/adding-a-tool.md) |
| Architecture - registry, routing, SEO, ads, design tokens | [docs/architecture.md](./docs/architecture.md) |

For day-to-day codebase conventions (linting rules, JSX patterns, JSDoc style, etc.) see [AGENTS.md](./AGENTS.md).

## Tools shipped

38 tools across 6 categories, all running client-side:

| Category | Tools |
| --- | --- |
| Utility | [Age Calculator](https://www.toolboxng.site/tool/age-calculator), [BMI Calculator](https://www.toolboxng.site/tool/bmi-calculator), [Case Converter](https://www.toolboxng.site/tool/case-converter), [Discount Calculator](https://www.toolboxng.site/tool/discount-calculator), [Password Generator](https://www.toolboxng.site/tool/password-generator), [Percentage Calculator](https://www.toolboxng.site/tool/percentage-calculator), [Word & Character Counter](https://www.toolboxng.site/tool/word-counter) |
| Developer | [Base64 Encode & Decode](https://www.toolboxng.site/tool/base64-encode-decode), [Hash Generator](https://www.toolboxng.site/tool/hash-generator), [HEX to RGB Converter](https://www.toolboxng.site/tool/hex-to-rgb-converter), [JSON Formatter & Validator](https://www.toolboxng.site/tool/json-formatter), [Lorem Ipsum Generator](https://www.toolboxng.site/tool/lorem-ipsum-generator), [Text to Slug](https://www.toolboxng.site/tool/text-to-slug), [Unix Timestamp Converter](https://www.toolboxng.site/tool/unix-timestamp-converter), [URL Encoder & Decoder](https://www.toolboxng.site/tool/url-encoder-decoder), [UUID Generator](https://www.toolboxng.site/tool/uuid-generator) |
| Business | [Click-to-Call & SMS Link Generator](https://www.toolboxng.site/tool/click-to-call-link-generator), [Loan & EMI Calculator](https://www.toolboxng.site/tool/loan-calculator), [Naira Number to Words](https://www.toolboxng.site/tool/naira-to-words), [Nigerian Phone Number Formatter](https://www.toolboxng.site/tool/nigerian-phone-number-formatter), [QR Code Generator](https://www.toolboxng.site/tool/qr-code-generator), [UTM Link Builder](https://www.toolboxng.site/tool/utm-link-builder), [VAT Calculator](https://www.toolboxng.site/tool/vat-calculator), [vCard QR Code Generator](https://www.toolboxng.site/tool/vcard-qr-code-generator), [WhatsApp Link Generator](https://www.toolboxng.site/tool/whatsapp-link-generator), [WhatsApp QR Code Generator](https://www.toolboxng.site/tool/whatsapp-qr-code-generator) |
| Media | [Crop Image](https://www.toolboxng.site/tool/crop-image), [Image Compressor](https://www.toolboxng.site/tool/image-compressor), [Image Converter](https://www.toolboxng.site/tool/image-converter), [Image Resizer](https://www.toolboxng.site/tool/image-resizer), [Image to PDF](https://www.toolboxng.site/tool/image-to-pdf), [Merge PDF](https://www.toolboxng.site/tool/merge-pdf) |
| Social | [Fancy Text Generator](https://www.toolboxng.site/tool/fancy-text-generator), [Social Share Link Generator](https://www.toolboxng.site/tool/social-share-link-generator), [YouTube Thumbnail Downloader](https://www.toolboxng.site/tool/youtube-thumbnail-downloader) |
| Productivity | [Online Notepad](https://www.toolboxng.site/tool/online-notepad), [Online Timer & Stopwatch](https://www.toolboxng.site/tool/online-timer), [Pomodoro Timer](https://www.toolboxng.site/tool/pomodoro-timer) |

## Static checks

```bash
npm run check:types
npm run lint
npm run check:deps
npm run build
```

These run in CI and on pre-commit. There are no tests in v1; the static checks plus the production build cover regressions.

## License

MIT.

## Author

Built by [Bobson Prosper Paebi](https://github.com/prosper20) · [Portfolio](https://bubstack-dev.vercel.app)
