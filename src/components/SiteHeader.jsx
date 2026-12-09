"use client";

import DiagonalArrow from "@/components/DiagonalArrow";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./SiteHeader.module.css";

const links = [
  ["/", "Accueil"], ["/a-propos", "À propos"], ["/services", "Nos services"],
  ["/notre-methode", "Notre méthode"], ["/contact", "Contact"],
];

function WorkspaceLink() {
  return <a href="https://kolinz.siteformed.com" className={styles.workspace}>
    Démo espace cabinet <span aria-hidden="true"><DiagonalArrow /></span>
  </a>;
}

function HeaderContent({ pathname }) {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const trigger = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1101px)");
    function closeForDesktop() {
      if (desktop.matches) {
        if (panel.current?.contains(document.activeElement)) header.current.querySelector('a').focus();
        setOpen(false);
      }
    }
    function outside(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        trigger.current.focus();
      }
    }
    desktop.addEventListener("change", closeForDesktop);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", closeForDesktop);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const items = links.map(([href, label], index) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
      style={{ "--nav-order": index }} onClick={() => setOpen(false)}>
      <span>{label}</span><span className={styles.navArrow} aria-hidden="true"><DiagonalArrow /></span>
    </Link>
  ));

  return <>
    <div className={styles.preview}>Proposition de refonte · Version de présentation</div>
    <header ref={header} className={styles.header} data-open={open}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logoLink}>
          <Image src="/images/kolinz-logo.png" alt="Kolinz Conseil — Accueil" width={300} height={110} priority />
        </Link>
        <nav className={styles.desktopNav} aria-label="Navigation principale">{items}</nav>
        <div className={styles.desktopWorkspace}><WorkspaceLink /></div>
        <button ref={trigger} type="button" className={styles.toggle} aria-expanded={open}
          aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
          <span>{open ? "Fermer" : "Menu"}</span>
          <span className={styles.menuIcon} aria-hidden="true"><i /><i /></span>
        </button>
      </div>
      <div ref={panel} id="mobile-navigation" className={styles.mobilePanel} inert={!open}>
        <div className={styles.panelClip}>
          <div className={`container ${styles.mobileInner}`}>
            <nav className={styles.mobileNav} aria-label="Navigation mobile">{items}</nav>
            <WorkspaceLink />
          </div>
        </div>
      </div>
    </header>
  </>;
}

export default function SiteHeader() {
  const pathname = usePathname();
  return <HeaderContent key={pathname} pathname={pathname} />;
}
