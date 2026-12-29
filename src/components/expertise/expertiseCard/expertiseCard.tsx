import React, { useId, useRef, useState } from "react";
import Image from "next/image";
import { FiChevronDown, FiCpu } from "react-icons/fi";
import { ExpertiseTechnology } from "@/lib/interfaces";
import styles from "./expertisecard.module.css";

export type ExpertiseCardProps = {
  title: string;
  description: string;
  icon?: React.ReactNode;
  technologies?: ExpertiseTechnology[];
  points?: string[];
};

const ExpertiseCard: React.FC<ExpertiseCardProps> = ({
  title,
  description,
  icon,
  technologies = [],
  points = [],
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const hasDetails = technologies.length > 0 || points.length > 0;

  // Track mouse position to drive the radial gradient "spotlight"
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left; // x within element
    const y = e.clientY - rect.top;  // y within element
    el.style.setProperty("--spot-x", `${x}px`);
    el.style.setProperty("--spot-y", `${y}px`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    // Fade the spotlight out by moving it off-card
    el.style.setProperty("--spot-x", `-9999px`);
    el.style.setProperty("--spot-y", `-9999px`);
  };

  return (
    <article
      ref={cardRef}
      className={`${styles.card} ${isOpen ? styles.cardOpen : ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Radial spotlight */}
      <div className={styles.spotlight} aria-hidden />

      <div className={styles.layout}>
        {icon && <div className={styles.media}>{icon}</div>}

        <div className={styles.content}>
          <button
            type="button"
            className={styles.trigger}
            onClick={() => hasDetails && setIsOpen((prev) => !prev)}
            aria-expanded={hasDetails ? isOpen : undefined}
            aria-controls={hasDetails ? panelId : undefined}
            disabled={!hasDetails}
          >
            <div className={styles.headerText}>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.description}>{description}</p>
            </div>
            {hasDetails && (
              <span
                className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
                aria-hidden
              >
                <FiChevronDown size={22} />
              </span>
            )}
          </button>

          {hasDetails && (
            <div
              id={panelId}
              className={`${styles.dropdownWrapper} ${isOpen ? styles.dropdownOpen : ""}`}
              aria-hidden={!isOpen}
            >
              <div className={styles.dropdownInner}>
                {points.length > 0 && (
                  <ul className={styles.pointsList}>
                    {points.map((point) => (
                      <li key={point} className={styles.pointChip}>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}

                {technologies.length > 0 && (
                  <ul className={styles.techGrid}>
                    {technologies.map((tech) => (
                      <li key={tech.name} className={styles.techItem}>
                        <span className={styles.techIcon}>
                          {tech.imageUrl ? (
                            <Image
                              src={tech.imageUrl}
                              alt={tech.name}
                              width={28}
                              height={28}
                            />
                          ) : (
                            <FiCpu size={22} aria-hidden />
                          )}
                        </span>
                        <div className={styles.techInfo}>
                          <span className={styles.techName}>{tech.name}</span>
                          <span className={styles.techDescription}>
                            {tech.description}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default ExpertiseCard;
