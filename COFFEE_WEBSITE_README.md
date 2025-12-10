# Aroma - 3D Animated Coffee Website

A visually stunning, premium coffee website featuring 3D animations, scroll-triggered effects, and a beautiful aesthetic design.

## Features

### 3D Animations
- **Hero Section**: Animated 3D coffee cup with steam effects and mouse-tracking
- **Product Cards**: Rotating 3D coffee product bags
- **Story Section**: Floating coffee beans in 3D space
- **Contact Section**: Animated coffee beans with physics-like movement

### Scroll Animations
- Smooth scroll-triggered animations using GSAP and ScrollTrigger
- Parallax background effects
- Counter animations for statistics
- Staggered entrance animations for cards and elements

### Design Elements
- **Premium Color Palette**: Coffee-inspired browns, creams, and golds
- **Typography**: Elegant Playfair Display for headings, clean Poppins for body text
- **Microinteractions**: Hover effects, button ripples, and smooth transitions
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop

### Sections
1. **Hero Section**: Eye-catching 3D coffee cup with animated steam
2. **Products Section**: Three premium coffee products with 3D previews
3. **Story Section**: Company history with animated statistics
4. **Gallery Section**: Image grid with hover effects and feature cards
5. **Contact Section**: Contact form with social media links and 3D elements
6. **Footer**: Complete navigation and company information

## Technical Stack

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **JavaScript (ES6+)**: Modular, clean code organization
- **Three.js**: 3D graphics and animations
- **GSAP**: High-performance scroll animations and transitions

## Performance Optimizations

- **60fps Animations**: All animations optimized for smooth performance
- **Lazy Loading**: Images and resources load on demand
- **Efficient 3D Rendering**: Optimized Three.js scenes with proper cleanup
- **Reduced Motion Support**: Respects user preferences for reduced motion
- **Progressive Enhancement**: Works on devices without WebGL support

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators for all interactive elements
- Reduced motion support for users with vestibular disorders
- Proper color contrast ratios

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## How to Use

1. **Open the website**: Simply open `index.html` in a modern web browser
2. **No build process required**: All dependencies are loaded via CDN
3. **Local development**: Use any local server (e.g., Live Server in VS Code)

### Using a Local Server

```bash
# Python 3
python -m http.server 8000

# PHP
php -S localhost:8000

# Node.js (with http-server)
npx http-server
```

Then open `http://localhost:8000` in your browser.

## Project Structure

```
.
├── index.html              # Main HTML file
├── css/
│   └── style.css          # All styles and animations
├── js/
│   ├── main.js            # Main JavaScript logic and animations
│   └── three-scene.js     # Three.js 3D scene management
```

## Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --color-primary: #3d2414;
    --color-secondary: #6f4e37;
    --color-accent: #d4a574;
    --color-light: #f4f1ea;
    --color-white: #ffffff;
}
```

### Fonts
Change fonts in the HTML `<head>` and CSS variables:
```css
:root {
    --font-primary: 'Playfair Display', serif;
    --font-secondary: 'Poppins', sans-serif;
}
```

### Content
- Edit section content directly in `index.html`
- Modify product information in the Products section
- Update contact details in the Contact section

### Animations
- Adjust animation timings in `js/main.js`
- Modify 3D scenes in `js/three-scene.js`
- Change GSAP animation parameters for different effects

## Performance Tips

1. **Optimize for Production**:
   - Minify CSS and JavaScript files
   - Use CDN versions of libraries (already implemented)
   - Compress any additional images

2. **Mobile Optimization**:
   - 3D animations are disabled on devices with small screens
   - Touch-friendly button sizes and spacing
   - Optimized font sizes and layouts

3. **Loading Speed**:
   - Preload critical fonts
   - Lazy load images and heavy resources
   - Use efficient CSS selectors

## Future Enhancements

- Add shopping cart functionality
- Integrate with a backend API
- Add more product varieties
- Implement user reviews and ratings
- Add blog section for coffee tips and news
- Integrate payment processing
- Add multi-language support

## License

This project is created for demonstration purposes.

## Credits

- **3D Library**: Three.js
- **Animation Library**: GSAP (GreenSock Animation Platform)
- **Fonts**: Google Fonts (Playfair Display, Poppins)
- **Icons**: Custom SVG icons

---

Enjoy your premium coffee website experience! ☕
