import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };  }

  // Runs when error happens
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  // For logging error details
  componentDidCatch(error, info) {
    console.log("Error:", error);
    console.log("Error Info:", info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="text-white text-center p-10">
          <h1>Something went wrong in Calculator ⚠️</h1>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-red-500 rounded">
            Reload
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;