import type { Shop,  ApiResponse } from '@/types/index';

//1.ブラウザの機能を使って現在地（緯度・経度）を取得できる関数
//TypeScriptのため、():となり、非同期処理のためPromiseにする
export const getLocation = (): Promise<{ lat: number; lng: number}> => {
  //戻り値が欲しいのでreturn、newにしてインスタンスを作成、awaitを使うためにPromiseも使う。
  return new Promise((resolve, reject) => {
    //ブラウザ標準の位置情報APIの関数、その中に成功パターンと、失敗パターンを用意。
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          //座標を取得する箱の用意
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
      },
      //エラーが出たパターンの箱を用意
      (err) => reject(err)
    )
  })
}

// 2. バックエンドのAPIサーバーからお店データを取得できる関数
export const fetchShops = async(
  //引数に座標を入れれるようにする
  //オブジェクトにして、location.latのようにできるようにする
  location: { lat: number; lng: number}
  //
): Promise<ApiResponse<Shop[]>> => {
  try {
    //awaitを使いつつ、fetchでとってくる。
    const res = await fetch(
      `https://localhost:3001/api/shops?lat=${location.lat}&lng=${location.lng}`
    );

    //JSON文字列をオブジェクトに変換し、dataに格納する。
    const data = await res.json()

    //APIに繋がってもfalseを返すときのパターン
    if(!data.success) {
      return {
        success: false,
        error: "APIエラー"
      };
    }
    //成功パターン
    return {
      success: true,
      data: data.data
    }
  } catch (err) {
    //失敗の時返す
    return {
      success: false,
      error: "通信エラー"
    }
  }
}