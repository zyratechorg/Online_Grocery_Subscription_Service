# FreshBox - Premium Online Grocery Subscription HTML5 Template

FreshBox is a commercial-grade, high-performance HTML5 template designed for weekly grocery subscription platforms, farm-to-door delivery services, customizable recipe boxes, and organic produce stores. Built with **Bootstrap 5 (Layout & Grid only)**, **CSS3 Custom Properties**, and **GSAP Animations**, it offers a visual layout tailored to ThemeForest standard listings.

---

## 🎨 Theme & Design System

The template includes full dark mode styling enabled via a sticky toggle stored in `localStorage` to avoid flash-of-unstyled-content (FOUC).

### Color Palette

#### Light Mode
*   **Primary Green:** `#166534` (Fresh Green)
*   **Secondary Green:** `#15803D` (Organic Green)
*   **Accent Gold:** `#F59E0B` (Harvest Gold)
*   **Teal Highlight:** `#14B8A6` (Fresh Teal)
*   **Background:** `#F7FAF7`
*   **Surface:** `#FFFFFF`
*   **Text Primary:** `#17211B`
*   **Text Secondary:** `#64748B`

#### Dark Mode (triggered via `[data-theme="dark"]` on root)
*   **Background:** `#07130C`
*   **Surface:** `#0F2116`
*   **Glass Surface:** `rgba(255,255,255,0.06)`
*   **Accent Gold:** `#FBBF24`
*   **Highlight Teal:** `#2DD4BF`
*   **Text Primary:** `#F8FAFC`
*   **Text Secondary:** `#CBD5E1`

### Typography
*   **Headings:** Poppins (approachable, bold, premium)
*   **Body Text:** Inter (clean, highly readable across resolutions)
*   **Prices & UI Labels:** Manrope (geometric numerals for ecommerce grids)

---

## 📂 File Directory

```
├── index.html                  # Classic Homepage (Hero, calculators, testimonials)
├── home-2.html                 # Split Hero Homepage (Dietary presets, zip checks)
├── shop.html                   # Product catalog (Real-time dynamic JS filters)
├── product-details.html        # Product detail parser (URL param ?id=x)
├── customize-box.html          # 7-Step customizable box builder wizard
├── delivery-options.html       # Scheduling slots and eco benefit logs
├── wishlist.html               # Saved items grid linked to localStorage
├── cart.html                   # Cart basket totals and promo-code calculations
├── checkout.html               # Payment gateway billing form simulation
├── blog.html                   # Grid list of organic articles
├── blog-details.html           # Article reader with comment inputs
├── contact.html                # Inquiry submission and FAQ accordion
├── subscription-management.html# Skip next delivery, pause dashboard panels
├── billing.html                # Payment card updates and invoice histories
├── login.html                  # Customer authentication login screen
├── signup.html                 # Customer registration screen
├── 404.html                    # Relocated page error screen with search bar
│
├── assets/
│   ├── css/
│   │   ├── bootstrap.min.css   # Bundled Bootstrap 5 CSS stylesheet
│   │   ├── style.css           # Global designs, typography, light mode classes
│   │   ├── dark.css            # Dark mode variables and specific overrides
│   │   └── animations.css      # Entrance keyframes and hover zoom handlers
│   │
│   ├── js/
│   │   ├── main.js             # Shared state, cart & wishlist local actions
│   │   ├── theme-toggle.js     # Light/Dark instant head state setter
│   │   ├── subscription.js     # Multi-step wizard box selection builder
│   │   ├── dashboard.js        # Pause/Skip toggles, addresses, credit cards
│   │   └── animations.js       # GSAP staggered item entrance controllers
│   │
│   └── images/                 # Sourced premium organic product images
```

---

## ⚙️ Key Technical Features

1.  **localStorage State Persistence:**
    *   **Theme Toggle:** Swaps theme instantly and remembers preference.
    *   **Cart Basket:** Live count, item subtraction/addition, subtotals recalculate on-the-fly.
    *   **Wishlist:** Heart toggle elements sync count across header counters.
    *   **Dashboard Settings:** Active addresses, cards, pause states, and next delivery status dynamically sync in local memory.
2.  **7-Step Customizer Wizard (`customize-box.html`):**
    *   Sets item limits dynamically depending on household selection.
    *   Applies produce categories, counts chosen assets, adjusts quantities, schedules weekdays, and compiles configurations for checkout.
3.  **Responsive Layout:** Fully tested on breakpoints ranging from mobile (`320px`) up to ultra-wide screens, with safe interactive targets (WCAG 2.1 AA contrast levels).
