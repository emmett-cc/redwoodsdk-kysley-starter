# RedwoodSDK Kysely Starter

A modern, full-stack web application starter template built with RedwoodSDK, featuring passkey authentication, Kysely ORM, and Cloudflare Workers deployment.

 This a a Kysely adaptation of the RedwoodSDK standard starter with minimal styling so it isn't aweful ugly. The css is minimal tailwind v4 classes in `/public/css/document.css`. It includes auto system light/dark mode theming.

## Key Features

- **Passkey Authentication**: Secure, passwordless authentication using WebAuthn
- **Kysely ORM**: Type-safe query builder for SQLite/D1 databases
- **Session Management**: Durable Objects-based session storage
- **Server Components**: React Server Components for optimal performance
- **Cloudflare Workers**: Edge-ready deployment with Wrangler
- **Modern Styling**: Custom CSS utility classes with dark mode support
- **TypeScript**: Full type safety throughout the application

## Project Structure

```
├── src/
│   ├── app/              # Application components and pages
│   │   ├── pages/        # Page components (Home, Protected, Login)
│   │   ├── components/   # Shared UI components
│   │   └── Document.tsx  # Root document template
│   ├── session/          # Session management with Durable Objects
│   ├── db.ts             # Database setup and Kysely integration
│   └── worker.tsx        # Cloudflare Worker entry point
├── migrations/           # Database migrations (SQL and TypeScript)
├── public/               # Static assets and CSS
├── types/                # TypeScript type definitions
└── wrangler.jsonc        # Cloudflare Workers configuration
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [pnpm](https://pnpm.io/) package manager
- [Cloudflare account](https://dash.cloudflare.com/) for deployment

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/redwoodsdk-kysely-starter.git
cd redwoodsdk-kysely-starter

# Install dependencies
pnpm install
```

### Development

```bash
# Start the development server
pnpm run dev
```

Visit `http://localhost:5173/` to see your application running locally.

### Database Setup

This starter uses SQLite with automatic migrations. During development, the database runs in memory.

For production deployment, you'll need to set up a D1 database (see Deployment section).

## Authentication

This starter implements passkey authentication using the WebAuthn standard:

1. Users can register with a username and create a passkey
2. Users can log in using their existing passkey
3. Session management is handled via Durable Objects
4. Protected routes automatically redirect unauthenticated users to login

## Deployment

### Cloudflare Setup

1. Create a Cloudflare account if you don't have one
2. Install Wrangler CLI: `npm install -g wrangler`
3. Login to Wrangler: `wrangler login`

### Database Setup

Create a new D1 database:

```bash
wrangler d1 create my-project-db
```

Update your `wrangler.jsonc` with the database information:

```jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "my-project-db",
      "database_id": "your-database-id"
    }
  ]
}
```

### Environment Variables

Set up your environment variables in `.dev.vars` for development:

```bash
WEBAUTHN_RP_ID=localhost
WEBAUTHN_APP_NAME="My App"
```

For production, set these in your Cloudflare Worker environment variables.

### Deploy to Cloudflare

```bash
pnpm run release
```

## Project Details

### Technologies Used

- [RedwoodSDK](https://docs.rwsdk.com/) - Full-stack React framework for Cloudflare Workers
- [Kysely](https://kysely.dev/) - Type-safe query builder for TypeScript
- [Cloudflare Workers](https://workers.cloudflare.com/) - Edge computing platform
- [Cloudflare D1](https://developers.cloudflare.com/d1/) - Serverless SQL database
- [WebAuthn](https://webauthn.guide/) - Passkey authentication standard
- TypeScript - Type safety for JavaScript

### Database Schema

The starter includes a simple user schema with:

- **User table**: Stores user information (id, username, createdAt)
- **Credential table**: Stores passkey credentials for each user

### Styling

The project uses a custom CSS utility system with:

- Responsive design utilities
- Dark mode support via `prefers-color-scheme`
- Consistent color palette with CSS variables
- Minimal, performant styles with no external dependencies

## Development Workflow

1. **Create a new page**: Add a new component in `src/app/pages/` and register it in `src/worker.tsx`
2. **Add database models**: Update the schema in `types/database.ts` and create a migration
3. **Implement authentication**: Use the session context in your pages via `ctx.user`
4. **Style components**: Use the utility classes from `document.css` or add custom CSS

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Further Reading

- [RedwoodSDK Documentation](https://docs.rwsdk.com/)
- [Kysely Documentation](https://kysely.dev/)
- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [WebAuthn Guide](https://webauthn.guide/)
