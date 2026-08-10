import QRcodeGenerator, { QRCodeProps } from "react-native-qrcode-svg";

export const QRCode = ({ value, size = 200, ...props }: QRCodeProps) => {
  return <QRcodeGenerator value={value} size={size} {...props} />;
};
