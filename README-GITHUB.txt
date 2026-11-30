iKrishi website – GitHub Pages version (free hosting; enquiries through Microsoft Forms)

A. Check the Microsoft Form (once)
1. In Microsoft Forms open the iKrishi form > ... (More form settings) > Settings:
   - Who can fill out this form: "Anyone can respond" (otherwise visitors must sign in).
   - Tick "Get email notification of each response", so each enquiry reaches your inbox.
2. Responses > "Open results in Excel" gives you all enquiries as a spreadsheet.
The website's buttons already link to https://forms.cloud.microsoft/r/SHBFzd6mUR.
If you ever create a new form, replace that link in index.html (it appears 4 times).

B. Put the site on GitHub
1. Sign in at github.com. Click + (top right) > New repository. Name it ikrishi-website.
   Choose PUBLIC (GitHub Pages is free only for public repositories). Don't tick "Add a README". Create repository.
2. Unzip ikrishi-github.zip. Open the ikrishi-github folder.
3. On the empty repository page click "uploading an existing file". Select everything INSIDE the folder
   (index.html, styles.css, script.js, CNAME, the assets folder and the other pages) and drag it in. Commit changes.
   Check: index.html must be at the top level of the repository, not inside a folder.

C. Switch on GitHub Pages
5. Repository > Settings > Pages. Under "Build and deployment": Source = Deploy from a branch; Branch = main, folder = / (root). Save.
6. Under "Custom domain" type ikrishi.in and Save. (The CNAME file in the upload already contains it.)

D. Point ikrishi.in to GitHub (in Hostinger hPanel > Domains > ikrishi.in > DNS records)
7. Delete the existing A record for @ and any record for www (Hostinger's parking page). Do NOT delete MX or TXT records.
8. Add four A records, host @ :
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
9. Add one CNAME record: host www, pointing to YOUR-GITHUB-USERNAME.github.io (your username, no repository name).
10. Wait (minutes to 24 hours). Back in Settings > Pages, tick "Enforce HTTPS" once it becomes available.

E. Test
11. Open https://ikrishi.in, click through every page and demo, and click "Open the enquiry form".
    Submit a test response and check it appears in Microsoft Forms > Responses.

Updating later: edit a file on GitHub (pencil icon) or upload a new version, then Commit. The site updates within a minute or two.

Notes
- Everything in a public repository is visible to anyone, but nothing in these files is private.
- Licences: the weather data (Open-Meteo free API) and satellite imagery (EOxCloudless) are free for non-commercial use only.
