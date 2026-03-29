import { formatDate } from "../utils/formatters";

function ActivityLog({ activityLog }) {
  return (
    <div>
      <h3>Activity Log</h3>
      {activityLog?.length ? (
        <div className="activity-list">
          {[...activityLog]
            .slice()
            .reverse()
            .map((item, index) => (
              <div className="activity-item" key={`${item.time}-${index}`}>
                <p>{item.message}</p>
                <span>{formatDate(item.time)}</span>
              </div>
            ))}
        </div>
      ) : (
        <p className="empty-state left">No activity yet.</p>
      )}
    </div>
  );
}

export default ActivityLog;
