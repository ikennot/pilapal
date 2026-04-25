export interface QueueResolverResponse {
  isComplete: boolean;
  urgency: 'Low' | 'Medium' | 'High';
  missingDetails: string[];
  followUpQuestions: string[];
  temporaryAdvice: string;
  bestMove: string;
  reason: string;
  script: string;
  checklist: string[];
  fallbackPlan: string[];
  optionalMessage: string;
}

export async function resolveQueue(situation: string): Promise<QueueResolverResponse> {
  const response = await fetch('http://localhost:3000/queue-resolver/resolve', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ situation }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error?.message || 'Server error. Subukan ulit.');
  }

  return response.json();
}
