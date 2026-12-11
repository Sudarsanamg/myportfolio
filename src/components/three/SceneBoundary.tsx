"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { SceneFallback } from "./SceneFallback";

type SceneBoundaryProps = {
  children: ReactNode;
};

type SceneBoundaryState = {
  failed: boolean;
};

export class SceneBoundary extends Component<SceneBoundaryProps, SceneBoundaryState> {
  state: SceneBoundaryState = { failed: false };

  static getDerivedStateFromError(): SceneBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (process.env.NODE_ENV === "development") {
      console.warn("3D scene failed to render:", error, info);
    }
  }

  render() {
    if (this.state.failed) {
      return <SceneFallback />;
    }

    return this.props.children;
  }
}
