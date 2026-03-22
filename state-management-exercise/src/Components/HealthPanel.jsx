function HealthPanel({label, health}) {
    return(
        <div className="panel">
            <h2>{label}</h2>
            <p>Health: {health}</p>

            <div className="panel-status">
                {health <= 25 && health > 0 && <p className="low">⚠️Critical Condition! Beware!⚠️</p>}
                {health === 0 && <p className="dead">☠️Destroyed💥</p>}
            </div>
        </div>
    );
}

export default HealthPanel;