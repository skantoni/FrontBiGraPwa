function Header({ step }) {
    const steps = [1, 2, 3, 4, 5];
    return (
        <header>
            <div className="head">
                {steps.map((num, index) => (
                <div
                    key={num}
                    className={`circle ${step >= num ? "active" : ""}`}
                >
                    <span className="text">{num}</span>
                    {index < steps.length - 1 && <div className="lateral"></div>}
                </div>
                ))}
            </div>
        </header>
    )
}

export default Header