// Write your code here
import {Link} from 'react-router-dom'
import Popup from 'reactjs-popup'
import {GiHamburgerMenu} from 'react-icons/gi'
import {IoMdClose} from 'react-icons/io'
import {AiFillHome} from 'react-icons/ai'
import {BsInfoCircleFill} from 'react-icons/bs'
import './index.css'

const Header = () => (
  <div className="header-container">
    <Link to="/" className="link">
      <img
        src="https://assets.ccbp.in/frontend/react-js/hamburger-menu-website-logo.png"
        alt="website logo"
        className="logo"
      />
    </Link>
    <div className="popup-main-container">
      <Popup
        modal
        trigger={
          <button
            type="button"
            className="trigger-button"
            data-testid="hamburgerIconButton"
          >
            <GiHamburgerMenu className="menu" />
          </button>
        }
      >
        {close => (
          <div className="close-container">
            <button
              type="button"
              className="trigger-button"
              onClick={() => close()}
              data-testid="closeButton"
            >
              <IoMdClose className="close-icon" />
            </button>
            <ul className="unorder-list">
              <Link to="/" className="link">
                <li className="list">
                  <button
                    type="button"
                    className="trigger-button"
                    onClick={() => close()}
                  >
                    <div className="popup-item-container">
                      <AiFillHome className="home-icon" />
                      <p className="item-para">Home</p>
                    </div>
                  </button>
                </li>
              </Link>

              <li className="list">
                <Link to="/about" className="link">
                  <div className="popup-item-container">
                    <button
                      type="button"
                      className="trigger-button"
                      onClick={() => close()}
                    >
                      <BsInfoCircleFill className="home-icon" />
                      <p className="item-para">About</p>
                    </button>
                  </div>
                </Link>
              </li>
            </ul>
          </div>
        )}
      </Popup>
    </div>
  </div>
)

export default Header
/* {' '}
    <Popup
      trigger={
        <button className="trigger-button" type="button">
          <GiHamburgerMenu className="menu" />
        </button>
      }
    >
      <div className="popup-inner-container">
        <p>Hello</p>
      </div>
    </Popup>
    */
