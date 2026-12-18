"use client";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { type FC, type PropsWithChildren } from "react";
import HomePage from "../home";


const TransitionLayout: FC<PropsWithChildren> = ({ children }) => {
	const pathname = usePathname();
	const show =
		pathname === "/" ||
		pathname.startsWith("/pawprint/") ||
		pathname === "/create";
	return (
		<div className="min-h-[120dvh]">
			<AnimatePresence>
				<motion.div
					key={pathname}
					initial={{ display: "none" }}
					animate={{
						display: "block",
						transition: { delay: 0.5, duration: 0.5 },
					}}
				>
				{children}
				</motion.div>
			</AnimatePresence>
			<AnimatePresence>
				{show && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{
							opacity: 1,
							transition: { duration: 0.5, delay: 0.5 },
						}}
						exit={{ opacity: 0 }}
						key="homepage"
					>
						<HomePage />
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default TransitionLayout;
