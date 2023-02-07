import {useRef, useState} from "react";
import st from './quest-2.module.css';
import classNames from "classnames";

const Quest2 = () => {

    const playerRef = useRef<any>(null);
    const [currentTime, setCurrentTime] = useState(0);

    const handleTimeUpdate = () => {
        console.log(playerRef.current.getCurrentTime())
        console.log(currentTime)
        setCurrentTime(playerRef.current.getCurrentTime())
    }

    return <div className={st.container}>
        <p className={classNames(st.title, 'c-font-20-24 c-fw-500 c-text-center')}>
            Watch the video and learn about our AlphaQuest campaigns. This will get you
            30 extra points!
        </p>
        <div className={st.iframe}>
            <iframe src="https://www.youtube.com/embed/iBj_4jWAcFM"
                    ref={playerRef}
                    onLoad={() => {
                        playerRef.current.contentWindow.addEventListener('timeupdate', handleTimeUpdate)
                    }}
                    frameBorder={0}
                    referrerPolicy={'no-referrer'}
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
            ></iframe>
        </div>
        <button style={{marginTop: 24}} className={'c-button-secondary c-font-16-22 c-fw-500'}>
            Complete
        </button>
    </div>
}

export default Quest2