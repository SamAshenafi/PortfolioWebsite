"""Generate the privacy-conscious résumé used by the public portfolio.
Uses supplied résumé facts only. No home address, personal phone or private records.
Run with Python + reportlab: python scripts/generate_public_resume.py
"""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether
from reportlab.lib.pagesizes import letter

OUT=Path(__file__).resolve().parents[1]/"public"/"Sam-Ashenafi-Public-Resume.pdf"
ink=colors.HexColor("#142338"); muted=colors.HexColor("#456072"); accent=colors.HexColor("#25564a")
styles={
    "name":ParagraphStyle("name",fontName="Helvetica-Bold",fontSize=23,leading=27,textColor=ink,alignment=TA_CENTER,spaceAfter=4),
    "contact":ParagraphStyle("contact",fontName="Helvetica",fontSize=10,leading=13,alignment=TA_CENTER,textColor=muted,spaceAfter=11),
    "section":ParagraphStyle("section",fontName="Helvetica-Bold",fontSize=11,leading=14,textColor=accent,spaceBefore=10,spaceAfter=4),
    "body":ParagraphStyle("body",fontName="Helvetica",fontSize=9.65,leading=12.4,textColor=ink,spaceAfter=3),
    "role":ParagraphStyle("role",fontName="Helvetica-Bold",fontSize=10,leading=13,textColor=ink,spaceBefore=3,spaceAfter=1),
    "meta":ParagraphStyle("meta",fontName="Helvetica-Oblique",fontSize=9.5,leading=12,textColor=muted,spaceAfter=3),
    "bullet":ParagraphStyle("bullet",fontName="Helvetica",fontSize=9.45,leading=12.1,leftIndent=9,firstLineIndent=-7,spaceAfter=2.1,textColor=ink),
}
d=SimpleDocTemplate(str(OUT),pagesize=letter,rightMargin=43,leftMargin=43,topMargin=34,bottomMargin=34,title="Sam Ashenafi - Public Resume",author="Sam Ashenafi")
items=[]
def p(t,k="body"): items.append(Paragraph(t,styles[k]))
def title(t): p(t.upper(),"section")
def bullet(t): p("• "+t,"bullet")
p("Sam Ashenafi","name");p('Alexandria, VA · <link href="mailto:s4shenafi@gmail.com" color="#25564a">s4shenafi@gmail.com</link> · <link href="https://github.com/SamAshenafi" color="#25564a">github.com/SamAshenafi</link>',"contact")
title("Summary")
p("Computer Science graduate with hands-on experience in end-user technical support, Windows troubleshooting, and frontend development. Supported teachers, students, and childcare staff while developing practical skills in identity management, network services, and documentation.")
title("Education")
p("Louisiana State University — Bachelor of Science in Computer Science","role");p("Baton Rouge, LA | September 2021 – May 2025","meta")
title("Experience")
p("Family Day Home — Technical Support and Parent Communication","role");p("Alexandria, VA | September 2025 – October 2026","meta")
bullet("Troubleshot Windows computers, printers, and Microsoft Office to support daily operations.")
bullet("Assisted with computer setup and everyday technology issues; provided clear, patient support to staff.")
bullet("Communicated with parents, answered questions, and explained procedures.")
p("ProudMe — Frontend Developer","role");p("Baton Rouge, LA | May 2024 – May 2025","meta")
bullet("Supported teachers and students with application training, issue triage, and software troubleshooting.")
bullet("Built responsive React and Material UI components, interactive forms, progress tracking, and data visualizations.")
bullet("Tested and resolved usability and functionality issues; integrated and tested OpenAI API feedback with the team.")
title("Projects")
p("Active Directory Home Lab | Windows Server, AD DS, Group Policy, DNS/DHCP","role")
bullet("Configured a domain controller, organizational units, user/group accounts, DNS/DHCP, and Group Policy in a simulated Windows environment.")
bullet("Applied password and account lockout policies; documented setup and troubleshooting.")
p("Daycare Management System | Java, SQLite, JDBC","role")
bullet("Built and tested a relational database application for attendance and parent records; validated queries and reports.")
p("Building Dreams (PC Builder) | HTML, CSS, JavaScript, Bootstrap","role")
bullet("Developed and tested an interactive parts-selection interface in a team project.")
title("Technical Skills")
p("<b>IT Support:</b> Windows 10/11, Microsoft Office, printers, software troubleshooting, end-user training, issue triage, testing, documentation")
p("<b>Systems and Networking:</b> Windows Server, Active Directory, Group Policy, DNS/DHCP, Linux fundamentals")
p("<b>Development and Tools:</b> Java, JavaScript, SQL, HTML/CSS, React, Material UI, SQLite, MongoDB, Git/GitHub, JUnit, OpenAI API")
p("<b>Professional Development:</b> CompTIA Security+ studies (in progress; not certified)")
d.build(items)
print(OUT)
