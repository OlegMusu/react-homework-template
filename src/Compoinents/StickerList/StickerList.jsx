import { Component } from 'react';
import Sticker from '../Sticker/Sticker';


class StickerList extends Component {
    render() {
        const { stickers, handleClick } = this.props
        return (
            <ul>
                {stickers.map(({ img, label }) => (
                    <Sticker key={label} handleClick={handleClick} img={img} label={label} />
                )
                    // <li key={label}>
                    //     <img src={img} alt={label} onClick={() => this.handleClick(label)} />
                    // </li>
                )}
            </ul>
        )
    }
}

export default StickerList;