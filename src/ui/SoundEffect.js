import Sound from 'react-native-sound';

Sound.setCategory('Playback');

const favorite = new Sound('favorite.mp3', Sound.MAIN_BUNDLE);
const press = new Sound('press.mp3', Sound.MAIN_BUNDLE);

class SoundEffect {
    
    static pse(name) {
        if (name === 'click') {
            //press.play();
        }
        if (name === 'favorite') {
            //favorite.play();
        }
    }

}

export default SoundEffect;
