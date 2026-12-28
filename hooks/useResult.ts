import { useScreen } from "@/contexts/ScreenContext";
import { useShops } from "@/contexts/ShopsContext";
import { Shop } from "@/types";
import { useState } from "react";

export function useResult() {

  const { finalLikedShops, toggleFavorite } = useShops();
  const [activeTab, setActiveTab] = useState<'all' | 'favorite'>('all');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const {toSearch } = useScreen();

  const displayShops = activeTab === 'all' ? finalLikedShops : finalLikedShops.filter(shop => shop.favorite);

  const handleButtonClick = (e: React.MouseEvent, shopId: string) => {
    e.stopPropagation();
    toggleFavorite(shopId);
  };

  const cardClick = (id: string) => {
    if (!id) return;
    const foundShop = finalLikedShops.find((shop) => shop.id === id);
    if (!foundShop) return;

    setSelectedShop(foundShop);
    setIsOpen(true);
  };

  return {
    activeTab, 
    setActiveTab,
    displayShops,
    handleButtonClick,
    cardClick,
    toSearch,
    isOpen,
    setIsOpen,
    selectedShop,
  }
}