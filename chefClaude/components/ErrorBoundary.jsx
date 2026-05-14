import * as React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error(error,info);
  }
  render(){
    if(this.state.hasError){
        return (
            <div>
                <h2>Something Went wrong </h2>;
            </div>
        );
        
    }

    return this.props.children;
  }
}