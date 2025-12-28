import React, { useState } from "react";
import Star from "./Star";

export default function Rating(props) {
  const { title = "Rating" } = props;
  const [starCout, setStarCout] = useState(0);
  const [sumiited, setSumited] = useState(false);

  const starsArray = [1, 2, 3, 4, 5];

  const feedbackMessages = ["Terrible", "Poor", "Fair", "Good", "Excellent"];

  const handleSubmit = (e) => {
    // e.preventDefault();
    setSumited(true);
  };

  const closeModal = () => {
    setSumited(false);
    setStarCout(0);
  };

  return (
    <div className="rating-container">
      <h1> {title}</h1>

      <div className="stars">
        {starsArray.map((star) => (
          <Star
            key={star}
            star={star}
            starCout={starCout}
            setStarCout={setStarCout}
          />
        ))}
      </div>

      <button
        className="submit-btn"
        type="submit"
        disabled={starCout === 0}
        onClick={handleSubmit}
      >
        Submit
      </button>

      {sumiited && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Thank you!</h2>
            <p>
              You rated us {starCout} {starCout === 1 ? "star" : "stars"}
            </p>

            <button className="close-btn" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* {starCout > 0 && <p>{feedbackMessages[starCout - 1]}</p>}

      {starCout > 0 && <p>You rated {starCout} stars</p>} */}
    </div>
  );
}
