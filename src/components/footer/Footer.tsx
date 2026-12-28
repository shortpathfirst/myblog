import React, { CSSProperties } from 'react'
import styles from './footer.module.css'
import { FaLinkedin, FaMailBulk } from "react-icons/fa"
import { contactsInfo, notebooks } from '@/content/contacts'

export const Footer = () => {
  const codeSource = [
    { link: notebooks.kaggle, name: "Kaggle" },
    { link: notebooks.observable, name: "Observable" },
    { link: notebooks.github, name: "Github" },
  ]
  const tecnologyUsed = [
    { link: "https://nextjs.org/", name: "Next.js" },
    { link: "https://mdxjs.com/", name: "MDX" },
    { link: "https://react.i18next.com/", name: "i18 React" },
  ]

  const contacts = [
    { link: contactsInfo.email, name: "Email", icon: FaMailBulk },
    { link: contactsInfo.linkedin, name: "Linkedin", icon: FaLinkedin },
  ]
  return (
    <footer>
      <TopShape fillColor="var(--footer-color)"></TopShape>

      <div className={styles.footerContainer}>
        <div className={styles.row}>
          {/* My Notebooks */}
          <div className={styles.colLeft}>
            <div className={styles.footerWidget}>
              <h4>My Notebooks</h4>
              <ul className={styles.footerLinks}>
                {codeSource.map((s, i) =>
                  <li key={i}><a href={s.link} target="_blank" rel="noopener noreferrer">{s.name}</a></li>
                )}
              </ul>
            </div>
          </div>

          {/* Tecnology Used */}
          <div className={styles.colMid}>
            <div className={styles.footerWidget}>
              <h4>Tecnology Used</h4>
              <ul className={styles.footerLinks}>
                {tecnologyUsed.map((s, i) =>
                  <li key={i}><a href={s.link} target="_blank" rel="noopener noreferrer">{s.name}</a></li>
                )}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className={styles.colMid}>
            <div className={styles.footerWidget}>
              <h4>Contact</h4>
              <ul className={styles.footerLinks}>
                {contacts.map((contact, i) =>
                  <li key={i}><a href={contact.link} target="_blank" rel="noopener noreferrer"> <contact.icon/> {contact.name}</a></li>
                )}
              </ul>
            </div>
          </div>
        </div>
        <CopyrightSection></CopyrightSection>
      </div>

    </footer>
  )
}

const CopyrightSection = () => {
  return (
    <div className={styles.copyrightSection}>
      <p>
        © {new Date().getFullYear()} My Blog - All Rights Reserved &nbsp;
        <a href="https://github.com/shortpathfirst/myblog" target="_blank">Portfolio Blog</a>
      </p>
      <p>Made with Next.js and hosted on GitHub</p>
    </div>
  )
}

const TopShape = ({ fillColor }: { fillColor: CSSProperties["color"] }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg"
      display={'block'}
      fill={fillColor}
      height={"165px"}
      width={"100%"}
      transform='scale(1,1)'
      viewBox="0 0 1080 200"
      preserveAspectRatio="none">
      <path d="M 1080,200 V 0 L 780,140 0,0 v 200 z"></path>
    </svg>
  )
}
