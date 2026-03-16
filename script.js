const checkIconUrl = './assets/icons/check.svg';

const checkIcon = `<img src="${checkIconUrl}" alt="Check" class="check-icon">`;

const pricingData = [
    { name: "Accelerated Course", day: true, swing: true },
    { name: "Bulls Vision (Screenshare With Kunal Live Trading)", day: true, swing: false },
    { name: "Daily Watchlists", day: true, swing: true },
    { name: "Real Time Trade Ideas", day: true, swing: true },
    { name: "Live Market Recaps & Analysis", day: true, swing: false },
    { name: "Daily Market Recaps & Analysis", day: false, swing: true },
    { name: "Live Mentorship Sessions", day: false, swing: true },
    { name: "On-Going Live Mentorship Classes", day: false, swing: true },
    { name: "Sunday Market Huddle", day: true, swing: false },
    { name: "Tc2000 Trading Scans", day: true, swing: true },
    { name: "Tc2000 Charting Layouts", day: true, swing: true },
    { name: "Tc2000 Advanced Platform Tutorials", day: true, swing: true },
    { name: "Tc2000 Charting Layouts", day: false, swing: true },
    { name: "Access To Day Trading Discord Room (Mobile Friendly)", day: true, swing: true }
];


const reviewsData = [
    {
        name: "Allison Franci",
        date: "May 06, 2022",
        text: "Absolutely the best most honest people in the game!! Paul was awesome and I will be doing more with BOWS!! Thank you - Anthony",
        avatar: "./assets/img/review-user-avatar.svg",
        rating: 4
    },
    {
        name: "Allison Franci",
        date: "May 06, 2022",
        text: "Absolutely the best most honest people in the game!! Paul was awesome and I will be doing more with BOWS!! Thank you - Anthony",
        avatar: "./assets/img/review-user-avatar.svg",
        rating: 4
    },
    {
        name: "Allison Franci",
        date: "May 06, 2022",
        text: "Absolutely the best most honest people in the game!! Paul was awesome and I will be doing more with BOWS!! Thank you - Anthony",
        avatar: "./assets/img/review-user-avatar.svg",
        rating: 4
    }
];

const generateStars = (rating) => {
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            starsHTML += `<img src="./assets/icons/star-fill.svg" alt="Filled Star" class="star-icon">`;
        } else {
            starsHTML += `<img src="./assets/icons/star-outline.svg" alt="Outline Star" class="star-icon">`;
        }
    }
    return starsHTML;
};
const renderReviews = () => {
    const reviewsWrapper = document.createElement('div');
    reviewsWrapper.className = 'reviews-cards-wrapper';

    const cardsHTML = reviewsData.map(review => `
    <div class="review-card">
      <div class="review-header">
        <img src="${review.avatar}" alt="${review.name}" class="review-avatar">
        <div class="review-meta">
          <div class="review-info">
            <h4 class="review-name">${review.name}</h4>
            <span class="review-date">${review.date}</span>
          </div>
          <div class="review-stars">
            ${generateStars(review.rating)}
          </div>
        </div>
      </div>
      <p class="review-text">${review.text}</p>
    </div>
  `).join('');

    reviewsWrapper.innerHTML = cardsHTML;
    document.querySelector('.review-users').appendChild(reviewsWrapper);
}

let desktopHTML = `
  <div class="desk-row header-row">
    <div></div>
    <div class="text-center">
      <h3 class="plan-title">Day Trader Subscription</h3>
      <div class="price-block"><strong>$199</strong><span>/ month</span></div>
    </div>
    <div class="text-center">
      <h3 class="plan-title">Swing Trader Subscription</h3>
      <div class="price-block"><strong>$199</strong><span>/ month</span></div>
    </div>
  </div>
`;

desktopHTML += pricingData.map(item => `
  <div class="desk-row data-row">
    <div class="desk-feature">${item.name}</div>
    <div class="desk-check">${item.day ? checkIcon : ''}</div>
    <div class="desk-check">${item.swing ? checkIcon : ''}</div>
  </div>
`).join('');

desktopHTML += `
  <div class="desk-row footer-row">
    <div></div>
    <div class="text-center"><button class="sign-up-btn">Sign Up!</button></div>
    <div class="text-center"><button class="sign-up-btn">Sign Up!</button></div>
  </div>
`;

document.getElementById('desktop-pricing').innerHTML = desktopHTML;

const createMobileCard = (title, type) => {
    const items = pricingData.map(item => `
    <div class="mob-row data-row">
      <div class="mob-feature">${item.name}</div>
      <div class="mob-check">${item[type] ? checkIcon : ''}</div>
    </div>
  `).join('');

    return `
    <div class="mobile-card">
      <h3 class="plan-title text-center">${title}</h3>
      <div class="price-block text-center mb-20"><strong>$199</strong><span>/ month</span></div>
      <div class="mob-items-container">
         ${items}
      </div>
      <button class="sign-up-btn mt-20">Sign Up!</button>
    </div>
  `;
};

document.getElementById('mobile-pricing').innerHTML =
    createMobileCard("Day Trader Subscription", "day") +
    createMobileCard("Swing Trader Subscription", "swing");

renderReviews();