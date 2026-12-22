import { Component } from "react";
import GlassKeyboardScene from "./GlassKeyboardScene";
import useKeyboardInput from "./useKeyboardInput";

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("3D Glass Keyboard Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export function GlassKeyboard({ className = "", style = {} }) {
  // Activate global physical keyboard listeners
  useKeyboardInput();

  return (
    <div
      className={`glass-keyboard-container ${className}`}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        ...style,
      }}
    >
      <WebGLErrorBoundary>
        <GlassKeyboardScene />
      </WebGLErrorBoundary>
    </div>
  );
}

export default GlassKeyboard;

