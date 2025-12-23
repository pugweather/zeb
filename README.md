# Zebiven Dark Ambient Website 🎵

A complete redesign and clone of [zebiven.com](https://zebiven.com) with a **dark, gloomy, atmospheric aesthetic** perfect for anxiety-inducing ambient music. Features modern animations, glassmorphism effects, and a fully immersive experience.

## ✨ Key Features

### 🎨 Dark Ambient Aesthetic
- **Gloomy Color Palette**: Deep blues, blacks, and cyan accents (#0a0e17, #1e3a5f, #2dd4bf)
- **Atmospheric Background**: Animated gradient overlays with radial glows
- **Floating Particles**: 50 animated particles creating depth and atmosphere
- **Glassmorphism Cards**: Frosted glass effect with backdrop blur and glowing borders
- **Gradient Borders**: Animated color-shifting borders on featured content

### 🎬 Advanced Animations
- **Smooth Fade-ins**: Intersection Observer-based animations as you scroll
- **Hover Effects**: Cards lift and glow on hover with transform and shadow transitions
- **Pulsing Elements**: Glowing text and icons with breathing animation
- **Parallax Scrolling**: Background elements move at different speeds
- **Loading States**: Shimmer effects and spinner animations
- **Page Transitions**: Smooth opacity transitions between pages

### 📱 Fully Responsive
- Mobile-first design approach
- Collapsible mobile navigation with smooth transitions
- Optimized layouts for tablet and desktop
- Touch-friendly interactive elements

### 🔗 All Original Links Preserved
Every link points to the original zebiven.com pages:
- Navigation menu (8 pages)
- Product links (Anxiety Vol 1, 2, 3)
- Blog articles (mixing tutorials)
- Social media (Spotify, YouTube, etc.)
- Legal pages (Privacy, Terms, etc.)

## 📂 Project Structure

```
windsurf-project/
├── home.html              # Homepage with hero and all sections
├── releases.html          # Discography and album grid
├── playlists.html         # Curated playlists + submission form
├── kits-packs.html        # Loop kits showcase
├── beats.html             # Beat licensing with audio players
├── blog.html              # Articles and production tips
├── about.html             # Artist bio and philosophy
├── contact.html           # Contact form + FAQ
├── enhanced-styles.css    # Advanced CSS with animations
├── enhanced-script.js     # JavaScript for interactivity
├── index.html             # Original simple version (legacy)
├── styles.css             # Original styles (legacy)
├── script.js              # Original script (legacy)
└── README.md              # This file
```

## 🎯 Pages Overview

### 1. **Home** (`home.html`)
- Massive animated hero with "ANXIETY" title
- Anxiety loop kits showcase (Vol 1-3)
- Featured Spotify releases
- Submit track CTA
- YouTube videos section
- Production blog previews

### 2. **Releases** (`releases.html`)
- Streaming platform links
- Spotify embed placeholder
- Album grid with play buttons
- Gradient album art placeholders
- Release metadata (year, type)

### 3. **Playlists** (`playlists.html`)
- 3 curated playlist cards
- Track submission form
- Genre selector
- Playlist statistics
- Spotify integration placeholders

### 4. **Kits & Packs** (`kits-packs.html`)
- Filter by genre/type
- Enhanced kit cards with stats
- Loop count, BPM, format info
- Gradient borders on featured kits
- Free download CTAs

### 5. **Beats** (`beats.html`)
- BeatStars embed placeholder
- Beat cards with audio visualizers
- Play/pause functionality
- Genre tags and BPM info
- Licensing buttons

### 6. **Blog** (`blog.html`)
- Featured article spotlight
- Category filters
- Article grid with thumbnails
- Newsletter signup
- Blog metadata (date, category)

### 7. **About** (`about.html`)
- Artist bio and story
- Creative philosophy cards
- Production stats
- DAW & hardware lists
- Social media links

### 8. **Contact** (`contact.html`)
- Contact method cards (Email, Discord, IG)
- Full contact form with validation
- Subject dropdown
- FAQ accordion
- Social links

## 🛠️ Technologies Used

- **HTML5**: Semantic, accessible markup
- **TailwindCSS**: Utility-first styling via CDN
- **Custom CSS**: Advanced animations and effects
- **Vanilla JavaScript**: No dependencies, pure JS
- **Font Awesome 6**: Icon library
- **Google Fonts**: Inter font family

## 🎨 Design Elements

### Color Palette
```css
--primary-dark: #0a0e17    /* Deep black background */
--secondary-dark: #151922  /* Card backgrounds */
--accent-blue: #1e3a5f     /* Gloomy blue accent */
--accent-cyan: #2dd4bf     /* Glowing cyan */
--accent-purple: #6366f1   /* Atmospheric purple */
--text-glow: #2dd4bf       /* Glowing text color */
```

### Animation Types
- **Fade In**: Elements appear smoothly on scroll
- **Pulse**: Breathing glow effect on text/icons
- **Float**: Particles drift upward infinitely
- **Shimmer**: Light sweep across surfaces
- **Rotate**: Gradient border rotation
- **Scale**: Hover growth transforms

### UI Components
- Glassmorphism cards
- Gradient animated borders
- Neon glow effects
- Floating particles background
- Audio visualizer bars
- Animated embed placeholders

## 🚀 How to Use

1. **Open any HTML file** in a modern web browser
2. **Navigate** using the header menu
3. **No build process** required - everything runs client-side
4. **Best viewed** in Chrome, Firefox, or Edge

**Recommended**: Start with `home.html` for the full experience

## 🎭 Embed Placeholders

All third-party embeds replaced with styled, animated placeholders:

- **Spotify**: Green-glowing music player with icon
- **YouTube**: Red-themed video player
- **BeatStars**: Purple music player for beats
- **TikTok**: Animated social video placeholder

## ⚡ Performance Features

- Intersection Observer for efficient animations
- Lazy loading setup for images
- CSS animations (GPU accelerated)
- Minimal dependencies (only CDN links)
- Optimized particle count
- Debounced scroll events

## 🎓 Customization Guide

### Change Colors
Edit CSS variables in `enhanced-styles.css`:
```css
:root {
    --accent-cyan: #YOUR_COLOR;
    --glow-blue: rgba(YOUR_COLOR, 0.3);
}
```

### Modify Animations
Adjust animation durations in `enhanced-styles.css`:
```css
@keyframes pulse {
    /* Modify timing and glow intensity */
}
```

### Add New Pages
1. Copy existing page structure
2. Update navigation links in header
3. Add footer from any existing page
4. Include `enhanced-styles.css` and `enhanced-script.js`

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE11 not supported

## 📄 Credits

**Original Website**: [zebiven.com](https://zebiven.com)  
**Clone Purpose**: Educational demonstration of dark ambient web design  
**Design Style**: Anxiety-inducing, gloomy, atmospheric aesthetic  
**All Content**: Belongs to Zebiven

## 🔮 Future Enhancements (Optional)

- Add actual audio player integration
- Connect to Spotify/YouTube APIs
- Implement CMS for blog posts
- Add real-time form submission
- Integrate BeatStars player
- Add sound effects on interactions

---

**Made with 🖤 for dark ambient music lovers**
