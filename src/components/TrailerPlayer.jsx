import { useState } from "react";

export default function TrailerPlayer({
  trailerURL
}) {

  const [play, setPlay] =
    useState(false);

  const embedURL =
    trailerURL.replace(
      "watch?v=",
      "embed/"
    );

  return (

    <div>

      {!play ? (

        <button
          className="play-btn"
          onClick={() =>
            setPlay(true)
          }
        >
          ▶ Play Trailer
        </button>

      ) : (

        <iframe
          width="100%"
          height="500"
          src={embedURL}
          title="Trailer"
          allowFullScreen
        />

      )}

    </div>
  );
}