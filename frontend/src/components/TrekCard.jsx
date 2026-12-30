function TrekCard ({ trek }) {
    return (
        <div className="trek-card">
            <h3>{trek.name}</h3>
            <p>{trek.days} days . {trek.level}</p>
            <p>Price: NPR {trek.priceNpr.toLocaleString()}</p>
        </div>
    );
}

export default TrekCard;