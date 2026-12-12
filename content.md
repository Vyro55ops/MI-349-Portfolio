# Portfolio content

Plain-text copy of every section on the home page (`index.html`), kept in sync with the site.

## Header

- Logo: VS monogram (inline SVG, MSU green `#18453b`)
- Name: Viram Shah
- Tagline: IT support · Web developer · MSU

## Navigation

- Home
- About
- Experience
- Projects
- Contact

## Introduction

Hi, I'm Viram. I've spent years fixing technology. Now I'm building it.

I'm an Information Science student at MSU with a background in IT support. I've reset passwords, imaged machines, and cleared a lot of paper jams.

Below are three web apps I've built, and the jobs that got me here.

[See what I'm building](#projects) or [get in touch](#contact).

Image: `images/viram-portrait.jpg`

## About me

I started working in IT in high school, through my district's internship program at a managed services company. My first real job in tech was answering help desk calls, setting up accounts, and building computers for new hires on a one-week deadline. I've been on the support side of technology ever since, first with MSU's Digital Strategies & Services team and now with MSU IT, keeping classrooms and computer labs running.

Support work shows you *where people get stuck*. A lot of the tickets I handled came from systems that didn't explain themselves well. After enough of them, I wanted to build software myself, and build it so people don't have to call for help to use it.

That's why I chose Information Science: it covers how people find and use information, not only how the software is built.

> Slow is steady, steady is smooth, and smooth is fast.

— U.S. military saying

This applies to both of my fields. In IT support, a rushed fix usually turns into a second ticket. Taking the time to follow every step when setting up a machine or an account is what kept the work moving. Building software works the same way: planning and testing feel slow at first, but they save far more time than they cost later on.

### Quick facts

- **Studying:** Information Science at Michigan State University
- **Graduating:** May 2027
- **From:** Arlington Heights, Illinois, now in East Lansing, Michigan
- **Certifications:** CompTIA A+, CompTIA IT Fundamentals+ (ITF+), Certified Computer Support Technician (Harper College)

## Experience

Image: `images/experience-help-desk.jpg`, caption: "At my help desk station during my internship at CCS Technology Group."

### Digital Classroom Support, Michigan State University IT

East Lansing, MI · September 2024 to present

I give in-person support to MSU classrooms and computer labs so that class can start on time.

- Run routine lab checks to keep every computer working.
- Check classroom equipment such as tech carts and microphones before it's needed.
- Maintain campus printers by clearing jams, replacing toner, and refilling paper.

### Student Information Technology Assistant, MSU Digital Strategies & Services

East Lansing, MI · January 2024 to April 2025

I gave end-user support and tracked computer maintenance for MSU Student Life & Engagement staff.

- Prepared incoming machines from MSU's technology distributors and made sure they had enough disk space for daily use.
- Handled password resets and new user account creation.
- Kept machines current on OS updates and installed critical software.
- Worked with users on help desk issues to fix software and hardware problems.

### IT Generalist Intern, CCS Technology Group

Rolling Meadows, IL · D214 Internship Program · June 2022 to August 2023

I worked with the Managed Services team, managing end-user accounts and building computers for new hires with a one-week turnaround.

- Resolved help desk tickets with a **95% customer satisfaction (CSAT) score**, mostly by phone.
- Imaged machines from third-party distributors and loaded each client's critical applications.
- Managed account creation and termination for client companies.

## Projects

Client work and personal projects. SCOUT is for recruiters, Sparxley is for MSU students, and The FRIDGE is for anyone researching stocks.

### SCOUT: AI Resume Screening

SCOUT is a resume screening tool for recruiters. Going through resumes takes a long time, and much of it goes to candidates who don't meet the basic requirements. A recruiter uploads a job description and up to 200 resumes, and SCOUT ranks every candidate by how well they match, with a short reason for each score.

Image: `images/scout-homepage.jpg`, caption: "The SCOUT homepage, now in early access."

My role
:   Solo developer, client project

Timeline
:   May 2026 to present, live in early access

Built with
:   Python, HTML, CSS

#### How it works

- SCOUT pulls the job's requirements out of the description.
- Every resume is checked against those requirements and given a 0 to 100 match score.
- Candidates come back ranked in under a minute, each score with a short explanation.
- The recruiter reads the reasoning and still decides who moves forward.

### Sparxley: AI Assistant for MSU Students

Sparxley is an AI assistant that connects to MSU's learning management system, D2L. Each course in D2L keeps its own due dates, announcements, and assignments, so seeing the whole week means checking every class one by one. Sparxley pulls that into one place, and students can ask questions about it by typing or talking.

Image: `images/sparxley-chat.jpg`, caption: "Sparxley's chat screen, with the voice, D2L mode, and file upload controls."

My role
:   Solo developer

Timeline
:   January 2026 to present

Built with
:   Python, Flask, the OpenAI API, the D2L Brightspace API, Selenium, SpeechRecognition, PyPDF2, HTML, CSS, JavaScript

#### How it works

- Students create an account and connect their MSU D2L login.
- Sparxley reads their courses, assignments, grades, and announcements through D2L's API, or by logging in to D2L in an automated browser with Selenium.
- Students type or speak a question. Voice input uses speech recognition.
- Students can upload PDFs, like a syllabus, and ask questions about them.
- Answers are generated with the OpenAI API.

### The FRIDGE: Stock Research App

The FRIDGE is a stock research web app. Search a ticker and it shows the live price, a 30-day chart, and a letter grade from A to F. The Freezer is a practice portfolio for trying out picks with pretend money.

Image: `images/fridge-stock-card.jpg`, caption: "A sample stock card from The FRIDGE's landing page."

My role
:   Developer

Timeline
:   2026 to present, 135 commits so far

Built with
:   Node.js, Express, MongoDB, express-session, bcrypt, WebSockets, HTML, CSS, JavaScript, Azure App Service, GitHub Actions

#### How it works

- Search any ticker for its live price, volume, market cap, and P/E, plus a chart with 7, 14, and 30-day views.
- Each stock gets an A to F grade based on its P/E, momentum, volatility, and market cap.
- Midnight Run picks a random stock and shows its full analysis.
- In The Freezer, you pick an amount, buy in at that day's opening price, and track the gain or loss over time.
- Accounts use a username and password. Passwords are hashed with bcrypt and stored in MongoDB.
- Each push to the main branch is built and deployed to Azure App Service with GitHub Actions.

## Contact

If you're hiring for IT or web development roles, or want to talk about a project, email is the fastest way to reach me.

- Email: [shahvir1@msu.edu](mailto:shahvir1@msu.edu)
- GitHub: [github.com/Vyro55ops](https://github.com/Vyro55ops) (opens in a new tab)
