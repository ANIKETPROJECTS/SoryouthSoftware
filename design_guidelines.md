# Solar EPC CRM Design Guidelines for Soryouth Renewable Energy Pvt Ltd

## Design Approach: Enterprise Design System with Solar Energy Brand Identity

**Selected Approach:** Material Design principles adapted for enterprise CRM with custom solar energy theming
**Rationale:** Information-dense, utility-focused application requiring consistency, scalability, and professional data visualization capabilities

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary Green: `142 76% 36%` (Deep solar green for main actions, sidebar)
- Secondary Green: `142 60% 45%` (Interactive elements, hover states)
- Success Green: `142 71% 45%` (Positive indicators, completed tasks)
- Background: `0 0% 98%` (Main canvas)
- Surface: `0 0% 100%` (Cards, modals, panels)
- Border: `142 20% 90%` (Subtle divisions)

**Dark Mode:**
- Primary Green: `142 65% 55%` (Brighter for contrast)
- Background: `142 15% 12%` (Dark green-tinted base)
- Surface: `142 12% 16%` (Elevated elements)
- Border: `142 20% 25%` (Visible divisions)

**Functional Colors:**
- Warning/Pending: `38 92% 50%` (Amber for alerts)
- Error/Urgent: `0 72% 51%` (Red for critical items)
- Info/Revenue: `142 45% 60%` (Light green for metrics)
- Neutral Text: `142 10% 20%` (Primary text in light mode)
- Muted Text: `142 5% 45%` (Secondary information)

**Indian Business Context:**
- Use ₹ symbol prominently in all financial displays
- Revenue cards use green gradient backgrounds
- Status indicators follow Indian business conventions (Green=Active, Amber=Pending, Red=Urgent)

### B. Typography

**Font System:**
```
Primary: 'Inter' (Clean, professional, excellent for data)
Monospace: 'JetBrains Mono' (For IDs, codes, numbers)
```

**Hierarchy:**
- Page Titles: 2xl font-bold tracking-tight (Dashboard headers)
- Section Headers: xl font-semibold (Module titles)
- Card Titles: lg font-medium (Analytics cards)
- Data Labels: sm font-medium uppercase tracking-wide text-muted-foreground
- Body Text: base font-normal (Form labels, descriptions)
- Table Headers: sm font-semibold uppercase tracking-wider
- Table Data: sm font-normal (Regular cells)
- Metrics/Numbers: 3xl font-bold tabular-nums (Revenue, KPIs)
- Currency: 2xl font-bold text-green-600 tabular-nums (₹ amounts)

### C. Layout System

**Spacing Primitives:** Tailwind units of 2, 3, 4, 6, 8, 12, 16, 20
- Component padding: p-4 to p-6
- Card spacing: p-6 for desktop, p-4 for mobile
- Section gaps: space-y-6 or gap-6 for grids
- Form field spacing: space-y-4
- Modal padding: p-8 for desktop, p-6 for mobile

**Grid System:**
- Dashboard Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6
- Analytics Charts: grid-cols-1 lg:grid-cols-2 gap-8
- Data Tables: Full width with horizontal scroll on mobile
- Forms: grid-cols-1 md:grid-cols-2 gap-4 (Two-column layouts)
- Kanban Columns: Auto-fit cards with min-width-80

**Layout Structure:**
- Sidebar: Fixed 64 width (collapsed: 16) with company logo and module icons
- Main Content: ml-64 with max-w-7xl container, py-8 px-6
- Top Navigation Bar: h-16 with breadcrumbs, search, notifications, user profile
- Content Area: Responsive with proper overflow handling

### D. Component Library

**Navigation Components:**
- Sidebar Navigation: Fixed left panel with green gradient background, white icons, hover state with lighter green
- Top Bar: White surface with shadow-sm, right-aligned utilities (search, notifications bell with badge, user avatar dropdown)
- Breadcrumbs: text-sm with green separator chevrons
- Tab Navigation: Underline style with green active indicator

**Data Display:**
- Analytics Cards: White surface, rounded-xl, shadow-md, hover:shadow-lg transition, green accent border-t-4
- Data Tables: Striped rows (gray-50 alternate), sticky headers, sortable columns with arrow indicators, row hover highlighting
- Kanban Cards: White surface, rounded-lg, draggable cursor, project name bold, assigned engineer with avatar, progress bar (green fill)
- List Items: border-b dividers, flex layout with left icon/avatar, main content, right actions

**Forms & Inputs:**
- Text Inputs: border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-lg px-4 py-2.5
- Select Dropdowns: Custom styled with green check for selected, search capability for long lists
- Date Pickers: Calendar popup with green highlight for selected dates
- File Upload: Dashed border dropzone, green upload icon, file preview thumbnails
- Radio/Checkbox: Custom green indicators with smooth transitions

**Action Components:**
- Primary Buttons: bg-green-600 hover:bg-green-700 text-white rounded-lg px-6 py-2.5 font-medium shadow-sm
- Secondary Buttons: border-2 border-green-600 text-green-600 hover:bg-green-50 rounded-lg
- Icon Buttons: p-2 rounded-lg hover:bg-gray-100 (trash, edit, view actions)
- Floating Action Button: Fixed bottom-right, bg-green-600, rounded-full, shadow-lg (Add new items)

**Feedback Elements:**
- Modals: Centered overlay, max-w-2xl, rounded-2xl, backdrop-blur background, slide-up animation
- Toast Notifications: Top-right position, green for success, red for errors, auto-dismiss 5s
- Loading States: Skeleton screens with shimmer effect in gray-200, green progress bars
- Empty States: Centered icon (gray-300), descriptive text, "Add New" CTA button

**Charts & Visualizations:**
- Use Recharts library with green color scheme
- Line Charts: Smooth curves, green gradient fill, tooltips on hover
- Bar Charts: Rounded corners, green bars with darker green on hover
- Pie/Donut Charts: Green spectrum (light to dark), labels outside
- Progress Bars: Rounded-full, h-2, green fill with percentage text

### E. Module-Specific Patterns

**Dashboard:**
- Hero metrics row: 4 cards showing Total Leads, Active Projects, AMC Revenue, Monthly Sales
- Chart section: 2-column grid with lead funnel and sales performance graphs
- Regional map: Interactive India map with installation pins
- Quick actions panel: Recently accessed items, pending tasks

**Lead Management:**
- Filter bar: Horizontal pills for stages (New/Proposal/Negotiation/Won/Lost), search input, date range picker
- Lead cards/table: Avatar, name, company, contact (with copy icon), assigned sales engineer, stage badge, expected value in ₹
- Detail view: Left panel (contact info), right panel (activity timeline with timestamp dots)

**Project Pipeline:**
- Kanban board: Horizontal scroll, columns for each stage, drag-drop enabled
- Project card: Green top border (darker for urgent), client name bold, kW size, engineer avatar, Gantt-style progress bar
- Add project modal: Multi-step form with breadcrumb progress indicator

**AMC & Tickets:**
- Ticket table: Priority column with color-coded badges (High=Red, Medium=Amber, Low=Green)
- Status workflow: Visual stepper showing Create → Assign → In Progress → Resolved
- Analytics cards: Avg resolution time, tickets by category (pie chart), renewal calendar

**User Management:**
- Role badges: Color-coded pills (Admin=Purple, Sales=Blue, Engineer=Green, Support=Orange)
- User table: Avatar, name, role badge, email, status toggle (active/inactive)
- Permission matrix: Checkbox grid for role-based access control

### F. Responsiveness

**Breakpoints:**
- Mobile: Base (320px+) - Stack cards, collapsible sidebar to hamburger menu
- Tablet: md (768px+) - 2-column grids, expanded sidebar with icons only
- Desktop: lg (1024px+) - Full layouts, 4-column grids, expanded sidebar with text
- Large: xl (1280px+) - Max container width, optimal spacing

**Mobile Optimizations:**
- Bottom navigation bar for key modules (Dashboard, Leads, Projects, Tickets)
- Swipeable Kanban cards
- Collapsible filter sections
- Sticky "Add" FAB button
- Touch-friendly 44px minimum tap targets

### G. Indian Business Context

**Localization:**
- Currency format: ₹2,50,000 (Indian numbering with commas)
- Date format: DD/MM/YYYY
- Phone numbers: +91 98765 43210 format with copy-to-WhatsApp icon
- Indian city names in dropdowns: Mumbai, Pune, Bangalore, Delhi, Nashik, Nagpur
- Time display: 12-hour format with AM/PM

**Content Patterns:**
- Greeting header: "Good Morning, Sairaj!" with time-based salutation
- Dummy names: Rohit Patil, Sneha Iyer, Ananya Joshi, Vikram Deshmukh
- Project naming: "Solar Rooftop 100kW - Pune Industrial Estate"
- Regional analysis: State-wise installation charts (Maharashtra, Karnataka, Gujarat)

### H. Animations

**Subtle Micro-interactions Only:**
- Hover scale on cards: scale-102 transition-transform
- Button press: scale-98 active state
- Modal entry: Fade-in with slide-up (200ms ease-out)
- Tab switching: Slide transition (150ms)
- Loading spinners: Rotate animation for refresh actions
- Success feedback: Checkmark scale-in animation

**Avoid:**
- Page transition animations
- Excessive scroll-triggered effects
- Distracting hero animations
- Auto-playing carousels

---

## Design Deliverables Summary

This enterprise CRM employs a professional Material Design foundation with custom solar energy branding (green/white palette), optimized for Indian business operations. The design prioritizes data clarity, efficient workflows, and scalability across 15+ interconnected modules. Every component supports the core mission: streamlining solar EPC project management from lead capture to AMC renewals, with rich analytics and role-based access controls.