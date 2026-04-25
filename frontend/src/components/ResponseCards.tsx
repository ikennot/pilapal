import type { ReactNode } from 'react';
import type { QueueResolverResponse } from '../api';

interface ResponseCardsProps {
  data: QueueResolverResponse;
}

const UrgencyBadge = ({ urgency }: { urgency: string }) => {
  const colors: Record<string, string> = {
    High: 'badge-high',
    Medium: 'badge-medium',
    Low: 'badge-low',
  };
  return (
    <span className={`badge ${colors[urgency] ?? 'badge-low'}`}>
      {urgency === 'High' ? '🔴' : urgency === 'Medium' ? '🟡' : '🟢'} {urgency} Urgency
    </span>
  );
};

const Card = ({
  icon,
  title,
  children,
  accent,
}: {
  icon: string;
  title: string;
  children: ReactNode;
  accent?: string;
}) => (
  <div className={`card ${accent ?? ''}`}>
    <div className="card-header">
      <span className="card-icon">{icon}</span>
      <h3 className="card-title">{title}</h3>
    </div>
    <div className="card-body">{children}</div>
  </div>
);

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="bullet-list">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

export default function ResponseCards({ data }: ResponseCardsProps) {
  return (
    <div className="cards-container">
      {/* Status Banner */}
      <div className={`status-banner ${data.isComplete ? 'complete' : 'incomplete'}`}>
        {data.isComplete ? (
          <>
            <span>✅</span>
            <span>Sapat na ang detalye — heto ang iyong plan!</span>
            <UrgencyBadge urgency={data.urgency} />
          </>
        ) : (
          <>
            <span>⚠️</span>
            <span>Kulang pa ng kaunting detalye — pero heto na ang maaari kong gawin.</span>
          </>
        )}
      </div>

      <div className="cards-grid">
        {/* Missing Details */}
        {data.missingDetails?.length > 0 && (
          <Card icon="🔍" title="Missing Details" accent="accent-warning">
            <BulletList items={data.missingDetails} />
          </Card>
        )}

        {/* Follow-up Questions */}
        {data.followUpQuestions?.length > 0 && (
          <Card icon="❓" title="Follow-up Questions" accent="accent-warning">
            <BulletList items={data.followUpQuestions} />
          </Card>
        )}

        {/* Temporary Advice */}
        {data.temporaryAdvice && (
          <Card icon="💡" title="Temporary Advice" accent="accent-blue">
            <p className="card-text">{data.temporaryAdvice}</p>
          </Card>
        )}

        {/* Best Move */}
        {data.bestMove && (
          <Card icon="🎯" title="Best Move" accent="accent-green">
            <p className="card-text">{data.bestMove}</p>
          </Card>
        )}

        {/* Reason */}
        {data.reason && (
          <Card icon="🧠" title="Reason" accent="accent-purple">
            <p className="card-text">{data.reason}</p>
          </Card>
        )}

        {/* Script */}
        {data.script && (
          <Card icon="🗣️" title="Ask Staff Script" accent="accent-teal">
            <div className="script-box">
              <p className="script-text">"{data.script}"</p>
            </div>
          </Card>
        )}

        {/* Checklist */}
        {data.checklist?.length > 0 && (
          <Card icon="✅" title="Checklist" accent="accent-green">
            <ul className="checklist">
              {data.checklist.map((item, i) => (
                <li key={i}>
                  <span className="check-icon">☐</span> {item}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Fallback Plan */}
        {data.fallbackPlan?.length > 0 && (
          <Card icon="🔄" title="Fallback Plan" accent="accent-orange">
            <ol className="numbered-list">
              {data.fallbackPlan.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
          </Card>
        )}

        {/* Optional Message */}
        {data.optionalMessage && (
          <Card icon="📩" title="Optional Message to Send" accent="accent-pink">
            <div className="script-box">
              <p className="script-text">"{data.optionalMessage}"</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
