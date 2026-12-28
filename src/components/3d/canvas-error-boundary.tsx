"use client";

import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; className?: string };
type State = { aEchoue: boolean };

/**
 * La 3D ne doit jamais faire planter une page : si WebGL est indisponible
 * (appareil ancien, contexte restreint, préférence système), on retombe
 * sur un repère visuel simple et un équivalent texte, conformément à la
 * règle d'accessibilité du cahier des charges (section 12).
 */
export class CanvasErrorBoundary extends Component<Props, State> {
  state: State = { aEchoue: false };

  static getDerivedStateFromError() {
    return { aEchoue: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("Maquette 3D indisponible, repli sur le visuel statique.", error);
  }

  render() {
    if (this.state.aEchoue) {
      return (
        <div
          className={`flex flex-col items-center justify-center gap-3 border border-dashed border-sable/30 bg-ebene/95 text-aubier ${this.props.className ?? ""}`}
        >
          <svg width="56" height="56" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M6 40 V20 L24 7 L42 20 V40 Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M18 40 V27 H30 V40" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <p className="font-mono-plan text-[11px] uppercase tracking-wider text-sable">
            Aperçu 3D indisponible sur cet appareil
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
