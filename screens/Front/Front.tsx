import { useState } from 'react'
import { Button } from '@/components/Button';
import { Logo } from '@/components/Logo';
import styles from '@/screens/Front/Front.module.css';

type FrontProps = {
  onStart: () => void
}

const emojis = [
  "🍳","🥘","🍲","🥣","🍱","🍚","🍙","🍘","🍜","🍝",
  "🍛","🍣","🍤","🍥","🍢","🍡","🍔","🍟","🍕","🌭",
  "🥪","🌮","🌯","🫔","🥟","🥙","🧆","🥞","🧇","🍰",
  "🧁","🍮","🍪","🍩","🍫","🍬","🍭","🍦","🍨","🍧",
  "🍯","🥚","🧀","🥩","🍗","🍖","🧂","🧈"
];

const EmojiRow = () => {
  const loop = [...emojis, ...emojis]; 

  return (
    <div className={styles.row}>
      <div className="row-inner">
        {loop.map((e, i) => (
          <span key={i}>{e}</span>
        ))}
      </div>
    </div>
  );
};

function Front({ onStart } : FrontProps) {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <>

      <div className={styles.root}>
        <div className={styles.top}>

          <div className={`${styles.star} ${styles.star1}`}></div>
          <div className={`${styles.star} ${styles.star2}`}></div>
          <div className={`${styles.star} ${styles.star3}`}></div>
          <div className={`${styles.star} ${styles.star4}`}></div>
          <div className={`${styles.star} ${styles.star5}`}></div>
          
          <div className="inner" data-inner="30">
            <div className={styles.logo}>
              <Logo />
            </div>

            <div className={styles.textGroup}>
              <div className="outer">
                <h1>今、何食べたい？<br />が迷わず、決めれる</h1>
              </div>
              <p>スワイプでパパッと候補を決めちゃおう！</p>
            </div>

            <div className={styles.point}>
              <div className={styles.item}>
                <div className={styles.img}>
              <svg id="_レイヤー_2" xmlns="http://w3.org" viewBox="-6.32 0 106 106" width="24" height="24">
                <defs>
                  <style>{`
                    .cls-1{stroke-miterlimit:10;}
                    .cls-1,.cls-2{stroke:var(--color-primary);}
                    .cls-1,.cls-2,.cls-3{fill:var(--color-primary);}
                    .cls-2{strokeLinecap:round;strokeLinejoin:round;strokeWidth:5px;}
                  `}</style>
                </defs>
                <g id="_レイヤー_1-2">
                  <path className="cls-3" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M23.07,11.56c1.1-5.16,9.6-6.56,13.54-2.54,3.9,3.99,1.99,11.94,2.5,17,3.94-.2,6.73,1.5,8.84,4.68.83,1.24.77,3.53,1.35,4.13.55.55,4.82,1.24,6.73,2.77,2.3,1.85,2.43,4.53,4.06,5.94,4.15,3.59,9.2,1.11,10.04,9.96.82,8.61.8,31.54-2.02,39.11-2.5,6.71-7.2,11.63-14.54,12.46-7.17.8-22.1,1.17-27.54-3.47-9.98-8.52-16.2-34.66-24.74-46.22-.29-.4-.52-.83-.67-1.31h0c-.81-2.61-.83-5.39-.06-8.01h0c4.64-5.3,12.15-3.21,16.54,1.46l5.96,8.54V11.56ZM39.07,31.06v18.5c0,.26-2.34,2.73-3.36,2.42-.53-.09-2.64-2.24-2.64-2.42V13.56c0-1.88-5-1.88-5,0v46c0,2.98-4.65,4.25-7.34,3.34-2.91-.98-5.35-14.25-12.57-15.17-1.64-.21-3.07,1.12-3.05,2.77h0c2.73,5.76,12.94,30.15,21.16,42.85,2.58,3.99,4.07,6.11,9.27,6.73,3.97.47,14.86.44,18.59-.45,7.08-1.69,10.28-10.56,10.92-17.08.45-4.59.8-26.37-.2-29.78-.6-2.07-2.69-3.04-4.79-2.7l-.15,10.35-4.86,1.64v-16.5c0-1.56-4.17-5.17-6-5.5v15.5c0,1.88-5,1.88-5,0v-21c0-.33-2.93-2.74-3.51-3.49h-1.49Z"/>
                  <line className="cls-2" x1="63.38" y1="12.15" x2="90.3" y2="12.15"/>
                  <path className="cls-1" strokeWidth="2" strokeLinecap="round" d="M79.34,23.32h0c-.57-.61-.53-1.56.08-2.12l8.55-7.95c.64-.59.64-1.61,0-2.2l-8.55-7.95c-.61-.56-.64-1.52-.08-2.12h0c.56-.61,1.51-.64,2.12-.08l10.91,10.15c.64.59.64,1.6,0,2.2l-10.91,10.15c-.61.56-1.56.53-2.12-.08Z"/>
                </g>
              </svg>
                </div>
                <p>スワイプで<br />簡単に選べる</p>
              </div>
              <div className={styles.item}>
                <div className={styles.img}>
                  <svg xmlns="http://w3.org" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>

                </div>
                <p>近くのお店で<br />サクッと発見</p>
              </div>
              <div className={styles.item}>
                <div className={styles.img}>
                  <svg xmlns="http://w3.org" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>

                </div>
                <p>気になるお店は<br />お気に入りへ</p>
              </div>
            </div>

          </div>

        </div>

        <div className={styles.bottom}>
          <div className={styles.bg}>
            <div className={styles.track}>
              {Array.from({ length: 8 }).map((_, i) => (
                <EmojiRow key={i} />
              ))}
            </div>
          </div>

          <div className="outer">
            <Button 
              isPressed={isPressed}
              setIsPressed={setIsPressed}
              onStart={onStart}>
            さっそく始める</Button>
          </div>
          <small className={styles.copyright}>
            <p>Copyright 2026 飯どこ All rights reserved</p>
          </small>
        </div>
      </div>
    </>
  )
}

export default Front
