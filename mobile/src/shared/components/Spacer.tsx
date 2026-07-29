import { View } from "react-native";

export const Spacer = ({ size }: { size: number }) => {
    return <View style={{ height: size }} />;
}