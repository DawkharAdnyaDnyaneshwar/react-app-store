import './index.css'

const TabItem = props => {
  const {tabId, text, isSelected, onClick} = props

  const changeTab = () => {
    onClick(tabId)
  }

  return (
    <li className="tab-container">
      <button
        className={`tab-btn ${isSelected ? 'selected-tab' : ''}`}
        onClick={changeTab}
      >
        {text}
      </button>
    </li>
  )
}

export default TabItem
