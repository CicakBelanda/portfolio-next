import { Fragment } from "react";
import Reveal from "@/components/animations/Reveal";
import SkillTile from "@/components/skills/SkillTile";
import TickerPauseButton from "@/components/skills/TickerPauseButton";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getSkillTickerRows, getSkills } from "@/services/skills";

// Each half of a row's track repeats the row this many times, so one half is
// always wider than the container and the loop never shows a gap.
const REPEAT = 2;
// Seconds per item per half-track, and a per-row factor so the rows move at
// slightly different speeds. Rows 1 and 3 move left, row 2 moves right.
const SECONDS_PER_ITEM = 2.6;
const ROW_SPEED = [1, 1.06, 0.82];

/**
 * Tools & Skills (PRD Section 4.5): a compact three-row ticker of technology
 * logos and names, looping seamlessly in alternating directions (CSS only;
 * `.ticker-*` in globals.css).
 *
 * Each track holds two identical halves and moves by exactly half its width,
 * so the loop is seamless. Edges fade with a mask. Movement pauses on hover,
 * on keyboard focus, and with the pause button.
 *
 * Accessibility: the moving rows (with their duplicated items) are hidden
 * from assistive technology; a visually hidden list names every technology
 * once. Under reduced motion the rows stop, duplicates are removed, and the
 * items wrap into a static layout.
 */
export default function Skills() {
  const rows = getSkillTickerRows();
  const skills = getSkills();

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line py-16 md:py-20">
      <Container className="flex flex-col gap-8">
        <Reveal index={0}>
          <SectionHeading id="skills-title" index="03" label="Skills" title="Tools & skills" />
        </Reveal>

        <Reveal index={1}>
          <div data-ticker className="flex flex-col gap-2.5 md:gap-3">
            <ul className="sr-only">
              {skills.map((skill) => (
                <li key={skill.id}>{skill.name}</li>
              ))}
            </ul>

            {rows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                aria-hidden="true"
                className="ticker-row"
                data-direction={rowIndex % 2 === 1 ? "right" : "left"}
                style={{
                  "--ticker-duration": `${(row.length * REPEAT * SECONDS_PER_ITEM * ROW_SPEED[rowIndex % ROW_SPEED.length]).toFixed(1)}s`,
                }}
              >
                <div className="ticker-track">
                  {[0, 1].map((half) => (
                    <ul key={half} className="ticker-half" data-clone={half > 0 || undefined}>
                      {Array.from({ length: REPEAT }, (_, pass) => (
                        <Fragment key={pass}>
                          {row.map((skill) => (
                            <SkillTile key={skill.id} skill={skill} isClone={pass > 0} />
                          ))}
                        </Fragment>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex justify-end">
              <TickerPauseButton />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

