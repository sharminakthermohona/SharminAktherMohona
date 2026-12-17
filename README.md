# Sharmin Akther Mohona — Portfolio

Plain HTML, CSS and JavaScript. No build step.

## Run locally (VS Code)
1. Open the `sharmin-portfolio` folder in VS Code (File > Open Folder).
2. Install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.
   (Double-clicking `index.html` also works.)

## Replace the placeholders
- **Photo and projects:** overwrite `images/profile.jpg`, `images/project-1.jpg` ... `project-3.jpg` (keep the names), and edit titles/descriptions in the Portfolio section of `index.html`. Add more `<article class="work">` blocks as needed.
- **CV:** put your PDF at `assets/cv.pdf`.
- **Contact details and social links:** search `index.html` for `your-email@example.com`, `+8801XXXXXXXXX` and `href="#"`.
- **WhatsApp:** replace `YOUR_WHATSAPP_NUMBER` in the `#wa` link with your number in international format, no `+` or spaces (e.g. `8801XXXXXXXXX`).
- **Skill levels:** add `data-level="80"` (0-100) to any skill `<li>`; a bar appears only when set.
- **Contact form:** create a free form at formspree.io, then replace `YOUR_FORM_ID` in the form's `action`. Until then the form validates but tells visitors it cannot send.
- **Colors:** edit the variables at the top of `css/style.css`.

## Publish online (free)
- **Netlify:** log in, choose *Add new site > Deploy manually*, drag the whole folder in.
- **GitHub Pages:** push the folder to a repository, then Settings > Pages > deploy from the `main` branch.
- Before publishing, set the final site URL in the `og:image` tag if you want social previews to show your photo.
