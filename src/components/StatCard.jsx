function StatCard({ label, value, helperText, icon: Icon, accent = 'purple' }) {
  return (
    <div className={`stat-card stat-${accent}`}>
      <div className="stat-card-top">
        <div className="stat-label">{label}</div>
        {Icon && (
          <div className="stat-icon">
            <Icon size={20} />
          </div>
        )}
      </div>
      <div className="stat-value">{value}</div>
      {helperText && <div className="stat-helper">{helperText}</div>}
    </div>
  );
}

export default StatCard;
