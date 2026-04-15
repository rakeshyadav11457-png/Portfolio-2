const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".main-nav a");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox img");
const lightboxClose = document.querySelector(".lightbox-close");

const closeLightbox = () => {
  if (!lightbox) {
    return;
  }
  lightbox.classList.remove("show");
  document.body.style.overflow = "";
};

if (galleryItems.length && lightbox && lightboxImage && lightboxClose) {
  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const fullImage = item.dataset.full;
      if (!fullImage) {
        return;
      }

      lightboxImage.src = fullImage;
      lightbox.classList.add("show");
      document.body.style.overflow = "hidden";
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });
}

const slides = document.querySelectorAll(".slide");
const sliderDots = document.querySelectorAll(".slider-dot");
const featuredSlider = document.querySelector(".featured-slider");
let activeSlideIndex = 0;
let sliderTimer = null;

const showSlide = (index) => {
  if (!slides.length || !sliderDots.length) {
    return;
  }

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });

  sliderDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });

  activeSlideIndex = index;
};

const startSlider = () => {
  if (!slides.length) {
    return;
  }

  sliderTimer = setInterval(() => {
    const next = (activeSlideIndex + 1) % slides.length;
    showSlide(next);
  }, 3800);
};

const stopSlider = () => {
  if (sliderTimer) {
    clearInterval(sliderTimer);
    sliderTimer = null;
  }
};

if (slides.length && sliderDots.length && featuredSlider) {
  sliderDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      stopSlider();
      startSlider();
    });
  });

  featuredSlider.addEventListener("mouseenter", stopSlider);
  featuredSlider.addEventListener("mouseleave", startSlider);

  showSlide(0);
  startSlider();
}

const tourSelect = document.getElementById("tour-select");
const panoramaFrame = document.getElementById("panorama-view");

if (tourSelect && panoramaFrame) {
  tourSelect.addEventListener("change", () => {
    const selectedTourUrl = tourSelect.value;
    if (selectedTourUrl) {
      panoramaFrame.src = selectedTourUrl;
    }
  });
}

const bookingForm = document.getElementById("booking-form");
const roomTypeSelect = document.getElementById("room-type");
const checkInInput = document.getElementById("check-in");
const checkOutInput = document.getElementById("check-out");
const summaryRoom = document.getElementById("summary-room");
const summaryNights = document.getElementById("summary-nights");
const summaryFare = document.getElementById("summary-fare");
const summaryTax = document.getElementById("summary-tax");
const summaryTotal = document.getElementById("summary-total");
const bookingResult = document.getElementById("booking-result");

const cardFields = document.getElementById("card-fields");
const upiFields = document.getElementById("upi-fields");
const netbankingFields = document.getElementById("netbanking-fields");
const paymentRadios = document.querySelectorAll('input[name="paymentType"]');

const computeNights = () => {
  if (!checkInInput || !checkOutInput || !checkInInput.value || !checkOutInput.value) {
    return 1;
  }
  const start = new Date(checkInInput.value);
  const end = new Date(checkOutInput.value);
  const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
};

const updateBookingSummary = () => {
  if (!roomTypeSelect) {
    return;
  }
  const nights = computeNights();
  const rate = Number(roomTypeSelect.value);
  const roomText = roomTypeSelect.options[roomTypeSelect.selectedIndex].text.split(" - ")[0];
  const fare = rate * nights;
  const tax = Math.round(fare * 0.12);
  const total = fare + tax;

  if (summaryRoom) summaryRoom.textContent = roomText;
  if (summaryNights) summaryNights.textContent = String(nights);
  if (summaryFare) summaryFare.textContent = String(fare);
  if (summaryTax) summaryTax.textContent = String(tax);
  if (summaryTotal) summaryTotal.textContent = String(total);
};

const setPaymentFields = (method) => {
  if (!cardFields || !upiFields || !netbankingFields) {
    return;
  }
  cardFields.classList.toggle("hidden", method !== "card");
  upiFields.classList.toggle("hidden", method !== "upi");
  netbankingFields.classList.toggle("hidden", method !== "netbanking");
};

if (paymentRadios.length) {
  paymentRadios.forEach((radio) => {
    radio.addEventListener("change", () => setPaymentFields(radio.value));
  });
}

if (roomTypeSelect && checkInInput && checkOutInput) {
  roomTypeSelect.addEventListener("change", updateBookingSummary);
  checkInInput.addEventListener("change", updateBookingSummary);
  checkOutInput.addEventListener("change", updateBookingSummary);
  updateBookingSummary();
}

if (bookingForm && bookingResult) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    updateBookingSummary();
    const bookingId = `HP-${Date.now().toString().slice(-6)}`;
    bookingResult.textContent = `Payment successful. Booking confirmed! Your reference ID is ${bookingId}.`;
    bookingForm.reset();
    setPaymentFields("card");
    updateBookingSummary();
  });
}

const reviewForm = document.getElementById("review-form");
const reviewsList = document.getElementById("reviews-list");
const reviewStorageKey = "heritagePalaceReviews";

const defaultReviews = [
  { name: "Aditi Sharma", rating: 5, comment: "A truly royal stay. Service and ambience were extraordinary." },
  { name: "Vikram Mehta", rating: 5, comment: "Beautiful palace interiors, authentic food, and very warm hospitality." },
  { name: "Sara Khan", rating: 4, comment: "Loved the cultural evenings and luxurious rooms. Highly recommended." }
];

const getStoredReviews = () => {
  const saved = localStorage.getItem(reviewStorageKey);
  if (!saved) {
    return defaultReviews;
  }
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : defaultReviews;
  } catch (error) {
    return defaultReviews;
  }
};

const renderReviews = (reviews) => {
  if (!reviewsList) {
    return;
  }
  reviewsList.innerHTML = "";
  reviews.forEach((review) => {
    const item = document.createElement("article");
    item.innerHTML = `
      <p class="review-stars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</p>
      <p>${review.comment}</p>
      <p><strong>- ${review.name}</strong></p>
    `;
    reviewsList.appendChild(item);
  });
};

if (reviewsList) {
  renderReviews(getStoredReviews());
}

if (reviewForm && reviewsList) {
  reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(reviewForm);
    const newReview = {
      name: formData.get("reviewerName"),
      rating: Number(formData.get("rating")),
      comment: formData.get("comment")
    };
    const reviews = [newReview, ...getStoredReviews()].slice(0, 9);
    localStorage.setItem(reviewStorageKey, JSON.stringify(reviews));
    renderReviews(reviews);
    reviewForm.reset();
  });
}

const socialFeed = document.getElementById("social-feed");
const socialStatus = document.getElementById("social-status");
const hashtagButtons = document.querySelectorAll(".tag-chip");

const fallbackSocialPosts = [
  {
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=900&q=80",
    caption: "Evening lights and palace courtyards felt magical. #HeritagePalace #Rajasthan",
    link: "https://www.instagram.com/"
  },
  {
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
    caption: "Royal dinner setup was unforgettable. #RoyalDining #RoyalStay",
    link: "https://www.instagram.com/"
  },
  {
    image: "https://images.unsplash.com/photo-1524492449090-1a0fd6f0f5c5?auto=format&fit=crop&w=900&q=80",
    caption: "Sunset at the fort facade looked straight out of history. #Rajasthan #HeritagePalace",
    link: "https://www.instagram.com/"
  },
  {
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=900&q=80",
    caption: "Every hallway had a story. Loved this heritage stay. #RoyalStay #HeritagePalace",
    link: "https://www.instagram.com/"
  }
];

const INSTAGRAM_ACCESS_TOKEN = "";
const SOCIAL_REFRESH_MS = 5 * 60 * 1000;
let activeTagFilter = "all";
let currentSocialPosts = fallbackSocialPosts;

const renderSocialPosts = (posts) => {
  if (!socialFeed) {
    return;
  }

  const filteredPosts = posts.filter((post) => {
    if (activeTagFilter === "all") {
      return true;
    }
    const text = (post.caption || "").toLowerCase();
    return text.includes(activeTagFilter);
  });

  socialFeed.innerHTML = "";
  filteredPosts.forEach((post) => {
    const card = document.createElement("article");
    card.className = "social-post";
    card.innerHTML = `
      <img src="${post.image}" alt="Guest social moment at Heritage Palace" />
      <div class="content">
        <p>${post.caption}</p>
        <a href="${post.link}" target="_blank" rel="noopener noreferrer">View Post</a>
      </div>
    `;
    socialFeed.appendChild(card);
  });

  if (!filteredPosts.length) {
    socialFeed.innerHTML = `<article class="social-post"><div class="content"><p>No posts found for this hashtag right now.</p></div></article>`;
  }
};

const loadInstagramFeed = async () => {
  if (!INSTAGRAM_ACCESS_TOKEN) {
    currentSocialPosts = fallbackSocialPosts;
    renderSocialPosts(currentSocialPosts);
    if (socialStatus) {
      socialStatus.textContent = "Showing curated guest highlights. Auto-refreshing every 5 minutes.";
    }
    return;
  }

  try {
    const response = await fetch(
      `https://graph.instagram.com/me/media?fields=id,caption,media_url,permalink,media_type&access_token=${INSTAGRAM_ACCESS_TOKEN}`
    );
    const data = await response.json();
    if (!data.data || !Array.isArray(data.data) || data.data.length === 0) {
      throw new Error("No media");
    }
    const mappedPosts = data.data
      .filter((post) => post.media_url && post.permalink)
      .slice(0, 8)
      .map((post) => ({
        image: post.media_url,
        caption: post.caption || "Guest moment at Heritage Palace",
        link: post.permalink
      }));
    currentSocialPosts = mappedPosts;
    renderSocialPosts(currentSocialPosts);
    if (socialStatus) {
      socialStatus.textContent = "Live Instagram feed connected. Auto-refreshing every 5 minutes.";
    }
  } catch (error) {
    currentSocialPosts = fallbackSocialPosts;
    renderSocialPosts(currentSocialPosts);
    if (socialStatus) {
      socialStatus.textContent = "Live feed unavailable, showing curated guest highlights. Auto-refreshing every 5 minutes.";
    }
  }
};

if (socialFeed) {
  loadInstagramFeed();
  setInterval(loadInstagramFeed, SOCIAL_REFRESH_MS);
}

if (hashtagButtons.length) {
  hashtagButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeTagFilter = button.dataset.tag || "all";
      hashtagButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderSocialPosts(currentSocialPosts);
    });
  });
}

const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotWidget = document.getElementById("chatbot-widget");
const chatbotClose = document.getElementById("chatbot-close");
const chatbotForm = document.getElementById("chatbot-form");
const chatbotInput = document.getElementById("chatbot-input");
const chatbotMessages = document.getElementById("chatbot-messages");
const quickChatButtons = document.querySelectorAll(".quick-chat-btn");

const addChatMessage = (text, sender) => {
  if (!chatbotMessages) {
    return;
  }
  const message = document.createElement("article");
  message.className = sender === "bot" ? "bot-msg" : "user-msg";
  message.textContent = text;
  chatbotMessages.appendChild(message);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
};

const getBotReply = (input) => {
  const text = input.toLowerCase();
  if (text.includes("price") || text.includes("room")) {
    return "Our room rates start from INR 14,500 for Royal Deluxe, INR 28,000 for Maharaja Suite, and INR 34,500 for Zenana Heritage Suite.";
  }
  if (text.includes("book") && text.includes("table")) {
    return "You can reserve dining from the Dining section or call +91 98765 43210 for immediate table confirmation.";
  }
  if (text.includes("payment")) {
    return "We support card, UPI, and net banking in our booking form. For assistance, our reservation team is available 24/7.";
  }
  if (text.includes("check in") || text.includes("check-in")) {
    return "Standard check-in is 2:00 PM and check-out is 11:00 AM. Early check-in is subject to availability.";
  }
  if (text.includes("location") || text.includes("address")) {
    return "Heritage Palace is located at Royal Road, Lake View Estate, Rajasthan, India.";
  }
  return "Thank you for your message. Our royal support team will assist you shortly. You can also call +91 98765 43210.";
};

if (chatbotToggle && chatbotWidget) {
  chatbotToggle.addEventListener("click", () => {
    chatbotWidget.classList.toggle("hidden");
  });
}

if (chatbotClose && chatbotWidget) {
  chatbotClose.addEventListener("click", () => {
    chatbotWidget.classList.add("hidden");
  });
}

if (chatbotForm && chatbotInput) {
  chatbotForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const userText = chatbotInput.value.trim();
    if (!userText) {
      return;
    }
    addChatMessage(userText, "user");
    chatbotInput.value = "";
    setTimeout(() => {
      addChatMessage(getBotReply(userText), "bot");
    }, 350);
  });
}

if (quickChatButtons.length) {
  quickChatButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const text = button.textContent || "";
      addChatMessage(text, "user");
      setTimeout(() => {
        addChatMessage(getBotReply(text), "bot");
      }, 300);
    });
  });
}
