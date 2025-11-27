# Hero Image Setup

The landing page has been updated to support a hero background image. To add your aviation sunset image:

## Steps:

1. **Save your aviation image** as `hero-aviation.jpg` in the `/public` directory:
   ```
   /mnt/c/Users/mphil/Aves-Foundation/public/hero-aviation.jpg
   ```

2. **Image Requirements:**
   - Format: JPG or PNG
   - Recommended size: 1920x1080px or larger
   - Should be optimized for web (under 500KB ideal)

3. **The page will automatically use it** once the file is in place. The image will:
   - Display as the hero section background
   - Have a dark gradient overlay for text readability
   - Include floating plane animations on top
   - Support parallax effect on desktop browsers

## Features Added:

### Landing Page (`app/page.tsx`)
- ✅ Hero section configured to display your image
- ✅ Dark overlay gradient for text readability
- ✅ Floating plane animations with opacity effects
- ✅ Responsive design for all screen sizes

### Courses Page (`app/courses/page.tsx`)
- ✅ Category-specific animations for each course type:
  - **Fundamentals**: Floating/pulsing animation
  - **Aircraft Systems**: Rotating animation
  - **Air Traffic Control**: Radar pulse effect
  - **Safety**: Blue glow alert animation
  - **Pilot Training**: Upward flight motion
  - **Maintenance**: Rocking/swinging animation

- ✅ Category-specific icons on course cards
- ✅ Smooth hover effects with elevation
- ✅ GPU-accelerated animations for performance

### CSS Animations (`app/globals.css`)
- ✅ All keyframe animations defined
- ✅ Performance-optimized with will-change properties
- ✅ Reduced motion support for accessibility
- ✅ Hero plane animation setup

## Testing:

Run the dev server and visit:
- Homepage: `http://localhost:3000` - See hero image with plane animations
- Courses: `http://localhost:3000/courses` - See category-specific course card animations

The animations will automatically work with Framer Motion on the page.
