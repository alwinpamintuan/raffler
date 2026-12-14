import React from "react";

// The ticket and stub share the star and punched edges of the masthead mark.
function Ticket({ className }) {
  return (
    <svg className={className} viewBox="-4 -4 116 80" fill="none">
      <path
        fill="currentColor"
        d="M0 3Q0 0 3 0H75L78 4L81 0H105Q108 0 108 3V24A9 9 0 0 0 108 42V63Q108 66 105 66H81L78 62L75 66H3Q0 66 0 63V42A9 9 0 0 0 0 24Z"
      />
      <g stroke="#172038" strokeWidth="2">
        <path d="M7 19V7H70V59H7V47M85 7H101V19M85 59H101V47" />
        <path d="M78 8V60" strokeDasharray="4 4" />
        <path d="M89 16V50M93 16V50M97 19V47" strokeWidth="1.5" />
      </g>
      <path fill="#172038" d="M39 12L45 26L61 27L49 38L52 53L39 45L26 53L29 38L17 27L33 26Z" />
    </svg>
  );
}

export default function TicketArt() {
  return (
    <div className="ticket-art" aria-hidden="true">
      <svg className="trails" viewBox="0 0 800 600" preserveAspectRatio="none" fill="none">
        <defs>
          <g id="ticket-trail">
            <path d="M-30 528Q-3 222 318 70Q12 227-30 528" fill="#ff773d" />
            <path d="M-60 520Q-25 193 300 65M-25 588Q6 248 300 100" stroke="#879eda" />
            <path d="M-42 600Q-4 219 346 66" stroke="#ffb380" strokeWidth="3" strokeDasharray="2 9" />
            <path d="M18 246L57 224L25 252M174 83L200 95L172 89M108 321L125 300L114 325" fill="#ff864e" />
            <path d="M28 291L49 269L34 292M197 145L220 139L200 151" fill="#fff3d8" />
          </g>
        </defs>
        <use href="#ticket-trail" />
        <use href="#ticket-trail" transform="rotate(180 400 300)" />
      </svg>
      <Ticket className="ticket-lead" />
      <Ticket className="ticket-tail" />
      <Ticket className="ticket-far" />
      <Ticket className="ticket-near" />
    </div>
  );
}
