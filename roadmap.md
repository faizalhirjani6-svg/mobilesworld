# Security and Netlify readiness

## Current requests
- [ ] Add COD cart checkout with saved orders, validated totals, customer details, and printable receipts.
- [x] Remove trapped white background in product handles, straps and earcups, plus remaining pale floor shadows across the shop.
- [x] Remove pale cutout fringes and outline effects from the existing shop products.
- [x] Match shop lighting to the homepage with dark blue/lime accents while preserving the original products and blue in-cart controls.
- [ ] Add lightweight smartphone and audio 3D, an exploded repair view, interactive shop presentation, and a before/after slider.
- [ ] Add genuine animated testimonials — waiting for verified customer reviews.
- [ ] Polish the dark contact/footer and verify mobile and desktop interactions.
- [x] Replace the sword video with a Mobile World logo slam and verify phone and desktop playback.
- [x] Extend the watermark cover to the footage edges so it remains hidden during every sword-cut frame.
- [x] Hide the opening video's watermark with a subtle cover aligned on phones and desktop.
- [x] Make shop squares slightly bigger while keeping two per mobile row.
- [x] Replace the previous animation with the supplied samurai video and screen-slash logo reveal (now superseded by the logo-slam request).

## Cross-device polish
- [x] Improve narrow-screen text, header, contact rows, and stable opening height without changing content.
- [x] Reduce unnecessary scroll work and pause decorative motion when offscreen.
- [x] Verify navigation, photo sliding, and phone animation across phone, tablet, and desktop sizes.

## iPhone visuals
- [x] Make shop photos slide automatically in a smooth continuous loop while retaining touch dragging.
- [x] Enhance all five uploaded shop photos and add them to the shop gallery.
- [x] Remove the counter photo and verify the animation behind the opening text on phone and desktop screens.
- [x] Refresh the on-screen Mobile World logo and restore a clearly visible disassembly/reassembly loop.
- [x] Verify the animation and logo on narrow and desktop screens.
- [x] Smooth the parts joining, hold the assembled phone at the loop boundary, and blend the animation into the next section.

- [x] Audit source, public files, credentials, and dependencies.
- [x] Harden error reporting and add a fail-closed credential guard.
- [x] Configure Netlify adapter and document environment variables and function needs.
- [x] Run seven regression tests, verify public pages, and check preview build diagnostics.
- [x] Document remaining risks and verification limits.
- [x] Add environment-file ignore rules — .gitignore now excludes .env, .env.*, private keys, and .netlify/; security:check --source-only passes.
- [ ] Verify Netlify build artifacts and hosted behavior — blocked: no Netlify deployment/account or generated Netlify artifacts available.