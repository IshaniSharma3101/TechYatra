import { useState, useEffect } from 'react';
import { contextBuilder } from '../services/contextBuilder';
import { mentorService } from '../services/mentorService';

export const useMentor = (user, onboarding) => {
  const [context, setContext] = useState(null);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'mentor',
      text: "Hi! I'm your AI Career Mentor. I've analyzed your TechYatra profile. How can I help you prepare today?",
      timestamp: new Date(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (user) {
      setContext(contextBuilder.buildContext(user, onboarding));
    }
  }, [user, onboarding]);

  useEffect(() => {
    const loadHistory = async () => {
      if (!user?._id) return;
      const res = await mentorService.getHistory();
      if (res.success && res.messages?.length > 0) {
        setMessages(res.messages);
      }
    };

    loadHistory();
  }, [user?._id]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const response = await mentorService.sendMessage(text, context);

    setIsTyping(false);
    if (response.success && response.reply) {
      setMessages((prev) => [...prev, response.reply]);
    } else if (response.success && response.messages) {
      setMessages(response.messages);
    } else {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'mentor',
          text: "I'm having trouble connecting to my servers right now. Please try again later.",
          timestamp: new Date(),
        },
      ]);
    }
  };

  const clearHistory = async () => {
    const res = await mentorService.clearHistory();
    if (res.success && res.messages) {
      setMessages(res.messages);
    }
  };

  return { context, messages, isTyping, sendMessage, clearHistory };
};
