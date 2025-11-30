# Green Data Dashboard

A modern, full-featured data dashboard built with Next.js 15, React 19, and Tailwind CSS. This application provides comprehensive tools for managing CRM data, reviewing analytics, scheduling tasks, and visualizing business metrics.

## Features

- **CRM Management**: View and manage customer relationships with detailed insights and pipeline tracking
- **Reviews & Analytics**: Analyze review data with visual insights and trends
- **Scheduler**: Create and manage scheduled tasks and events
- **Interactive Charts**: Beautiful data visualizations including bar charts, line charts, gauge charts, and US maps
- **Responsive Design**: Fully responsive UI that works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode**: Built-in dark/light theme toggle with persistent preferences
- **Modern UI Components**: Comprehensive component library built with Radix UI and Tailwind CSS

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) - React framework with App Router
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with animations
- **Component Library**: [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible components
- **Charts**: [Recharts](https://recharts.org/) - Composable charting library
- **Form Handling**: [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) validation
- **Theme Management**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/) - Toast notifications
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── crm/               # CRM module
│   ├── reviews/           # Reviews module with insights
│   ├── scheduler/         # Scheduler module with create page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable React components
│   ├── ui/               # Radix UI component wrappers
│   ├── bar-chart.tsx     # Bar chart component
│   ├── line-chart.tsx    # Line chart component
│   ├── circular-progress.tsx
│   ├── gauge.tsx
│   ├── progress-bar.tsx
│   ├── us-map.tsx
│   └── mode-toggle.tsx   # Dark mode toggle
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── public/               # Static assets
├── styles/               # Global styles
├── components.json       # shadcn/ui configuration
├── next.config.mjs       # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd green-data-dashboard
```

2. Install dependencies:
```bash
pnpm install
```

### Development

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Production Build

Build for production:

```bash
pnpm build
```

Start the production server:

```bash
pnpm start
```

### Linting

Run ESLint:

```bash
pnpm lint
```

## Available Routes

- `/` - Home page/Dashboard
- `/crm` - CRM module home
- `/crm/:id` - CRM detail view
- `/crm/pipeline` - Sales pipeline view
- `/reviews` - Reviews home
- `/reviews/insights` - Review analytics and insights
- `/scheduler` - Scheduler home
- `/scheduler/create` - Create new scheduled task

## Customization

### Colors & Theme

Modify Tailwind CSS configuration in `tailwind.config.ts` to customize colors and theme settings.

### Components

UI components are located in `components/ui/` and are based on Radix UI. Customize component styles in their respective files.

### Adding New Pages

Create new files in the `app/` directory following Next.js App Router conventions. For example:
- `app/newpage/page.tsx` creates a route at `/newpage`
- `app/newpage/layout.tsx` creates a layout for that route

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized with Next.js static and dynamic rendering
- Responsive images with Next.js Image component
- CSS-in-JS with Tailwind CSS for minimal bundle size
- Component lazy loading where appropriate

## Contributing

Contributions are welcome! Please follow the existing code style and component patterns.

## License

This project is private. All rights reserved.

---

**Last Updated**: November 2025
