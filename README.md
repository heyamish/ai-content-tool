# What is AI Content Tool?

A web-based AI content generator built using **Next.js 14**, **React**, **TailwindCSS**, **TypeScript**, and **Clerk** for authentication. It allows users to log in securely and generate content using AI.

---

## Features

- Modern UI with TailwindCSS
- Secure authentication via Clerk
- Built with Next.js 14 and TypeScript
- Designed for easy expansion and future features

---

## Project Structure

ai-content-tool/
├── app/
├── components/
├── utils/
├── public/
├── styles/
├── .env.local
└── ...

## How to Setup?

**Clone the repository**
   git clone https://github.com/heyamish-dev/ai-content-tool.git
   cd ai-content-tool

   npm install

   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key_here
   CLERK_SECRET_KEY=your_secret_key

   npm run dev
   
   **Visit http://localhost:3000**

   
## How to deploy on Vercel?

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
