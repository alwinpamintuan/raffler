import React from "react";
import emblem from "../../assets/raffler-mark.svg";
import Icon from "../Icon";

export function Signature() {
  return (
    <footer className="site-footer">
      <div>
        <img src={emblem} width="32" height="32" alt="" />
        <span>
          An independent UI study inspired by{" "}
          <a href="https://www.rappler.com/" target="_blank" rel="noreferrer">
            Rappler
          </a>. Unaffiliated.
        </span>
      </div>
      <a
        href="https://github.com/alwinpamintuan/raffler"
        target="_blank"
        rel="noreferrer"
      >
        Source code <Icon name="arrow" />
      </a>
    </footer>
  );
}
