'use client';

/** Lightweight CSS 3D hero visual. No WebGL/React renderer required. */
export default function Scene() {
  return (
    <div className="css-scene" aria-label="Abstract animated 3D orb" role="img">
      <div className="css-scene-stars" />
      <div className="css-orb">
        <div className="css-orb-core" />
        <span className="css-orb-shine" />
      </div>
      <div className="css-orbit css-orbit-one" />
      <div className="css-orbit css-orbit-two" />
      <div className="css-orbit css-orbit-three" />
    </div>
  );
}
