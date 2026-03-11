@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --font-sans: 'Inter', sans-serif;
    --font-arabic: 'IBM Plex Sans Arabic', sans-serif;

    --background: 230 15% 8%;
    --foreground: 220 20% 92%;
    
    --card: 232 18% 11%;
    --card-foreground: 220 20% 92%;
    
    --popover: 232 18% 11%;
    --popover-foreground: 220 20% 92%;
    
    --primary: 252 80% 65%;
    --primary-foreground: 0 0% 100%;
    
    --secondary: 234 15% 16%;
    --secondary-foreground: 220 20% 85%;
    
    --muted: 234 12% 15%;
    --muted-foreground: 225 12% 55%;
    
    --accent: 270 70% 62%;
    --accent-foreground: 0 0% 100%;
    
    --destructive: 0 72% 55%;
    --destructive-foreground: 0 0% 100%;

    --border: 234 12% 18%;
    --input: 234 12% 18%;
    --ring: 252 80% 65%;

    --radius: 0.875rem;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  html[dir="rtl"] {
    direction: rtl;
  }
  html[dir="ltr"] {
    direction: ltr;
  }
  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  body {
    @apply bg-background text-foreground antialiased selection:bg-primary/30 selection:text-primary;
    font-family: var(--font-sans);
    letter-spacing: -0.01em;
  }
  body.lang-ar {
    text-align: right;
    font-family: var(--font-arabic);
    letter-spacing: 0;
  }
  body.lang-en {
    text-align: left;
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-arabic);
    letter-spacing: -0.02em;
  }
  body.lang-en h1,
  body.lang-en h2,
  body.lang-en h3,
  body.lang-en h4,
  body.lang-en h5,
  body.lang-en h6 {
    font-family: var(--font-sans);
    letter-spacing: -0.025em;
  }
  body.lang-ar input,
  body.lang-ar textarea {
    direction: ltr;
    text-align: left;
  }
  body.lang-ar label,
  body.lang-ar .form-label {
    text-align: right;
  }
  body.lang-ar input::placeholder,
  body.lang-ar textarea::placeholder {
    text-align: left;
    direction: ltr;
  }
}

.rtl-page,
.rtl-page * {
  box-sizing: border-box;
}

.rtl-page h1,
.rtl-page h2,
.rtl-page h3,
.rtl-page p,
.rtl-page label,
.rtl-page .section-title,
.rtl-page .section-subtitle,
.rtl-page .card-title,
.rtl-page .form-label {
  direction: rtl;
  text-align: right;
}

.rtl-page input,
.rtl-page textarea,
.rtl-page .ltr-input {
  direction: ltr;
  text-align: left;
}

.rtl-page input::placeholder,
.rtl-page textarea::placeholder {
  direction: ltr;
  text-align: left;
}

.rtl-page > .flex,
.rtl-page > div > .flex:not([dir="ltr"]) {
  direction: rtl;
}

.rtl-page [dir="ltr"],
.rtl-page [dir="ltr"] * {
  direction: ltr;
}

@layer utilities {
  @media (max-width: 768px) {
    .lang-ar .hero-text-align {
      text-align: right !important;
    }
    .lang-en .hero-text-align {
      text-align: left !important;
    }
    .lang-ar .flex-responsive-align {
      align-items: flex-end !important;
    }
    .lang-en .flex-responsive-align {
      align-items: flex-start !important;
    }
  }
  
  .glass-card {
    @apply bg-white/[0.06] backdrop-blur-xl border border-white/[0.08] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.3)];
  }
  
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  ::-webkit-scrollbar-track {
    @apply bg-transparent;
  }
  ::-webkit-scrollbar-thumb {
    @apply bg-white/10 rounded-full hover:bg-white/20 transition-colors;
  }
}

.hero-gradient {
  background: 
    radial-gradient(ellipse 80% 50% at 5% 0%, hsl(252 80% 65% / 0.08) 0%, transparent 50%),
    radial-gradient(ellipse 50% 40% at 95% 100%, hsl(270 70% 62% / 0.06) 0%, transparent 50%);
}

.ambient-glow {
  position: relative;
  overflow: hidden;
}
.ambient-glow::before,
.ambient-glow::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  pointer-events: none;
  z-index: 0;
}
.ambient-glow::before {
  width: 45%;
  height: 65%;
  top: -15%;
  left: -8%;
  background: radial-gradient(circle, hsl(252 80% 55% / 0.12) 0%, transparent 70%);
}
.ambient-glow::after {
  width: 40%;
  height: 55%;
  bottom: -15%;
  right: -8%;
  background: radial-gradient(circle, hsl(270 70% 50% / 0.1) 0%, transparent 70%);
}

.ambient-glow-alt::before {
  left: auto;
  right: -8%;
  top: -20%;
  background: radial-gradient(circle, hsl(270 70% 50% / 0.1) 0%, transparent 70%);
}
.ambient-glow-alt::after {
  right: auto;
  left: -8%;
  bottom: -20%;
  background: radial-gradient(circle, hsl(252 80% 55% / 0.08) 0%, transparent 70%);
}

.ambient-glow-center::before {
  width: 60%;
  height: 60%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle, hsl(258 75% 55% / 0.08) 0%, transparent 70%);
}
.ambient-glow-center::after {
  display: none;
}

@layer components {
  .premium-card {
    @apply bg-card/90 backdrop-blur-sm rounded-2xl border border-white/[0.06] shadow-[0_2px_8px_rgba(0,0,0,0.2),0_8px_32px_-8px_rgba(0,0,0,0.3)] transition-all duration-300;
  }
  .premium-card:hover {
    @apply shadow-[0_4px_12px_rgba(0,0,0,0.25),0_16px_48px_-12px_rgba(0,0,0,0.35)] border-white/[0.1];
  }

  .premium-btn {
    @apply transition-all duration-200 ease-out active:scale-[0.98];
  }
  .premium-btn:hover {
    @apply brightness-110;
  }
}
