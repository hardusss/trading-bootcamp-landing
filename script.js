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