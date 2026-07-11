"""Generate BA Hospitality GitHub Deployment Guide PDF"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.units import cm, mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY

GOLD = HexColor("#D4AF37")
DARK = HexColor("#0F0F0F")
WHITE = HexColor("#FFFFFF")
LIGHT_BG = HexColor("#F5F5F0")
CODE_BG = HexColor("#1E1E2E")
CODE_TEXT = HexColor("#E0E0E0")
GREEN = HexColor("#10B981")
BLUE = HexColor("#3B82F6")

output = "/home/z/my-project/download/BA-Hospitality-GitHub-Deployment-Guide.pdf"

doc = SimpleDocTemplate(output, pagesize=A4,
    topMargin=2*cm, bottomMargin=2*cm, leftMargin=2.5*cm, rightMargin=2.5*cm,
    title="BA Hospitality - GitHub Deployment Guide",
    author="BA Hospitality Team")

styles = getSampleStyleSheet()

# Custom styles
title_style = ParagraphStyle('CustomTitle', parent=styles['Title'],
    fontSize=28, leading=34, textColor=DARK, spaceAfter=6, fontName='Helvetica-Bold')
subtitle_style = ParagraphStyle('Subtitle', parent=styles['Normal'],
    fontSize=14, leading=18, textColor=GOLD, spaceAfter=20, fontName='Helvetica')
h1 = ParagraphStyle('H1', parent=styles['Heading1'],
    fontSize=18, leading=24, textColor=DARK, spaceBefore=20, spaceAfter=10,
    fontName='Helvetica-Bold', borderPadding=(0,0,4,0))
h2 = ParagraphStyle('H2', parent=styles['Heading2'],
    fontSize=14, leading=18, textColor=HexColor("#333333"), spaceBefore=14, spaceAfter=8,
    fontName='Helvetica-Bold')
body = ParagraphStyle('Body', parent=styles['Normal'],
    fontSize=10.5, leading=16, textColor=HexColor("#333333"), spaceAfter=8,
    alignment=TA_JUSTIFY, fontName='Helvetica')
code_style = ParagraphStyle('Code', parent=styles['Normal'],
    fontSize=9, leading=13, textColor=CODE_TEXT, fontName='Courier',
    backColor=CODE_BG, borderPadding=(8,10,8,10), spaceAfter=10, spaceBefore=4,
    leftIndent=10, rightIndent=10)
note_style = ParagraphStyle('Note', parent=styles['Normal'],
    fontSize=10, leading=14, textColor=HexColor("#1a5c1a"), fontName='Helvetica',
    backColor=HexColor("#F0FFF0"), borderPadding=(8,10,8,10), spaceAfter=10,
    leftIndent=10, rightIndent=10)
warn_style = ParagraphStyle('Warn', parent=styles['Normal'],
    fontSize=10, leading=14, textColor=HexColor("#92400E"), fontName='Helvetica',
    backColor=HexColor("#FFFBEB"), borderPadding=(8,10,8,10), spaceAfter=10,
    leftIndent=10, rightIndent=10)
bullet = ParagraphStyle('Bullet', parent=body,
    leftIndent=20, bulletIndent=10, spaceAfter=4)

story = []

# ===== COVER =====
story.append(Spacer(1, 4*cm))
story.append(Paragraph("BA Hospitality", title_style))
story.append(Paragraph("GitHub Deployment Guide", subtitle_style))
story.append(Spacer(1, 1*cm))

cover_data = [
    ["Project", "BA Hospitality Website"],
    ["Framework", "Next.js 16 + React 19 + TypeScript"],
    ["Styling", "Tailwind CSS 4 + Framer Motion"],
    ["Pages", "6 (Home, About, Hotel, Gallery, Founders, Contact)"],
    ["Features", "3D Animations, WhatsApp Booking, Google Maps"],
]
cover_table = Table(cover_data, colWidths=[4*cm, 12*cm])
cover_table.setStyle(TableStyle([
    ('FONTNAME', (0,0), (0,-1), 'Helvetica-Bold'),
    ('FONTSIZE', (0,0), (-1,-1), 10),
    ('TEXTCOLOR', (0,0), (0,-1), GOLD),
    ('TEXTCOLOR', (1,0), (1,-1), HexColor("#333")),
    ('BOTTOMPADDING', (0,0), (-1,-1), 8),
    ('TOPPADDING', (0,0), (-1,-1), 8),
    ('LINEBELOW', (0,0), (-1,-2), 0.5, HexColor("#E0E0E0")),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
]))
story.append(cover_table)
story.append(Spacer(1, 2*cm))
story.append(Paragraph("Step-by-step guide to push your project to GitHub and deploy it permanently.", body))
story.append(Paragraph("Version 1.0 | July 2026", ParagraphStyle('ver', parent=body, textColor=HexColor("#999"), alignment=TA_CENTER)))

story.append(PageBreak())

# ===== SECTION 1: PREPARATION =====
story.append(Paragraph("Step 1: Prepare Your Project Files", h1))
story.append(Paragraph("Before pushing to GitHub, ensure your project has the correct files and structure. Only source code and configuration files should be committed. Build artifacts, dependencies, and temporary files must be excluded via <b>.gitignore</b>.", body))

story.append(Paragraph("Required Files to Push", h2))
story.append(Paragraph("Your project should include these files and folders:", body))

files_data = [
    ["File/Folder", "Purpose", "Required?"],
    ["src/", "All source code (components, pages, data)", "YES"],
    ["public/", "Static assets (logos, images)", "YES"],
    ["package.json", "Dependencies and scripts", "YES"],
    ["package-lock.json", "Locked dependency versions", "YES"],
    ["next.config.ts", "Next.js configuration", "YES"],
    ["tsconfig.json", "TypeScript configuration", "YES"],
    ["tailwind.config.ts", "Tailwind CSS configuration", "YES"],
    ["postcss.config.mjs", "PostCSS configuration", "YES"],
    ["README.md", "Project documentation", "YES"],
    [".gitignore", "Files to exclude from Git", "YES"],
    ["node_modules/", "Installed dependencies", "NO (auto-installed)"],
    [".next/", "Build output", "NO (auto-generated)"],
    [".env*", "Environment variables", "NO (contains secrets)"],
]
ft = Table(files_data, colWidths=[4*cm, 8*cm, 4*cm])
ft.setStyle(TableStyle([
    ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
    ('FONTSIZE', (0,0), (-1,-1), 9),
    ('BACKGROUND', (0,0), (-1,0), HexColor("#F0F0F0")),
    ('TEXTCOLOR', (0,0), (-1,0), DARK),
    ('TEXTCOLOR', (2,1), (2,1), GREEN),
    ('TEXTCOLOR', (2,2), (2,2), GREEN),
    ('TEXTCOLOR', (2,3), (2,8), GREEN),
    ('TEXTCOLOR', (2,9), (2,9), GREEN),
    ('TEXTCOLOR', (2,10), (2,-1), HexColor("#DC2626")),
    ('GRID', (0,0), (-1,-1), 0.5, HexColor("#E0E0E0")),
    ('TOPPADDING', (0,0), (-1,-1), 5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 5),
    ('LEFTPADDING', (0,0), (-1,-1), 6),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
]))
story.append(ft)

story.append(Paragraph("Verify .gitignore", h2))
story.append(Paragraph("Your <b>.gitignore</b> must exclude these paths to keep your repository clean:", body))
story.append(Paragraph("node_modules/<br/>.next/<br/>/out/<br/>.env*<br/>.vercel/<br/>*.log<br/>/upload/<br/>/download/<br/>/skills/<br/>/scripts/", code_style))

story.append(PageBreak())

# ===== SECTION 2: GITHUB SETUP =====
story.append(Paragraph("Step 2: Create GitHub Repository", h1))
story.append(Paragraph("If you do not already have a GitHub account and repository set up, follow these steps carefully. This is a one-time setup that takes about 5 minutes.", body))

story.append(Paragraph("2.1 Create a GitHub Account", h2))
story.append(Paragraph("1. Go to <b>github.com</b> and click <b>Sign Up</b><br/>2. Enter your email, create a password, and choose a username<br/>3. Verify your email address<br/>4. Set up your profile (optional but recommended)", body))

story.append(Paragraph("2.2 Create a New Repository", h2))
story.append(Paragraph("1. Click the <b>+</b> icon (top-right) and select <b>New Repository</b><br/>2. Repository name: <b>ba-hospitality</b><br/>3. Description: <b>Premium Hospitality Website - Hotel Himalayan, Dehradun</b><br/>4. Choose <b>Private</b> or <b>Public</b> (Public if you want it accessible to anyone)<br/>5. Do NOT check any boxes (no README, no .gitignore, no license) - we already have these<br/>6. Click <b>Create Repository</b>", body))

story.append(Paragraph("Note: Do not initialize the repository with a README or .gitignore on GitHub, because we already have these files in our project. Adding them on GitHub would cause merge conflicts.", warn_style))

story.append(PageBreak())

# ===== SECTION 3: PUSH CODE =====
story.append(Paragraph("Step 3: Push Your Code to GitHub", h1))
story.append(Paragraph("This is the most important step. Follow every command exactly. Open your terminal (Command Prompt/PowerShell on Windows, Terminal on Mac/Linux) and navigate to your project folder.", body))

story.append(Paragraph("3.1 Open Terminal in Project Folder", h2))
story.append(Paragraph("cd path/to/your/ba-hospitality-project", code_style))

story.append(Paragraph("3.2 Initialize Git (First Time Only)", h2))
story.append(Paragraph("If this is a brand new Git repository (no .git folder exists yet), run:", body))
story.append(Paragraph("git init", code_style))
story.append(Paragraph("If you already have a .git folder (from cloning or previous init), skip this step.", note_style))

story.append(Paragraph("3.3 Stage All Files", h2))
story.append(Paragraph("This tells Git which files to include in the next commit:", body))
story.append(Paragraph("git add .", code_style))

story.append(Paragraph("3.4 Create First Commit", h2))
story.append(Paragraph("git commit -m \"Initial commit: BA Hospitality website with 3D animations, pricing, and WhatsApp integration\"", code_style))

story.append(Paragraph("3.5 Connect to GitHub Remote", h2))
story.append(Paragraph("Replace YOUR_USERNAME with your actual GitHub username:", body))
story.append(Paragraph('git remote add origin https://github.com/YOUR_USERNAME/ba-hospitality.git', code_style))
story.append(Paragraph("If you get an error 'remote origin already exists', remove it first:", body))
story.append(Paragraph("git remote remove origin<br/>git remote add origin https://github.com/YOUR_USERNAME/ba-hospitality.git", code_style))

story.append(Paragraph("3.6 Push to GitHub", h2))
story.append(Paragraph("git branch -M main<br/>git push -u origin main", code_style))
story.append(Paragraph("It will ask for your GitHub username and password. Use your <b>Personal Access Token</b> (not your regular password) when prompted. To create a token: GitHub Profile > Settings > Developer Settings > Personal Access Tokens > Generate New Token (classic) > Select 'repo' scope > Copy token.", warn_style))

story.append(PageBreak())

# ===== SECTION 4: DEPLOY =====
story.append(Paragraph("Step 4: Deploy Your Website (Make It Live Permanently)", h1))
story.append(Paragraph("After pushing code to GitHub, you need a hosting platform to make your website accessible on the internet. Here are the best free options, with Vercel being the recommended choice for Next.js projects.", body))

story.append(Paragraph("Option A: Vercel (Recommended - Free)", h2))
story.append(Paragraph("Vercel is built by the creators of Next.js and provides the easiest, most reliable deployment. It automatically detects your Next.js project and configures everything.", body))
story.append(Paragraph("1. Go to <b>vercel.com</b> and sign up with your GitHub account<br/>2. Click <b>Add New Project</b><br/>3. Select <b>ba-hospitality</b> from your repository list<br/>4. Vercel auto-detects Next.js - click <b>Deploy</b><br/>5. Wait 1-2 minutes for deployment to complete<br/>6. Your website is live at: <b>ba-hospitality-xxx.vercel.app</b><br/>7. (Optional) Add a custom domain in Project Settings > Domains", body))
story.append(Paragraph("Every time you push code to GitHub (git push), Vercel automatically redeploys your website. No manual action needed!", note_style))

story.append(Paragraph("Option B: Netlify (Free)", h2))
story.append(Paragraph("1. Go to <b>netlify.com</b> and sign up with GitHub<br/>2. Click <b>Add New Site > Import from Git</b><br/>3. Select <b>ba-hospitality</b><br/>4. Build Command: <b>npm run build</b><br/>5. Publish Directory: <b>.next</b><br/>6. Click <b>Deploy</b>", body))

story.append(Paragraph("Option C: Custom VPS / Server", h2))
story.append(Paragraph("If you have your own server (e.g., AWS EC2, DigitalOcean, Hostinger VPS):", body))
story.append(Paragraph("# On your server:<br/>git clone https://github.com/YOUR_USERNAME/ba-hospitality.git<br/>cd ba-hospitality<br/>npm install<br/>npm run build<br/><br/># Start with PM2 (process manager - keeps it running permanently):<br/>npm install -g pm2<br/>pm2 start \"npx next start -H 0.0.0.0 -p 3000\" --name ba-hospitality<br/>pm2 save<br/>pm2 startup<br/><br/># Setup Nginx reverse proxy (port 80 -> 3000):<br/># server { listen 80; server_name yourdomain.com;<br/>#   location / { proxy_pass http://localhost:3000; } }", code_style))

story.append(PageBreak())

# ===== SECTION 5: CUSTOM DOMAIN =====
story.append(Paragraph("Step 5: Add a Custom Domain (Optional)", h1))
story.append(Paragraph("If you own a domain (e.g., bahospitality.com), you can connect it to your deployed website for a professional web address.", body))

story.append(Paragraph("5.1 On Vercel", h2))
story.append(Paragraph("1. Go to your Vercel project dashboard<br/>2. Click <b>Settings > Domains</b><br/>3. Enter your domain: <b>bahospitality.com</b><br/>4. Vercel will show DNS records to add<br/>5. Go to your domain registrar (GoDaddy, Namecheap, etc.)<br/>6. Add the DNS records shown by Vercel<br/>7. Wait for DNS propagation (5 minutes to 48 hours)<br/>8. Vercel will automatically issue an SSL certificate", body))

story.append(Paragraph("5.2 DNS Records to Add", h2))
dns_data = [
    ["Type", "Name", "Value"],
    ["A", "@", "76.76.21.21"],
    ["CNAME", "www", "cname.vercel-dns.com"],
]
dns_t = Table(dns_data, colWidths=[3*cm, 3*cm, 10*cm])
dns_t.setStyle(TableStyle([
    ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
    ('FONTSIZE', (0,0), (-1,-1), 10),
    ('BACKGROUND', (0,0), (-1,0), CODE_BG),
    ('TEXTCOLOR', (0,0), (-1,0), CODE_TEXT),
    ('TEXTCOLOR', (1,1), (1,-1), BLUE),
    ('GRID', (0,0), (-1,-1), 0.5, HexColor("#E0E0E0")),
    ('TOPPADDING', (0,0), (-1,-1), 6),
    ('BOTTOMPADDING', (0,0), (-1,-1), 6),
    ('LEFTPADDING', (0,0), (-1,-1), 8),
    ('FONTNAME', (1,1), (-1,-1), 'Courier'),
]))
story.append(dns_t)

story.append(PageBreak())

# ===== SECTION 6: ONGOING WORKFLOW =====
story.append(Paragraph("Step 6: Daily Workflow (Making Updates)", h1))
story.append(Paragraph("After the initial setup, here is how you make changes and push them live. This is the workflow you will use every time you want to update your website.", body))

story.append(Paragraph("6.1 Edit Files Locally", h2))
story.append(Paragraph("Make changes to your project files on your computer using your code editor (VS Code recommended). The key files you will edit most often are:", body))
story.append(Paragraph("<b>src/data/site-data.ts</b> - All content (prices, menu, team, contact info)<br/><b>src/data/gallery-data.ts</b> - Gallery images<br/><b>public/images/</b> - Logo and image files", body))

story.append(Paragraph("6.2 Test Locally Before Pushing", h2))
story.append(Paragraph("npm run dev<br/># Open http://localhost:3000 in your browser<br/># Check all pages and features<br/># Press Ctrl+C to stop the server", code_style))

story.append(Paragraph("6.3 Push Updates to GitHub", h2))
story.append(Paragraph("git add .<br/>git commit -m \"Update room prices and add new gallery images\"<br/>git push", code_style))
story.append(Paragraph("If using Vercel, your website updates automatically within 1-2 minutes after pushing!", note_style))

story.append(Paragraph("6.4 Common Git Commands Reference", h2))
git_data = [
    ["Command", "What It Does"],
    ["git status", "Shows changed files"],
    ["git add .", "Stage all changes for commit"],
    ["git add src/file.tsx", "Stage a specific file"],
    ["git commit -m \"message\"", "Save changes with a message"],
    ["git push", "Upload commits to GitHub"],
    ["git pull", "Download latest changes from GitHub"],
    ["git log --oneline", "View commit history"],
    ["git diff", "See what changed (not yet staged)"],
]
gt = Table(git_data, colWidths=[6*cm, 10*cm])
gt.setStyle(TableStyle([
    ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
    ('FONTSIZE', (0,0), (-1,-1), 9.5),
    ('BACKGROUND', (0,0), (-1,0), HexColor("#F0F0F0")),
    ('GRID', (0,0), (-1,-1), 0.5, HexColor("#E0E0E0")),
    ('TOPPADDING', (0,0), (-1,-1), 5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 5),
    ('LEFTPADDING', (0,0), (-1,-1), 6),
    ('FONTNAME', (0,1), (0,-1), 'Courier'),
    ('FONTNAME', (1,1), (1,-1), 'Helvetica'),
]))
story.append(gt)

story.append(PageBreak())

# ===== SECTION 7: CONTENT CUSTOMIZATION =====
story.append(Paragraph("Step 7: How to Customize Content", h1))
story.append(Paragraph("All website content is centralized in <b>src/data/site-data.ts</b>. You never need to touch component code to update text, prices, images, or contact information. Here is exactly what to edit for each type of change.", body))

story.append(Paragraph("7.1 Change Phone Number / WhatsApp", h2))
story.append(Paragraph("Find <b>brandData</b> in site-data.ts and update:", body))
story.append(Paragraph("phone: \"+91 98765 43210\",<br/>whatsappNumber: \"919876543210\",  // No + or spaces<br/>email: \"info@bahospitality.com\",", code_style))

story.append(Paragraph("7.2 Change Room Prices", h2))
story.append(Paragraph('Find <b>hotelData.rooms</b> and update the price string:', body))
story.append(Paragraph('{ type: "Deluxe Room", price: "From \\u20b93,500/night", ... }', code_style))

story.append(Paragraph("7.3 Add/Remove Menu Items", h2))
story.append(Paragraph('Find <b>signatureDishesData</b> and add or remove objects in the array. Each item needs: name, description, category, price, image (URL).', body))

story.append(Paragraph("7.4 Update Google Map Location", h2))
story.append(Paragraph('Find <b>brandData.mapEmbedUrl</b> and replace with your actual location. Use this format:', body))
story.append(Paragraph('mapEmbedUrl: "https://www.google.com/maps?q=YOUR_BUSINESS_NAME+City&output=embed",<br/>mapDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=YOUR_DESTINATION&travelmode=driving",', code_style))

story.append(Paragraph("7.5 Update Gallery Images", h2))
story.append(Paragraph("Edit <b>src/data/gallery-data.ts</b>. Each image object needs: src (URL or /images/path), alt, category (must match galleryCategories in site-data.ts).", body))

story.append(Paragraph("7.6 Update Social Media Links", h2))
story.append(Paragraph('Find <b>brandData.socialLinks</b> and update Instagram, Facebook, and WhatsApp URLs:', body))
story.append(Paragraph('socialLinks: {<br/>  instagram: "https://instagram.com/bahospitality",<br/>  facebook: "https://facebook.com/bahospitality",<br/>  whatsapp: "https://wa.me/919876543210",<br/>}', code_style))

story.append(PageBreak())

# ===== SECTION 8: CHECKLIST =====
story.append(Paragraph("Step 8: Pre-Launch Checklist", h1))
story.append(Paragraph("Before going live, verify every item on this checklist to ensure your website works perfectly.", body))

checklist = [
    ["Item", "How to Verify", "Status"],
    ["Homepage loads", "Visit your deployed URL", "[ ]"],
    ["All 6 pages work", "Click every nav link", "[ ]"],
    ["3D card animations", "Hover over room/food/offer cards", "[ ]"],
    ["Google Map visible", "Go to Contact page", "[ ]"],
    ["Get Directions works", "Click the button on Contact page", "[ ]"],
    ["WhatsApp booking opens", "Click Book a Table, fill form, submit", "[ ]"],
    ["WhatsApp contact works", "Fill contact form, submit", "[ ]"],
    ["Gallery filter works", "Click category tabs", "[ ]"],
    ["Mobile responsive", "Open on phone / resize browser", "[ ]"],
    ["All images load", "Check every page for broken images", "[ ]"],
    ["Logo visible", "Check navbar and footer", "[ ]"],
    ["Footer links work", "Click all social and nav links", "[ ]"],
    ["Prices are correct", "Verify room and menu prices", "[ ]"],
    ["Phone number correct", "Check Contact page and WhatsApp button", "[ ]"],
]
cl = Table(checklist, colWidths=[4.5*cm, 8.5*cm, 3*cm])
cl.setStyle(TableStyle([
    ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
    ('FONTSIZE', (0,0), (-1,-1), 9),
    ('BACKGROUND', (0,0), (-1,0), HexColor("#F0F0F0")),
    ('GRID', (0,0), (-1,-1), 0.5, HexColor("#E0E0E0")),
    ('TOPPADDING', (0,0), (-1,-1), 5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 5),
    ('LEFTPADDING', (0,0), (-1,-1), 6),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('ALIGN', (2,0), (2,-1), 'CENTER'),
]))
story.append(cl)

story.append(Spacer(1, 1*cm))
story.append(Paragraph("Troubleshooting", h2))
story.append(Paragraph("<b>Map not loading?</b> Check your mapEmbedUrl - use the search-based format: <font face='Courier'>https://www.google.com/maps?q=NAME+City&amp;output=embed</font>", body))
story.append(Paragraph("<b>Images not loading?</b> Ensure Unsplash URLs are valid, or use local images in <font face='Courier'>public/images/</font>", body))
story.append(Paragraph("<b>Build errors?</b> Run <font face='Courier'>npm run build</font> locally and fix any errors before pushing.", body))
story.append(Paragraph("<b>WhatsApp not opening?</b> Verify the whatsappNumber has no + sign or spaces (e.g., 919876543210).", body))
story.append(Paragraph("<b>Styles look wrong?</b> Ensure you ran <font face='Courier'>npm install</font> to install all dependencies including Tailwind CSS.", body))

# Build PDF
doc.build(story)
print(f"Guide saved to: {output}")
