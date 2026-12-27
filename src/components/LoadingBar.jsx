import { useSelector } from 'react-redux'

function LoadingBar() {
  const isLoading = useSelector((state) => state.loadingBar > 0)
  if (!isLoading) return null

  return (
    <div
      role="progressbar"
      aria-label="Loading"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '3px',
        backgroundColor: '#1da1f2',
        zIndex: 1000,
      }}
    />
  )
}

export default LoadingBar
