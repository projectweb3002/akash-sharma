AKASH SHARMA PORTFOLIO — REVISION PACKAGE
==========================================

WHAT'S UPDATED
--------------
0. Reworked the home hero for mobile to follow the supplied mobile reference; desktop hero layout is preserved, with only the H1 copy changed.
   Replaced the dark/light hero background videos with the newly supplied portrait videos.
1. Parklane case study is the only completed project shown.
2. Added one second card: "Project Work in Progress".
3. Removed the Campaigns page from the site and removed its navigation links.
4. Replaced the home-page "Websites & WebGL" capability with:
   "Landing Pages, SEO, AEO & GEO" and a new description.
5. Updated the About page with the supplied contact/social links and a professional profile.
6. Added Resume and Digital Marketing Certificate view + download buttons.
7. Added a live Parklane website button:
   https://projectweb3002.github.io/parklane/
8. Changed "Start a Project" CTAs to "Hire me".
9. Updated the Parklane screenshot gallery:
   - Desktop: full-height left-side gallery beside the case-study details.
   - Mobile: gallery moves inside the full-screen case-study drawer, before the details.
   - Images are edge-to-edge, vertically scrollable, and retain their original aspect ratio.
   - Removed gallery headings, captions, side padding, image zoom and hover scaling.
10. Added a Google Apps Script template and lead-form integration instructions.

PUBLISHING TO GITHUB PAGES
--------------------------
1. Extract the ZIP.
2. Upload all extracted files and folders to the root of your GitHub Pages repository.
3. Keep the folder structure intact, especially:
   - css/
   - js/
   - assets/projects/parklane/
   - assets/documents/
4. Commit and push the changes.
5. Test index.html, work.html, about.html and contact.html on desktop and mobile.

RESUME AND CERTIFICATE PDFS — ACTION REQUIRED
---------------------------------------------
The source ZIP did not contain your actual resume or certificate PDFs. I have added the download buttons and their expected paths, but the two PDF files must be supplied by you.

Put these exact files inside assets/documents/:
- Akash-Sharma-Resume.pdf
- Akash-Sharma-Marketing-Certificate.pdf

The About page buttons already link to those exact paths and use the download attribute. Until you add the PDFs, those links will not have a downloadable file.

GOOGLE SHEETS LEAD CAPTURE SETUP
--------------------------------
A. Create the Google Sheet
1. Create a new Google Sheet, e.g. "Akash Portfolio Leads".
2. Copy the spreadsheet ID from the URL. It is the long value between /d/ and /edit.

B. Deploy the Apps Script
1. Open the sheet and select Extensions > Apps Script.
2. Open the file Google-Apps-Script-Lead-Capture.gs from this package.
3. Copy its full code into the Apps Script editor.
4. Replace PASTE_YOUR_GOOGLE_SHEET_ID_HERE with your spreadsheet ID.
5. Save the project.
6. Select Deploy > New deployment.
7. Select type: Web app.
8. Set "Execute as" to Me.
9. Set "Who has access" to Anyone.
10. Deploy, approve Google's permission prompt, and copy the Web App URL ending in /exec.

C. Connect the website
1. Open js/main.js.
2. Find:
   const GOOGLE_SCRIPT_URL = 'PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';
3. Replace the placeholder with your deployed /exec URL, keeping the URL inside quotes.
4. Save and upload js/main.js to GitHub.

D. Test
1. Open contact.html on the published website.
2. Submit a test enquiry using a name, email and brief.
3. Open the Google Sheet and check the "Website Leads" tab.
4. The Apps Script creates the tab and its header row automatically on the first submission.

The lead form sends name, email, optional phone, selected service(s), project brief, source page URL and client submission timestamp.

IMPORTANT GOOGLE APPS SCRIPT NOTES
----------------------------------
- If you edit the Apps Script after deployment, use Deploy > Manage deployments > Edit and deploy a new version.
- Keep the deployment access setting as Anyone if you want public website visitors to submit enquiries.
- The browser uses a no-cors POST to avoid cross-origin preflight restrictions. The browser cannot inspect the Apps Script response body, so a completed browser request is not a substitute for checking the destination Sheet during initial testing.
- Do not publish your spreadsheet ID in public posts. The Apps Script URL is present in the client-side website code, so protect the Sheet itself with your Google account permissions and do not store sensitive visitor information unnecessarily.
- Add spam protection or a CAPTCHA before using this as a high-volume production lead form.

FILES
-----
Google-Apps-Script-Lead-Capture.gs  — Apps Script backend template
assets/documents/                  — folder for your two PDF documents
assets/projects/parklane/          — six supplied Parklane project screenshots
