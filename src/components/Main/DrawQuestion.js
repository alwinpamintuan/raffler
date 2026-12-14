import React from "react";

// Compact poster lettering for the circular opening. The star from the
// ticket mark doubles as the dot on the question mark.
export default function DrawQuestion() {
  return (
    <h2 className="draw-question">
      <span className="visually-hidden">Who will win?</span>
      <svg viewBox="0 0 300 220" aria-hidden="true" fill="#fff2da">
        <defs>
          <path id="small-w" d="M0 0H9L11 29L15 0H23L26 29L29 0H37L31 44H22L19 20L15 44H6Z" />
          <path id="small-l" d="M0 0H9V36H20V44H0Z" />
          <g id="win-letters">
            <path d="M7 97L36 94L40 151L51 92L75 91L81 148L91 90L116 89L92 193L65 190L59 139L48 187L22 182Z" />
            <path d="M122 89H151L148 196L118 195Z" />
            <path d="M159 89L186 90L205 141L207 91L232 93L227 188L201 192L183 143L182 195L155 196Z" />
          </g>
        </defs>
        <g transform="rotate(-7 150 110) skewX(-5) translate(10 0)">
          <g className="question-top" transform="translate(0 -7)">
            <use href="#small-w" transform="translate(45 43) rotate(-10)" />
            <path transform="translate(86 36) rotate(-6)" d="M0 0H9V17H18V0H27V44H18V26H9V44H0Z" />
            <path transform="translate(119 33) rotate(-2)" fillRule="evenodd"
              d="M14-1Q28-1 28 14V30Q28 45 14 45Q0 45 0 30V14Q0-1 14-1ZM14 7Q9 7 9 14V30Q9 37 14 37Q19 37 19 30V14Q19 7 14 7Z" />
            <use href="#small-w" transform="translate(160 32) rotate(3)" />
            <path transform="translate(201 35) rotate(6)" d="M0 0H9V44H0Z" />
            <use href="#small-l" transform="translate(216 37) rotate(8)" />
            <use href="#small-l" transform="translate(240 41) rotate(11)" />
            <path fill="#ffb45e" d="M12 56L40 69L19 46ZM17 81L43 80L17 75ZM268 66L289 44L296 55ZM266 78L291 73L292 80Z" />
          </g>
          <g className="question-main">
            <use href="#win-letters" transform="translate(-3 6)" stroke="#be4018" strokeWidth="3" fill="#be4018" />
            <use href="#win-letters" fill="#ff813c" />
          </g>
          <g className="question-mark">
            <path d="M236 116Q238 85 268 85Q298 85 296 111Q295 124 278 135Q267 141 267 149L246 151Q245 134 259 123Q272 114 272 108Q272 102 266 102Q259 102 258 117Z" />
            <path fill="#ffbf69" d="M256 153L262 164L275 165L265 174L267 187L255 181L243 188L246 175L236 166L249 164Z" />
          </g>
        </g>
      </svg>
    </h2>
  );
}
