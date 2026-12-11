export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  recommendedIds?: string[];
  stylingTips?: string[];
  uploadedImagePreview?: string;
  mode?: 'live' | 'demo';
  notice?: string;
  timestamp: string;
}

export interface StylistRequestPayload {
  message: string;
  scenario?: string;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
  productContext?: string;
  imageBase64?: string;
  imageMimeType?: string;
}

export interface StylistApiResponse {
  mode: 'live' | 'demo';
  notice?: string;
  reply: string;
  recommendedIds: string[];
  stylingTips: string[];
}

export async function askAIStylist(payload: StylistRequestPayload): Promise<StylistApiResponse> {
  const res = await fetch('/api/ai/stylist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || 'AI 珠宝顾问暂时繁忙，请稍后再试。');
  }
  return data as StylistApiResponse;
}

export async function askAIServiceChat(message: string, topic?: string): Promise<{
  mode: 'live' | 'demo';
  notice?: string;
  reply: string;
}> {
  const res = await fetch('/api/ai/service-chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, topic }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || '在线智能客服暂时繁忙，请稍后再试。');
  }
  return data;
}
