import { useEffect, useState } from 'react';
import './progressbar.css'

function Progressbar({progress}) {
    const [animatedprogress,setanimatedprogress] = useState(0);


    useEffect(() => {
        const timer = setTimeout(() => {
            setanimatedprogress(progress);
        },100);
        return () => {
            clearTimeout(timer);
        }
    },[progress])

 
    return (
        <div className="outer">
            <div className="inner"style={{ 
                // width: `${progress}%`, 
                transform : `translateX(${animatedprogress - 100}%)`,
                 color :  animatedprogress < 5 ? "black" : "white" }} 
            role='progressbar'
            aria-valuenow={progress}
            aria-valuemax={100}
            aria-valuemin={0}>
                {progress}%
            </div>
        </div>
    );
}

export default Progressbar;