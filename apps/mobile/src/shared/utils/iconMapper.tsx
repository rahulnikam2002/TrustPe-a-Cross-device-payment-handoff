import { categoryOfPayment } from "@trustpe/types";
import { colors } from "../../theme";
import { Ionicons } from "@expo/vector-icons";

const map: Record<categoryOfPayment, keyof typeof Ionicons.glyphMap> = {
  Education: "school-outline",
  Entertainment: "film-outline",
  Fule: "car-outline",
  "Grocery Shop": "cart-outline",
  Healthcare: "medkit-outline",
  "Online Shopping": "cart-outline",
  Restaurant: "restaurant-outline",
  Travel: "airplane-outline",
  Store: "storefront-outline",
  Utilities: "flash-outline",
  Transport: "bus-outline",
  Banking: "business-outline",
  Business: "briefcase-outline",
  "Mobile Recharge": "phone-portrait-outline",
  Finance: "card-outline",
  "Shopping Mall": "bag-handle-outline",
  "Home Services": "home-outline",
  Courier: "cube-outline",
  Bills: "receipt-outline",
  Other: "ellipsis-horizontal-outline",
};

const iconColorMap: Record<
  categoryOfPayment,
  {
    color: string;
    backgroundColor: string;
  }
> = {
  Education: {
    color: colors.education,
    backgroundColor: colors.educationBg,
  },
  Entertainment: {
    color: colors.entertainment,
    backgroundColor: colors.entertainmentBg,
  },
  Fule: {
    color: colors.fuel,
    backgroundColor: colors.fuelBg,
  },
  "Grocery Shop": {
    color: colors.grocery,
    backgroundColor: colors.groceryBg,
  },
  Healthcare: {
    color: colors.healthcare,
    backgroundColor: colors.healthcareBg,
  },
  "Online Shopping": {
    color: colors.onlineShopping,
    backgroundColor: colors.onlineShoppingBg,
  },
  Restaurant: {
    color: colors.restaurant,
    backgroundColor: colors.restaurantBg,
  },
  Travel: {
    color: colors.travel,
    backgroundColor: colors.travelBg,
  },
  Store: {
    color: colors.retail,
    backgroundColor: colors.retailBg,
  },
  Utilities: {
    color: colors.utilities,
    backgroundColor: colors.utilitiesBg,
  },
  Transport: {
    color: colors.transport,
    backgroundColor: colors.transportBg,
  },
  Banking: {
    color: colors.banking,
    backgroundColor: colors.bankingBg,
  },
  Business: {
    color: colors.business,
    backgroundColor: colors.businessBg,
  },
  "Mobile Recharge": {
    color: colors.mobileRecharge,
    backgroundColor: colors.mobileRechargeBg,
  },
  Finance: {
    color: colors.finance,
    backgroundColor: colors.financeBg,
  },
  "Shopping Mall": {
    color: colors.shoppingMall,
    backgroundColor: colors.shoppingMallBg,
  },
  "Home Services": {
    color: colors.homeServices,
    backgroundColor: colors.homeServicesBg,
  },
  Courier: {
    color: colors.courier,
    backgroundColor: colors.courierBg,
  },
  Bills: {
    color: colors.bills,
    backgroundColor: colors.billsBg,
  },
  Other: {
    color: colors.others,
    backgroundColor: colors.othersBg,
  },
};

export const iconMapper = (category: categoryOfPayment) => map[category] ?? "help-circle-outline";

export const iconColors = (category: categoryOfPayment) =>
  iconColorMap[category] ?? {
    color: colors.neutral,
    backgroundColor: colors.neutralLight,
  };
