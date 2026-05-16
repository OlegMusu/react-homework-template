import { Component } from 'react';
import stickers from './stickers.json';
import Choice from './Compoinents/Choice/Choice';
import StickerList from './Compoinents/StickerList/StickerList';

import './App.css'

class App extends Component {
  state = {
    labelImg: ""
  };

  handleClick = (label) => {
    this.setState({
      labelImg: label
    })
  }

  render() {
    const { labelImg } = this.state
    return (
      <>
        <StickerList stickers={stickers} handleClick={ this.handleClick } />

        {/* <ul>
          {stickers.map(({img, label}) => <li>
            <img src={img} alt={label} onClick={() => this.handleClick(label)} />
          </li>
          )}
        </ul> */}
        {/* <Choice label={this.state.labelImg} /> */}
        {this.state.labelImg ? <Choice label={labelImg} /> : "Оберіть зображення"}
      </>
    )
  }
}

export default App
