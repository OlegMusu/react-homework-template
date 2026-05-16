import { Component } from 'react';

class Sticker extends Component {
    render() {
        const {handleClick, label, img} = this.props
        return (
            <li>
                <img src={img} alt={label} onClick={() => handleClick(label)} />
            </li>
        )
    }
}

export default Sticker;