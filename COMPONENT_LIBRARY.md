# Component Library Documentation
## Modern/Minimal Design System

This document describes all reusable components created as part of the modern UI redesign.

## Design System
**File:** `src/styles/DesignSystem.css`

Contains all design tokens:
- **Colors:** Primary, secondary, semantic colors (success/error/warning/info), grays
- **Typography:** 8 font sizes, weights, line heights
- **Spacing:** 14-level scale (4px-80px)
- **Shadows:** Sm to 2xl with appropriate depths
- **Transitions:** Fast/base/slow animations
- **Z-Index Scale:** For stacking context management
- **Theater Seat Colors:** Custom palette for booking system

## Layout Components

### Header Component
**Files:** `src/Components/Layout/Header.jsx`, `Header.css`
- Sticky navigation header
- Logo with gradient effect
- Responsive nav links with active state
- User menu with logout button
- Mobile hamburger menu

**Props:** None (uses Redux for user state)

### Footer Component
**Files:** `src/Components/Layout/Footer.jsx`, `Footer.css`
- Multi-column layout (4 sections)
- Social media links
- Quick links, support, and legal sections
- Responsive grid
- Current year auto-update

**Props:** None

### Layout Wrapper
**Files:** `src/Components/Layout/Layout.jsx`, `Layout.css`
- Container for Header, main content, Footer
- Ensures consistent spacing across pages
- Responsive padding

**Props:**
- `children` - Page content

## Common Components

### MovieCard Component
**Files:** `src/Components/Common/MovieCard.jsx`, `MovieCard.css`
- Displays individual movie with poster
- Shows genre, language, rating, release date
- Hover overlay with "Book Now" button
- 150% aspect ratio for movie posters
- Rating color-coded (excellent/good/average/poor)

**Props:**
- `movieId` - Movie ID
- `title` - Movie title
- `genre` - Genre(s)
- `rating` - Numeric rating (0-10)
- `posterUrl` - Poster image URL
- `releaseDate` - Release date
- `language` - Movie language
- `onClick` - Click handler callback

### MovieGrid Component
**Files:** `src/Components/Common/MovieGrid.jsx`, `MovieGrid.css`
- Grid layout for displaying multiple movies
- Responsive columns (1-4 based on breakpoint)
- Loading skeleton state
- Empty state with message
- Error state with error message

**Props:**
- `movies` - Array of movie objects
- `loading` - Loading state boolean
- `error` - Error message string
- `columns` - Number of columns (1-4)
- `onMovieClick` - Click handler for each movie

**Example:**
```jsx
<MovieGrid 
  movies={movies} 
  loading={isLoading}
  columns={4}
  onMovieClick={(movie) => navigate(`/movie/${movie._id}`)}
/>
```

### Modal Component
**Files:** `src/Components/Common/Modal.jsx`, `Modal.css`
- Centered modal dialog
- Backdrop with click-to-close
- Escape key support
- Title and close button
- Multiple size variants (sm/md/lg/xl)
- Scrollable content

**Props:**
- `isOpen` - Open/close state
- `onClose` - Close handler
- `title` - Modal title
- `children` - Modal content
- `size` - Modal size (sm/md/lg/xl, default: md)
- `closeButton` - Show close button (default: true)

**Example:**
```jsx
<Modal 
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  title="Confirm Booking"
  size="md"
>
  <p>Are you sure you want to book these tickets?</p>
</Modal>
```

### LoadingSpinner Component
**Files:** `src/Components/Common/LoadingSpinner.jsx`, `LoadingSpinner.css`
- Animated loading spinner
- Multiple sizes (sm/md/lg)
- Color variants (primary/secondary/success/error/warning/info)
- Optional text
- Full-page variant

**Props:**
- `size` - Size variant (sm/md/lg, default: md)
- `color` - Color variant (primary/secondary/success/error/warning/info)
- `fullPage` - Full page overlay (default: false)
- `text` - Status text (default: "Loading...")

**Example:**
```jsx
{isLoading && <LoadingSpinner text="Loading movies..." />}
```

### Alert Component
**Files:** `src/Components/Common/Alert.jsx`, `Alert.css`
- Dismissible alert messages
- Auto-close support
- Type variants (success/error/warning/info)
- Icon and title support
- Smooth animations

**Props:**
- `type` - Alert type (success/error/warning/info)
- `title` - Optional alert title
- `message` - Alert message
- `onClose` - Close handler
- `autoClose` - Auto-close (default: true)
- `autoCloseDelay` - Auto-close delay in ms (default: 5000)
- `dismissible` - Show close button (default: true)

**Example:**
```jsx
<Alert 
  type="success"
  title="Booking Confirmed"
  message="Your tickets have been booked successfully."
  onClose={() => navigate('/')}
/>
```

### Pagination Component
**Files:** `src/Components/Common/Pagination.jsx`, `Pagination.css`
- Page number navigation
- Previous/Next buttons
- Smart ellipsis for large page counts
- Accessible ARIA labels
- Responsive layout

**Props:**
- `currentPage` - Current page (default: 1)
- `totalPages` - Total pages available
- `onPageChange` - Page change handler
- `maxVisiblePages` - Max visible page numbers (default: 5)

**Example:**
```jsx
<Pagination 
  currentPage={page}
  totalPages={totalPages}
  onPageChange={(newPage) => setPage(newPage)}
/>
```

### Rating Component
**Files:** `src/Components/Common/Rating.jsx`, `Rating.css`
- Star rating display/input
- Read-only or interactive modes
- Multiple sizes (sm/md/lg)
- Hover preview
- Label display

**Props:**
- `value` - Current rating (0-5)
- `total` - Total stars (default: 5)
- `readonly` - Read-only mode (default: true)
- `size` - Size variant (sm/md/lg)
- `onRate` - Rating change handler
- `showLabel` - Show rating label (default: true)

**Example:**
```jsx
<Rating 
  value={4.5}
  readonly={true}
  size="md"
/>
```

## Updated Components

### SeatLayout Component
**Files:** `src/Components/UserPanel/SeatLayout.jsx`, `SeatLayout.css`
- Modern light design system
- Theater seat grid with row labels
- Color-coded seat categories
- Real-time price calculation
- Sticky selection panel
- Fully responsive (1024px, 768px, 480px)

### PaymentForm Component
**Files:** `src/Components/UserPanel/PaymentForm.jsx`, `PaymentForm.css`
- Clean form design
- Input fields with focus states
- Booking summary display
- Razorpay integration
- Error/success messaging

## Import Pattern

All common components can be imported from the index file:

```jsx
import { 
  MovieCard, 
  MovieGrid, 
  Modal, 
  LoadingSpinner, 
  Alert, 
  Pagination, 
  Rating 
} from './Components/Common';
```

## Color Scheme

**Primary:** #6366f1 (Indigo)
**Secondary:** #ec4899 (Pink)
**Success:** #10b981 (Green)
**Error:** #ef4444 (Red)
**Warning:** #f59e0b (Amber)
**Info:** #3b82f6 (Blue)

**Light Backgrounds:**
- Primary BG: #f0f4ff
- Secondary BG: #f9fafb
- Neutral BG: #f3f4f6

## Responsive Breakpoints

- **Large:** 1440px+
- **Desktop:** 1024px - 1440px
- **Tablet:** 768px - 1024px
- **Mobile:** 480px - 768px
- **Small Mobile:** < 480px

## Accessibility Features

- ARIA labels on all interactive elements
- Keyboard navigation support (Modal escape key, buttons focus)
- Color contrast ratios meet WCAG AA standards
- Semantic HTML structure
- Focus-visible outlines
- Alt text on images

## Animation Details

- **Fast:** 150ms ease-in-out
- **Base:** 200ms ease-in-out
- **Slow:** 300ms ease-in-out
- Smooth transitions on hover/focus
- Subtle shadow depth changes
- No jarring animations

## Next Steps

1. Update HomeUser page with MovieGrid component
2. Create MovieDetails page layout
3. Update BookingHistory with responsive table
4. Create AdminPanel dashboard with charts
5. Add accessibility testing
6. Implement dark mode toggle
7. Add loading state animations
8. Create form validation feedback
