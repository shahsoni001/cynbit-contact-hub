
# Cynbit Website Improvement

## Smart Project Advisor & Interactive Contact Hub

## About the Project

I developed this project as part of the Cynbit Technical Assessment.
Before starting the implementation, I explored the existing website
from both a customer's and a developer's perspective.

My main objective was to improve the customer experience by making
service selection, project planning and communication easier.

Instead of focusing only on the website's appearance, I wanted to
introduce practical functionality that could help customers interact
with the company more effectively.

## Project Links

- Original Website: https://www.cynbit.in/
- GitHub Repository: https://github.com/shahsoni001/cynbit-contact-hub
- Live Website: https://shahsoni001.github.io/cynbit-contact-hub/

Live website deployment is subject to verification.

---

## Problem Statement

While reviewing the original website, I considered the difficulties
a first-time customer might experience when selecting a technology
service and communicating project requirements.

A customer may have a business idea but may not know whether they
require software development, AI automation, cloud solutions or
digital marketing.

I decided to address this problem by introducing a guided project
discovery system connected to an improved contact interface.

---

## Main Improvements I Implemented

### 1. Smart Project Advisor

This is the primary functional improvement introduced in my project.

I developed an interactive project advisor that collects the
customer's requirements through a multi-step form.

The form includes:

- Business objective
- Current project stage
- Estimated budget
- Expected timeline
- Project priorities
- Additional requirements

Based on the selected information, the system generates:

- Personalized service recommendations
- Suggested project development steps
- Budget and timeline-based planning advice
- A structured project roadmap
- A downloadable project brief

**Why I added this feature:**

I wanted customers to receive useful guidance before contacting
the company, especially when they are unsure about which service
is suitable for their business.

I used rule-based JavaScript logic because it is straightforward
to maintain, produces predictable recommendations and does not
require external AI services.

### 2. Improved Contact Page

I redesigned the contact section to make communication easier
and reduce unnecessary manual steps.

The improvements include:

- Directly clickable email icons
- One-click telephone communication
- Separate project inquiry and customer support options
- Structured customer inquiry form
- Frequently asked questions
- Automatic transfer of project requirements

Customers can click an email icon to open their email application
without manually copying the recipient's address.

**Why I added this feature:**

I wanted to make the contact experience more convenient for customers
and provide multiple communication options within the same interface.

### 3. Automatic Project Brief Transfer

I connected the Smart Project Advisor with the Contact Hub.

After generating a project recommendation, customers can transfer
their project details directly into the inquiry form.

This includes:

- Customer name
- Email address
- Recommended service
- Project requirements
- Generated project brief

**Why I added this feature:**

I wanted to avoid repeated data entry and unnecessary copying
of information. Connecting both features creates a smoother
experience from project discovery to consultation.

### 4. Email OTP Verification

I introduced an email verification demonstration to show how
customer inquiries could be verified before submission.

The demonstration includes:

- Six-digit OTP generation
- Email format validation
- OTP expiration after 10 minutes
- A 60-second resend restriction for repeated requests to the same email
- Maximum of five verification attempts

**Why I added this feature:**

I wanted to explore how email verification could help establish
a more structured customer inquiry process.

The current frontend version simulates OTP verification within
the browser. Actual email delivery and email ownership verification
require a secure backend and an authorized email service.

### 5. Customer Inquiry Dashboard

I considered the website from the administrator's perspective
and created a demonstration inquiry management dashboard.

The dashboard displays:

- Contact section visits
- OTP requests
- Simulated email verifications
- Sample customer inquiries
- Requested services
- Project requirements
- Inquiry reference numbers
- Local notification indicators

I also introduced inquiry status management:

- New
- In progress
- Resolved

**Why I added this feature:**

I wanted to demonstrate how a company could organize incoming
customer inquiries and monitor their progress through a single
interface.

The current dashboard uses temporary browser memory and does
not provide secure administrator authentication.

### 6. Professional Website Design

I retained Cynbit's core service and product information while
improving the overall website presentation.

My design improvements include:

- Professional teal-and-navy colour scheme
- Improved navigation
- Better content organization and spacing
- Responsive desktop and mobile layouts
- Interactive service cards
- Smooth scrolling
- Clear action buttons
- Form validation
- Keyboard focus indicators
- Accessible form controls

**Why I made these changes:**

I wanted the website to look professional while remaining
simple to navigate and easy to understand.

I avoided unnecessary animations and complex interface elements
because the main purpose of the website is to communicate
technology services clearly.

---

## Summary of Website Improvements

| Area | Improvement Introduced |
| --- | --- |
| Service Discovery | Interactive Smart Project Advisor |
| Project Planning | Personalized project roadmap |
| Documentation | Downloadable project brief |
| Contact Page | Improved Contact Hub |
| Email Communication | One-click email links |
| Phone Communication | One-click telephone links |
| Manual Data Entry | Automatic project brief transfer |
| Email Verification | Simulated OTP workflow |
| Customer Management | Demonstration inquiry dashboard |
| Notifications | Local inquiry notification indicators |
| Navigation | Smooth scrolling and organized sections |
| Website Design | Professional responsive interface |

---

## Technology Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Website structure and forms |
| CSS3 | Styling and responsive layouts |
| JavaScript | Interactive website functionality |
| Git | Source code version control |
| GitHub | Public source code repository |
| GitHub Pages | Static website deployment |
| VS Code | Development and debugging |

### Why I Selected This Technology Stack

I selected HTML, CSS and JavaScript because the proposed
functionality could be implemented without introducing
unnecessary frameworks or external dependencies.

I wanted the source code to remain understandable, lightweight
and easy to maintain.

I selected GitHub Pages because it provides a straightforward
way to publish a static website for public demonstration.

---

## Application Workflow

Customer visits the website

        ↓

Explores available services

        ↓

Uses the Smart Project Advisor

        ↓

Enters project requirements

        ↓

Receives personalized recommendations

        ↓

Generates a project brief

        ↓

Transfers details to the Contact Hub

        ↓

Completes simulated OTP verification

        ↓

Submits a sample inquiry

        ↓

Inquiry appears in the demo dashboard

---

## Project Structure

    cynbit-contact-hub/
    |
    |-- index.html
    |-- style.css
    |-- script.js
    |-- README.md

- index.html: Website structure and content
- style.css: Corporate styling and responsive layouts
- script.js: Interactive functionality and recommendation logic
- README.md: Project documentation

I separated the website structure, design and functionality
into individual files to make the code easier to understand
and maintain.

---

## How to Run the Project Locally

Clone the repository:

    git clone https://github.com/shahsoni001/cynbit-contact-hub.git

Navigate to the project folder:

    cd cynbit-contact-hub

Open the folder in Visual Studio Code.

Open index.html using the Live Server extension or directly
in a modern web browser.

No additional packages or framework installations are required.

---

## Challenges I Faced During Development

### CSS Styling and Layout

During development, I encountered a CSS syntax error involving
a missing closing bracket.

I used the VS Code Problems panel to identify and resolve
the reported error.

I also learned the importance of saving files and ensuring
that the complete stylesheet is correctly linked to the HTML.

### JavaScript Integration

Connecting the Project Advisor, verification workflow and
inquiry dashboard required careful coordination between
HTML elements and JavaScript functions.

This helped me develop a better understanding of event
handling, form validation and dynamic content updates.

### Git and GitHub Authentication

While publishing the project, I encountered Git author
configuration errors and an authentication issue involving
different GitHub accounts.

Resolving these issues helped me understand local Git
configuration, commit history, remote repositories and
GitHub authentication.

---

## Testing and Results

The website was opened locally using Visual Studio Code
and a web browser.

JavaScript syntax validation was completed successfully
for the supplied source code.

The main functional testing areas include:

- Website navigation
- Service selection
- Project advisor form validation
- Personalized recommendations
- Project brief downloads
- Automatic project brief transfer
- Simulated OTP verification
- Sample inquiry submission
- Dashboard status updates
- Mobile responsiveness

Complete functional testing of the final deployed website
remains to be verified.

---

## Expected Benefits

The proposed improvements are intended to provide:

- Easier service selection for customers
- Better preparation for project consultations
- Reduced repetitive information entry
- Convenient communication options
- More structured customer inquiry management
- Improved mobile browsing experience

Actual improvements in customer satisfaction and conversion
rates would require production deployment and user analytics.

---

## Current Limitations

The current website is a frontend prototype developed for
technical assessment purposes.

Email OTP verification, visitor activity tracking, inquiry
submission and administrator notifications are simulated
within the browser.

No actual verification emails are sent, and customer inquiries
are not transmitted to Cynbit.

Sample inquiry records are cleared when the page is refreshed.
The demonstration dashboard is not a secure administrator portal.

Only fictional information should be entered into the demo forms.

---

## Future Improvements

If given access to the production backend, I would extend
this project with:

- Real email OTP verification
- Secure administrator authentication
- Centralized customer database
- Automatic email notifications
- Real-time customer inquiry management
- Online consultation booking
- Customer relationship management integration
- Server-side validation
- Security and performance testing
- Scalability improvements

---

## My Learning Experience

This project helped me understand how website development
can address practical customer and business requirements.

I gained experience in responsive design, JavaScript-based
form handling, recommendation logic, debugging, Git and
GitHub repository management.

My main decision throughout the project was to prioritize
practical functionality and understandable code over
unnecessary technical complexity.

I wanted to develop a website that helps customers move
from an initial business idea to a structured project inquiry.

---

## Developed By

**Soni Shah**

GitHub: https://github.com/shahsoni001

Developed as part of the Cynbit Technical Assessment.

---

This project is an independent website improvement prototype.
It is not the official Cynbit website or a modification of
its production source code.
