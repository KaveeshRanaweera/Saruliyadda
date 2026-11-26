import React from 'react';
import { PRIMARY_PHONE } from '../utils/assets';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-cream flex items-center justify-center p-6 text-center">
          <div className="max-w-md bg-white border border-stone-200 rounded-xl p-8 shadow-card">
            <h1 className="font-serif text-2xl font-bold text-primary-950 mb-3">
              Unable to display page
            </h1>
            <p className="text-sm text-stone-600 mb-6 leading-relaxed">
              Something unexpected occurred while loading the application. Please refresh the page or contact Saruliyadda directly at{' '}
              <a
                href={`tel:${PRIMARY_PHONE.replace(/\s+/g, '')}`}
                className="font-semibold text-primary-800 underline"
              >
                {PRIMARY_PHONE}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-primary px-6 py-2.5 text-sm"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
