import { useState } from "react";
import { PROFILE } from "../data/content.js";

/** Shows public/profile.jpg. Falls back to a monogram until the photo exists. */
export default function ProfileImage() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="photo__fallback" role="img" aria-label={PROFILE.name}>
        MT
      </div>
    );
  }
  return (
    <img
      className="photo__img"
      src={PROFILE.photo}
      alt={`Portrait of ${PROFILE.name}`}
      width="480"
      height="600"
      fetchpriority="high"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
