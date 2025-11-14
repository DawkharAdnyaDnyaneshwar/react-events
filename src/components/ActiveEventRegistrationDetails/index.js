import './index.css'

const activeEventRegistrationStatusConstants = {
  registered: 'REGISTERED',
  closed: 'REGISTRATIONS_CLOSED',
  yetTORegister: 'YET_TO_REGISTER',
}

const ActiveEventRegistrationDetails = props => {
  const {status} = props

  const renderRegisteredUi = () => (
    <div className="view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png"
        className="registered-img"
        alt="registered"
      />
      <h1 className="registered-info">
        You have already registered for the event
      </h1>
    </div>
  )

  const renderYetTORegisterUi = () => (
    <div className="view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
        className="yet-to-register-img"
        alt="yet to register"
      />
      <p className="yet-to-registered-info">
        A live performance brings so much to your relationship with dance.Seeing
        dance can often make you fall totally in love with this beautiful art
        form
      </p>
      <button type="button" className="register-btn">
        Register Here
      </button>
    </div>
  )

  const renderClosedUi = () => (
    <div className="view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
        className="registration-closed-img"
        alt="registrations closed"
      />
      <h2 className="registration-closed-heading">
        Registrations Are Closed Now!
      </h2>
      <p className="registration-closed-info">
        Stay tuned. We will reopen the registrations soon!
      </p>
    </div>
  )

  const renderInitialUi = () => (
    <p className="initial-info">
      Click on an event, to view its registration details
    </p>
  )

  const renderStatusUI = () => {
    switch (status) {
      case activeEventRegistrationStatusConstants.registered:
        return renderRegisteredUi()
      case activeEventRegistrationStatusConstants.closed:
        return renderClosedUi()
      case activeEventRegistrationStatusConstants.yetTORegister:
        return renderYetTORegisterUi()
      default:
        return renderInitialUi()
    }
  }

  return <div className="registration-status-container">{renderStatusUI()}</div>
}

export default ActiveEventRegistrationDetails
