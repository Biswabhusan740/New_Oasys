import React, { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div style={{ padding: "4rem 2rem", textAlign: "center", minHeight: "50vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "#0f172a", marginBottom: "1rem" }}>
            Something went wrong loading this section
          </h2>
          <p style={{ color: "#64748b", maxWidth: "540px", marginBottom: "1.5rem", lineHeight: 1.6 }}>
            {this.state.error?.message || "An unexpected error occurred. Please refresh or navigate back to the home page."}
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, error: null });
              window.location.href = "/";
            }}
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: "999px",
              background: "#1657ff",
              color: "#ffffff",
              border: "none",
              fontWeight: 650,
              cursor: "pointer"
            }}
          >
            Return to Homepage
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
