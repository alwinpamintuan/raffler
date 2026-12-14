import React from "react";

// Block figures drawn on a 64 by 100 grid. The narrow 1 has its own advance.
const figures = [
  "M32 0Q64 0 64 36V64Q64 100 32 100Q0 100 0 64V36Q0 0 32 0ZM32 20Q24 20 24 34V66Q24 80 32 80Q40 80 40 66V34Q40 20 32 20Z",
  "M0 16L23 1H42V99H17V31L4 38Z",
  "M1 32Q1 0 33 0Q63 0 63 28Q63 47 44 63L26 78H63V99H1V80Q1 70 19 53Q39 36 39 28Q39 20 32 20Q24 20 24 34Z",
  "M1 30Q2 0 32 0Q62 0 62 26Q62 41 49 47Q64 52 64 70Q64 100 32 100Q0 100 0 68L23 67Q23 80 32 80Q40 80 40 69Q40 57 29 57H22V39H29Q39 39 39 28Q39 19 32 19Q24 19 24 31Z",
  "M0 57L28 1H56V57H65V76H56V99H33V76H0ZM18 57H34V24Z",
  "M5 1H60V22H25L24 38Q30 33 40 33Q64 33 64 64Q64 100 32 100Q1 100 0 71L23 69Q24 80 32 80Q40 80 40 65Q40 51 32 51Q26 51 23 57L2 55Z",
  "M63 27L41 29Q40 19 33 19Q23 19 23 43Q29 36 41 36Q64 36 64 65Q64 100 32 100Q0 100 0 57V43Q0 0 33 0Q60 0 63 27ZM32 54Q23 54 23 67Q23 81 32 81Q41 81 41 67Q41 54 32 54Z",
  "M1 1H63V20Q38 56 36 99H10Q13 55 37 23H1Z",
  "M32 0Q62 0 62 26Q62 40 50 47Q64 54 64 71Q64 100 32 100Q0 100 0 71Q0 54 14 47Q2 40 2 26Q2 0 32 0ZM32 18Q24 18 24 29Q24 39 32 39Q40 39 40 29Q40 18 32 18ZM32 55Q23 55 23 68Q23 81 32 81Q41 81 41 68Q41 55 32 55Z",
  "M1 73L23 71Q24 81 31 81Q41 81 41 57Q35 64 23 64Q0 64 0 35Q0 0 32 0Q64 0 64 43V57Q64 100 31 100Q4 100 1 73ZM32 46Q41 46 41 33Q41 19 32 19Q23 19 23 33Q23 46 32 46Z",
];

export default function ParticipantCount({ count, drawing }) {
  const digits = String(count).split("");
  const advance = (digit) => digit === "1" ? 50 : 72;
  let cursor = 0;
  const glyphs = digits.map((digit) => {
    const x = cursor;
    cursor += advance(digit);
    return { path: figures[digit], x };
  });
  const width = cursor - 8;
  const Tag = drawing ? "div" : "h2";
  return (
    <Tag className={drawing ? "pool-size pull-count" : "pool-size"} aria-hidden={drawing || undefined}>
      <span className="visually-hidden">
        {count.toLocaleString()} {count === 1 ? "Participant" : "Participants"}
      </span>
      <svg aria-hidden="true" viewBox="0 0 300 220" fillRule="evenodd">
        <g transform="rotate(-7 150 110)">
          <svg x="29" y="18" width="242" height="127" viewBox={`-6 0 ${width + 14} 109`}>
            <g transform="translate(5 0) skewX(-3)">
              {glyphs.map(({ path, x }) => (
                <g key={x} transform={`translate(${x} 0)`}>
                  <path d={path} fill="#be4018" transform="translate(-2 6)" />
                  <path d={path} fill="#ff813c" />
                </g>
              ))}
            </g>
          </svg>
          {digits.length < 3 && (
            <path fill="#ffbf69" d="M10 60L53 78L20 48ZM18 104L54 94L15 93ZM290 60L247 78L280 48ZM282 104L246 94L285 93Z" />
          )}
          <text x="150" y="191" textAnchor="middle" fill="#fff2da">
            {count === 1 ? "PARTICIPANT" : "PARTICIPANTS"}
          </text>
        </g>
      </svg>
    </Tag>
  );
}
