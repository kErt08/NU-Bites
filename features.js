function mountFeaturesPage(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;

  el.innerHTML = `
    <div class="about-page">
      <div class="about-hero">
        <h1>Features / Solution</h1>
        <p>How NU Bite solves long queues and inefficient food ordering at NU Manila Campus.</p>
      </div>

      <article class="about-card">
        <h2>Features / Solution</h2>
        <p>To address the problem of long queues and inefficient food ordering in campus canteens, NU Bite offers the following features:</p>

        <ol class="feature-list">
          <li class="feature-item">
            <span class="feature-num">1</span>
            <div>
              <h3>Student Login</h3>
              <p>Students sign in from the login page using their assigned credentials to access the student dashboard. They can browse the menu, add items to their cart, choose a payment method (Cash on Pickup, GCash QR Code, GCash Number Transfer, or Instapay Transfer), place orders, submit feedback, and track order status in real time.</p>
            </div>
          </li>
          <li class="feature-item">
            <span class="feature-num">2</span>
            <div>
              <h3>Guest Access</h3>
              <p>Users without a student account can select <strong>Continue as Guest</strong> on the login page. Guests can browse the full menu, add items to their cart, check out with cash on pickup, use <strong>Fast Pickup</strong> ordering, submit feedback, and track their orders—no registration required.</p>
            </div>
          </li>
          <li class="feature-item">
            <span class="feature-num">3</span>
            <div>
              <h3>Menu Browsing System</h3>
              <p>Users view available food items through a digital menu organized by categories (Breakfast, Lunch, and Drinks). Each item shows its name, category, price, and image. A search bar helps users quickly find dishes. The menu is maintained by administrators, so prices and items stay up to date for both students and guests.</p>
            </div>
          </li>
          <li class="feature-item">
            <span class="feature-num">4</span>
            <div>
              <h3>Pre-Ordering System</h3>
              <p>Students and guests build their order in the cart and complete checkout before arriving at the canteen. This advance ordering reduces time spent in line and helps ease congestion during peak hours such as breaks and lunchtime.</p>
            </div>
          </li>
          <li class="feature-item">
            <span class="feature-num">5</span>
            <div>
              <h3>Order Tracking System</h3>
              <p>After checkout, users open <strong>Track Order</strong> to monitor progress in real time. The system displays steps for Order Placed, Payment, Preparing, and Ready to Pick Up. Status updates automatically as canteen staff process the order through the admin dashboard.</p>
            </div>
          </li>
          <li class="feature-item">
            <span class="feature-num">6</span>
            <div>
              <h3>Customer Feedback System</h3>
              <p>Students and guests can submit feedback about service, food quality, the NU Bites system, ambiance, and overall experience using star ratings and written comments. Administrators can view all submissions, filter by date or role, and use insights to improve canteen operations.</p>
            </div>
          </li>
          <li class="feature-item">
            <span class="feature-num">7</span>
            <div>
              <h3>Admin Login</h3>
              <p>Canteen staff and administrators sign in with admin credentials from the login page to access the admin dashboard for managing orders, updating the menu, and reviewing customer feedback.</p>
            </div>
          </li>
          <li class="feature-item">
            <span class="feature-num">8</span>
            <div>
              <h3>Admin Order Management</h3>
              <p>Administrators view pending and completed orders, search by order ID, filter by date, and update each order’s status to <strong>Preparing</strong>, <strong>Ready to Pick Up</strong>, or <strong>Picked Up</strong>. This keeps service organized and helps staff handle orders efficiently during busy periods.</p>
            </div>
          </li>
          <li class="feature-item">
            <span class="feature-num">9</span>
            <div>
              <h3>Admin Menu Management</h3>
              <p>Administrators can add new food items, edit names and prices, assign categories, set images, mark items as popular, and remove items from the menu. Changes are saved immediately and appear on the student and guest menus without needing a system restart.</p>
            </div>
          </li>
        </ol>
      </article>

      <article class="about-card">
        <h2>System Flow</h2>
        <p><strong>Student / Guest ordering:</strong></p>
        <div class="flow-steps">
          <span class="flow-step">Login or Guest</span>
          <span class="flow-arrow">→</span>
          <span class="flow-step">Browse Menu</span>
          <span class="flow-arrow">→</span>
          <span class="flow-step">Add to Cart</span>
          <span class="flow-arrow">→</span>
          <span class="flow-step">Checkout</span>
          <span class="flow-arrow">→</span>
          <span class="flow-step">Track Order</span>
          <span class="flow-arrow">→</span>
          <span class="flow-step">Pick Up at Canteen</span>
        </div>
        <p class="flow-note">Guests pay cash at the canteen when picking up. Students may pay via cash on pickup, GCash, or Instapay. Students and guests may also leave feedback anytime from the Feedback page.</p>

        <p style="margin-top: 18px;"><strong>Admin operations:</strong></p>
        <div class="flow-steps">
          <span class="flow-step">Admin Login</span>
          <span class="flow-arrow">→</span>
          <span class="flow-step">Manage Orders</span>
          <span class="flow-arrow">→</span>
          <span class="flow-step">Update Menu</span>
          <span class="flow-arrow">→</span>
          <span class="flow-step">View Feedback</span>
        </div>
        <p class="flow-note">Admins process orders (Preparing → Ready to Pick Up → Picked Up), keep the menu current, and review customer feedback to improve service.</p>
      </article>

      <article class="about-card">
        <h2>Proposed Solution</h2>
        <p>NU Bite provides a digital and efficient approach to campus food ordering at NU Manila Campus by allowing students and guests to place orders online while enabling canteen staff to manage orders, menus, and feedback through an administrative dashboard. Through features such as pre-ordering, real-time order tracking, menu management, and customer feedback, the system reduces waiting times, minimizes congestion, and improves the overall dining experience within the campus.</p>
      </article>
    </div>
  `;

  el.dataset.mounted = "true";
}

document.addEventListener("DOMContentLoaded", () => {
  mountFeaturesPage("featuresMount");
});
