
##  Project Setup

### Prerequisites
- Node.js v16+ installed
- npm or yarn

### Installation Steps

```bash
# 1. Clone the repository
git clone https://github.com/annumishra123/aforro.git

# 2. Move into the project folder
cd aforro-dashboard

# 3. Install dependencies
npm install

# 4. Start the development server
npm start
```

The app will open at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

---

##  Project Structure

```
dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar.js       # Navigation sidebar
│   │   └── Sidebar.css
│   ├── pages/
│   │   ├── Dashboard.js     # Part 1: Sales Dashboard UI
│   │   ├── Dashboard.css
│   │   ├── UsersTable.js    # Part 2: API Data Table
│   │   └── UsersTable.css
│   ├── App.js               # Root component with page routing
│   ├── App.css
│   ├── index.js             # React DOM entry point
│   └── index.css            # Global styles & CSS variables
├── package.json
└── README.md
```

---

##  Features Implemented

### Part 1 – Sales Dashboard UI

- **Responsive Sidebar** with navigation links (Dashboard, Users, Sales, Analytics, Settings)
- **Stats Cards** showing Total Revenue, Total Orders, New Customers, and Avg Order Value – each with change indicators (positive/negative)
- **Bar Chart** visualizing monthly revenue using pure CSS (no external chart library)
- **Top Products** panel with name-based progress bars and revenue share percentages
- **Recent Orders Table** with Order ID, Customer avatar, Product, Amount, Status badge (Completed / Processing / Cancelled), and Date
- Dark theme using CSS custom properties (CSS variables) for easy theming

### Part 2 – Users Table (API Integration)

- **Data Source:** `https://jsonplaceholder.typicode.com/users`
- **Columns Displayed:** Name, Email, Company Name, City
- **Search:** Filter by name or email in real time (case-insensitive)
- **Sorting:** Click "Sort: Name" button to toggle between A→Z, Z→A, and unsorted
- **Filter by City:** Dropdown populated dynamically from API data
- **Loading State:** Spinner shown while fetching data
- **Error State:** User-friendly error message with retry option if fetch fails
- **Empty State:** Message shown when filters return no results
- **Clear Filters:** Resets search, sort, and city filter with one click
- **Results Count:** Shows "X of 10 users" so user knows how many are filtered

---

##  Styling Approach

- **Custom CSS** with CSS variables (no framework like Tailwind or Bootstrap used)
- Dark theme by default using `--bg-primary`, `--bg-card`, `--accent-purple`, etc.
- Google Fonts: **Plus Jakarta Sans** (headings) + **DM Sans** (body)
- Smooth hover transitions and fade-in animations for page loads

---

## 🔧 Assumptions & Decisions

1. **No React Router used** – Navigation between Dashboard and Users page is handled via simple `useState` in `App.js`, since the assignment doesn't require URL-based routing. This keeps the setup simple (no extra dependencies)

2. **Fetch API used** – The native `fetch()` is used instead of Axios to keep the dependency count low.

3. **Mock Dashboard Data** – Since the Figma design shows a Sales Dashboard with revenue charts, orders, and product data, this data is hardcoded as realistic mock data (the assignment references the Figma design for UI structure only, not a live API for the dashboard).

4. **Bar Chart** – Built with pure CSS instead of a chart library (Recharts / Chart.js) to avoid heavy dependencies and keep bundle size small.

5. **Pixel-perfect accuracy** – As per the assignment instructions, pixel-perfect accuracy is not mandatory. The layout, sections, and visual hierarchy closely follow the Figma design structure.

6. **Functional Components Only** – All components are written as React functional components with hooks (useState, useEffect, useMemo), as required.

---

##  Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-scripts": "5.0.1"
}
```

No third-party UI or chart libraries are used.

---

##  API Used

**JSONPlaceholder Users API**
```
GET https://jsonplaceholder.typicode.com/users
```

Returns 10 users with fields: `name`, `email`, `address.city`, `company.name`

---

##  Pages

| Page | Route / Nav |
|------|-------------|
| Sales Dashboard | Click "Dashboard" in sidebar |
| Users Table | Click "Users" in sidebar |

---

# aforro
# aforro
