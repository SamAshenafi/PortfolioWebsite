# Sam Ashenafi | IT Support & Systems Portfolio

React portfolio featuring IT support experience, a previous Windows Server / Active Directory home lab, software projects, education and a privacy-conscious public résumé. Uses a responsive layout, native accessible controls, and no external runtime service.

## Local development
```sh
npm ci
npm start
```
Open http://localhost:3000. The approved **Signal** layout is the public production portfolio. The private/local design review is available at `http://localhost:3000/?review=1`; it includes four complete designs and the same verified experience and project data:
- Signal — modern technical portfolio (recommended)
- Editorial — light narrative and horizontal project case studies
- Operations — workstation-style quick-scan layout
- Casebook — project-first visual gallery

All designs support responsive navigation, filtering, project detail expansion, demo video playback, contact links, and a résumé download. The review selector is available in local development or the separately hosted private design review, but is disabled on the public production site. No design needs to be published to review it.

```sh
npm test -- --watchAll=false
npm run build
```

The generated production folder is `build/`. The résumé PDF in `public/Sam-Ashenafi-Public-Resume.pdf` is generated from confirmed résumé facts; it intentionally contains a professional email and city/region rather than a street address or phone. To regenerate it, install the Python `reportlab` package and run `python scripts/generate_public_resume.py`.

**Content notes:** the new Active Directory lab is a proposed future project, not a completed accomplishment. The existing lab is described as prior hands-on work per résumé. Building Dreams is listed without a source link because the GitHub repo is currently empty. The portfolio intentionally omits private school data, a fabricated LinkedIn URL, and personal music integration details. Update the lab's project details only after completing and documenting the new lab.
