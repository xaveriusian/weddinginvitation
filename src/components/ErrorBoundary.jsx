import React from 'react';

export class ErrorBoundary extends React.Component {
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
        <div className="min-h-screen flex items-center justify-center bg-[#541621]/90 px-6 text-center text-[#F5E8DC]">
          <div className="max-w-sm rounded-sm border border-[#DFCFC2]/50 bg-[#541621] p-8 shadow-2xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#CE9997]">
              Invitation Notice
            </p>
            <h2 className="mt-2 font-serif-luxury text-2xl font-semibold text-[#F5E8DC]">
              Something Went Wrong
            </h2>
            <p className="mt-2 text-xs text-[#DFCFC2]/85 leading-relaxed">
              We encountered an unexpected display issue. Please tap below to reload your
              invitation.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center justify-center rounded-sm bg-[#DFCFC2] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#541621] hover:bg-[#ECC5C3] cursor-pointer"
            >
              Reload Invitation
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
