// Dynasty Detailed Data
const dynastyData = {
  chola: {
    title: "The Imperial Cholas",
    epoch: "9th – 13th Century CE (Imperial Period)",
    description: "The Cholas were one of the longest-ruling dynasties in world history. Under Rajaraja I and Rajendra I, the dynasty expanded into a mighty military, economic, and cultural empire. They controlled large parts of southern India, Sri Lanka, and sent naval expeditions to Southeast Asia (Sumatra, Malaya), monopolizing trade routes with China.",
    emblemIcon: "🐅",
    emblemName: "Tiger (Puli)",
    capital: "Uraiyur, Thanjavur, Gangaikonda Cholapuram",
    ports: "Poompuhar, Nagapattinam",
    rulers: [
      { name: "Karikala Chola", desc: "Early Sangam king, built the Kallanai (Grand Anicut) dam on Kaveri." },
      { name: "Rajaraja Chola I", desc: "Built Brihadeeswarar Temple, consolidated southern India." },
      { name: "Rajendra Chola I", desc: "Led naval raids into Sumatra/Malaya, conquered the Gangetic region." }
    ],
    achievements: [
      "Pioneered the lost-wax casting technique for detailed Chola Bronzes.",
      "Created a highly structured local self-government system (Uttiramerur inscriptions).",
      "Constructed the 'Great Living Chola Temples' - UNESCO sites of architectural genius."
    ]
  },
  pandya: {
    title: "The Pandya Dynasty",
    epoch: "4th Century BCE – 14th Century CE",
    description: "The Pandyas ruled the southern part of the Tamil country from Madurai. They were famed for their pearl fisheries, international maritime trade with Rome and Greece, and their monumental role in compiling Tamil literature by patronizing the Sangam assemblies.",
    emblemIcon: "🐟",
    emblemName: "Twin Fish (Meen)",
    capital: "Korkai, Madurai",
    ports: "Kayalpatnam, Korkai",
    rulers: [
      { name: "Nedunjeliyan I", desc: "Famed Sangam Pandya king celebrated in epics for his justice." },
      { name: "Jatavarman Sundara Pandyan I", desc: "Elevated the empire to its territorial zenith in the 13th century." }
    ],
    achievements: [
      "Convened the Sangam academies which preserved the oldest classical Tamil poetry.",
      "Controlled the lucrative international pearl trade in the Gulf of Mannar.",
      "Built the outer towers and expanded the Meenakshi Temple in Madurai."
    ]
  },
  pallava: {
    title: "The Pallava Dynasty",
    epoch: "3rd – 9th Century CE",
    description: "The Pallavas ruled northern Tamil Nadu from Kanchipuram. They were key cultural leaders, facilitating the transition from rock-cut shrines to structural stone temples, and clashing regularly with the Chalukyas and Pandyas.",
    emblemIcon: "🐂",
    emblemName: "Nandi Bull (Vrishabha)",
    capital: "Kanchipuram",
    ports: "Mamallapuram",
    rulers: [
      { name: "Mahendravarman I", desc: "Pioneered rock-cut temple structures, a great poet and dramatist." },
      { name: "Narasimhavarman I (Mamalla)", desc: "Carved the monolithic Rathas at Mahabalipuram, defeated the Chalukyas." }
    ],
    achievements: [
      "Invented the rock-cut Dravidian style of temple carving.",
      "Transformed Mahabalipuram into a world-famous center of maritime art.",
      "Supported great Sanskrit and Tamil scholars, including the Bhakti saints."
    ]
  },
  chera: {
    title: "The Chera Dynasty",
    epoch: "3rd Century BCE – 12th Century CE",
    description: "The Cheras ruled the western hills and coast (modern Kerala and Kongu Nadu). Famed for control of the spice trade (especially pepper) with Western empires, they maintained a powerful navy and built trade links with Rome, Arabia, and China.",
    emblemIcon: "🏹",
    emblemName: "Bow & Arrow (Vil Ambu)",
    capital: "Karur (Vanchi), Mahodayapuram",
    ports: "Musiri, Muziris",
    rulers: [
      { name: "Cheran Senguttuvan", desc: "Famous military ruler, introduced the worship of Kannagi (Pattini cult)." },
      { name: "Kulashekhara Alwar", desc: "Chera king who became a celebrated Vaishnavite Bhakti saint-poet." }
    ],
    achievements: [
      "Monopolized the ancient pepper and cardamom trade with the Roman Empire.",
      "Built the ancient harbor of Muziris, one of the busiest global ports of the era.",
      "Commissioned historical epics, establishing deep cultural ties with other Tamil kings."
    ]
  },
  nayaka: {
    title: "The Nayakas of Madurai",
    epoch: "16th – 18th Century CE",
    description: "Originating as governors under the Vijayanagara Empire, the Nayaks declared independence and ruled with grand splendor. They revitalized the region, creating defensive forts, renovating old temples, and sponsoring high court art.",
    emblemIcon: "🛡️",
    emblemName: "Boar (Varaha) / Lion",
    capital: "Madurai, Thanjavur, Tiruchirappalli",
    ports: "Tuticorin",
    rulers: [
      { name: "Tirumalai Nayak", desc: "Built the massive Tirumalai Nayak Mahal, expanded Madurai temple." },
      { name: "Rani Mangammal", desc: "Fierce queen regent who built highways, irrigation channels, and inns." }
    ],
    achievements: [
      "Constructed the famous Thousand Pillar Hall at Madurai Meenakshi Temple.",
      "Commissioned massive palace architecture blending Dravidian and Islamic styles.",
      "Fostered the golden age of Carnatic music and Telugu-Tamil literature."
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Header scroll effect
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // 2. Mobile nav toggle
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
  });

  // Close nav menu on link click (mobile)
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      hamburger.classList.remove("active");
    });
  });

  // 3. Timeline animation on scroll (IntersectionObserver)
  const timelineItems = document.querySelectorAll(".timeline-item");
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const timelineObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  timelineItems.forEach(item => {
    timelineObserver.observe(item);
  });

  // 4. Dynasty Modal Manager
  const modalOverlay = document.getElementById("dynasty-modal");
  const closeBtn = document.getElementById("modal-close");
  const dynastyCards = document.querySelectorAll(".dynasty-card");

  const modalTitle = document.getElementById("modal-title");
  const modalEpoch = document.getElementById("modal-epoch");
  const modalDesc = document.getElementById("modal-description");
  const modalEmblem = document.getElementById("modal-emblem");
  const infoEmblemName = document.getElementById("info-emblem-name");
  const infoCapital = document.getElementById("info-capital");
  const infoPorts = document.getElementById("info-ports");
  const rulersContainer = document.getElementById("modal-rulers");
  const achievementsContainer = document.getElementById("modal-achievements");

  const openDynastyModal = (dynastyKey) => {
    const data = dynastyData[dynastyKey];
    if (!data) return;

    // Inject data
    modalTitle.textContent = data.title;
    modalEpoch.textContent = data.epoch;
    modalDesc.textContent = data.description;
    modalEmblem.textContent = data.emblemIcon;
    infoEmblemName.textContent = data.emblemName;
    infoCapital.textContent = data.capital;
    infoPorts.textContent = data.ports;

    // Render rulers
    rulersContainer.innerHTML = "";
    data.rulers.forEach(ruler => {
      const rulerDiv = document.createElement("div");
      rulerDiv.className = "ruler-item";
      rulerDiv.innerHTML = `
        <h5>${ruler.name}</h5>
        <p>${ruler.desc}</p>
      `;
      rulersContainer.appendChild(rulerDiv);
    });

    // Render achievements
    achievementsContainer.innerHTML = "";
    data.achievements.forEach(achievement => {
      const li = document.createElement("li");
      li.textContent = achievement;
      achievementsContainer.appendChild(li);
    });

    // Show modal
    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeDynastyModal = () => {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
  };

  dynastyCards.forEach(card => {
    card.addEventListener("click", () => {
      const dynastyKey = card.getAttribute("data-dynasty");
      openDynastyModal(dynastyKey);
    });
  });

  closeBtn.addEventListener("click", closeDynastyModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      closeDynastyModal();
    }
  });

  // 5. Cultural Pillars tab switcher
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanes = document.querySelectorAll(".tab-pane");

  tabButtons.forEach(button => {
    button.addEventListener("click", () => {
      const targetTab = button.getAttribute("data-tab");

      // Deactivate all buttons & panes
      tabButtons.forEach(btn => btn.classList.remove("active"));
      tabPanes.forEach(pane => pane.classList.remove("active"));

      // Activate clicked
      button.classList.add("active");
      document.getElementById(`tab-${targetTab}`).classList.add("active");
    });
  });

  // 6. Heritage Map interactive markers
  const mapMarkers = document.querySelectorAll(".map-marker");
  const mapPlaceholder = document.getElementById("map-placeholder");
  const detailPanes = document.querySelectorAll(".map-details-content");

  mapMarkers.forEach(marker => {
    marker.addEventListener("click", () => {
      const siteKey = marker.getAttribute("data-site");

      // Remove active class from all markers
      mapMarkers.forEach(mk => mk.classList.remove("active"));

      // Add active class to clicked marker
      marker.classList.add("active");

      // Hide placeholder and all detail panes
      mapPlaceholder.style.display = "none";
      detailPanes.forEach(pane => pane.classList.remove("active"));

      // Show targeted detail pane
      const targetPane = document.getElementById(`detail-${siteKey}`);
      if (targetPane) {
        targetPane.classList.add("active");
      }
    });
  });
});
