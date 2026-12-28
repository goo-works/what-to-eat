import type { Shop } from "@/types";
import { useShops } from "@/contexts/ShopsContext";
import { useEffect, useState } from "react";

type ResultDetailModalProps = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  shopData?: Shop | null;
};

export function useResultDetail({
  isOpen,
  setIsOpen,
  shopData
}: ResultDetailModalProps) {

  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  const { finalLikedShops, setFinalLikedShops, setIsFavoriteShops, historyList, toggleFavorite } = useShops();

  // モーダルを開くたびに1枚目の画像に戻す
  useEffect(() => {
    if (isOpen) {
      setCurrentImageIdx(0);
    }
  }, [isOpen, shopData?.id]);

  if (!isOpen || !shopData) return null;

  // 最新のお気に入り状態を取得（ボタンを押した瞬間にハートの色が変わるようにする）
  const latestShop =
    finalLikedShops.find((s) => s.id === shopData.id) ||
    historyList.find((item) => item.shop.id === shopData.id)?.shop ||
    shopData;

  const images = shopData.image && shopData.image.length > 0
    ? shopData.image
    : ["https://unsplash.com"];

  const displayImage = images[currentImageIdx] || images[0];

  const handleNextImage = () => {
    if (images.length > 1) {
      setCurrentImageIdx((prev) => (prev + 1) % images.length);
    }
  };


  const features: string[] = [];
  if (shopData.category) features.push(shopData.category);
  if (shopData.takeout) features.push("テイクアウト可");
  if (shopData.privateRooms) features.push("個室あり");
  if (shopData.parking) features.push("駐車場あり");
  if (shopData.goodForChildren) features.push("子連れ歓迎");
  if (shopData.openNow) features.push("営業中");


  return {
    latestShop,
    handleNextImage,
    displayImage,
    images,
    currentImageIdx,
    setCurrentImageIdx,
    features,
    toggleFavorite
  }
}