# AI Chatbot 🤖

A beautiful, modern AI-powered chatbot built with Next.js 14, TypeScript, and OpenAI.

## Features

✨ **Premium UI Design**
- Glassmorphic interface with animated gradients
- Dark theme with smooth animations
- Responsive layout
- Typing indicators and message animations

🤖 **AI-Powered Conversations**
- Integration with OpenAI GPT-3.5 Turbo
- Context-aware responses
- Error handling and helpful feedback

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**

Create a `.env.local` file in the root directory and add your OpenAI API key:

```env
OPENAI_API_KEY=your-openai-api-key-here
```

3. **Run the development server:**

```bash
npm run dev
```

4. **Open your browser:**

Navigate to [http://localhost:3000](http://localhost:3000) to see the chatbot in action!

## Usage

1. Type your message in the input field at the bottom
2. Press Enter or click the Send button
3. Watch as the AI responds with intelligent, context-aware answers
4. Continue the conversation naturally

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Custom CSS
- **AI:** OpenAI GPT-3.5 Turbo
- **Fonts:** Inter (Google Fonts)

## Project Structure

```
ai-chatbot/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts       # API endpoint for chat
│   ├── globals.css            # Global styles and design system
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main chat interface
├── .env.local                 # Environment variables (create this)
└── package.json
```

## Customization

### Change AI Model

Edit `app/api/chat/route.ts` and modify the model parameter:

```typescript
const completion = await openai.chat.completions.create({
  model: 'gpt-4', // or 'gpt-4-turbo-preview', etc.
  // ...
});
```

### Customize System Prompt

Edit the system message in `app/api/chat/route.ts`:

```typescript
{
  role: 'system',
  content: 'Your custom system prompt here...',
}
```

### Modify Design

All design tokens and animations are in `app/globals.css`. Key variables:

```css
:root {
  --gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --gradient-secondary: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --bg-dark: #0f0f23;
  /* ... */
}
```

## Troubleshooting

**"OpenAI API key not configured"**
- Make sure you created `.env.local` in the root directory
- Verify your API key is correct
- Restart the development server after adding the key

**"API quota exceeded"**
- Check your OpenAI billing settings
- Ensure you have credits available

## License

MIT License - feel free to use this project however you'd like!

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

---

Built with ❤️ using Next.js and OpenAI
