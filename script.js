
"use strict";

// ============================================
// 1. SERVICE RECOMMENDATIONS
// ============================================

const services = {
    automation: {
        name: "AI & Automation",
        description: "Identify repetitive business tasks that can be automated.",
        steps: [
            "Map repetitive tasks and current workflows.",
            "Review data sources and integrations.",
            "Build and evaluate an automation prototype."
        ]
    },

    software: {
        name: "Software Development",
        description: "Plan a custom website or application around your business and users.",
        steps: [
            "Document functional requirements and user needs.",
            "Prepare wireframes and application architecture.",
            "Develop and test an initial working product."
        ]
    },

    cloud: {
        name: "Cloud Solutions",
        description: "Review infrastructure and plan improvements to reliability and scalability.",
        steps: [
            "Assess existing infrastructure and workloads.",
            "Define reliability and security requirements.",
            "Prepare an infrastructure improvement plan."
        ]
    },

    marketing: {
        name: "Digital Marketing",
        description: "Plan a digital strategy aligned with your audience and business objectives.",
        steps: [
            "Review your existing digital presence.",
            "Identify target customers and marketing objectives.",
            "Prepare a campaign and measurement plan."
        ]
    },

    unsure: {
        name: "Technology Consultation",
        description: "A discovery consultation can help identify a suitable technology solution.",
        steps: [
            "Discuss current business challenges.",
            "Identify technical and operational requirements.",
            "Agree on an initial project scope."
        ]
    }
};


// ============================================
// 2. PERSONALIZED PROJECT ADVICE
// ============================================

const stageAdvice = {
    "Idea":
        "Start with a feasibility review and define the problem you want to solve.",

    "Planning":
        "Agree on requirements and acceptance criteria before development.",

    "Development":
        "Review work completed so far and identify the remaining tasks.",

    "Existing product":
        "Audit the existing system before proposing changes."
};

const budgetAdvice = {
    "Below ₹50,000":
        "Prioritize essential features and discuss a small initial scope.",

    "₹50,000 - ₹1,00,000":
        "Separate essential features from optional enhancements to manage costs.",

    "₹1,00,000 - ₹5,00,000":
        "Discuss phased delivery and reserve a portion of the budget for testing and support.",

    "Above ₹5,00,000":
        "Agree on milestones and review development, integration and maintenance costs.",

    "To be discussed":
        "Request an estimate after the project requirements are understood."
};

const timelineAdvice = {
    "Within 1 month":
        "Confirm whether a reduced initial scope is feasible within your timeline.",

    "1 - 3 months":
        "Divide the project into milestones and confirm dependencies.",

    "3 - 6 months":
        "Allow time for design, development, testing and feedback.",

    "Flexible":
        "Finalize the project scope before agreeing on delivery dates."
};

const priorityAdvice = {
    "Cost efficiency":
        "Compare essential features against implementation and maintenance costs.",

    "Faster delivery":
        "Focus on a minimum viable product before adding optional features.",

    "Performance":
        "Define measurable performance targets and test against them.",

    "Security":
        "Discuss access control, data protection and security testing.",

    "Scalability":
        "Plan for future growth in users, data and features."
};


// ============================================
// 3. GENERATE PROJECT BRIEF
// ============================================

function createProjectBrief(data) {

    const service = Object.hasOwn(services, data.goal)
        ? services[data.goal]
        : services.unsure;

    return {
        ...data,

        service: service.name,

        description: service.description,

        nextSteps: [...service.steps],

        advice: [
            stageAdvice[data.stage],
            budgetAdvice[data.budget],
            timelineAdvice[data.timeline],
            priorityAdvice[data.priority]
        ].filter(Boolean)
    };
}


function summaryFields(brief) {

    return [
        ["Business objective", brief.goalLabel],
        ["Project stage", brief.stage],
        ["Budget preference", brief.budget],
        ["Expected timeline", brief.timeline],
        ["Main priority", brief.priority],
        ["Requirements", brief.requirements || "Not specified"],
        ["Full name", brief.name],
        ["Email", brief.email],
        ["Company", brief.company]
    ].filter(([, value]) => Boolean(value));
}


function formatProjectBrief(brief) {

    return [
        "CYNBIT - PROJECT BRIEF",
        "======================",
        "",

        `Recommended service: ${brief.service}`,

        brief.description,

        "",

        ...summaryFields(brief).map(
            ([label, value]) => `${label}: ${value}`
        ),

        "",
        "SUGGESTED NEXT STEPS",

        ...brief.nextSteps.map(
            (step, index) => `${index + 1}. ${step}`
        ),

        "",
        "PERSONALIZED PLANNING ADVICE",

        ...brief.advice.map(
            item => `- ${item}`
        ),

        "",
        "Consultation: https://www.cynbit.in/contact",
        "",
        "Independent prototype. Scope, price and delivery require consultation."

    ].join("\n");
}


// ============================================
// 4. INITIALIZE PROJECT ADVISOR
// ============================================

function initializePlanner() {

    const get = id => document.getElementById(id);

    const form = get("project-form");

    const steps = Array.from(
        document.querySelectorAll(".form-step")
    );

    const indicators = document.querySelectorAll(
        ".step-list li"
    );

    const result = get("result");

    const status = get("status");

    let currentStep = 0;

    let projectBrief = null;


    // Collect customer project information

    function getProjectData() {

        const value = id => get(id).value.trim();

        return {
            goal: value("goal"),

            goalLabel:
                get("goal").selectedOptions[0].textContent.trim(),

            stage: value("stage"),

            budget: value("budget"),

            timeline: value("timeline"),

            priority: value("priority"),

            requirements: value("requirements"),

            name: value("name"),

            email: value("email"),

            company: value("company")
        };
    }


    // Update the progress bar

    function updateProgress(completed = false) {

        const progress = completed
            ? steps.length
            : currentStep + 1;

        get("progress-bar").value = progress;

        get("step-label").textContent = completed
            ? "Completed"
            : `Step ${progress} of ${steps.length}`;

        get("progress-label").textContent =
            `${Math.round(progress / steps.length * 100)}%`;

        indicators.forEach((item, index) => {

            item.classList.toggle(
                "done",
                completed || index < currentStep
            );

            if (!completed && index === currentStep) {

                item.setAttribute("aria-current", "step");

            } else {

                item.removeAttribute("aria-current");
            }
        });
    }


    // Display the selected form step

    function showStep(index, focus = true) {

        if (index < 0 || index >= steps.length) {
            return;
        }

        currentStep = index;

        steps.forEach((step, position) => {

            step.classList.toggle(
                "active",
                position === index
            );

            step.disabled = position !== index;
        });


        // Generate review information

        if (index === steps.length - 1) {

            const review = get("review-summary");

            review.replaceChildren();

            summaryFields(getProjectData())
                .slice(0, 5)
                .forEach(([label, value]) => {

                    const line = document.createElement("p");

                    const title = document.createElement("strong");

                    title.textContent = `${label}: `;

                    line.append(
                        title,
                        document.createTextNode(value)
                    );

                    review.append(line);
                });
        }

        updateProgress();

        if (focus) {

            steps[index]
                .querySelector("input, select, textarea")
                ?.focus();
        }
    }


    // Validate the current form

    function validateStep() {

        const fields = steps[currentStep].querySelectorAll(
            "input, select, textarea"
        );

        for (const field of fields) {

            if (!field.reportValidity()) {
                return false;
            }
        }

        return true;
    }


    // Display a list of recommendations

    function renderList(id, items) {

        const list = get(id);

        list.replaceChildren();

        items.forEach(text => {

            const item = document.createElement("li");

            item.textContent = text;

            list.append(item);
        });
    }


    // Display final project recommendations

    function displayResult(brief) {

        get("recommended-service").textContent =
            brief.service;

        get("service-description").textContent =
            brief.description;

        const summary = get("project-summary");

        summary.replaceChildren();

        summaryFields(brief).forEach(([label, value]) => {

            const term = document.createElement("dt");

            const detail = document.createElement("dd");

            term.textContent = label;

            detail.textContent = value;

            summary.append(term, detail);
        });

        renderList("next-steps", brief.nextSteps);

        renderList("planning-advice", brief.advice);

        form.hidden = true;

        result.hidden = false;

        updateProgress(true);

        status.textContent = "Your project brief is ready.";

        get("recommended-service").focus();
    }


    // Continue button functionality

    document.querySelectorAll(".next-button")
        .forEach(button => {

            button.addEventListener("click", () => {

                if (validateStep()) {

                    showStep(currentStep + 1);
                }
            });
        });


    // Back button functionality

    document.querySelectorAll(".back-button")
        .forEach(button => {

            button.addEventListener("click", () => {

                showStep(currentStep - 1);
            });
        });


    // Select a service directly

    document.querySelectorAll("[data-goal]")
        .forEach(button => {

            button.addEventListener("click", () => {

                get("goal").value = button.dataset.goal;

                projectBrief = null;

                result.querySelector(".manual-copy")?.remove();

                result.hidden = true;

                form.hidden = false;

                status.textContent = "";

                showStep(0);

                get("planner").scrollIntoView({
                    block: "start"
                });
            });
        });


    // Requirements character counter

    get("requirements").addEventListener("input", () => {

        get("character-count").textContent =
            `${get("requirements").value.length} / 1000`;
    });


    // Generate the recommendation

    form.addEventListener("submit", event => {

        event.preventDefault();

        if (!validateStep()) {
            return;
        }

        if (currentStep < steps.length - 1) {

            showStep(currentStep + 1);

            return;
        }

        for (let index = 0; index < steps.length; index++) {

            showStep(index, false);

            if (!validateStep()) {
                return;
            }
        }

        projectBrief = createProjectBrief(getProjectData());

        displayResult(projectBrief);
    });


    // Edit the project answers

    get("edit-button").addEventListener("click", () => {

        projectBrief = null;

        result.querySelector(".manual-copy")?.remove();

        result.hidden = true;

        form.hidden = false;

        status.textContent = "";

        showStep(0);
    });


    // Download project brief

    get("download-button").addEventListener("click", () => {

        if (!projectBrief) {
            return;
        }

        const file = new Blob(
            [formatProjectBrief(projectBrief)],
            { type: "text/plain;charset=utf-8" }
        );

        const url = URL.createObjectURL(file);

        const link = document.createElement("a");

        link.href = url;

        link.download = "cynbit-project-brief.txt";

        document.body.append(link);

        link.click();

        link.remove();

        setTimeout(() => {

            URL.revokeObjectURL(url);

        }, 1000);

        status.textContent = "Project brief download requested.";
    });


    // Copy project brief

    get("copy-button").addEventListener("click", async () => {

        if (!projectBrief) {
            return;
        }

        try {

            if (!navigator.clipboard) {
                throw new Error("Clipboard unavailable");
            }

            await navigator.clipboard.writeText(
                formatProjectBrief(projectBrief)
            );

            status.textContent = "Project brief copied.";

        } catch {

            result.querySelector(".manual-copy")?.remove();

            const field = document.createElement("textarea");

            field.value = formatProjectBrief(projectBrief);

            field.readOnly = true;

            field.className = "manual-copy";

            field.setAttribute(
                "aria-label",
                "Project brief to copy manually"
            );

            result.append(field);

            field.select();

            status.textContent =
                "Press Ctrl+C to copy your project brief.";
        }
    });


    // Transfer project brief to contact form

    get("send-brief-link").addEventListener("click", () => {

        if (!projectBrief) {
            return;
        }

        document.dispatchEvent(

            new CustomEvent("planner:brief", {

                detail: {
                    name: projectBrief.name,

                    email: projectBrief.email,

                    service: projectBrief.service,

                    message: formatProjectBrief(projectBrief)
                }
            })
        );
    });


    // Reset the project advisor

    get("reset-button").addEventListener("click", () => {

        form.reset();

        projectBrief = null;

        result.querySelector(".manual-copy")?.remove();

        result.hidden = true;

        form.hidden = false;

        get("project-summary").replaceChildren();

        get("next-steps").replaceChildren();

        get("planning-advice").replaceChildren();

        get("character-count").textContent = "0 / 1000";

        status.textContent = "";

        showStep(0);
    });

    showStep(0, false);
}


// ============================================
// 5. CONTACT HUB AND DEMO OTP VERIFICATION
// ============================================

function initializeContactHub() {

    const get = id => document.getElementById(id);

    let challenge = null;

    let verifiedEmail = "";

    let verifiedAt = 0;

    let lastRequestTime = 0;

    let lastRequestEmail = "";

    const OTP_VALIDITY = 10 * 60 * 1000;

    const VERIFICATION_VALIDITY = 30 * 60 * 1000;

    const RESEND_DELAY = 60 * 1000;

    const MAX_ATTEMPTS = 5;


    // Temporary demonstration data

    const local = {
        visits: 0,
        requests: 0,
        verified: 0,
        inquiries: []
    };


    // Display messages

    function status(message, error = false) {

        const statusBox = get("contact-status");

        statusBox.textContent = message;

        statusBox.classList.toggle("error", error);
    }


    get("contact-mode").textContent =
        "Local simulation. Use fictional details. No actual emails are sent.";


    // Display contact form steps

    function showContactStep(step) {

        const forms = [
            "otp-request",
            "otp-verify",
            "inquiry-form",
            "inquiry-success"
        ];

        forms.forEach((id, index) => {

            get(id).hidden = index !== step - 1;
        });

        for (let i = 1; i <= 3; i++) {

            const indicator = get("c-step" + i);

            if (i === Math.min(step, 3)) {

                indicator.setAttribute(
                    "aria-current",
                    "step"
                );

            } else {

                indicator.removeAttribute("aria-current");
            }
        }
    }


    // Generate six-digit demo OTP

    function generateOTP() {

        const random = new Uint32Array(1);

        crypto.getRandomValues(random);

        return String(100000 + random[0] % 900000);
    }


    // Request verification code

    function requestCode() {

        const emailField = get("contact-email");

        const email = emailField.value.trim();

        if (!emailField.reportValidity()) {
            return;
        }

        if (!get("otp-consent").checked) {

            status(
                "Please provide consent before continuing.",
                true
            );

            return;
        }

        const now = Date.now();

        if (
            email === lastRequestEmail &&
            now - lastRequestTime < RESEND_DELAY
        ) {

            const seconds = Math.ceil(
                (RESEND_DELAY - (now - lastRequestTime)) / 1000
            );

            status(
                `Please wait ${seconds} seconds before requesting another code.`,
                true
            );

            return;
        }

        challenge = {
            email: email,
            code: generateOTP(),
            created: now,
            attempts: 0
        };

        lastRequestTime = now;

        lastRequestEmail = email;

        verifiedEmail = "";

        verifiedAt = 0;

        local.requests++;

        get("otp-code").value = "";

        get("otp-destination").textContent =
            `Simulated verification code for ${email}`;

        get("demo-code").hidden = false;

        get("demo-code").textContent =
            "Demo OTP: " + challenge.code;

        showContactStep(2);

        updateDemoInbox();

        status(
            "Demo OTP generated. No actual email has been sent."
        );

        get("otp-code").focus();
    }


    // OTP request form

    get("otp-request").addEventListener("submit", event => {

        event.preventDefault();

        requestCode();
    });


    // Resend OTP

    get("resend-code").addEventListener("click", () => {

        requestCode();
    });


    // Verify submitted OTP

    get("otp-verify").addEventListener("submit", event => {

        event.preventDefault();

        const enteredCode = get("otp-code").value.trim();

        if (!challenge) {

            status("Please request a new demo OTP.", true);

            return;
        }

        if (Date.now() - challenge.created > OTP_VALIDITY) {

            challenge = null;

            status(
                "Your OTP has expired. Request a new code.",
                true
            );

            return;
        }

        if (challenge.attempts >= MAX_ATTEMPTS) {

            status(
                "Maximum attempts reached. Request another code.",
                true
            );

            return;
        }

        challenge.attempts++;

        if (enteredCode !== challenge.code) {

            status("Incorrect OTP. Please try again.", true);

            return;
        }

        verifiedEmail = challenge.email;

        verifiedAt = Date.now();

        challenge = null;

        local.verified++;

        get("verified-email").textContent =
            "✓ Simulated verification: " + verifiedEmail;

        get("demo-code").hidden = true;

        get("demo-code").textContent = "";

        showContactStep(3);

        updateDemoInbox();

        status(
            "Demo OTP accepted. Complete your sample inquiry."
        );

        get("inquiry-name").focus();
    });


    // Reset verification

    function resetVerification(clear = false) {

        challenge = null;

        verifiedEmail = "";

        verifiedAt = 0;

        get("otp-code").value = "";

        get("demo-code").hidden = true;

        get("demo-code").textContent = "";

        if (clear) {

            get("otp-request").reset();

            get("inquiry-form").reset();
        }

        showContactStep(1);

        status("");

        get("contact-email").focus();
    }


    // Change email

    get("change-email").addEventListener("click", () => {

        resetVerification();
    });


    get("restart-verification").addEventListener("click", () => {

        resetVerification();
    });


    get("new-inquiry").addEventListener("click", () => {

        resetVerification(true);
    });


    // ============================================
    // 6. CUSTOMER INQUIRY SUBMISSION
    // ============================================

    get("inquiry-form").addEventListener("submit", event => {

        event.preventDefault();

        if (
            !verifiedEmail ||
            Date.now() - verifiedAt > VERIFICATION_VALIDITY
        ) {

            resetVerification();

            status("Please verify your sample email again.", true);

            return;
        }

        const name = get("inquiry-name").value.trim();

        const service = get("inquiry-service").value;

        const message = get("inquiry-message").value.trim();

        const consent = get("inquiry-consent").checked;

        if (!name || !service || message.length < 10 || !consent) {

            status(
                "Complete all required fields using sample information.",
                true
            );

            return;
        }

        const reference = "DEMO-" + Date.now().toString();

        const inquiry = {

            id: reference,

            name: name,

            email: verifiedEmail,

            service: service,

            message: message,

            status: "New",

            date: new Date().toLocaleString()
        };

        local.inquiries.push(inquiry);

        verifiedEmail = "";

        verifiedAt = 0;

        get("inquiry-receipt").textContent =
            "Reference: " + reference;

        get("local-alert").textContent =
            "New sample inquiry received: " + reference;

        showContactStep(4);

        updateDemoInbox();

        status(
            "Sample inquiry saved. Demo inbox updated. No email was sent."
        );
    });


    // ============================================
    // 7. DEMO ADMIN DASHBOARD
    // ============================================

    function updateDemoInbox() {

        get("local-visits").textContent =
            local.visits;

        get("local-requests").textContent =
            local.requests;

        get("local-verified").textContent =
            local.verified;

        const inbox = get("local-inbox");

        inbox.replaceChildren();

        if (local.inquiries.length === 0) {

            inbox.textContent = "No sample inquiries yet.";

            return;
        }

        local.inquiries.slice().reverse().forEach(item => {

            const article = document.createElement("article");

            article.className = "inbox-item";

            const heading = document.createElement("h3");

            heading.textContent = item.service;

            article.append(heading);

            const fields = [
                ["Customer", item.name],
                ["Email", item.email],
                ["Requirements", item.message],
                ["Reference", item.id],
                ["Date", item.date],
                ["Notification", "Simulated"]
            ];

            fields.forEach(([label, value]) => {

                const paragraph = document.createElement("p");

                const strong = document.createElement("strong");

                strong.textContent = label + ": ";

                paragraph.append(
                    strong,
                    document.createTextNode(value)
                );

                article.append(paragraph);
            });

            const label = document.createElement("label");

            label.textContent = "Inquiry status";

            const select = document.createElement("select");

            const statuses = [
                "New",
                "In progress",
                "Resolved"
            ];

            statuses.forEach(value => {

                const option = document.createElement("option");

                option.value = value;

                option.textContent = value;

                select.append(option);
            });

            select.value = item.status;

            select.addEventListener("change", () => {

                item.status = select.value;
            });

            label.append(select);

            article.append(label);

            inbox.append(article);
        });
    }


    // ============================================
    // 8. AUTOMATIC PROJECT BRIEF TRANSFER
    // ============================================

    document.addEventListener("planner:brief", event => {

        const brief = event.detail;

        if (!verifiedEmail && !challenge && brief.email) {

            get("contact-email").value = brief.email;
        }

        if (brief.name) {

            get("inquiry-name").value = brief.name;
        }

        get("inquiry-service").value = brief.service;

        get("inquiry-message").value =
            brief.message.slice(0, 4000);

        status(
            "Project brief added automatically. Verify your email and review the details."
        );
    });


    // ============================================
    // 9. CONTACT PAGE VISIT COUNTER
    // ============================================

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            if (entries.some(entry => entry.isIntersecting)) {

                local.visits++;

                updateDemoInbox();

                observer.disconnect();
            }

        }, {
            threshold: 0
        });

        observer.observe(get("contact"));
    }

    showContactStep(1);

    updateDemoInbox();
}


// ============================================
// 10. START WEBSITE FUNCTIONALITY
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    if (document.getElementById("project-form")) {

        initializePlanner();
    }

    if (document.getElementById("otp-request")) {

        initializeContactHub();
    }

    console.log("Cynbit website initialized successfully.");
});
