'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
} from "react-icons/fa6";
import { businessData } from "@/public/businessData";

import DeveloperCredit from "@/app/components/DeveloperCredit";

const socialItems = [
    { label: "Instagram", icon: FaInstagram, href: businessData.social.instagram },
    { label: "Facebook", icon: FaFacebookF, href: businessData.social.facebook },
    { label: "YouTube", icon: FaYoutube, href: businessData.social.youtube },
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0 },
};

export default function ComingSoonClient() {
    const whatsappHref = `https://wa.me/${businessData.contact.whatsappPhone.replace(/\D/g, "")}?text=Hello%20${encodeURIComponent(
        businessData.brand.name,
    )}%20I%20would%20like%20to%20know%20more%20about%20the%20coming%20soon%20launch.`;

    return (
        <main className="relative min-h-screen flex flex-col justify-between overflow-x-hidden bg-[#faf7f0] text-stone-900">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,222,165,0.38),_transparent_26%),radial-gradient(circle_at_80%_20%,_rgba(119,90,25,0.14),_transparent_24%),radial-gradient(circle_at_50%_110%,_rgba(255,255,255,0.84),_transparent_32%)]" />
                <motion.div
                    className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-300/30 blur-3xl"
                    animate={{ y: [0, 22, 0], opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-amber-100/45 blur-3xl"
                    animate={{ x: [0, -18, 0], y: [0, -16, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(250,247,240,0.18),rgba(250,247,240,0.84)),radial-gradient(circle_at_center,transparent_0,rgba(250,247,240,0.22)_64%,rgba(250,247,240,0.92)_100%)]" />
                <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(119,90,25,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(119,90,25,0.08)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(circle_at_center,black,transparent_85%)]" />
            </div>

            <div className="fixed top-3 left-4 right-4 z-40 md:hidden flex items-center justify-center gap-3 rounded-3xl border border-amber-200/60 bg-white/95 px-4 py-2 shadow-[0_10px_30px_rgba(119,90,25,0.08)] backdrop-blur-xl">
                <div className="relative h-10 w-10 overflow-hidden rounded-full border border-amber-200/40 bg-white">
                    <Image
                        src="/ratan-logo.jpg"
                        alt={`${businessData.brand.name} logo`}
                        fill
                        sizes="40px"
                        className="object-cover"
                        priority
                    />
                </div>
                <div className="leading-tight space-y-1">
                    {/* <p className="text-[10px] uppercase tracking-[0.45em] text-amber-700/80">
                        Coming Soon
                    </p> */}
                    <p className="text-md font-bold text-stone-800">{businessData.brand.name}</p>
                </div>
            </div>

            <section className="relative z-10 mx-auto flex-1 flex w-full max-w-7xl items-center mt-8 md:mt-0 px-5 pt-16 pb-8 sm:px-8 sm:pt-8 lg:px-12">
                <motion.div
                    className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]"
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                >
                    <motion.div variants={itemVariants} className="space-y-8 order-2 lg:order-1 text-center sm:text-left">
                        <div className="hidden md:inline-flex items-center gap-3 rounded-full border border-amber-200/50 bg-white/95 px-4 py-2 shadow-[0_10px_40px_rgba(119,90,25,0.08)] backdrop-blur-xl">
                            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-amber-200/40 bg-white">
                                <Image
                                    src="/ratan-logo.jpg"
                                    alt={`${businessData.brand.name} logo`}
                                    fill
                                    sizes="40px"
                                    className="object-cover"
                                    priority
                                />
                            </div>
                            <div className="leading-tight space-y-1">
                                <p className="text-[10px] uppercase tracking-[0.45em] text-amber-700/80">
                                    Coming Soon
                                </p>
                                <p className="text-md font-bold text-stone-800">{businessData.brand.name}</p>
                            </div>
                        </div>
                        <div className="max-w-5xl space-y-5">
                            <motion.p
                                variants={itemVariants}
                                className="text-xs uppercase tracking-[0.45em] text-amber-700/75"
                            >
                                {businessData.brand.tagline} · Est. {businessData.brand.sinceYear}
                            </motion.p>

                            <motion.h1
                                variants={itemVariants}
                                className="max-w-5xl text-4xl font-semibold tracking-[-0.04em] text-balance text-stone-950 sm:text-6xl lg:text-7xl"
                            >
                                A new jewellery experience is arriving soon.
                            </motion.h1>

                            <motion.p
                                variants={itemVariants}
                                className="max-w-2xl text-base leading-8 text-stone-600 sm:text-lg"
                            >
                                We are reimagining <strong>Ratan Jewellers</strong> with a refined digital showcase for
                                curated collections, and personalized
                                appointments. The new experience is being crafted to feel quieter,
                                faster, and more premium.
                            </motion.p>
                        </div>

                        <div className="mt-4 flex items-center gap-3 justify-center sm:justify-start">
                            {socialItems.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <Link key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                                        <div
                                            key={item.label}
                                            className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-100 bg-linear-to-br from-white to-amber-50 text-amber-900 shadow-[0_10px_30px_rgba(119,90,25,0.08)]"
                                            aria-label={`${item.label} coming soon`}
                                            title={`${item.label} coming soon`}
                                        >
                                            <Icon aria-hidden="true" />
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="flex flex-col gap-6 order-1 lg:order-2">
                        {/* Premium Image Showcase */}
                        <div className="relative overflow-hidden rounded-[2.5rem] border border-amber-100 shadow-[0_28px_100px_rgba(119,90,25,0.16)]">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,222,165,0.24),_transparent_40%)]" />
                            <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full">
                                <Image
                                    src="/ratan-set.jpg"
                                    alt="Ratan Jewellers - Premium jewellery showcase"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                                    className="object-cover"
                                    priority
                                />
                                <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(119,90,25,0.08)_100%)]" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 bg-[linear-gradient(to_top,rgba(250,247,240,0.95)_0%,transparent_100%)] p-6 pt-12 sm:pt-16">
                                <motion.p
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6, duration: 0.7 }}
                                    className="text-xs uppercase tracking-[0.3em] text-amber-700/80"
                                >
                                    Curated Collection
                                </motion.p>
                            </div>
                        </div>

                    </motion.div>
                </motion.div>
            </section>
            <DeveloperCredit />
        </main>
    );
}