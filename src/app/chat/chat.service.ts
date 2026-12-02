import { Injectable, inject } from '@angular/core';
import { RESUME } from '../data/resume.data';
import { LanguageService } from '../i18n/language.service';
import { CHAT_CONFIG } from './chat.config';
import { buildSystemPrompt } from './chat-prompt';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatCompletionChunk {
  choices?: Array<{
    delta?: {
      content?: string;
    };
  }>;
}

@Injectable({ providedIn: 'root' })
export class ChatService {
  private readonly languageService = inject(LanguageService);

  async *streamReply(messages: ChatMessage[], signal: AbortSignal): AsyncGenerator<string> {
    const response = await fetch(CHAT_CONFIG.endpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CHAT_CONFIG.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: CHAT_CONFIG.model,
        stream: true,
        messages: [
          { role: 'system', content: buildSystemPrompt(RESUME.en, this.languageService.language()) },
          ...messages.slice(-CHAT_CONFIG.maxHistoryMessages)
        ]
      }),
      signal
    });

    if (!response.ok) {
      throw new Error(`Chat request failed (${response.status})`);
    }

    if (!response.body) {
      throw new Error('Chat response did not include a stream');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value, { stream: !done });

      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';

      for (const line of lines) {
        const data = line.trim().replace(/^data:\s*/, '');
        if (!data || data === '[DONE]') {
          continue;
        }

        try {
          const chunk = JSON.parse(data) as ChatCompletionChunk;
          const content = chunk.choices?.[0]?.delta?.content;
          if (content) {
            yield content;
          }
        } catch {
          // Ignore non-JSON SSE control lines emitted by compatible proxies.
        }
      }

      if (done) {
        break;
      }
    }
  }
}
