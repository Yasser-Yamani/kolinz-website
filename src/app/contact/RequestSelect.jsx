"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./RequestSelect.module.css";

const options = [
  "Demande de rendez-vous",
  "Demande de devis",
  "Comptabilité et suivi des comptes",
  "Conseil fiscal",
  "Création de société et formalités",
  "Gestion et accompagnement du dirigeant",
  "Autre demande",
];

const normalize = (text) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export default function RequestSelect() {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [invalid, setInvalid] = useState(false);

  const root = useRef(null);
  const trigger = useRef(null);
  const list = useRef(null);
  const search = useRef({ text: "", time: 0 });

  useEffect(() => {
    function handleOutside(event) {
      if (!root.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutside);

    return () => {
      document.removeEventListener("pointerdown", handleOutside);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const menu = list.current;
    const option = menu.children[active];

    if (option.offsetTop < menu.scrollTop) {
      menu.scrollTop = option.offsetTop;
    } else if (
      option.offsetTop + option.offsetHeight >
      menu.scrollTop + menu.clientHeight
    ) {
      menu.scrollTop =
        option.offsetTop + option.offsetHeight - menu.clientHeight;
    }
  }, [active, open]);

  function expand() {
    setActive(Math.max(0, options.indexOf(value)));
    search.current = { text: "", time: 0 };
    setOpen(true);
  }

  function choose(index) {
    setValue(options[index]);
    setInvalid(false);
    setOpen(false);
    trigger.current.focus();
  }

  function handleKeyDown(event) {
    const { key } = event;

    if (key === "Tab") {
      setOpen(false);
      return;
    }

    if (key === "Escape") {
      if (open) event.preventDefault();
      setOpen(false);
      return;
    }

    if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(key)) {
      event.preventDefault();

      if (key === "Enter" || key === " ") {
        if (open) choose(active);
        else expand();
      } else if (key === "Home" || key === "End") {
        setOpen(true);
        setActive(key === "Home" ? 0 : options.length - 1);
      } else if (!open) {
        expand();
      } else {
        setActive(
          (index) =>
            (index + (key === "ArrowDown" ? 1 : -1) + options.length) %
            options.length,
        );
      }

      return;
    }

    // Typing letters jumps to a matching option.
    if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();

      const now = Date.now();
      const text =
        (now - search.current.time < 700 ? search.current.text : "") +
        normalize(key);

      search.current = { text, time: now };

      const query = [...text].every((character) => character === text[0])
        ? text[0]
        : text;

      const start = query.length === 1 ? active + 1 : active;

      for (let offset = 0; offset < options.length; offset++) {
        const index = (start + offset) % options.length;

        if (normalize(options[index]).startsWith(query)) {
          setActive(index);
          setOpen(true);
          break;
        }
      }
    }
  }

  return (
    <div
      ref={root}
      className={styles.root}
      data-open={open}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      {/* Keeps the existing form submission and required validation. */}
      <select
        name="request"
        value={value}
        required
        hidden
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          setValue(event.target.value);
          setInvalid(false);
        }}
        onInvalid={(event) => {
          event.preventDefault();
          setInvalid(true);
          trigger.current.focus();
        }}
      >
        <option value="">Choisissez un objet</option>

        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>

      <button
        ref={trigger}
        id="contact-request"
        type="button"
        role="combobox"
        className={styles.trigger}
        aria-labelledby="request-label"
        aria-haspopup="listbox"
        aria-controls="request-options"
        aria-expanded={open}
        aria-required="true"
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? "request-error" : undefined}
        aria-activedescendant={open ? `request-option-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : expand())}
        onKeyDown={handleKeyDown}
      >
        <span className={value ? styles.value : styles.placeholder}>
          {value || "Choisissez un objet"}
        </span>

        <span className={styles.chevron} aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      <div className={styles.drawer} inert={!open}>
        <div className={styles.clip}>
          <div className={styles.surface}>
            <p className={styles.caption} aria-hidden="true">
              Comment pouvons-nous vous accompagner ?
            </p>

            <ul
              ref={list}
              id="request-options"
              role="listbox"
              aria-labelledby="request-label"
              className={styles.options}
            >
              {options.map((option, index) => (
                <li
                  key={option}
                  id={`request-option-${index}`}
                  role="option"
                  aria-selected={value === option}
                  data-active={active === index}
                  onPointerMove={() => setActive(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(index)}
                >
                  <span className={styles.number} aria-hidden="true">
                    0{index + 1}
                  </span>

                  <span>{option}</span>

                  <svg
                    className={styles.check}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="m5 12 4 4L19 6"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {invalid && (
        <p id="request-error" role="alert" className={styles.error}>
          Choisissez l’objet de votre demande.
        </p>
      )}
    </div>
  );
}
