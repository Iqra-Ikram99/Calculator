import './App.css'
import Calculator from './component/Calculator'
import ErrorBoundary from './component/ErrorBoundary'
function App() {
 
  return (
   <ErrorBoundary>
    <Calculator/>
    </ErrorBoundary>
  )
}

export default App
