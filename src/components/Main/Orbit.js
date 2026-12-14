import React from "react";

// Each arc sits on a separate track. The draw can accelerate without
// resetting the slow rotation already in progress on the inner groups.
function Orbit() {
  return (
    <div className="orbit" aria-hidden="true">
      <svg viewBox="-240 -240 480 480" fill="none">
        <defs>
          <path id="orbit-star" d="M0-17L5-5L18-4L8 5L11 18L0 11L-11 18L-8 5L-18-4L-5-5Z" />
          <linearGradient id="flare" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#ff4314" />
            <stop offset=".6" stopColor="#ff641b" />
            <stop offset="1" stopColor="#ffc074" />
          </linearGradient>
          <radialGradient id="glow">
            <stop stopColor="#ff6828" stopOpacity="0" />
            <stop offset=".72" stopColor="#ff6828" stopOpacity=".03" />
            <stop offset=".84" stopColor="#ff6828" stopOpacity=".23" />
            <stop offset="1" stopColor="#ff6828" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle className="halo" r="232" fill="url(#glow)" />
        <circle
          r="216"
          stroke="#b9c4e5"
          strokeOpacity=".52"
          strokeWidth="7"
          strokeDasharray="1.5 9.1"
        />
        <g className="outer-ring">
          <g className="drift">
            <path
              fill="url(#flare)"
              d="M-177 103A205 205 0 0 1 164-123C11-271-251-124-177 103Z"
            />
            <path
              fill="url(#flare)"
              d="M197-53A204 204 0 0 1 -133 155C15 254 221 140 197-53Z"
            />
            <circle cx="185" cy="-91" r="7" fill="#fff" />
            <circle cx="-162" cy="124" r="5" fill="#ff8642" />
            <g className="orbit-stars" stroke="#172038" strokeWidth="3" strokeLinejoin="round">
              <use href="#orbit-star" transform="translate(185 -91) rotate(20)" fill="#fff2da" />
              <use href="#orbit-star" transform="translate(-162 124) rotate(-23) scale(.85)" fill="#ffbf69" />
              <use href="#orbit-star" transform="translate(-184 96) rotate(-12) scale(.48)" fill="#fff2da" />
            </g>
          </g>
        </g>
        <g className="inner-ring">
          <g className="drift">
            <circle
              r="181"
              stroke="#ff7135"
              strokeWidth="4"
              strokeDasharray="310 91 61 18 455 203"
            />
            <circle
              r="172"
              stroke="#fff"
              strokeOpacity=".72"
              strokeWidth="1.5"
              strokeDasharray="105 46 366 160 245 159"
            />
            <circle r="165" stroke="#fff" strokeOpacity=".13" />
            <circle cx="0" cy="-181" r="5" fill="#ffae75" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default React.memo(Orbit);
