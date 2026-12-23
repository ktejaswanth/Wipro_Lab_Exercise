import { Component } from 'react'

class ClassTimer extends Component {
  state = { seconds: 0 }

  componentDidMount() {
    console.log('class: componentDidMount')
    this.timer = setInterval(() => this.setState((s) => ({ seconds: s.seconds + 1 })), 1000)
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.seconds !== this.state.seconds) {
      console.log('class: componentDidUpdate', this.state.seconds)
    }
  }

  componentWillUnmount() {
    console.log('class: componentWillUnmount')
    clearInterval(this.timer)
  }

  render() {
    return <p>Class component timer: {this.state.seconds}s</p>
  }
}

export default ClassTimer
