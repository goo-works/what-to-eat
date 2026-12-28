import { useAuth } from "@/contexts/AuthContext";
import { useShops } from "@/contexts/ShopsContext";
import { useUI } from "@/contexts/UIContext";
import { Shop } from "@/types";
import { useMemo, useState } from "react";

export const stringToNumber = {
  'all': 0,
  'yep': 1,
  'nope': 2,
}

export function useHistory() {

  const { toggleFavorite, historyList, historyReset } = useShops();

  const [activeTab, setActiveTab] = useState<'all' | 'yep' | 'nope'>('all');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);

  const displayShops = useMemo(() => {

    let shops: Shop[] = [];

    switch (activeTab) {
      case 'all':
        shops = historyList.map((item) => item.shop)
        break;
      case 'yep':
        shops = historyList.filter((item) => item.direction === "right" ).map((item) => item.shop)
        break;
      case 'nope':
        shops =  historyList.filter((item) => item.direction === "left" ).map((item) => item.shop)
        break;
      default:
      return [];
    }

    return shops.filter((item, index, self) => self.findIndex(t => t.id === item.id) === index)

  },[historyList, activeTab])

  const handleButtonClick = (e: React.MouseEvent, shopId: string) => {
    e.stopPropagation();
    toggleFavorite(shopId);
  };

  const cardClick = (id: string) => {
  if (!id) return;
  const foundShop = displayShops.find((shop) => shop.id === id);
  if (!foundShop) return;

  setSelectedShop(foundShop);
  setIsOpen(true);

  };

  return {
    activeTab,
    setActiveTab,
    historyList,
    displayShops,
    handleButtonClick,
    cardClick,
    historyReset,
    isOpen,
    setIsOpen,
    selectedShop,
    stringToNumber
  }
}