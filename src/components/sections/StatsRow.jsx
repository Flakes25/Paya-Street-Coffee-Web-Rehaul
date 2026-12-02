export default function StatsRow({ stats }) {
  return (
    <div className="row g-3 text-center">
      {stats.map((stat) => (
        <div className="col-4" key={stat.id}>
          <p className="display-5 fw-bold text-primary mb-0">{stat.value}</p>
          <p className="small text-body-secondary mb-0">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}