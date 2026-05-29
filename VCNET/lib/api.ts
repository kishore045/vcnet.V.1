export type BlastPayload = {
  numbers: string[];
  message: string;
  delayMs: number;
  mediaUrl?: string;
};

export async function quickBlast(payload: BlastPayload) {
  const response = await fetch("/api/messages/quick-blast", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Unable to start Quick Blast");
  }

  return response.json();
}
