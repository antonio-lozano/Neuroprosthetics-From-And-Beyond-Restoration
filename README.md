# Neuroprosthetics From and Beyond Restoration — Workshop Website

Static workshop website for Augmented Humans 2026. Built with plain HTML/CSS/JS and compatible with GitHub Pages.

## Files to Edit

- Home page: index.html
- Call for Participation: call.html
- Schedule: schedule.html
- Submission info: submission.html
- Organizers: organizers.html
- Styles: assets/styles.css
- Shared scripts: assets/app.js

## Update Content

### Update dates
Find the “Important Dates” blocks in:
- index.html
- call.html
- submission.html

Replace “TBD” with final dates.

### Update organizers
Edit the organizer cards in organizers.html. Each organizer includes:
- Name
- Affiliation
- Short bio paragraph
- Email (obfuscated via data-email-user and data-email-domain)

### Update schedule
Edit the table in schedule.html. Each row uses:
- Duration
- Session
- Details

### Update call for participation
Edit the section text in call.html and submission.html to reflect final submission guidelines.

### Add organizer photos
Replace the placeholder in organizers.html:

```
<div class="organizer-photo">Portrait placeholder</div>
```

with:

```
<img class="organizer-photo" src="assets/images/organizers/name.jpg" alt="Name" />
```

You can create folders under assets/ as needed.

## Deployment (GitHub Pages)

1. Commit changes.
2. Push to main branch.
3. In GitHub repository settings, enable Pages from the main branch.
4. Visit the Pages URL.

## Notes

- No build tools or dependencies required.
- Tailwind is loaded via CDN for utility classes only.
- Email addresses are obfuscated by assets/app.js.
