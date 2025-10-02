# Universal App with React Native Web

A monorepo demonstrating code sharing between web and mobile platforms using React Native Web, Next.js, and Expo.

## 🚀 Features

- **Universal Components**: Shared UI components that work across web and native platforms
- **Performance Optimized**: Button component with spring animations using React Spring
- **SSR Compatible**: Server-side rendering support for Next.js
- **TypeScript**: Full TypeScript support across all packages
- **Modern Tooling**: Turborepo, PNPM workspaces, and hot reloading

## 📦 Project Structure

```
├── apps/
│   ├── web/           # Next.js web application
│   └── native/        # Expo React Native application
├── packages/
│   ├── ui/            # Shared UI components
│   └── typescript-config/ # Shared TypeScript configurations
```

## 🛠 Getting Started

### Prerequisites

- Node.js 18+
- PNPM (recommended package manager)

### Installation

```bash
# Install dependencies
pnpm install

# Start development servers for all apps
pnpm dev

# Or run specific apps
pnpm --filter web dev      # Web app only
pnpm --filter native dev   # Native app only
```

### Development URLs

- **Web App**: [http://localhost:3000](http://localhost:3000)
- **Native App**: Use Expo CLI or scan QR code with Expo Go

## 🏗 Architecture

### Shared UI Package

The `packages/ui` contains reusable components optimized for both platforms:

- **Button Component**: Features spring animations and responsive design
- **Performance Optimized**: No unnecessary state updates or re-renders
- **Cross-Platform**: Works seamlessly on web and mobile

### Key Technologies

- **React Native Web**: Enables React Native components to run on the web
- **React Spring**: Smooth animations across platforms
- **Styled Components**: CSS-in-JS styling solution
- **Turborepo**: Efficient monorepo management
- **TypeScript**: Type safety across all packages

## 📱 Platform Support

- **Web**: Modern browsers with Next.js
- **iOS**: Native iOS app via Expo
- **Android**: Native Android app via Expo

## 🎯 Performance Features

- **No useState for animations**: Uses React Spring API directly
- **Memoized callbacks**: Prevents unnecessary re-renders
- **SSR compatible**: Proper server-side rendering support
- **Responsive design**: Adapts to different screen sizes

## 🔧 Scripts

```bash
pnpm dev          # Start all development servers
pnpm build        # Build all packages
pnpm type:check   # Type check all packages
pnpm clean        # Clean all build artifacts
pnpm format       # Format code with Prettier
```

## 📖 Learn More

- [React Native Web](https://necolas.github.io/react-native-web/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Expo Documentation](https://docs.expo.dev/)
- [React Spring](https://react-spring.dev/)
- [Turborepo](https://turbo.build/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run type checks and formatting
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
