# Alan Yuye - MERN Stack Developer Portfolio

A modern, responsive portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## 🌟 Features

- ✨ Modern dark theme with teal/cyan gradients
- 🎨 Smooth scroll animations with Framer Motion
- 📱 Fully responsive design
- ⚡ Built with Next.js 15 and React 19
- 🎯 TypeScript for type safety
- 💅 Tailwind CSS for styling
- 🚀 Optimized performance

## 🛠️ Tech Stack

- **Framework:** Next.js 15
- **UI Library:** React 19
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Language:** TypeScript
- **Icons:** Lucide React & React Icons

## 📦 Installation

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/alan-portfolio.git
cd alan-portfolio
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository to [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `.next` folder to Netlify

## 📝 Customization

### Update Personal Information

1. **Contact Details:** Update in `components/Contact.tsx`
2. **Social Links:** Update in `components/Hero.tsx` and `components/Contact.tsx`
3. **Projects:** Modify `components/Projects.tsx`
4. **Skills:** Edit `components/Skills.tsx`
5. **Experience:** Update `components/Experience.tsx`
6. **Certifications:** Modify `components/Certifications.tsx`

### Change Theme Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  accent: {
    teal: "#00f5ff",  // Your primary color
    cyan: "#00d9ff",   // Your secondary color
    purple: "#9333ea", // Your accent color
  },
}
```

### Add Your Profile Picture

Replace the placeholder in `components/About.tsx` with your image:
```tsx
<img 
  src="/your-image.jpg" 
  alt="Alan Yuye" 
  className="w-full h-full object-cover rounded-2xl"
/>
```

## 📂 Project Structure

```
alan-portfolio/
├── app/
│   ├── page.tsx          # Main page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── Navbar.tsx        # Navigation bar
│   ├── Hero.tsx          # Hero section
│   ├── About.tsx         # About section
│   ├── Skills.tsx        # Skills section
│   ├── Experience.tsx    # Experience timeline
│   ├── Projects.tsx      # Projects showcase
│   ├── Certifications.tsx # Certifications
│   ├── Contact.tsx       # Contact form
│   └── Footer.tsx        # Footer
├── public/               # Static files
├── tailwind.config.ts    # Tailwind configuration
└── package.json          # Dependencies
```

## 🎨 Sections

1. **Hero** - Introduction with animated background
2. **About** - Personal information and highlights
3. **Skills** - Technical and soft skills with progress bars
4. **Experience** - Work experience and education timeline
5. **Projects** - Featured projects with tech stack
6. **Certifications** - Professional certifications
7. **Contact** - Contact form and information

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Alan Yuye**
- GitHub: [@Alanyuye10](https://github.com/Alanyuye10)
- LinkedIn: [Alan Yuye](https://www.linkedin.com/in/alan-yuye)
- Email: alanyuyealan@gmail.com

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Framer Motion for smooth animations
- Tailwind CSS for utility-first styling

---

Made with ❤️ and Next.js


https://alan-yuye-portfolio.netlify.app/
