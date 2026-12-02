import { Fragment } from "react";

/**
 * Character-by-character reveal, driven entirely by CSS (see
 * `.char-reveal-char` in globals.css). Renders on the server with no
 * client JavaScript.
 *
 * Accessibility: assistive technology reads the plain text from the
 * visually hidden copy; the animated characters are hidden from it.
 * Words are kept whole so lines only wrap at spaces.
 */
export default function CharReveal({ text, className }) {
  const words = text.split(" ");
  const wordStarts = words.map((_, index) =>
    words.slice(0, index).reduce((total, word) => total + word.length, 0),
  );

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <Fragment key={wordIndex}>
            <span className="inline-block whitespace-nowrap">
              {[...word].map((char, charIndex) => (
                <span
                  key={charIndex}
                  className="char-reveal-char"
                  style={{ "--char-index": wordStarts[wordIndex] + charIndex }}
                >
                  {char}
                </span>
              ))}
            </span>
            {wordIndex < words.length - 1 && " "}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
