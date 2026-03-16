import { Component, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AiService, AiChatResponse } from '../../services/ai.service';
import { Product } from '../../models/models';

interface Message {
  text: string;
  isUser: boolean;
  recommendations?: Product[];
}

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './ai-assistant.component.html',
  styleUrl: './ai-assistant.component.scss'
})
export class AiAssistantComponent implements AfterViewChecked {
  @ViewChild('scrollMe') private myScrollContainer!: ElementRef;

  isOpen = false;
  userInput = '';
  messages: Message[] = [
    { text: 'Hello! I am your LuxeAura AI Stylist. How can I help you elevate your style today?', isUser: false }
  ];
  isTyping = false;

  constructor(private aiService: AiService) {}

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    if (!this.userInput.trim()) return;

    const userMessage = this.userInput;
    this.messages.push({ text: userMessage, isUser: true });
    this.userInput = '';
    this.isTyping = true;

    this.aiService.chat(userMessage).subscribe({
      next: (res: AiChatResponse) => {
        this.messages.push({
          text: res.response,
          isUser: false,
          recommendations: res.recommendations
        });
        this.isTyping = false;
      },
      error: () => {
        this.messages.push({ text: 'Sorry, I am having trouble connecting right now. Please try again later.', isUser: false });
        this.isTyping = false;
      }
    });
  }

  scrollToBottom(): void {
    try {
      this.myScrollContainer.nativeElement.scrollTop = this.myScrollContainer.nativeElement.scrollHeight;
    } catch (err) {}
  }
}
