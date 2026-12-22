APEX AUTO GARAGE — CUSTOM STUDIO V4
===================================
Complete frontend, offline 3D models, live service enquiries and local gallery.

RUN LOCALLY
1. Extract the COMPLETE ZIP into a folder. Keep index.html, assets/ and
   services/ together. Do not open the HTML inside the compressed archive.
2. Open index.html in Chrome or Edge (hardware acceleration/WebGL enabled).
   No npm, framework server, build process or extra model download is needed.
3. Recommended for persistent gallery and consistent browser storage:
       python -m http.server 8080
   Run from the extracted folder and open http://localhost:8080.
4. Hostinger: upload all extracted files and folders to public_html (or the
   subdomain root). Serve using HTTPS to enable modern device sharing APIs.
   No server-side component is required for this static site.
5. Browsers may isolate storage for an edited/moved file:// path. Use the same
   URL or local server port to reopen the same gallery.

STUDIO
- Original 16 detailed GLB vehicles. Paint, alloy style/colour, calipers,
  tint, lights, sticker layers (including mirror and copy), bonnet deflector,
  rear roof lip/ducktail/GT wing and reversible cutaway.
- V3 custom rims sit INSIDE the original rim/tire envelope; face is recessed
  and the inner barrel joins the tyre area. Original tire and brake meshes
  remain. The Porsche fit is based on measured original mesh bounds.
- Alternative alloy designs require four independently mapped rim meshes;
  some vehicles have combined geometry and retain factory wheels.
- Automatic detail camera, draggable orbit, full view, wheel zoom and 360 spin.
- Model-specific mapped materials and fit vary. These are visual concepts,
  not technical approval for a real vehicle modification.
- Cut mode is reversible render clipping; it does not edit/export actual
  GLB mesh geometry or generate cut surface geometry.

SAVE DESIGNS
Select Save design in the studio, enter a name, confirm. The studio returns
to full-car view and captures an actual 3D render to JPEG. The configuration
and image are saved in IndexedDB (including your original imported GLB when
applicable and editable sticker image data).
Under Saved builds you can:
- Open 3D / Edit in 3D: restore the model plus its saved modifications.
- Download photo: download the actual saved preview.
- WhatsApp details: prefill a quote enquiry including vehicle, colour,
  wheels, glass, brakes, deflector, spoiler, cutter and stickers.
- Share photo + details: use the native share sheet where supported, select
  WhatsApp and the intended recipient. Otherwise download the photo, open
  the WhatsApp details link and attach it.
- Delete: remove a build from local storage.
The gallery is private local browser storage, not a shared cloud account.
Clearing browser data removes saved builds. Use the same domain/browser.
Gallery storage needs IndexedDB; browser quota, private mode and GLB sizes
can limit persistence. No design or image is uploaded to our servers.

BUILD CODE & PORTABLE DESIGN TRANSFER (V4)
------------------------------------------
This works offline. Nothing is stored on an external server. No AI prompt,
API token, WhatsApp Business API or subscription is needed.

CUSTOMER:
1. Configure a car with all modifications in the studio.
2. Click Build code (top of studio) or Build code & export file in a saved
   gallery card. You can also use WhatsApp this build directly, or WhatsApp
   details from the gallery.
3. Copy build code / Copy full message, or click WhatsApp build. The prepared
   WhatsApp text includes a real self-contained APX4 code. Send it manually.
   The image still must be shared or attached manually.
4. For imported GLB vehicles or uploaded sticker images, use Download
   build file (.apex) and attach it as a WhatsApp document, or Share build
   file on a supported device. These external assets are INCLUDED in that
   build package. They cannot be embedded in a compact text code.

GARAGE:
1. Copy the entire received WhatsApp message (or its APX4 code).
2. Open the same V4 website and click Restore build at the top of the studio.
3. Paste the full message / code and click Restore in 3D.
4. For an .apex document, save the received document and click Import build
   file instead. It restores included uploaded stickers and GLB model bytes.
5. The interactive original car and modifications open at full-car view.
   Use Save design if you want to add this imported configuration to your
   local gallery. You can edit the restored design and generate a new code.

Text code stores all built-in model settings: model ID, design name, body
and caliper colour, finish, lights, alloy style and colour, tint, material
mapping and custom orientation, deflector, spoiler, cutaway parameters, and
all preset sticker text/transforms/mirror/opacity. Its checksum detects
truncation or accidental changes; it is not encryption. Do not include
sensitive data in design names or sticker text. The viewer uses the same
bundled models, and preserves their existing model-specific limitations.
A missing custom GLB or uploaded logo is explicitly flagged; export a
portable .apex file from the originating studio for the exact restore.
Custom GLB files must be self-contained glTF 2.0 binary assets. Build
packages can be large (up to 150 MB GLB plus uploaded textures). Browser
memory and storage quotas can limit very large assets.
Existing V3 local gallery records remain usable on the same origin.
The text code is portable across devices without any shared database.
WhatsApp itself requires internet and user confirmation to send.

WHATSAPP
Destination: 9405457873 (India +91).
The website creates a click-to-chat link with the prepared enquiry message.
Customization enquiries include the real APX4 code for offline restoration.
The user reviews and sends the message in WhatsApp. A static wa.me link
cannot pre-attach a local file or send automatically. For photos, download
the preview/photo and attach it in the chat, or use Share photo + message
on devices supporting Web Share (choose WhatsApp and the Apex number).
No WhatsApp Business API credentials or backend are included. The website
does not claim an enquiry has been sent before the user sends it.

SERVICE PAGES
Six real, linked pages in services/: mechanical, maintenance, accident,
glass, detailing and customization. Every page includes service info,
vehicle name/model, issue details, one optional photo with preview,
WhatsApp message and attachment/share options. Home has the same enquiry
workflow. Example work portfolio uses the original included sample service
images; replace with your authentic workshop photos before going live.
The previous illustrative Mumbai location is not a confirmed garage address.

ASSET & CODE EDITS
index.html contains the original app bundle and main garage design.
assets/apex-v3.css: studio/gallery/portfolio upgrades.
assets/apex-business.js: WhatsApp phone number, messages, local database.
assets/apex-build-code.js: portable build encoder, validator, decoder and .apex file transport.
assets/apex-services.js: photo form handlers on individual service pages.
assets/service-pages.css and services/*.html: service-page design and copy.
assets/service-*.webp: sample service photos.
See ATTRIBUTION.txt for the original artist-made vehicle assets and licenses.
