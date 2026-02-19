"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Header() {
    const [open, setOpen] = useState(false);
    const wrapRef = useRef<HTMLDivElement | null>(null);

    // Fecha o menu ao clicar fora
    useEffect(() => {
        function onDocClick(e: MouseEvent) {
            if (!wrapRef.current) return;
            if (!wrapRef.current.contains(e.target as Node)) setOpen(false);
        }
        document.addEventListener("mousedown", onDocClick);
        return () => document.removeEventListener("mousedown", onDocClick);
    }, []);

    const menuItemBase: React.CSSProperties = {
        display: "block",
        padding: "12px 14px",
        borderRadius: 14,
        textDecoration: "none",
        color: "#18181b",
        fontWeight: 800,
        fontSize: 15,
        letterSpacing: "-0.2px",
        backgroundColor: "transparent",
        transition: "all 140ms ease",
        WebkitTapHighlightColor: "transparent",
    };

    const pressIn = (e: any) => {
        e.currentTarget.style.transform = "scale(0.97)";
        e.currentTarget.style.backgroundColor = "rgba(124,58,237,0.06)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(124,58,237,0.25)";
    };

    const pressOut = (e: any) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.backgroundColor = "transparent";
        e.currentTarget.style.boxShadow = "none";
    };



    return (
        <header
            className="relative bg-white border-b border-purple-200/40"
            style={{
                position: "sticky",
                top: 0,
                zIndex: 50,
                backgroundColor: "rgba(255,255,255,0.92)",
                backdropFilter: "blur(10px)",
            }}
        >
            <div
                className="mx-auto max-w-6xl px-6"
                style={{
                    paddingTop: 16,
                    paddingBottom: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                {/* Logo + Nome */}
                <img
                    src="/iv-logo.png"
                    alt="IvonaTech"
                    className="iv-logo-spin-vertical"
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: 16,
                        boxShadow: "0 6px 18px rgba(124,58,237,0.18)",
                    }}
                />

                <span style={{ fontSize: 18, fontWeight: 700, color: "#18181b" }}>
                    <span style={{ color: "#7c3aed" }}>IV</span>onaTech
                </span>


                {/* Menu */}
                <div ref={wrapRef} style={{ position: "relative" }}>
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        style={{
                            padding: "10px 16px",
                            borderRadius: 16,
                            border: "1px solid #e4e4e7",
                            backgroundColor: "#f4f4f5",
                            color: "#18181b",
                            fontWeight: 800,
                            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
                            cursor: "pointer"
                        }}

                    >
                        Menu

                    </button>

                    {open && (
                        <div
                            style={{
                                position: "absolute",
                                right: 0,
                                marginTop: 14,
                                width: 230,

                                // premium glass
                                background: "rgba(255,255,255,0.92)",
                                backdropFilter: "blur(10px)",
                                WebkitBackdropFilter: "blur(10px)",

                                border: "1px solid #e4e4e7",
                                borderRadius: 20,
                                padding: 10,

                                // sombra mais premium
                                boxShadow: "0 24px 70px rgba(0,0,0,0.14)",
                                overflow: "hidden",
                            }}
                        >
                            {/* itens */}
                            <Link
                                href="/#top"
                                onClick={() => setOpen(false)}
                                onMouseDown={pressIn}
                                onMouseUp={pressOut}
                                onMouseLeave={pressOut}
                                onTouchStart={pressIn}
                                onTouchEnd={pressOut}
                                style={menuItemBase}
                            >
                                Início
                            </Link>

                            <div style={{ height: 1, backgroundColor: "#f4f4f5", margin: "6px 4px" }} />

                            <Link
                                href="#sobre"
                                onClick={() => setOpen(false)}
                                onMouseDown={pressIn}
                                onMouseUp={pressOut}
                                onMouseLeave={pressOut}
                                onTouchStart={pressIn}
                                onTouchEnd={pressOut}
                                style={menuItemBase}
                            >
                                Sobre
                            </Link>

                            <Link
                                href="#contato"
                                onClick={() => setOpen(false)}
                                onMouseDown={pressIn}
                                onMouseUp={pressOut}
                                onMouseLeave={pressOut}
                                onTouchStart={pressIn}
                                onTouchEnd={pressOut}
                                style={menuItemBase}
                            >
                                contato
                            </Link>

                            <div style={{ height: 1, backgroundColor: "#f4f4f5", margin: "6px 4px" }} />

                            <Link
                                href="/manifesto"
                                onClick={() => setOpen(false)}
                                style={{
                                    display: "block",
                                    padding: "12px 14px",
                                    borderRadius: 14,
                                    textDecoration: "none",
                                    color: "#18181b",
                                    fontWeight: 900,
                                    fontSize: 15,
                                    letterSpacing: "-0.2px",

                                    // destaque premium do Manifesto
                                    background: "rgba(124,58,237,0.08)",
                                    border: "1px solid rgba(124,58,237,0.18)",
                                }}
                            >
                                Manifesto
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Feixe roxo embaixo do header (com respiro) */}
            <div style={{ height: 10 }} />
            <div
                style={{
                    height: 2,
                    width: "100%",
                    background:
                        "linear-gradient(90deg, rgba(126,34,206,0) 0%, rgba(126,34,206,0.55) 25%, rgba(126,34,206,0.9) 50%, rgba(126,34,206,0.55) 75%, rgba(126,34,206,0) 100%)",
                    boxShadow: "0 10px 30px rgba(126,34,206,0.20)",
                }}
            />
        </header>
    );
}