import type { CSSProperties } from 'react';
import './live-phone.css';

type Message = { from: 'bot' | 'lead'; text: string };

const DEFAULT_MESSAGES: Message[] = [
  { from: 'bot', text: 'היי, כאן הבוט של העסק. ראיתי שהשארת פרטים, נוח לדבר?' },
  { from: 'lead', text: 'כן, נוח.' },
  { from: 'bot', text: 'מה הכי חשוב לך בשירות?' },
  { from: 'lead', text: 'בעיקר זמינות ומחיר.' },
];

const BARS = [38, 62, 84, 56, 100, 72, 46, 90, 64, 80, 52, 96, 68, 44, 76, 58];

type LivePhoneProps = {
  name?: string;
  messages?: Message[];
  toast?: string;
  className?: string;
};

export function LivePhone({
  name = 'Kolid AI',
  messages = DEFAULT_MESSAGES,
  toast = 'ליד רלוונטי · הועבר לצוות',
  className = '',
}: LivePhoneProps) {
  return (
    <div className={`lp ${className}`.trim()} aria-hidden="true">
      <div className="lp-frame">
        <span className="lp-key lp-key--action" />
        <span className="lp-key lp-key--up" />
        <span className="lp-key lp-key--down" />
        <span className="lp-key lp-key--power" />
        <div className="lp-screen">
          <div className="lp-status">
            <span className="lp-clock">9:41</span>
            <span className="lp-status-icons">
              <i className="lp-signal">
                <b />
                <b />
                <b />
                <b />
              </i>
              <i className="lp-battery" />
            </span>
          </div>
          <div className="lp-island" />
          <div className="lp-toast">
            <span className="lp-toast-dot" />
            {toast}
          </div>

          <div className="lp-caller">
            <div className="lp-avatar">
              <span className="lp-ring" />
              <span className="lp-ring lp-ring--late" />
              <span className="lp-avatar-core">K</span>
            </div>
            <strong className="lp-name">{name}</strong>
            <span className="lp-sub">
              <i className="lp-live" />
              שיחה פעילה <span className="lp-timer" />
            </span>
          </div>

          <div className="lp-chat">
            {messages.slice(0, 4).map((message, index) => (
              <p className={`lp-msg lp-msg--${message.from} lp-msg--${index + 1}`} key={index}>
                {message.text}
              </p>
            ))}
          </div>

          <div className="lp-wave">
            {BARS.map((height, index) => (
              <i key={index} style={{ '--i': index, '--h': `${height}%` } as CSSProperties} />
            ))}
          </div>

          <div className="lp-controls">
            <span className="lp-ctl">
              <svg viewBox="0 0 24 24">
                <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" />
                <path d="M19 11a7 7 0 0 1-14 0M12 18v3" />
              </svg>
            </span>
            <span className="lp-ctl">
              <svg viewBox="0 0 24 24">
                <circle cx="6" cy="6" r="1.4" />
                <circle cx="12" cy="6" r="1.4" />
                <circle cx="18" cy="6" r="1.4" />
                <circle cx="6" cy="12" r="1.4" />
                <circle cx="12" cy="12" r="1.4" />
                <circle cx="18" cy="12" r="1.4" />
                <circle cx="12" cy="18" r="1.4" />
              </svg>
            </span>
            <span className="lp-ctl">
              <svg viewBox="0 0 24 24">
                <path d="M4 9v6h4l5 4V5L8 9H4Z" />
                <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
              </svg>
            </span>
            <span className="lp-end">
              <svg viewBox="0 0 24 24">
                <path d="M3 14.5c4.9-4.6 13.1-4.6 18 0l-2.4 2.4-3.3-1.6v-2.6c-2.1-.8-4.5-.8-6.6 0v2.6l-3.3 1.6L3 14.5Z" />
              </svg>
            </span>
          </div>
          <span className="lp-home" />
        </div>
      </div>
    </div>
  );
}
