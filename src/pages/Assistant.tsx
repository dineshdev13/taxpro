import { useState } from "react";
import { Chat } from "../components/Chat";
import { sendMessage } from "../services/ai";
import type { ChatMessage } from "../types";
// Simple ID generator if UUID not available
const generateId = () => Math.random().toString(36).substr(2, 9);

export default function Assistant() {
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: "welcome",
            role: "assistant",
            content: "Hello! I am your TaxSavings Pro assistant. How can I help you today?",
            timestamp: new Date().toISOString(),
        },
    ]);
    const [isLoading, setIsLoading] = useState(false);

    const handleSendMessage = async (text: string) => {
        const userMsg: ChatMessage = {
            id: generateId(),
            role: "user",
            content: text,
            timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setIsLoading(true);

        try {
            // Pass the *new* list of messages including the user's latest one
            const newMessages = [...messages, userMsg];
            const responseText = await sendMessage(newMessages);

            const assistantMsg: ChatMessage = {
                id: generateId(),
                role: "assistant",
                content: responseText,
                timestamp: new Date().toISOString(),
            };

            setMessages((prev) => [...prev, assistantMsg]);
        } catch (error) {
            const errorMsg: ChatMessage = {
                id: generateId(),
                role: "assistant",
                content: "Sorry, I encountered an error. Please try again.",
                timestamp: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    const prompts = [
        "How can I save more tax this year?",
        "Explain 80C options",
        "How to reduce capital gains tax?",
        "What documents do I need for filing?",
    ];

    return (
        <div className="max-w-4xl mx-auto h-full">
            {/* Use h-full to allow Chat component to control height within AppShell if needed, 
           but based on AppShell it has flex layout. 
           We'll just rely on Chat component's fixed height calc. 
       */}
            <h2 className="text-2xl font-bold text-slate-900 mb-6">AI Tax Assistant</h2>
            <Chat
                messages={messages}
                onSendMessage={handleSendMessage}
                isLoading={isLoading}
                suggestedPrompts={prompts}
            />
        </div>
    );
}
