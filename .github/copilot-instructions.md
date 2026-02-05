# Portfolio Website - AI Coding Guidelines

## Project Overview
This is a single-page portfolio website built with vanilla HTML, CSS, and JavaScript. It showcases personal information, skills, projects, and contact details with modern animations and responsive design.

## Architecture
- **Single-page application** with smooth scrolling navigation between sections (home, about, services, projects, experience, contact)
- **Component structure**: Each section is a semantic HTML `<section>` with unique IDs for navigation
- **Styling approach**: CSS custom properties for consistent theming, neon color scheme with dark background

## Key Patterns & Conventions

### Styling
- Use CSS variables defined in `:root` for colors (`--text-color`, `--hover-color`, `--big-color`, etc.)
- Neon glow effects achieved with multiple `box-shadow` layers and `text-shadow`
- Responsive design with flexbox and grid layouts, using media queries for breakpoints: ≤480px (small mobile), 481-768px (mobile), 769-1024px (tablet), ≥1025px (desktop)
- Custom scrollbar styling for webkit browsers

### Animations
- **AOS (Animate On Scroll)**: Apply `data-aos` attributes to elements for scroll-triggered animations (e.g., `data-aos="fade-up"`)
- **Vanilla JS animations**: 
  - Word cycling in hero section with letter-by-letter transitions
  - Progress bars animate on page load based on class names (`.html`, `.js`, `.react`, `.uiux`)
  - Timeline items reveal on scroll with `show` class
  - Card stagger animations with setTimeout delays

### JavaScript Functionality
- **Form handling**: Contact form with client-side validation (name, email, subject, message), displays success/error messages without actual email sending
- **Navigation**: Sticky header on scroll (>50px), mobile hamburger menu toggle with class switching
- **Interactive elements**: Service cards highlight on hover (add 'active' class), project cards fade in sequentially with setTimeout delays
- **Animations**: Word cycling in hero with letter-by-letter transitions using setInterval/setTimeout, progress bars animate on load based on class names, timeline items reveal on scroll with 'show' class, footer icons stagger in with translateY
- **Event listeners**: Use addEventListener for scroll, load, DOMContentLoaded, and click events

### Assets
- Images stored in `image/` directory with UUID filenames
- External dependencies loaded via CDN: Font Awesome icons, AOS library, EmailJS

## Development Workflow
- **No build process**: Edit files directly and open `index.html` in browser to preview
- **Live reload**: Refresh browser manually after changes
- **Testing**: Manually test animations, form submission, and responsiveness across devices

## Code Examples

### Adding a new section
```html
<section id="new-section">
  <h1 class="section-title" data-aos="zoom-in">New Section</h1>
  <!-- content -->
</section>
```

### Applying neon styling
```css
.neon-element {
  color: var(--hover-color);
  text-shadow: var(--font-neon-text-shadow);
}
```

### Adding scroll animation
```javascript
window.addEventListener('scroll', function() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  // animation logic
});
```

### Adding form validation
```javascript
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  if (!name) {
    // show error
  } else {
    // success
  }
});
```

## Common Tasks
- **Add new project**: Duplicate a `.card` div in projects section, update content and tags
- **Modify colors**: Update CSS variables in `:root` to change theme
- **Add animation**: Add `data-aos` attribute to HTML element, or implement custom JS animation
- **Update contact info**: Edit text in home section and contact section</content>
<parameter name="filePath">c:\js work\protfolio 1\.github\copilot-instructions.md