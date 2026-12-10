"use client";

import { useEffect, useRef, type MouseEvent } from "react";

export type PersonPortrait = {
  src: string;
  width: number;
  height: number;
};

export type Person = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: PersonPortrait;
  linkedin?: string;
};

const linkedInPath =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.34V9h3.41v1.57h.05a3.73 3.73 0 0 1 3.36-1.85c3.61 0 4.29 2.38 4.29 5.48v6.25ZM5.33 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.55V9H7.1v11.45ZM22.23 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.46c.97 0 1.77-.77 1.77-1.73V1.73C24 .77 23.2 0 22.23 0Z";

const personParam = "person";

function initials(name: string) {
  const words = name
    .split(/[\s,]+/)
    .map((word) => word.replace(/[^A-Za-z]/g, ""))
    .filter((word) => word.length > 1 && word !== word.toUpperCase());
  const first = words[0]?.charAt(0) ?? "";
  const last = words.length > 1 ? (words.at(-1)?.charAt(0) ?? "") : "";
  return (first + last).toUpperCase();
}

function currentPerson() {
  return new URLSearchParams(window.location.search).get(personParam);
}

function writePersonParam(id: string | null) {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set(personParam, id);
  else url.searchParams.delete(personParam);
  const next = `${url.pathname}${url.search}${url.hash}`;
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (next !== current) window.history.replaceState(null, "", next);
}

function Portrait({
  person,
  alt,
  loading,
}: {
  person: Person;
  alt: string;
  loading: "lazy" | "eager";
}) {
  if (!person.image) {
    return (
      <span className="person-placeholder" aria-hidden="true">
        {initials(person.name)}
      </span>
    );
  }
  return (
    <img
      src={person.image.src}
      alt={alt}
      width={person.image.width}
      height={person.image.height}
      loading={loading}
      decoding="async"
    />
  );
}

export function PersonCard({ person }: { person: Person }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `${person.id}-title`;

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    function handleClose() {
      if (currentPerson() === person.id) writePersonParam(null);
    }
    node.addEventListener("close", handleClose);
    if (!node.open && currentPerson() === person.id) node.showModal();
    return () => node.removeEventListener("close", handleClose);
  }, [person.id]);

  function open() {
    const node = dialog.current;
    if (!node || node.open) return;
    node.showModal();
    writePersonParam(person.id);
  }

  function closeIfBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const inside =
      event.clientX >= bounds.left &&
      event.clientX <= bounds.right &&
      event.clientY >= bounds.top &&
      event.clientY <= bounds.bottom;
    if (!inside) event.currentTarget.close();
  }

  return (
    <article className="person-card">
      <button type="button" aria-haspopup="dialog" onClick={open}>
        <span className="person-photo">
          <Portrait person={person} alt="" loading="lazy" />
        </span>
        <span className="person-name" translate="no">
          {person.name}
        </span>
        <span className="person-role">{person.role}</span>
      </button>
      <dialog
        className="person-dialog"
        ref={dialog}
        aria-labelledby={titleId}
        onClick={closeIfBackdrop}
      >
        <form method="dialog">
          <button className="person-close" type="submit" aria-label="Close">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </form>
        <div className="person-dialog-layout">
          <span className="person-photo">
            <Portrait person={person} alt={`Portrait of ${person.name}`} loading="lazy" />
          </span>
          <div className="person-dialog-copy">
            <h3 id={titleId} translate="no">
              {person.name}
            </h3>
            <p className="editorial-meta">{person.role}</p>
            <p>{person.bio}</p>
            {person.linkedin ? (
              <a
                className="person-icon"
                href={person.linkedin}
                aria-label={`${person.name} on LinkedIn`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={linkedInPath} />
                </svg>
              </a>
            ) : null}
          </div>
        </div>
      </dialog>
    </article>
  );
}
