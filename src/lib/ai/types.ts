import { TuViChart } from "../tuvi/types";

export interface AiChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface AiAssistantRequest {
  chart: TuViChart;
  question: string;
  history?: AiChatTurn[];
}

export interface AiAssistantResponse {
  answer: string;
  provider: string;
  groundedFactsUsed: string[];
}

export interface AIProvider {
  readonly name: string;
  isAvailable(): boolean;
  answer(request: AiAssistantRequest): Promise<AiAssistantResponse>;
}
