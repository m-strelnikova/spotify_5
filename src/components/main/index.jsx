import styles from './styles.module.css';
import React from 'react';
import { useState } from 'react';
import apple from '../../assets/icons/apple.svg';
import apple_b from '../../assets/icons/apple_blue.svg';
import google from '../../assets/icons/google.svg';
import google_b from '../../assets/icons/google_blue.svg';
import twitter from '../../assets/icons/twitter.svg';
import twitter_b from '../../assets/icons/twitter_blue.svg';


function Main() {

    const [currentApple, setCurrentApple] = useState( apple );
    const [currentGoogle, setCurrentGoogle] = useState( google );
    const [currentTwitter, setCurrentTwitter] = useState( twitter );

    return (<div className={styles.main_container}>
        <h1>LIFE IS WASTED ON THE LIVING</h1>
        <span>Sign in with</span>
        <div className={styles.links_social}>
            <a href="#">
                <img
                    src={currentApple}
                    onMouseEnter={() => setCurrentApple( apple_b )}
                    onMouseLeave={() => setCurrentApple( apple )} alt="Apple" />
            </a>
            <a href="#">
                <img 
                src={currentGoogle}
                    onMouseEnter={() => setCurrentGoogle( google_b )}
                    onMouseLeave={() => setCurrentGoogle( google )} alt="Google" />
            </a>
            <a href="#">
                <img src={currentTwitter}
                    onMouseEnter={() => setCurrentTwitter( twitter_b )}
                    onMouseLeave={() => setCurrentTwitter( twitter )}  alt="Twitter" />
            </a>
        </div>
    </div>
    )
}
export default Main; 