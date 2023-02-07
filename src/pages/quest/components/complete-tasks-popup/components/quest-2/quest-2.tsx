import {useRef, useState} from "react";

export const Quest2 = () => {

    const playerRef = useRef<any>(null);
    const [currentTime, setCurrentTime] = useState(0);

    const handleTimeUpdate = () => {
        console.log('playerRef.current.getCurrentTime()')
        console.log(playerRef.current.getCurrentTime())
        setCurrentTime(playerRef.current.getCurrentTime())
    }

    return <div>
        <p>
            Watch the video and learn about our AlphaQuest campaigns. This will get you
            30 extra points!
        </p>
        <iframe src="https://www.youtube.com/embed/iBj_4jWAcFM"
                // ref={playerRef}
                // onLoad={() => {
                //     playerRef.current.contentWindow.addEventListener('timeupdate',handleTimeUpdate)
                // }}
                frameBorder={0}
                referrerPolicy={'no-referrer'}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
        ></iframe>
    </div>
}