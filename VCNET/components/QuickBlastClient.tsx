"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Send, Trash2, Upload } from "lucide-react";

type QueueItem = {
  id: string;
  phone: string;
  status: "queued" | "sending" | "delivered" | "failed";
  attempts: number;
};

function parseNumbers(value: string) {
  return value
    .split(/[\s,;\n]+/)
    .map((number) => number.replace(/[^\d+]/g, ""))
    .filter((number) => number.length >= 8);
}

export function QuickBlastClient() {
  const [numbers, setNumbers] = useState("+919876543210\n+919112223344\n+919876543210");
  const [message, setMessage] = useState("Hi {{name}}, your VCNet demo link is ready. Reply YES to confirm.");
  const [delay, setDelay] = useState(1200);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [isSending, setIsSending] = useState(false);

  const parsed = useMemo(() => parseNumbers(numbers), [numbers]);
  const uniqueNumbers = useMemo(() => Array.from(new Set(parsed)), [parsed]);
  const duplicateCount = parsed.length - uniqueNumbers.length;
  const complete = queue.filter((item) => item.status === "delivered").length;
  const failed = queue.filter((item) => item.status === "failed").length;

  async function sendQueue(targets = uniqueNumbers) {
    if (!message.trim() || targets.length === 0) return;

    const freshQueue = targets.map((phone) => ({
      id: `${phone}-${Date.now()}-${Math.random()}`,
      phone,
      status: "queued" as const,
      attempts: 0
    }));

    setQueue(freshQueue);
    setIsSending(true);

    for (const item of freshQueue) {
      setQueue((current) => current.map((row) => (row.id === item.id ? { ...row, status: "sending", attempts: row.attempts + 1 } : row)));
      await new Promise((resolve) => setTimeout(resolve, delay));
      const delivered = Math.random() > 0.13;
      setQueue((current) => current.map((row) => (row.id === item.id ? { ...row, status: delivered ? "delivered" : "failed" } : row)));
    }

    setIsSending(false);
  }

  function retryFailed() {
    const failedNumbers = queue.filter((item) => item.status === "failed").map((item) => item.phone);
    sendQueue(failedNumbers);
  }

  return (
    <div className="grid grid-2">
      <section className="glass card">
        <h3 style={{ marginTop: 0 }}>Instant WhatsApp Blast</h3>
        <div className="grid">
          <div className="field">
            <label>Phone numbers</label>
            <textarea className="textarea" value={numbers} onChange={(event) => setNumbers(event.target.value)} />
          </div>
          <div className="field">
            <label>Message</label>
            <textarea className="textarea" value={message} onChange={(event) => setMessage(event.target.value)} />
          </div>
          <div className="grid grid-2">
            <div className="field">
              <label>Delay between messages</label>
              <input className="input" type="number" min={500} step={100} value={delay} onChange={(event) => setDelay(Number(event.target.value))} />
            </div>
            <div className="field">
              <label>Media URL</label>
              <input className="input" placeholder="Image, video, or PDF link" />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button className="button" onClick={() => sendQueue()} disabled={isSending}>
              <Send size={17} />
              {isSending ? "Sending..." : "Send to All"}
            </button>
            <button className="button secondary" type="button">
              <Upload size={17} />
              Import CSV
            </button>
            <button className="button secondary" type="button" onClick={() => setQueue([])}>
              <Trash2 size={17} />
              Clear
            </button>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className="badge good">{uniqueNumbers.length} unique</span>
            <span className={duplicateCount ? "badge warn" : "badge"}>{duplicateCount} duplicates removed</span>
            <span className="badge">{delay}ms anti-spam delay</span>
          </div>
        </div>
      </section>

      <section className="glass card">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
          <h3 style={{ marginTop: 0 }}>Sending Queue</h3>
          <button className="button secondary" onClick={retryFailed} disabled={!failed || isSending}>
            <RotateCcw size={17} />
            Retry Failed
          </button>
        </div>
        <div className="progress" aria-label="Sending progress">
          <span style={{ width: queue.length ? `${((complete + failed) / queue.length) * 100}%` : "0%" }} />
        </div>
        <table className="table" style={{ marginTop: 14 }}>
          <thead>
            <tr>
              <th>Phone</th>
              <th>Status</th>
              <th>Attempts</th>
            </tr>
          </thead>
          <tbody>
            {(queue.length ? queue : uniqueNumbers.map((phone) => ({ id: phone, phone, status: "queued" as const, attempts: 0 }))).map((item) => (
              <tr key={item.id}>
                <td>{item.phone}</td>
                <td>
                  <span className={`badge ${item.status === "delivered" ? "good" : item.status === "failed" ? "bad" : item.status === "sending" ? "warn" : ""}`}>
                    {item.status}
                  </span>
                </td>
                <td>{item.attempts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
