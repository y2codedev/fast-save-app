# ConvertAllNow resubmission audit — 2 December 2026

**Disposition:** deploy and verify the release candidate before resubmitting. The account notice and email provide no specific rejection reason. This audit records independently observed defects and tests.

| Severity | Before | Implemented fix |
| --- | --- | --- |
| High | PDF to Word advertised server uploads, layout preservation and conflicting limits. Invalid selections could bypass shared picker validation. | Traced the browser File → PDF.js worker → text extraction → DOCX Blob flow. A shared 20 MiB limit (20,971,520 bytes) drives validation and visible guidance. No upload API or server retention applies to this converter. Empty, oversized, wrong-format, corrupt and scan-only inputs give errors. The worker is served locally. Downloaded originals and outputs remain under the user's control. |
| High | Word-to-PDF returned a download with no rendered content. Legacy binary DOC was accepted by two DOCX-only parsers. | Fixed document measurement before PDF generation. Restricted the Word inputs to DOCX and verified the PDF contains a rendered image. The output is rasterized. |
| High | Raw document HTML entered previews/exports; archive entries sharing a name could be overwritten. | Sanitized Markdown and Word HTML, escaped document titles, rendered status text as text, and reject conflicting names during archive creation, editing and merging. |
| High | Some compressed TAR inputs produced a ZIP containing another TAR instead of the original file tree. | Preserved compound extensions and recognized the inner TAR header. Round-trip regression checks compare extracted names and contents. |
| Medium | Media conversions depended on remote runtime assets. Some output extensions could differ from the encoding. Raster-to-JPEG export stalled in Chrome. | Serve the existing FFmpeg engine version and image worker from the site, check encoder status and align output names. Common PNG/JPEG conversions use browser-native encoding. Verified a second JPEG download from the same result. |
| Medium | Repeated FAQs, unsupported size claims, inaccurate export formats and unsupported log-deletion promises appeared on public pages. | Added archive-specific guidance, revised document/image/media FAQs and metadata, and described browser memory and downloaded files separately. Markdown's Word download is HTML in a .doc file. Removed guaranteed server log deletion language. |
| Medium | Formatting JSON could produce a .yaml download. Simplified YAML and CSV parsing could lose nested or quoted data. | Track the output format, use YAML and CSV parsers and clear stale results at the start of processing. |
| Medium | Missing social-preview image paths, internal plain-anchor lint errors and no runnable lint configuration. | Used available preview assets, fixed internal links, enabled Next's lint preset and expanded the HTTP audit to check internal targets and metadata duplication. |

## Verification

- The local and deployed HTTP audits each checked 69 paths, including the homepage, tool registry, About, Contact, Terms, Privacy, privacy guide, category hubs, redirects, intentional withdrawals and missing URLs. Both found 59 internal targets, zero broken targets, zero duplicate page titles/descriptions and 35 sitemap URLs. The unchanged ads.txt publisher is pub-1504999187644497. Production was read-only; its HTTP results describe the existing deployment.
- Chrome rendered 59 pages at 390 px and 1366 px widths. The checks covered horizontal overflow, broken image loads, one H1 and uncaught page exceptions after hydration. This is a layout smoke test, not a screen-reader evaluation.
- Across the audit runs, each of the 48 registered tool routes had a successful representative browser workflow. View ZIP was checked via its entry list. Other routes were checked through downloads. File-content assertions included DOCX text, HTML text, PDF image presence, JPEG/PNG signatures and archive round trips. The image compressor and background remover had timeouts in individual batch runs and succeeded in other runs.
- PDF to Word exercised wrong type, empty file, 20 MiB plus one byte, malformed PDF, PDF without selectable text, retry and successful download. Archive worker tests cover corrupt input, password rejection, split output and eight encoding/decoding paths. Negative paths have **not** been exhaustively verified for every tool/format/device combination.
- Production build, standalone TypeScript check and Next lint ran. Lint reports image-optimization and hook-related warnings. Public PageSpeed returned a daily quota error. Field LCP, INP and CLS are unverified. No Safari, Firefox or physical-device certification is claimed.
- Reproduce core checks with `npm run build`, `npx tsc --noEmit --incremental false`, `npm run lint`, `node scripts/test-archive-output.cjs`, and `node scripts/audit-site.mjs http://localhost:3100` against a built server bound to localhost. The PDF browser regression script accepts AUDIT_ORIGIN and PLAYWRIGHT_MODULE and requires Chrome.

## Resubmission checklist

An additional Chrome run selected a real sparse file one byte above 100 MiB on each of the 25 archive routes using the shared ZIP picker. All 25 displayed the expected rejection. ZIP to 7Z uses a separate device-dependent picker and was excluded from this boundary test.

- [x] Match publisher identity to the account email and check ads.txt, redirects, sitemap and public policy links.
- [x] Correct verifiable content contradictions and converter failures in the workspace.
- [ ] Deploy the release with build-generated public/wasm/media assets and Next static assets. Exercise PDF, image and media conversions on the production hostname.
- [ ] Confirm the operator's actual infrastructure logging practices and support mailbox. The contact flow opens the visitor's email client; delivery was not tested.
- [ ] Verify AdSense Privacy & messaging and the applicable Google-certified CMP configuration for EEA, UK and Swiss traffic before serving ads. The local opt-in banner alone does not establish CMP certification. Account access, ad delivery and regional consent signals were outside the observable public deployment.
- [ ] Inspect field performance in Search Console or CrUX when available; finish remaining negative-path checks before release sign-off.
- [ ] Review the deployed changes against the current account notice before confirming compliance and resubmitting.

Official references: [AdSense programme policies](https://support.google.com/adsense/answer/48182), [Google Publisher Policies](https://support.google.com/publisherpolicies/answer/10502938), [Google consent-management requirements](https://support.google.com/adsense/answer/13554116).

## Modified file inventory

- `.eslintrc.json`
- `scripts/test-pdf-to-word.cjs`
- `src/lib/archive-guidance.ts`
- `src/lib/document-limits.ts`
- `.gitignore`
- `messages/en.json`
- `next.config.ts`
- `package-lock.json`
- `package.json`
- `scripts/audit-site.mjs`
- `scripts/copy-7z-wasm.js`
- `scripts/test-archive-output.cjs`
- `src/app/[locale]/(root)/7z-to-zip/page.tsx`
- `src/app/[locale]/(root)/archive-tools/page.tsx`
- `src/app/[locale]/(root)/audio-trimmer/page.tsx`
- `src/app/[locale]/(root)/audio/page.tsx`
- `src/app/[locale]/(root)/bg-remover/page.tsx`
- `src/app/[locale]/(root)/bz2-to-zip/page.tsx`
- `src/app/[locale]/(root)/create-zip/page.tsx`
- `src/app/[locale]/(root)/data-formatter/page.tsx`
- `src/app/[locale]/(root)/edit-zip/page.tsx`
- `src/app/[locale]/(root)/file-privacy-security/page.tsx`
- `src/app/[locale]/(root)/gz-to-zip/page.tsx`
- `src/app/[locale]/(root)/image-compressor/page.tsx`
- `src/app/[locale]/(root)/image-editor/page.tsx`
- `src/app/[locale]/(root)/image-to-pdf/page.tsx`
- `src/app/[locale]/(root)/iso-to-zip/page.tsx`
- `src/app/[locale]/(root)/md-converter/page.tsx`
- `src/app/[locale]/(root)/merge-pdf/page.tsx`
- `src/app/[locale]/(root)/merge-zip/page.tsx`
- `src/app/[locale]/(root)/pdf-to-docx/page.tsx`
- `src/app/[locale]/(root)/pdf-to-html/page.tsx`
- `src/app/[locale]/(root)/pdf-to-jpg/page.tsx`
- `src/app/[locale]/(root)/pdf-tools/page.tsx`
- `src/app/[locale]/(root)/privacy/page.tsx`
- `src/app/[locale]/(root)/protect-zip/page.tsx`
- `src/app/[locale]/(root)/rar-to-zip/page.tsx`
- `src/app/[locale]/(root)/resize-image/page.tsx`
- `src/app/[locale]/(root)/split-pdf/page.tsx`
- `src/app/[locale]/(root)/split-zip/page.tsx`
- `src/app/[locale]/(root)/tar-bz2-to-zip/page.tsx`
- `src/app/[locale]/(root)/tar-gz-to-zip/page.tsx`
- `src/app/[locale]/(root)/tar-to-zip/page.tsx`
- `src/app/[locale]/(root)/tar-xz-to-zip/page.tsx`
- `src/app/[locale]/(root)/unlock-pdf/page.tsx`
- `src/app/[locale]/(root)/unlock-zip-file/page.tsx`
- `src/app/[locale]/(root)/unzip-zip/page.tsx`
- `src/app/[locale]/(root)/video-compressor/page.tsx`
- `src/app/[locale]/(root)/video-to-gif/page.tsx`
- `src/app/[locale]/(root)/video-tools/page.tsx`
- `src/app/[locale]/(root)/video-trimmer/page.tsx`
- `src/app/[locale]/(root)/view-zip/page.tsx`
- `src/app/[locale]/(root)/word-to-html/page.tsx`
- `src/app/[locale]/(root)/word-to-pdf/page.tsx`
- `src/app/[locale]/(root)/xz-to-zip/page.tsx`
- `src/app/[locale]/(root)/zip-to-bz2/page.tsx`
- `src/app/[locale]/(root)/zip-to-gz/page.tsx`
- `src/app/[locale]/(root)/zip-to-tar-bz2/page.tsx`
- `src/app/[locale]/(root)/zip-to-tar-gz/page.tsx`
- `src/app/[locale]/(root)/zip-to-tar-xz/page.tsx`
- `src/app/[locale]/(root)/zip-to-tar/page.tsx`
- `src/app/[locale]/(root)/zip-to-xz/page.tsx`
- `src/app/not-found.tsx`
- `src/components/image-converter/dropzone.tsx`
- `src/components/sections/ArchiveConverter.tsx`
- `src/components/sections/AudioSections.tsx`
- `src/components/sections/AudioTrimmer.tsx`
- `src/components/sections/DataFormatter.tsx`
- `src/components/sections/FileUploader.tsx`
- `src/components/sections/HeroSection.tsx`
- `src/components/sections/ImageCompressor.tsx`
- `src/components/sections/InputField.tsx`
- `src/components/sections/MdConverter.tsx`
- `src/components/sections/PdfToDocxConverter.tsx`
- `src/components/sections/PdfToHtmlConverter.tsx`
- `src/components/sections/PdfToJpg.tsx`
- `src/components/sections/VideoCompressor.tsx`
- `src/components/sections/VideoToGifConverter.tsx`
- `src/components/sections/VideoTrimmer.tsx`
- `src/components/sections/WordToHtmlConverter.tsx`
- `src/components/sections/WordToPdfConverter.tsx`
- `src/components/sections/ZipToolConverter.tsx`
- `src/components/seo/HowToSchema.tsx`
- `src/components/ui/CookieConsent.tsx`
- `src/utils/convert.ts`
- `src/utils/load-ffmpeg.ts`
- `src/workers/archive-converter.worker.ts`
