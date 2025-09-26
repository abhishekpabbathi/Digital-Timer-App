// Write your code here
import './index.css'
import {Component} from 'react'

class DigitalTimer extends Component {
  state = {isStarted: false, timerLimit: 25, timerLeftInSeconds: 25 * 60}

  timerId = null

  onClickStartPause = () => {
    const {isStarted, timerLimit, timerLeftInSeconds} = this.state

    if (isStarted) {
      clearInterval(this.timerId)
      this.setState({isStarted: false})
    } else {
      if (timerLeftInSeconds === 0) {
        this.setState({timerLeftInSeconds: timerLimit * 60})
      }
      this.timerId = setInterval(() => {
        this.setState(prev => {
          if (prev.timerLeftInSeconds > 0) {
            return {timerLeftInSeconds: prev.timerLeftInSeconds - 1}
          }
          clearInterval(this.timerId)
          return {isStarted: false}
        })
      }, 1000)
      this.setState({isStarted: true})
    }
  }

  format = seconds => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    const m = String(minutes).padStart(2, '0')
    const s = String(secs).padStart(2, '0')
    return `${m}:${s}`
  }

  onClickIncrement = () => {
    this.setState(prev => ({timerLimit: prev.timerLimit + 1}))
    this.setState(prev => ({timerLeftInSeconds: prev.timerLeftInSeconds + 60}))
  }

  onClickDecrement = () => {
    this.setState(prev => ({timerLimit: prev.timerLimit - 1}))
    this.setState(prev => ({timerLeftInSeconds: prev.timerLeftInSeconds - 60}))
  }

  onClickReset = () => {
    clearInterval(this.timerId)
    this.setState({
      isStarted: false,
      timerLimit: 25,
      timerLeftInSeconds: 25 * 60,
    })
  }

  render() {
    const {isStarted, timerLimit, timerLeftInSeconds} = this.state

    return (
      <div className="bg-container">
        <h1>Digital Timer</h1>

        <div className="timer-start-reset-container">
          <div className="time-container">
            <div className="bg-circle-white-container">
              <h1 className="time">{this.format(timerLeftInSeconds)}</h1>
              <p className="running-pause">
                {isStarted ? 'Running' : 'Paused'}
              </p>
            </div>
          </div>

          <div className="right-container">
            <div className="handler-container">
              <div className="pause-play-image-text-container">
                <button
                  className="onStart-button"
                  type="button"
                  onClick={this.onClickStartPause}
                >
                  <img
                    className="play-pause-image"
                    alt={isStarted ? 'pause icon' : 'play icon'}
                    src={
                      isStarted
                        ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
                        : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'
                    }
                  />
                  {isStarted ? 'Pause' : 'Start'}
                </button>
              </div>

              <div className="reset-img-text-container">
                <button
                  className="onStart-button"
                  type="button"
                  onClick={this.onClickReset}
                >
                  <img
                    className="reset-img"
                    src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                    alt="reset icon"
                  />
                  Reset
                </button>
              </div>
            </div>

            {/* Timer Limit */}
            <div className="increase-decrease-container">
              <p className="set-timer-limit-text">Set Timer limit</p>
              <div className="buttons-inc-dec">
                <button
                  type="button"
                  className={isStarted ? 'inc-dec-button' : 'in-dec-color'}
                  onClick={this.onClickDecrement}
                  disabled={isStarted}
                >
                  -
                </button>
                <div className="increase-decrease-count">
                  <p className="increase-count">{timerLimit}</p>
                </div>
                <button
                  type="button"
                  className={isStarted ? 'inc-dec-button' : 'in-dec-color'}
                  onClick={this.onClickIncrement}
                  disabled={isStarted}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
