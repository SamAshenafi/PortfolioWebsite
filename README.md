# Sam Ashenafi | Professional Portfolio

My personal portfolio website presents my background in IT support, systems administration, and software development. I am a Computer Science graduate from Louisiana State University based in the Washington, DC metropolitan area.

**Live website:** [sashenafi.net](https://sashenafi.net)

## What the website includes

- **Experience:** Technical support and end-user assistance at Family Day Home, and frontend development, troubleshooting, and user training at ProudMe.
- **Projects:** A filterable collection of infrastructure, software, and game development projects, with technical details, source links where available, and video demonstrations.
- **Technical skills:** Windows troubleshooting, Active Directory, networking, programming languages, frameworks, and development tools.
- **Education and résumé:** My LSU degree and a downloadable IT support résumé.
- **Contact:** Direct email and GitHub links.

## Featured projects

| Project | Technologies | Overview |
| --- | --- | --- |
| Active Directory Home Lab | Windows Server, AD DS, Group Policy, DNS, DHCP | Simulated Windows domain administration and identity management. |
| Daycare Management System | Java, SQLite, JDBC | Relational database application for childcare operations. |
| ProudMe | React, Material UI, OpenAI API | Educational web application contributions and technical support. |
| Building Dreams | HTML, CSS, JavaScript, Bootstrap | Interactive computer-parts selection and pricing in a team project. |

The website also showcases Project: Fox, Hop, and an alarm clock application.

## Technical stack

- React 18 and JavaScript
- CSS and responsive layouts
- React Testing Library and Jest
- Create React App build tooling
- GitHub for version control
- Vercel for hosting and production deployments

## Run locally

Requires Node.js 24 and npm.

```bash
git clone https://github.com/SamAshenafi/PortfolioWebsite.git
cd PortfolioWebsite
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Tests and production build

```bash
npm test -- --watchAll=false --runInBand
npm run build
```

The optimized production build is generated in the `build/` directory. The main branch is connected to Vercel for production deployment.

## Project structure

```text
src/
  App.js             Portfolio components and interactions
  App.css            Component styling and responsive layouts
  portfolioData.js   Experience, projects and skills
  App.test.js        Application interaction tests
public/
  media/             Project images
  *.mp4              Project demonstrations
  Sam-Ashenafi-Public-Resume.pdf
vercel.json          Deployment routing configuration
```

## Contact

- Portfolio: [sashenafi.net](https://sashenafi.net)
- GitHub: [SamAshenafi](https://github.com/SamAshenafi)
- Email: [Contact me](mailto:s4shenafi@gmail.com)
