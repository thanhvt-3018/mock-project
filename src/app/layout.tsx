import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const montserrat = Montserrat({
	variable: "--font-montserrat",
	subsets: ["latin", "vietnamese"],
	weight: ["400", "700"],
});

export const metadata: Metadata = {
	title: "Sun* Annual Awards 2025 — ROOT FURTHER",
	description: "Sun* Annual Awards 2025 với chủ đề ROOT FURTHER — Vinh danh những cá nhân và tập thể xuất sắc nhất của Sun*.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<head>
				<link rel="icon" href="/favicon.svg" type="image/svg+xml"></link>
			</head>
			<body className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} antialiased`}>{children}</body>
		</html>
	);
}
