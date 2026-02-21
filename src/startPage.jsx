function StartPage({ onEnter }) {
  return (
    <div className="start-page">
            <div className="hearts">
                <span>❤</span>
                <span>❤</span>
                <span>❤</span>
                <span>❤</span>
                <span>❤</span>
                <span>❤</span>
                <span>❤</span>
                <span>❤</span>
            </div>

      <div className="start-content">
        <h1 className="anniversary-title">
          HAPPY 21st Anniversary <br />
          AMMA & APPA ❤️
        </h1>

        <p className="anniversary-sub">
          with love,
          <br />
          neha & dhanu 💕
        </p>

        <button className="enter-btn" onClick={onEnter}>
          For you!!
        </button>
      </div>
    </div>
  );
}

export default StartPage;
