import React from "react";

/**
 * Límite de error para aislar fallas por sección.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) { /* enviar a logger si se requiere */ }
  render() {
    if (this.state.hasError) return <div className="alert alert-danger">Algo salió mal en esta sección.</div>;
    return this.props.children;
  }
}
