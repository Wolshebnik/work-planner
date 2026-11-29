import Toast, { BaseToast, type ToastConfig } from 'react-native-toast-message';

const toastConfig: ToastConfig = {
  success: (props) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: '#69C779', height: 'auto', minHeight: 60 }}
      contentContainerStyle={{ paddingHorizontal: 25, paddingVertical: 12 }}
      text1NumberOfLines={0}
      text2NumberOfLines={0}
    />
  ),
  error: (props) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: '#FE6301', height: 'auto', minHeight: 60 }}
      contentContainerStyle={{ paddingHorizontal: 25, paddingVertical: 12 }}
      text1NumberOfLines={0}
      text2NumberOfLines={0}
    />
  ),
  info: (props) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: '#87CEFA', height: 'auto', minHeight: 60 }}
      contentContainerStyle={{ paddingHorizontal: 25, paddingVertical: 12 }}
      text1NumberOfLines={0}
      text2NumberOfLines={0}
    />
  ),
};

export function ToastRoot() {
  return <Toast config={toastConfig} visibilityTime={5000} />;
}