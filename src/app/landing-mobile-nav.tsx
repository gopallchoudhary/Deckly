"use client";

import { MenuIcon, XIcon } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./landing.module.css";

export function LandingMobileNav({ children }: { children: ReactNode }) {
	return (
		<details
			className={styles.mobileNav}
			onKeyDown={(event) => {
				if (event.currentTarget.open && event.key === "Escape") {
					event.preventDefault();
					event.currentTarget.open = false;
					event.currentTarget.querySelector("summary")?.focus();
				}
			}}
			onClick={(event) => {
				if (event.target instanceof Element && event.target.closest("a")) {
					event.currentTarget.open = false;
				}
			}}
		>
			<summary className={styles.menuTrigger} aria-label="Navigation menu">
				<MenuIcon className={styles.menuIcon} size={20} aria-hidden="true" />
				<XIcon className={styles.closeIcon} size={20} aria-hidden="true" />
			</summary>
			<nav className={styles.mobileLinks} aria-label="Main navigation">
				{children}
			</nav>
		</details>
	);
}
