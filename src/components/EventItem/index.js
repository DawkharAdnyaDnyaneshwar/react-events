import './index.css'

const EventItem = props => {
  const {event, updateActiveEvent, isActive} = props
  const {id, imageUrl, name, location} = event

  const onClickEvent = () => {
    updateActiveEvent(id)
  }

  return (
    <li className="event-item-container" onClick={onClickEvent}>
      <button type="button" className="event-img-btn">
        <img
          src={imageUrl}
          alt="event"
          className={isActive ? 'active-img img' : 'img'}
        />
      </button>
      <p className="event-heading">{name}</p>
      <p className="location">{location}</p>
    </li>
  )
}

export default EventItem
