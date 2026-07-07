@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500&family=Inter:wght@400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Sora", "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-display: "Sora", "Inter", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  
  --color-brand-orange: #F59E0B;
  --color-brand-orange-dark: #E8720C;
  --color-brand-dark: #1A1A1A;
  --color-brand-cream: #FFF7E8;
  
  --color-func-green: #0F6E56;
}

body {
  font-family: var(--font-sans);
  background-color: #ffffff;
  color: #1A1A1A;
  font-weight: 400;
  overflow-x: hidden;
}

html {
  scroll-behavior: smooth;
}

/* Transitions and simple micro-interactions */
.transition-all-300 {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.glow-card {
  box-shadow: 0 4px 20px -2px rgba(26, 26, 26, 0.05);
}
