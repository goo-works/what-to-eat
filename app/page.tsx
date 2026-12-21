"use client";

import type { Shop } from '@/types/index';
import { useShops } from '@/contexts/ShopsContext';
import { useScreen } from '@/contexts/ScreenContext';
import Loading from '@/components/Loading/Loading';
import Front from '@/screens/Front/Front';
import Swipe from '@/screens/Swipe/Swipe';
import Result from '@/screens/Result/Result';
import History from '@/screens/History/History';
import Mypage from '@/screens/Mypage/Mypage';
import AccountSetting from '@/screens/Mypage/AccountSetting';
import Terms from '@/screens/Mypage/Terms';
import PrivacyPolicy from '@/screens/Mypage/PrivacyPolicy';
import '@/app/globals.css'
import { removeLikedShop, removeHistoryList, removeFavoriteShops } from '@/utils/swipeStorage'

export default function App() {

  const { startSearch, setFinalLikedShops } = useShops();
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
    await new Promise((resolve) => setTimeout(resolve,2000)) //ここでshop情報を持ってくる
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