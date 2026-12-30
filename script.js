
// MARKETMUSE - CAMPAIGN FILTERING

const filterButtons = document.querySelectorAll(".filter-btn");
const campaignItems = document.querySelectorAll(".campaign-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        // Show or hide campaign cards
        campaignItems.forEach(item => {

            const category = item.dataset.category;

            if (selectedFilter === "all" || category === selectedFilter) {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }

        });

    });

});


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !service || !message) {

        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "red";
        return;

    }

    formMessage.textContent =
        "Thank you, " + name + "! Your inquiry has been submitted successfully.";

    formMessage.style.color = "green";

    contactForm.reset();

});

// MARKETMUSE - CAMPAIGN DETAILS

const campaignDetails = {

    fashion: {
        category: "FASHION CAMPAIGN",
        title: "Style Your Story",
        description:
            "A creative fashion campaign designed to showcase modern clothing, personal style and new fashion trends.",
        objective:
            "Increase brand awareness and promote a new fashion collection.",
        audience:
            "Young adults and fashion enthusiasts interested in modern styles.",
        strategy:
            "Use attractive product visuals, social media promotions and clear shopping calls to action.",
        image: "fashion-image"
    },

    technology: {
        category: "TECHNOLOGY CAMPAIGN",
        title: "Future Forward",
        description:
            "A technology-focused promotional campaign highlighting innovation and modern digital products.",
        objective:
            "Introduce new technology products and generate customer interest.",
        audience:
            "Technology enthusiasts, students and professionals.",
        strategy:
            "Communicate product benefits through engaging visuals, informative content and digital promotions.",
        image: "tech-image"
    },

    lifestyle: {
        category: "LIFESTYLE CAMPAIGN",
        title: "Live Your Best",
        description:
            "A lifestyle campaign promoting everyday experiences, wellness and meaningful living.",
        objective:
            "Build an emotional connection between the brand and its audience.",
        audience:
            "People interested in lifestyle, wellness and everyday inspiration.",
        strategy:
            "Use relatable storytelling, lifestyle imagery and engaging promotional content.",
        image: "lifestyle-image"
    }

};

const campaignModalElement =
    document.getElementById("campaignModal");

const campaignModal =
    new bootstrap.Modal(campaignModalElement);

const detailButtons =
    document.querySelectorAll(".campaign-detail-btn");

detailButtons.forEach(button => {

    button.addEventListener("click", () => {

        const campaignKey = button.dataset.campaign;
        const campaign = campaignDetails[campaignKey];

        if (!campaign) return;

        document.getElementById("campaignModalTitle").textContent =
            campaign.title;

        document.getElementById("campaignCategory").textContent =
            campaign.category;

        document.getElementById("campaignHeading").textContent =
            campaign.title;

        document.getElementById("campaignDescription").textContent =
            campaign.description;

        document.getElementById("campaignObjective").textContent =
            campaign.objective;

        document.getElementById("campaignAudience").textContent =
            campaign.audience;

        document.getElementById("campaignStrategy").textContent =
            campaign.strategy;

        const imageElement =
            document.getElementById("campaignModalImage");

        imageElement.className =
            "campaign-modal-image " + campaign.image;

        campaignModal.show();

    });

});
