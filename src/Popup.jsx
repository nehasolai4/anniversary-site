import letters from "./lettersText"

function Popup({ selectedLetter, onClose }) {
  if (!selectedLetter) return null;

  const letterData = letters.find((letter)=>letter.id===selectedLetter);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="popup" onClick={(e) => e.stopPropagation()}>

        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <h2>Letter {selectedLetter}</h2>

        <img className="popup-image"
          src={letterData.image}
          alt="memory"
        />

        <p className="popup-text">{letterData.message}</p>
      </div>
    </div>
  );
}

export default Popup;