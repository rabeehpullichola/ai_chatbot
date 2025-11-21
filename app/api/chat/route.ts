import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

// Force dynamic route to prevent build-time execution
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
    try {
        const { messages } = await req.json();

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json(
                {
                    error: 'OpenAI API key not configured. Please add OPENAI_API_KEY to your .env.local file.',
                    message: 'I\'m not configured properly yet. Please set up the OpenAI API key in .env.local file.'
                },
                { status: 500 }
            );
        }

        // Initialize OpenAI client
        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });

        // Call OpenAI Chat Completions API
        const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'system',
                    content: 'You are a helpful, friendly, and knowledgeable AI assistant. Provide clear, concise, and accurate responses. Be engaging and conversational while maintaining professionalism.',
                },
                ...messages,
            ],
            temperature: 0.7,
            max_tokens: 1000,
        });

        const assistantMessage = completion.choices[0]?.message?.content || 'I apologize, but I could not generate a response.';

        return NextResponse.json({
            message: assistantMessage,
        });
    } catch (error: any) {
        console.error('OpenAI API Error:', error);

        // Handle different types of errors
        if (error?.error?.type === 'insufficient_quota') {
            return NextResponse.json(
                {
                    error: 'API quota exceeded',
                    message: 'The OpenAI API quota has been exceeded. Please check your billing settings.'
                },
                { status: 429 }
            );
        }

        return NextResponse.json(
            {
                error: 'Failed to process request',
                message: 'Sorry, I encountered an error processing your request. Please try again.'
            },
            { status: 500 }
        );
    }
}
