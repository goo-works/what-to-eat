"use client";

import type { Shop } from '@/types/index';
import { useShops } from '@/contexts/ShopsContext';
import { useScreen } from '@/contexts/ScreenContext';
import Loading from '@/components/Loading/Loading';
import Front from '@/pages/Front/Front';
import Swipe from '@/pages/Swipe/Swipe';
import Result from '@/pages/Result/Result';
import History from '@/pages/History/History';
import Mypage from '@/pages/Mypage/Mypage';
import AccountSetting from '@/pages/Mypage/AccountSetting';
import Terms from '@/pages/Mypage/Terms';
import PrivacyPolicy from '@/pages/Mypage/PrivacyPolicy';
import '@/app/globals.css'

export default function App() {

  //カスタムフックで呼び出し
  const { startSearch, setFinalLikedShops } = useShops();

  //画面の種類
  const { screen, setScreen, isFinished, setIsFinished, currentLoadingType, setCurrentLoadingType } = useScreen();

  const handleStart = async () => {

    //スワイプが終わったか
    setIsFinished(true)
    //スワイプを0.2秒後にfalseに戻す
    setTimeout(() => {
      setIsFinished(false)
    }, 200);
    //ローディングの種類を指定
    setCurrentLoadingType('search');
    //ローディング画面を表示
    setScreen('loading'); 
    //お店を検索
    await startSearch();
    //2秒待ったら、終了
    await new Promise((resolve) => setTimeout(resolve,2000))
    //swipe画面に変更
    setScreen('search');

  };

  const handleSwipeFinish = async (likedList: Shop[]) => {

    setTimeout(() => {
      setIsFinished(false);
    }, 200);

    //ユーザーがいいねしたお店をlikedList
    setFinalLikedShops(likedList)
    //ローディングの種類を指定
    setCurrentLoadingType('match');
     //ローディング画面を表示
    setScreen('loading');
    //2秒待ったら、終了
    await new Promise((resolve) => setTimeout(resolve,1500))
    //result画面に変更
    setScreen('result');

  }

  return (
    <div className='container'>

        {/* ローディング */}
        {screen === 'loading' && <Loading status={currentLoadingType} />}

        {/* {スタート} */}
        {screen === 'start' && <Front onStart={handleStart} />}

        {/* {スワイプ} */}
        {screen === 'search' && <Swipe onFinish={handleSwipeFinish} />}
        
        {/* {結果} */}
        {screen === 'result' && <Result />}

        {/* 履歴 */}
        {screen === 'history' && <History />}

        {/* マイページ */}
        {screen === 'mypage' && <Mypage />}

        {/* アカウントページ */}
        {screen === 'account' && <AccountSetting />}

        {/* 利用規約 */}
        {screen === 'terms' && <Terms />}

        {/* プライバシーポリシー */}
        {screen === 'privacy' && <PrivacyPolicy />}

        {/* isFinishedでスワイプし終わったら */}
        <div className={`bg ${isFinished ? "isStart" : ""}`}></div>
        
    </div>
  )
}