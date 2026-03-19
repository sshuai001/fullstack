const Notification = ({ message }) => {
  if (message === null) {
    return null
  }

  const isError = message.startsWith('Error')

  return (
    <div className={isError ? 'error' : 'message'}>
      {message}
    </div>
  )
}

export default Notification   