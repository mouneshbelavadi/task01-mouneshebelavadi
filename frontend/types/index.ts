export interface ClientProfile {
  type: "leisure" | "business" | "uhnw";
  lifetime_value?: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface ProposalRequest {
  raw_notes: string;
  travel_type: string;
  budget_tier: string;
}

export interface ProposalResponse {
  proposal: {
    executive_summary: string;
    destination_highlights: string;
    accommodation: string;
    experiences: string;
    logistics: string;
    investment_range: {
      comfort: string;
      luxury: string;
      ultra: string;
    };
    why_advisor: string;
  };
}

export interface SecurityResponse {
  safe: boolean;
  threat_type: string | null;
  confidence: number;
}
